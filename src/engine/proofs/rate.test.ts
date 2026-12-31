/**
 * The central bank's rule: what must hold for the rate and prices whatever the effects say.
 * Equations and their marks: docs/model/equations.md, section "The central bank".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, yearCount, type Run } from '../../contract';
import type { NewRules } from '../model/simulation';
import { gapSeen } from '../model/gapSeen';
import { beginRun, simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs, told } from './cases';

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
const NOBODY_HIRES = { byHired: 0, byLetGo: 0, hires: false, idleCanMakeIt: true };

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

  // Theory: where companies hire for customers who wait, more demand brings idle people work on both sides of sold out. So the gap is one
  // sum, and it closes by what is asked for more. A bank that sees it close five times as fast goes too far, whatever its rule (F34).
  it('R10 where companies hire, a dollar more asked for closes a dollar of the gap, sold out or not', () => {
    const sees = (goods: number, people: number, byHired = 0, byLetGo = 0, perPerson = 1) =>
      gapSeen({
        ...NOBODY_HIRES,
        hires: true,
        ...{ goods, people, byHired, byLetGo, perPerson },
        unsure: 0.01,
      });
    for (const idle of [0, 0.01, 0.03, 0.06]) {
      for (let goods = -0.06; goods < 0.08; goods += 0.001) {
        const where = `${goods} of goods, ${idle} idle`;
        expect(sees(goods + 0.001, -idle).gap - sees(goods, -idle).gap, where).toBeCloseTo(
          0.001,
          12,
        );
        // It holds back only where all who are idle together couldn't make it, as in R6.
        expect(sees(goods, -idle).short, where).toBeCloseTo(Math.max(0, goods - idle), 12);
        // Hiring for who waits moves nothing (R9). Nor does letting people go whose customers stay away: their goods are missing already.
        // One person makes as much as at the start, or more where machines do a part of the work or the doors are open anyway.
        for (const each of [1, 1 / 0.94, 1 / 0.6]) {
          const before = sees(goods, -idle, 0, 0, each).gap;
          const some = 0.004;
          const hired = sees(goods, some - idle, some * each, 0, each).gap;
          const letGo = sees(goods, -idle - some, 0, some * each, each).gap;
          expect(hired, `${where}, hired`).toBeCloseTo(before, 12);
          expect(letGo, `${where}, let go`).toBeCloseTo(before, 12);
        }
      }
    }
  });

  // Theory: a slump that is over leaves the bank nothing to do (R8). It holds back what its own low rate asks for too much, so the help
  // goes. A bank that sees only what is made finds a place to rest at any rate (F31).
  it.each([
    ...NEW_RULES.map(rules => ({ ...rules, hiring: undefined })),
    ...NEW_RULES.map(rules => ({ ...rules, hiring: 'where customers wait' as const })),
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

  // Theory: nobody spends without end what a state pays without end. Where goods are short for good and the state never answers, the rate,
  // its interest and what holders of its debt spend drive each other until the run breaks off (F35). When the state answers, `.fails` goes.
  it.fails(
    'Mexico ends its run with 5% of jobs and their output lost in each of ten years',
    async () => {
      const quiet = emptyScenario('MEX', 2027, 2046);
      const { metrics } = await runOf(
        {
          ...quiet,
          outputKept: 0,
          groups: byGroup(id => ({
            ...quiet.groups[id],
            lost: quiet.groups[id].lost.map((_, year) => (year < 10 ? 0.05 : 0)),
          })),
        },
        undefined,
        NEW_RULES.find(({ rate }) => rate === 'stays'),
      );
      expect(metrics.consumption.values.findIndex(value => !Number.isFinite(value))).toBe(-1);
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
