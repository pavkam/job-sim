/**
 * The central bank's rule: what must hold for the rate and prices whatever the effects say.
 * Equations and their marks: docs/model/equations.md, section "The central bank".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, yearCount, type Run } from '../../contract';
import { scenarioFor } from '../../curves/useScenario';
import { readyIn } from '../../scenario/useBuilder';
import { leansAgainst } from '../model/centralBank';
import type { MoneyRules } from '../model/money';
import type { NewRules } from '../model/simulation';
import { gapSeen, withFellBack } from '../model/gapSeen';
import { beginRun, simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { aiStory, byGroup, NEW_RULES, openProofs, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

async function floorOf(): Promise<number> {
  const floor = (await library.effects()).find(effect => effect.id === 'rate_floor');
  expect(floor, 'rate_floor is in model/effects').toBeDefined();
  return floor!.default;
}

/** The first month in which a series of the bank leaves its start, or -1. */
const firstMove = (values: Float64Array, baseline: number): number =>
  values.findIndex(value => Math.abs(value - baseline) > 1e-12 * Math.max(1, Math.abs(baseline)));

/** What a bank sees where companies don't hire for customers who wait. */
const NOBODY_HIRES = {
  ...{ byHired: 0, byLetGo: 0, waiting: 0, fuller: 0 },
  ...{ hires: false, idleCanMakeIt: true },
};

/** The table's own rules: both ends, with hiring. */
const HIRING = NEW_RULES.map((rules): NewRules => ({
  ...rules,
  ownWork: 'nobody lays them off',
  hiring: 'where customers wait',
}));

describe('the central bank', () => {
  // R1, the bank does nothing without a shock, is proved inside L1 (limits.test.ts), which runs every country once.

  // Theory: the rate is the larger of the floor and what the rule wishes, so it never goes below the floor; a country that
  // starts below it stays where it started until the rule pushes up (R2).
  it('R2 the rate never goes below its floor, or its start where that is lower', async () => {
    const floor = await floorOf();
    for (const one of await drawCases(40, 901)) {
      const run: Run = await runOf(one.scenario);
      if (run.money?.policyRate === undefined) {
        continue;
      }
      const { values, baseline } = run.money.policyRate;
      const lowest = Math.min(floor, baseline);
      const m = values.findIndex(value => !(value >= lowest - 1e-12));
      expect(
        m,
        told(one, `rate ${values[m]} in month ${m}, floor ${floor}, start ${baseline}`),
      ).toBe(-1);
    }
  });

  // Theory: a peg, a basket or another country's money leaves the rate to others: the country's own slump has weight 0 in
  // the rule, so its own rate never moves, however large the shock (R3). Prices may still move.
  it('R3 a country without a rate of its own keeps it, however large the shock', async () => {
    const followers = (await library.all()).filter(
      ({ facts }) =>
        'policy_rate' in facts &&
        Object.keys(facts).some(key => /^monetary_regime:(peg|basket|dollarised)/.test(key)),
    );
    expect(followers.length).toBeGreaterThan(5);
    const drawn = await drawCases(followers.length, 1001);
    for (const [k, { iso3 }] of followers.entries()) {
      const one = { ...drawn[k]!, scenario: { ...drawn[k]!.scenario, where: iso3 } };
      const { money } = await runOf(one.scenario);
      const { values, baseline } = money!.policyRate!;
      const m = firstMove(values, baseline);
      expect(
        m,
        told(one, `${iso3}, ${money!.regime}: rate ${baseline} -> ${values[m]} in month ${m}`),
      ).toBe(-1);
    }
  });

  // Theory: as every series, the rate and prices are their start plus the parts that pushed them (R4).
  it('R4 the causes of the rate and of prices add up to their change', async () => {
    for (const one of await drawCases(40, 901)) {
      const run = await runOf(one.scenario);
      if (run.money?.policyRate === undefined) {
        continue;
      }
      for (const [name, { values, baseline, causes }] of Object.entries({
        rate: run.money.policyRate,
        prices: run.money.priceLevel,
      })) {
        const m = Array.from(values).findIndex((value, k) => {
          const sum = causes.reduce((total, cause) => total + cause.values[k]!, 0);
          return !(Math.abs(value - baseline - sum) <= 1e-9 * Math.max(1, Math.abs(baseline)));
        });
        expect(m, told(one, `${name}: causes don't add up in month ${m}`)).toBe(-1);
      }
    }
  });

  // Theory: the bank moves to the rate that closes the gap. It counts the help that is felt already, so as long as all its help is
  // smaller than what today's gap needs, it never takes any back (R5). The gap is people out of work beyond the usual, wherever
  // more goods stay unmade than the bank can be unsure of. An idle machine or a worn out one makes no difference: machines can be
  // bought, and a low rate is what gets them bought.
  // F22, open: F21 came back with bank_gap_unsure. output.ts (gapOf) counts what isn't sold only as far as there are machines for
  // it, so once they have worn out, money.ts sees nothing unsold and forgets the people. Under the new rules the bank counts them all
  // (`unmade`, task 1081). When those go live, `.fails` goes.
  it.fails(
    'R5 the bank takes back no help while many are out of work and goods could be made',
    () => takesNoneBack(),
  );
  it.each(NEW_RULES)('R5 holds under the new rules, the rate $rate', newRules =>
    takesNoneBack(newRules),
  );

  // Theory: what is asked for is short only as far as nobody who is idle could make it (R6). And a bank that knows only roughly how near
  // to sold out companies are can't change its mind within a month (R7).
  it('R6 and R7 the bank sees a shortage only beyond what idle people could make, and what it sees never jumps', () => {
    const unsure = 0.01;
    const step = 1e-4;
    const grid = (from: number, to: number): number[] =>
      Array.from({ length: Math.round((to - from) / step) + 1 }, (_, k) => from + k * step);
    for (const people of grid(-0.05, 0).filter((_, k) => k % 10 === 0)) {
      const sees = (goods: number, out = people) =>
        gapSeen({ ...NOBODY_HIRES, goods, people: out, perPerson: 1, unsure });
      for (const goods of grid(-0.06, 0.06)) {
        const now = sees(goods);
        const where = `${goods} of goods, ${people} of people`;
        expect(now.short, where).toBe(Math.max(0, goods + people));
        if (goods <= -people) {
          expect(now.gap, where).toBeLessThanOrEqual(0);
        }
        // Within what it can't tell it goes from all idle people to none, so by at most this much for each step.
        const most = step * (1 + Math.max(1, -people / unsure)) + 1e-12;
        expect(Math.abs(sees(goods + step).gap - now.gap), where).toBeLessThanOrEqual(most);
        expect(Math.abs(sees(goods, people - step).gap - now.gap), where).toBeLessThanOrEqual(most);
      }
    }
  });

  // Accounting: who was idle and is hired for a customer who waits makes what was short. There is one idle person less, and nothing is
  // shorter for it (R9). Beyond the idle, each one hired is a boom.
  it('R9 hiring idle people for customers who wait makes nothing shorter', () => {
    const sees = (goods: number, people: number, byHired: number, perPerson = 1): number =>
      gapSeen({ ...NOBODY_HIRES, goods, byHired, people, perPerson, unsure: 0.01 }).short;
    for (const idle of [0, 0.01, 0.03]) {
      for (const goods of [0, 0.01, 0.03, 0.05]) {
        for (const hired of [0, 0.005, 0.01, 0.03].filter(some => some <= goods)) {
          const where = `${goods} more asked for, ${idle} idle, ${hired} hired`;
          // One person serves one customer, or more where the doors are open anyway.
          for (const each of [1, 1 / 0.6]) {
            const before = sees(goods, -idle, 0, each);
            expect(sees(goods, hired - idle, hired * each, each), where).toBeCloseTo(before, 12);
          }
        }
      }
    }
    // More at work because the state or lower pay hired them: nobody asks for more than is made.
    expect(sees(0, 0.02, 0)).toBe(0);
  });

  /** What a bank sees where companies hire. Without `waiting` all are one kind of business: it is sold out or has goods to spare. */
  const whereTheyHire = (one: {
    fuller?: number;
    goods: number;
    people: number;
    byHired?: number;
    byLetGo?: number;
    perPerson?: number;
    waiting?: number;
  }) => {
    const { goods, byHired = 0, byLetGo = 0, perPerson = 1, fuller = 0 } = one;
    const { waiting = Math.max(0, goods - byHired + byLetGo) } = one;
    const { idleCanMakeIt } = NOBODY_HIRES;
    return gapSeen({
      ...{ goods, byHired, byLetGo, perPerson, fuller, waiting, idleCanMakeIt },
      ...{ people: one.people, hires: true, unsure: 0.01 },
    });
  };

  // Accounting: who lost a job and sells something on the street makes what the street buys, and companies sell that much less. They are as
  // idle as before to a company that hires, so a bank that counts them sees the same gap (F37).
  it('R15 whether people out of work do informal work or none, the bank sees the same gap', () => {
    for (const idle of [0.01, 0.03, 0.06]) {
      for (let goods = -0.06; goods < 0.08; goods += 0.01) {
        for (const [people, sells] of [
          [0.004, 0.001],
          [0.01, 0.01],
        ] as const) {
          const none = whereTheyHire({ goods, people: -idle });
          const some = { goods: goods - sells, people: people - idle };
          const seen = whereTheyHire(withFellBack(some, { people, sells }));
          expect(seen.gap, `${goods} of goods, ${idle} idle`).toBeCloseTo(none.gap, 12);
          expect(seen.short).toBeCloseTo(none.short, 12);
        }
      }
    }
  });

  // Theory: where companies hire for customers who wait, more demand brings idle people work on both sides of sold out. So the gap is one
  // sum, and it closes by what is asked for more. A bank that sees it close five times as fast goes too far, whatever its rule (F34).
  it('R10 while people are idle, a dollar more asked for closes a dollar of the gap, sold out or not', () => {
    for (const idle of [0.01, 0.03, 0.06]) {
      for (let goods = -0.06; goods < 0.08; goods += 0.001) {
        const where = `${goods} of goods, ${idle} idle`;
        const now = whereTheyHire({ goods, people: -idle });
        const more = whereTheyHire({ goods: goods + 0.001, people: -idle });
        expect(more.gap - now.gap, where).toBeCloseTo(0.001, 12);
        // It holds back only where all who are idle together couldn't make it, as in R6.
        expect(now.short, where).toBeCloseTo(Math.max(0, goods - idle), 12);
        // Some kinds may be sold out while others have goods to spare: as long as people are idle only the sum counts.
        const apart = whereTheyHire({ goods, people: -idle, waiting: Math.max(0, goods) + 0.02 });
        expect(apart.gap, `${where}, some sold out`).toBeCloseTo(now.gap, 12);
        // One person makes as much as at the start, or more where machines do a part of the work or the doors are open anyway.
        for (const perPerson of [1, 1 / 0.94, 1 / 0.6]) {
          const before = whereTheyHire({ goods, people: -idle, perPerson }).gap;
          const some = 0.004;
          // Hiring for who waits moves nothing (R9). Nobody is hired for customers who aren't there.
          if (goods >= some * perPerson) {
            const byHired = some * perPerson;
            const hired = whereTheyHire({ goods, people: some - idle, byHired, perPerson }).gap;
            expect(hired, `${where}, hired`).toBeCloseTo(before, 12);
          }
          // Nor does letting people go whose customers stay away: their goods are missing already.
          if (goods <= -some * perPerson) {
            const byLetGo = some * perPerson;
            const letGo = whereTheyHire({ goods, people: -idle - some, byLetGo, perPerson }).gap;
            expect(letGo, `${where}, let go`).toBeCloseTo(before, 12);
          }
        }
      }
    }
  });

  // Accounting: a country can make what all would make in normal places. Where a tenth of them is gone, those that are left can serve all with
  // fewer people, since their doors are open anyway. Who is still out of work is then missing at the doors of new places and would make
  // nothing more. So lost places by themselves are no slump, however far the way back has come, and only customers who stay away are.
  it('R13 places that are gone are no slump, whoever came back, and fewer customers are one', () => {
    for (const lost of [0.02, 0.1, 0.3, 1]) {
      for (const withDoors of [0, 0.4, 0.8]) {
        for (const served of [0, 0.3, 1]) {
          for (const opened of [0, 0.5 * served, served]) {
            for (const away of [0, 0.01]) {
              const hired = lost * ((1 - withDoors) * served + withDoors * opened);
              const seen = whereTheyHire({
                goods: lost * (1 - served) - away,
                people: hired - lost,
                fuller: lost * served - hired,
              });
              const where = `${lost} gone, ${withDoors} at doors, ${served} served, ${opened} open, ${away} away`;
              // The bank can't tell nearer than a hundredth who is idle, and with nobody idle nothing unsold is a slump (R12).
              const idle = Math.min(1, (lost - hired) / 0.01);
              expect(seen.gap, where).toBeCloseTo(-away * idle, 12);
              expect(seen.short, where).toBeCloseTo(0, 12);
            }
          }
        }
      }
    }
  });

  // Theory: a low rate brings work to who is idle. Where as many as usual have work nobody is left to hire, so what one kind of business
  // could make more is no slump, and each one hired beyond that comes from another employer, for more pay (R12). A bank that counts
  // machines with nothing to do as a slump cuts to the bottom while everybody has work.
  it('R12 with as many at work as usual, or more, the bank sees no slump, whatever stays unsold', () => {
    for (const people of [0, 0.01, 0.05]) {
      for (let goods = -0.12; goods < 0.08; goods += 0.01) {
        for (const waiting of [0, 0.005, 0.03]) {
          const where = `${goods} of goods, ${waiting} waiting, ${people} more at work`;
          const seen = whereTheyHire({ goods, people, waiting: Math.max(goods, waiting) });
          expect(seen.gap, where).toBeCloseTo(people + Math.max(goods, waiting), 12);
          expect(seen.short, where).toBe(Math.max(0, goods));
        }
      }
    }
    // It gets there without a jump: with 10% of GDP unsold each step of a hundredth of a point moves it by at most the 10% over the band.
    const step = 0.0001;
    for (let idle = 0; idle < 0.03; idle += step) {
      const sees = (out: number) => whereTheyHire({ goods: -0.1, people: -out }).gap;
      expect(Math.abs(sees(idle + step) - sees(idle)), `${idle} idle`).toBeLessThanOrEqual(
        step * (1 + 0.1 / 0.01) + 1e-12,
      );
    }
  });

  // Theory: a hair more or less asked for is no news. New jobs that no customer asked for leave the bank at its usual rate as long as nothing
  // is short, so where goods become short by a hair it can't jump to the rate that all those people would call for (R7).
  it('R12 where more than usual are at work, the rate doesn’t jump when goods become short', () => {
    const rules = { onGdp: -0.005, onInflation: 1.5, smoothing: 0.9, fade: 0.03 };
    const needs = (goods: number): number => {
      const { gap: outputGap, short } = whereTheyHire({ goods, people: 0.03 });
      const bank = leansAgainst(1)({ rules: rules as MoneyRules });
      return bank.wish({ inflation: 0, outputGap, short, above: 0 }).needed;
    };
    const step = 0.0001;
    for (let goods = -0.01; goods < 0.01; goods += step) {
      expect(Math.abs(needs(goods + step) - needs(goods)), `${goods} of goods`).toBeLessThanOrEqual(
        step / (-rules.onGdp * 100) + 1e-12,
      );
    }
  });

  // Theory: beyond what the usual number of people makes, more demand brings only dearer goods and dearer people. The state buys 3% of GDP
  // more for good, nothing else happens.
  it.each(HIRING)(
    'R12 more asked for than the usual number at work can make raises the rate, the rate $rate',
    async newRules => {
      const effects = await library.effects();
      for (const where of ['USA', 'BRA', 'TUR', 'IND']) {
        const country = await library.country(where);
        const rateOf = (stateCut: number): Float64Array =>
          simulate(
            country,
            emptyScenario(where, 2027, 2036),
            effects,
            TAXONOMY,
            undefined,
            undefined,
            { stateCut, newRules },
          ).money!.policyRate!.values;
        const [more, usual] = [rateOf(-0.03), rateOf(0)];
        for (let month = 6; month <= 120; month++) {
          expect(more[month]! - usual[month]!, `${where}, month ${month}`).toBeGreaterThan(0);
        }
      }
    },
  );

  // Theory, as above, in a whole run: machines take a fifth of the work and make as much as before. The bank's low rate brings people back
  // to work until as many have some as usual. Two tenths of a point are judgement: the bank works with a lag of a year and a half. Before,
  // Brazil ended with 0.8% out of work, 5 points below its usual, at a rate of 0.1%.
  it.each(HIRING)(
    'R12 a low rate brings back the usual number of jobs and no more, the rate $rate',
    async newRules => {
      for (const where of ['BRA', 'TUR', 'EGY', 'COL', 'IDN']) {
        const country = await library.country(where);
        const { draft } = readyIn(country, TAXONOMY).find(({ id }) => id === 'stops')!;
        const scenario = scenarioFor(where, { draft, outputKept: 1, benefits: 1 });
        const { unemploymentRate: out } = (await runOf(scenario, undefined, newRules)).metrics;
        const lowest = Math.min(...out.values) - out.baseline;
        expect(lowest, `${where}: ${lowest} below the usual`).toBeGreaterThan(-0.002);
      }
    },
  );

  // Theory: a gap is what isn't made in a slump, and a slump doesn't come and go by the month.
  const turnsIn = async (where: string, newRules: NewRules): Promise<number> => {
    const run = beginRun(
      await library.country(where),
      aiStory(where),
      await library.effects(),
      TAXONOMY,
      undefined,
      { newRules },
    );
    let [turns, before, moved] = [0, 0, 0];
    for (let month = 1; month <= 216; month++) {
      run.step(month);
      const gap = run.moneyTold().outputGap;
      const move = gap - before;
      turns += Number(Math.abs(move) > 0.005 && move * moved < 0);
      [before, moved] = [gap, move];
    }
    return turns;
  };
  it('R14 the gap that a bank sees doesn’t turn round from month to month', async () => {
    for (const rules of HIRING) {
      for (const where of ['BRA', 'MEX', 'USA', 'THA']) {
        expect(await turnsIn(where, rules), `${where}, the rate ${rules.rate}`).toBeLessThan(6);
      }
    }
  });
  // F38: without the hiring rule nobody hires the idle whom the bank counts, so it sees all of them or none.
  it.fails('R14 the same where nobody hires them, in Brazil', async () => {
    expect(await turnsIn('BRA', NEW_RULES[0]!)).toBeLessThan(6);
  });
  it('R14 so the engine refuses to count them without the rule for hiring', async () => {
    await expect(turnsIn('BRA', { ...NEW_RULES[0], bankCounts: 'all idle' })).rejects.toThrow(
      'turn on `hiring`',
    );
    await expect(turnsIn('BRA', { ...HIRING[0], bankCounts: 'all idle' })).resolves.toBeLessThan(6);
  });

  const LEARNED = { ...NEW_RULES[0], rate: 'is learned' } as const;
  // Theory: a slump that is over leaves the bank nothing to do (R8). It holds back what its own low rate asks for too much, so the help
  // goes. A bank that sees only what is made finds a place to rest at any rate (F31).
  it.each([
    ...[...NEW_RULES, LEARNED].map(rules => ({ ...rules, hiring: undefined })),
    ...[...NEW_RULES, LEARNED].map(rules => ({
      ...rules,
      hiring: 'where customers wait' as const,
    })),
  ])(
    'R8 a slump that is over leaves no lower rate, the rate $rate, hiring $hiring',
    async newRules => {
      const effects = await library.effects();
      for (const where of ['USA', 'BRA'] as const) {
        const country = await library.country(where);
        const rateOf = (cut: number): Float64Array => {
          let month = 0;
          const run = beginRun(
            country,
            emptyScenario(where, 2027, 2037),
            effects,
            TAXONOMY,
            undefined,
            {
              alone: true,
              newRules,
              get stateCut() {
                return month <= 12 ? cut : 0;
              },
            },
          );
          for (month = 1; month <= 132; month++) {
            run.step(month);
          }
          return run.finish().money!.policyRate!.values;
        };
        const [cut, usual] = [rateOf(0.01), rateOf(0)];
        const away = Array.from(cut, (value, m) => value - usual[m]!);
        const most = Math.max(...away.map(Math.abs));
        expect(most, `${where}: the bank answers`).toBeGreaterThan(0.001);
        expect(Math.abs(away[120]!), `${where}: ${away[120]} left of ${most}`).toBeLessThan(
          most / 5,
        );
      }
    },
  );

  /** Mexico, where 5% of jobs and their output are lost in each of ten years, with a state that answers. */
  const mexico = (state: NonNullable<NewRules['state']>, newRules: NewRules): Promise<Run> => {
    const quiet = emptyScenario('MEX', 2027, 2046);
    const groups = byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 10 ? 0.05 : 0)),
    }));
    return runOf({ ...quiet, outputKept: 0, groups }, undefined, { ...newRules, state });
  };
  const answering = NEW_RULES.flatMap(rules => [
    { name: `${rules.rate}, soon`, rules, state: 'soon' as const },
    { name: `${rules.rate}, late`, rules, state: 'late' as const },
  ]);

  // Theory: a state that closes its books or says that it can't pays no interest without end that others spend. Without an answer this run
  // broke off after 19 years (F35).
  it.each(answering)(
    'Mexico ends its run when half of all is lost for good, and says when its state can’t pay: $name',
    async ({ rules, state }) => {
      const run = await mexico(state, rules);
      const { values } = run.metrics.consumption;
      expect(values.findIndex(value => !Number.isFinite(value))).toBe(-1);
      // Where the books don't close it says from when. Once missing goods have a price they may.
      const { cannotPayFrom } = run.state!;
      expect(cannotPayFrom === undefined || (cannotPayFrom > 0 && cannotPayFrom <= 240)).toBe(true);
    },
  );

  // Theory: where half of all goods are missing for good, prices rise until people ask for no more than there is. So once no more is lost,
  // after ten years, the bank has no reason to raise its rate from year to year. Here too little of everything has no price yet, so only the
  // rate is left, and it hardly moves what people ask for (F35, second half): from 28% after ten years to 90% in the last month in which the
  // state can pay, from 34 to 96% and from 33 to 47%. Later months are no result. With a rate that stays and a late answer the state can
  // pay up to the end of year ten and no longer, so that case says nothing here. When prices follow what is missing, `.fails` goes.
  it.fails.each(answering.filter(({ name }) => name !== 'stays, late'))(
    'Mexico’s rate comes to rest once no more is lost: $name',
    async one => {
      const { money, state } = await mexico(one.state, one.rules);
      const { values } = money!.policyRate!;
      const last = (state?.cannotPayFrom ?? values.length) - 1;
      expect(values[last]).toBeLessThanOrEqual(values[120]!);
    },
  );
});

async function takesNoneBack(newRules?: NewRules): Promise<void> {
  const effects = await library.effects();
  const of = (id: string): number => effects.find(effect => effect.id === id)!.default;
  const needs = 1 / (-of('rate_on_gdp') * 100);
  /**
   * By country, the months in which it has to hold: a small shock alone leaves few of them where new machines close the gap. And lost
   * jobs alone leave few in Brazil, whose bank has 14 points to cut, so the state also buys less for good, by the same shares of GDP.
   */
  const seen = { USA: 0, JPN: 0, BRA: 0 };
  const cases = (['USA', 'JPN', 'BRA'] as const).flatMap(where =>
    (['jobs', 'the state buys'] as const).flatMap(less =>
      [0.02, 0.04, 0.06].map(lost => ({ where, less, lost })),
    ),
  );
  for (const { where, less, lost } of cases) {
    const quiet = emptyScenario(where, 2027, 2046);
    const shock = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 8 ? lost : 0));
    const scenario = {
      ...quiet,
      outputKept: 1,
      groups: byGroup(id => ({ ...quiet.groups[id], lost: shock })),
    };
    const { money, metrics } =
      less === 'jobs'
        ? await runOf(scenario, undefined, newRules)
        : simulate(await library.country(where), quiet, effects, TAXONOMY, undefined, undefined, {
            stateCut: lost,
            ...(newRules && { newRules }),
          });
    const help = money!.policyRate!.causes.find(({ id }) => id === 'sales')!.values;
    const { gdp, capacity, unemploymentRate: out } = metrics;
    const part = (id: string, m: number): number =>
      capacity.causes.find(cause => cause.id === id)?.values[m] ?? 0;
    const machines = gdp.causes.find(({ id }) => id === 'machines')!.values;
    /**
     * What is made less what people could make in normal times, over GDP at the start. What is paid abroad for machines lowers GDP too,
     * but leaves no goods unmade.
     */
    const unmade = (m: number): number =>
      (gdp.values[m]! -
        gdp.baseline -
        machines[m]! -
        part('lost', m) -
        part('created', m) -
        part('worry', m)) /
      gdp.baseline;
    const people = (m: number): number => -(out.values[m]! - out.baseline) / (1 - out.baseline);
    const months = Array.from({ length: help.length - 13 }, (_, k) => k + 13);
    // Well beyond what the bank is unsure of, so that it looks at people in full.
    const idle = months.filter(m =>
      [m, m - 1].every(k => unmade(k) < -2 * of('bank_gap_unsure') && people(k) < 0),
    );
    seen[where] += idle.length;
    const back = idle.filter(
      m => help[m - 1]! > people(m) * needs + 1e-9 && help[m]! > help[m - 1]! + 1e-9,
    );
    const first = back[0] ?? 0;
    expect(
      back.length,
      `${where}, ${less} ${lost} less: takes back help in ${back.length} of ${idle.length} months, first in month ${first}: ${help[first - 1]} -> ${help[first]}, people ${people(first)}, unmade ${unmade(first)}`,
    ).toBe(0);
  }
  for (const [where, months] of Object.entries(seen)) {
    expect(months, `${where}: the cases have such months`).toBeGreaterThan(24);
  }
}
