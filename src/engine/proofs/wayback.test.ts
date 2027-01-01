import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Run, type Scenario } from '../../contract';
import { readEffects } from '../model/effects';
import { beginRun, simulate } from '../model/run';
import type { Probe } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Countries whose own bank has room, countries in a union, and a peg. */
const OWN = ['USA', 'IND', 'BRA'] as const;
const BOUND = ['DEU', 'ESP', 'GRC', 'DNK'] as const;
const YEARS = 18;

/**
 * Where the engine lies outside the studies' range, with the reason. The range stays as the studies give it and no number moves
 * for it (theory first): a miss is kept here so that it is seen, and the test fails when a miss comes or goes.
 */
const KNOWN_MISSES: readonly (readonly [string, string])[] = [
  // Since 1d2018d9 the bank cuts until the gap closes, and GDP is -0.50% against the least of the studies, -0.6. Jorda and Taylor
  // measured cuts that were not held for good, at 4 years, with banks that did not answer every cut in full.
  ['USA year 5', 'the bank closes the gap faster than in the cuts Jorda and Taylor measured'],
  // -0.58%. Since the state's own staff goes with what the state buys (F37), companies keep fewer people whom nobody pays for.
  [
    'BRA year 5',
    'the same, since the state no longer leaves half of its staff to the profits of companies',
  ],
];

/** Countries of every kind of money, and those that moved longest when all were run: NGA, BDI, COD, TZA, NPL. */
const REST = [
  ...['USA', 'JPN', 'IND', 'BRA', 'MDA', 'DEU', 'GRC', 'SAU', 'COM', 'BEN', 'ECU', 'SGP'],
  ...['NGA', 'BDI', 'COD', 'TZA', 'NPL'],
];

interface Lasting {
  readonly quiet: Run;
  readonly cut: Run;
  readonly gdp0: number;
}

async function lastingCut(where: string, probe: Probe = { stateCut: 0.01 }): Promise<Lasting> {
  const effects = await library.effects();
  const country = await library.country(where);
  const scenario = emptyScenario(where, 2027, 2027 + YEARS - 1);
  const quiet = simulate(country, scenario, effects, TAXONOMY);
  const cut = simulate(country, scenario, effects, TAXONOMY, undefined, undefined, probe);
  return { quiet, cut, gdp0: quiet.metrics.gdp.baseline };
}

/** Unemployment against the run without the cut, in points, at the end of a year. */
const jobless = ({ quiet, cut }: Lasting, year: number) =>
  100 *
  (cut.metrics.unemploymentRate.values[12 * year]! -
    quiet.metrics.unemploymentRate.values[12 * year]!);
/** GDP against the run without the cut, % of GDP at the start. */
const gdpGap = ({ quiet, cut, gdp0 }: Lasting, year: number) =>
  (100 * (cut.metrics.gdp.values[12 * year]! - quiet.metrics.gdp.values[12 * year]!)) / gdp0;

describe('the way back from a lasting fall of demand', () => {
  // Theory: a fall of demand alone takes no job from the economy's capacity. Where the central bank has room, its rate keeps
  // falling for as long as GDP stands below capacity, so unemployment returns to its start; a rule that leans on the gap only in
  // proportion leaves a lasting error. Finding F8 of 2026-12-30 (unemployment +0.26 points in the USA after 18 years) is closed
  // for these countries since the bank's normal follows a lasting gap (architect-2, 1d2018d9).
  const V1 =
    'V1 with its own bank, unemployment is back within 0.1 points of its start by year 10: %s';
  const isBack = async (where: string, probe?: Probe): Promise<void> => {
    const run = await lastingCut(where, probe);
    const at10 = jobless(run, 10);
    expect(
      at10,
      `${where}: unemployment +${at10.toFixed(2)} points at year 10, +${jobless(run, 2).toFixed(2)} at year 2`,
    ).toBeLessThanOrEqual(0.1);
  };
  it.each(['IND'])(V1, where => isBack(where));
  // F37: whom the state no longer pays has to find work in a company, and by today's rules a company with more customers hires for only half
  // of them. The United States stay 0.16 points above.
  it.fails.each(['USA', 'BRA'])(V1, where => isBack(where));
  it.each(OWN)(`${V1}, where companies hire for all who wait`, where =>
    isBack(where, {
      stateCut: 0.01,
      newRules: { ...NEW_RULES[0], rate: 'is learned', hiring: 'where customers wait' },
    }),
  );

  // Theory: in a union or a peg the rate doesn't answer one country. The way back is slower, through pay and prices that fall
  // against partners, so exports gain. Unemployment is lower at year 10 than at its worst, and no more than
  // 0.01 points higher at year 18, where the bank of the union sees too little of one member to help. Only a part
  // comes back: pay stays lower than abroad only while more people are out of work, by the wage curve.
  it('V2 in a union or a peg, unemployment falls back from its worst in part', async () => {
    for (const where of BOUND) {
      const run = await lastingCut(where);
      const worst = Math.max(...Array.from({ length: YEARS }, (_, k) => jobless(run, k + 1)));
      const [at10, at18] = [jobless(run, 10), jobless(run, 18)];
      expect(
        at10,
        `${where}: worst +${worst.toFixed(2)}, year 10 +${at10.toFixed(2)}`,
      ).toBeLessThan(worst);
      expect(
        at18,
        `${where}: year 10 +${at10.toFixed(2)}, year 18 +${at18.toFixed(2)}`,
      ).toBeLessThan(at10 + 0.01);
    }
  }, 60_000);

  // Test against the evidence, held apart from every number that sets the model (theory first, 2026-12-30). Per 1% of GDP cut
  // for good: Jorda and Taylor (FRBSF WP 2013-25, Tables 9-10) the least, -0.4 after 2 years, -0.6 after 4; Fatas and Summers
  // (2017, Tables 6-8) the most, about -1.8 after 2, -2.1 after 5, -3.7 after 11; theory 0 after 10 years.
  it('V3 GDP after 2, 5 and 10 years lies between Jorda-Taylor and Fatas-Summers, but for the misses we know', async () => {
    const range: Record<number, readonly [number, number]> = {
      2: [-1.8, -0.4],
      5: [-2.1, -0.6],
      10: [-3.7, 0],
    };
    const misses: string[] = [];
    for (const where of [...OWN, ...BOUND]) {
      const run = await lastingCut(where);
      for (const [year, [low, high]] of Object.entries(range)) {
        const gap = gdpGap(run, Number(year));
        if (gap < low || gap > high) {
          misses.push(`${where} year ${year}`);
        }
      }
    }
    expect(misses).toEqual(KNOWN_MISSES.map(([at]) => at));
  });

  // Theory: nobody works in two places. With less demand alone nobody new comes, so whoever is hired beyond the start left a place
  // that stands empty. What someone makes goes by the place, as their pay does, so people who move to better paid work can make more
  // together than before, but only by that. Finding of the architect, 2026-12-30: Brazil's companies could make 0.08% more than at
  // the start while fewer people worked, each counted twice. Until capital followed sales this said that the value never rises; that
  // failed where nobody was counted twice (USA 0.0004%, United Kingdom 0.04%, Australia 0.03%), so it asks for both parts now.
  it('M5 a fall of demand alone counts nobody twice in what companies can make, and only better paid places add to it', async () => {
    const effects = await library.effects();
    for (const where of [...OWN, ...BOUND, 'GBR', 'AUS']) {
      const country = await library.country(where);
      const {
        sectors,
        income,
        jobs: groupJobs,
      } = prepare(country, readEffects(effects, country), TAXONOMY);
      const groups = income.length;
      /** What all places of a group make at the start, as a share of GDP: in each kind of business by their part of its pay. */
      const made = new Float64Array(groups);
      for (let s = 0; s < sectors.count; s++) {
        const pay = income.map(
          (_, g) => sectors.pay[s * groups + g]! * sectors.jobs[s * groups + g]!,
        );
        const all = pay.reduce((sum, own) => sum + own, 0);
        pay.forEach((own, g) => (made[g]! += all > 0 ? (sectors.valueAdded[s]! * own) / all : 0));
      }
      const least = Math.min(
        ...Array.from(made, (value, g) => value / groupJobs[g]!).filter(Boolean),
      );
      for (const stateCut of [0.01, 0.05]) {
        const { people, months, metrics } = (await lastingCut(where, { stateCut })).cut;
        const { baseline, values, causes } = metrics.capacity;
        const worry = causes.find(({ id }) => id === 'worry')!.values;
        const cheaper = metrics.employed.causes.find(({ id }) => id === 'cheaper')!.values;
        for (let m = 1; m <= months; m++) {
          let [hired, empty, less] = [0, 0, 0];
          const moves = Array.from(made, (value, g) => {
            const jobs0 = people[g]![0]!;
            return { change: people[g]![m]! - jobs0, place: jobs0 > 0 ? value / jobs0 : 0 };
          });
          for (const { change, place } of moves) {
            hired += Math.max(0, change);
            empty += Math.max(0, -change);
            less += Math.max(0, -change) * place;
          }
          const at = `${where}, ${100 * stateCut}% less, month ${m}`;
          expect(hired, at).toBeLessThanOrEqual(empty + 1);
          // Each person hired adds at most what the place makes above an average empty one. Those hired because pay fell add nothing.
          // They stand in some of the empty places without filling them with customers, so the people of a group hide those places.
          // Nobody can see which, so they count as the places that make the least.
          const hidden = Math.max(0, cheaper[m]!);
          const emptyPlace = empty + hidden > 0 ? (less + hidden * least) / (empty + hidden) : 0;
          const byMoving = moves.reduce(
            (sum, { change, place }) => sum + Math.max(0, change) * Math.max(0, place - emptyPlace),
            0,
          );
          const rise = (values[m]! - baseline - worry[m]!) / baseline;
          expect(rise, at).toBeLessThanOrEqual(byMoving + 1e-6);
        }
      }
    }
  });

  // Theory: the way back closes only the gap of demand. Jobs that machines took stay taken: with the way back off and on the jobs
  // lost to the shock are the same within 10%, and the way back never adds unemployment.
  it('V4 an AI shock keeps the jobs that machines took, with the way back on or off', async () => {
    const effects = await library.effects();
    for (const { one } of (await drawCases(6, 3101)).map(one => ({ one }))) {
      const country: Country = await library.country(one.scenario.where);
      const scenario: Scenario = one.scenario;
      const on = simulate(country, scenario, effects, TAXONOMY);
      const off = simulate(country, scenario, effects, TAXONOMY, undefined, undefined, {
        wayBack: false,
      });
      const [lostOn, lostOff] = [on.metrics.jobsLostShock.values, off.metrics.jobsLostShock.values];
      for (let m = 1; m < lostOn.length; m++) {
        expect(
          Math.abs(lostOn[m]! - lostOff[m]!),
          told(one, `month ${m}: lost ${lostOn[m]} against ${lostOff[m]}`),
        ).toBeLessThanOrEqual(0.1 * Math.abs(lostOff[m]!) + 1);
        expect(on.metrics.unemploymentRate.values[m]!, told(one, `month ${m}`)).toBeLessThanOrEqual(
          off.metrics.unemploymentRate.values[m]! + 1e-9,
        );
      }
    }
  });

  // Theory: without a shock the way back has no gap to close, so it moves nothing.
  it('V5 without a shock nothing moves, with the way back on or off', async () => {
    const effects = await library.effects();
    for (const where of [...OWN, ...BOUND]) {
      const country = await library.country(where);
      const scenario = emptyScenario(where, 2027, 2027 + YEARS - 1);
      const [on, off] = [
        simulate(country, scenario, effects, TAXONOMY),
        simulate(country, scenario, effects, TAXONOMY, undefined, undefined, { wayBack: false }),
      ];
      const moved = Object.keys(on.metrics).filter(id =>
        on.metrics[id as keyof Run['metrics']].values.some(
          (v, m) => v !== off.metrics[id as keyof Run['metrics']].values[m],
        ),
      );
      expect(moved, where).toEqual([]);
    }
  });

  // Theory: a fall of demand that ends leaves nothing behind it but what capacity lost; unemployment returns to its start and GDP
  // doesn't swing above the run without the fall by more than a small part of the loss. Exports fall by 1% of GDP for 3 years.
  it('V6 a fall of demand that ends leaves no lasting unemployment and no large overshoot', async () => {
    const effects = await library.effects();
    for (const where of [...OWN, ...BOUND]) {
      const country = await library.country(where);
      const scenario = emptyScenario(where, 2027, 2027 + YEARS - 1);
      const quiet = simulate(country, scenario, effects, TAXONOMY);
      const share =
        (0.01 * quiet.metrics.gdp.baseline) /
        beginRun(country, scenario, effects, TAXONOMY).exports;
      const lost = new Float64Array(quiet.months + 1).map((_, m) =>
        m >= 1 && m <= 36 ? share : 0,
      );
      const run = simulate(country, scenario, effects, TAXONOMY, { exportsLost: lost });
      const pair: Lasting = { quiet, cut: run, gdp0: quiet.metrics.gdp.baseline };
      const worst = Math.min(...Array.from({ length: 3 }, (_, k) => gdpGap(pair, k + 1)));
      const above = Math.max(...Array.from({ length: YEARS - 3 }, (_, k) => gdpGap(pair, k + 4)));
      expect(jobless(pair, 10), `${where}: unemployment at year 10`).toBeLessThanOrEqual(0.05);
      expect(
        above,
        `${where}: GDP ${above.toFixed(2)}% above after the end, worst ${worst.toFixed(2)}%`,
      ).toBeLessThanOrEqual(0.2 * -worst);
    }
  });

  // Unlimited borrowing couples the stock of state debt back to spending through
  // interest. Use the same price and labour rules on both sides to isolate it.
  it.each(['CRI', 'MEX', 'ISL', 'BRA', 'HUN', 'ISR'])(
    '%s after temporary losses a fiscal response damps the interest received by households',
    async where => {
      const country = await library.country(where);
      const effects = await library.effects();
      const quiet = emptyScenario(where, 2027, 2086);
      const groups = byGroup(id => ({
        ...quiet.groups[id],
        lost: quiet.groups[id].lost.map((_, y) => (y < 2 ? 0.02 : 0)),
      }));
      const money = {
        rate: 'is learned',
        bankCounts: 'all idle, though nobody hires them',
        trust: 'stated aim',
      } as const;
      const change = (run: Run) => {
        const received = run.metrics.consumption.causes.find(c => c.id === 'interest')!;
        return Math.abs(received.values[720]! - received.values[600]!) / run.metrics.gdp.baseline;
      };
      for (const outputKept of [0, 1]) {
        const story = { ...quiet, groups, outputKept };
        const balance = simulate(country, story, effects, TAXONOMY, undefined, undefined, {
          newRules: { ...money, state: 'late', debtFalls: 'interest counts' },
        });
        expect(balance.metrics.debtOwed.values.every(Number.isFinite)).toBe(true);
        const passive = () =>
          simulate(country, story, effects, TAXONOMY, undefined, undefined, { newRules: money });
        // An open-ended rise of interest can exceed the numeric range. The stop
        // must report the affected country, month and account, never pass NaN on.
        let control: Run;
        try {
          control = passive();
        } catch (e) {
          expect(e).toBeInstanceOf(RangeError);
          expect(String(e)).toMatch(
            new RegExp(where + ' cannot calculate [a-zA-Z]+ in month [0-9]+'),
          );
          continue;
        }
        expect(Number.isFinite(change(control))).toBe(true);
        expect(change(balance)).toBeLessThan(change(control));
      }
    },
    30000,
  );

  // Theory: a loss that ends leaves an economy that comes to rest, whatever its money. Weak sales push prices down, and three things
  // could make that push itself on for ever: debts that weigh more and more, a rate that is dearer after inflation, and a pay that
  // falls behind. The first ends, because loans are repaid and new ones are made at the prices of the day; the others are felt once.
  // So 60 years after losses of two years GDP hardly moves any more, also where no bank answers and nobody abroad buys more: the
  // story happens everywhere. Every kind of money is here, with the countries that moved longest when all 180 were run.
  it('V7 after losses that end, every kind of country comes to rest', async () => {
    const effects = await library.effects();
    const moving: string[] = [];
    const kinds = new Set<string>();
    for (const where of REST) {
      const country = await library.country(where);
      const plain = emptyScenario(where, 2027, 2086);
      for (const outputKept of [0, 1]) {
        const groups = byGroup(id => ({
          ...plain.groups[id],
          lost: plain.groups[id].lost.map((_, year) => (year < 2 ? 0.02 : 0)),
        }));
        const run = simulate(country, { ...plain, groups, outputKept }, effects, TAXONOMY);
        const { values, baseline } = run.metrics.gdp;
        const at = (year: number) => (100 * values[12 * year]!) / baseline;
        kinds.add(run.money?.regime ?? 'none');
        if (Math.abs(at(60) - at(50)) > 0.05) {
          moving.push(
            `${where}, output kept ${outputKept}: ${at(40).toFixed(3)}, ${at(50).toFixed(3)}, ${at(60).toFixed(3)}`,
          );
        }
      }
    }
    // Japan: its rate starts near 0 and is soon at its floor, so nothing stops prices that fall a little each year, and after 30 years
    // its money rises too.
    expect(moving.map(one => one.split(':')[0])).toEqual(['JPN, output kept 1']);
    expect([...kinds].sort()).toEqual([
      'basket',
      'dollarised',
      'peg',
      'target',
      'union',
      'unknown',
    ]);
  });
});
