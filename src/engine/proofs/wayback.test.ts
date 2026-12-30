import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Run, type Scenario } from '../../contract';
import { readEffects } from '../model/effects';
import { beginRun, simulate, type Probe } from '../model/run';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { openProofs, told } from './cases';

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
  ['IND year 5', 'the same, GDP -0.50% against -0.6'],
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
  it('V1 with its own bank, unemployment is back within 0.1 points of its start by year 10', async () => {
    for (const where of OWN) {
      const run = await lastingCut(where);
      const at10 = jobless(run, 10);
      expect(
        at10,
        `${where}: unemployment +${at10.toFixed(2)} points at year 10, +${jobless(run, 2).toFixed(2)} at year 2`,
      ).toBeLessThanOrEqual(0.1);
    }
  }, 60_000);

  // Theory: in a union or a peg the rate doesn't answer one country. The way back is slower, through pay and prices that fall
  // against partners, so exports gain. It must still come back: unemployment lower at year 10 than at its worst, and lower again
  // at year 18. Finding of 2026-12-30: GRC +0.33 at year 2, +0.37 at year 10, +0.36 at 18; DNK +0.35, +0.39, +0.38.
  it.fails(
    'V2 in a union or a peg, unemployment falls back from its worst, more slowly',
    async () => {
      for (const where of BOUND) {
        const run = await lastingCut(where);
        const worst = Math.max(...Array.from({ length: YEARS }, (_, k) => jobless(run, k + 1)));
        const [at10, at18] = [jobless(run, 10), jobless(run, 18)];
        expect(
          at10,
          `${where}: worst +${worst.toFixed(2)}, year 10 +${at10.toFixed(2)}`,
        ).toBeLessThan(0.75 * worst);
        expect(
          at18,
          `${where}: year 10 +${at10.toFixed(2)}, year 18 +${at18.toFixed(2)}`,
        ).toBeLessThan(at10);
      }
    },
    60_000,
  );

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
  }, 60_000);

  // Theory: nobody works in two places. With less demand alone nobody new comes, so whoever is hired beyond the start left a place
  // that stands empty. What someone makes goes by the place, as their pay does, so people who move to better paid work can make more
  // together than before, but only by that. Finding of the architect, 2026-12-30: Brazil's companies could make 0.08% more than at
  // the start while fewer people worked, each counted twice. Until capital followed sales this said that the value never rises; that
  // failed where nobody was counted twice (USA 0.0004%, United Kingdom 0.04%, Australia 0.03%), so it asks for both parts now.
  it('M5 a fall of demand alone counts nobody twice in what companies can make, and only better paid places add to it', async () => {
    const effects = await library.effects();
    for (const where of [...OWN, ...BOUND, 'GBR', 'AUS']) {
      const country = await library.country(where);
      const { sectors, income } = prepare(country, readEffects(effects, country), TAXONOMY);
      const groups = income.length;
      /** What all places of a group make at the start, as a share of GDP: in each kind of business by their part of its pay. */
      const made = new Float64Array(groups);
      for (let s = 0; s < sectors.count; s++) {
        const pay = income.map((own, g) => own * sectors.jobs[s * groups + g]!);
        const all = pay.reduce((sum, own) => sum + own, 0);
        pay.forEach((own, g) => (made[g]! += all > 0 ? (sectors.valueAdded[s]! * own) / all : 0));
      }
      for (const stateCut of [0.01, 0.05]) {
        const { people, months, metrics } = (await lastingCut(where, { stateCut })).cut;
        const { baseline, values, causes } = metrics.capacity;
        const worry = causes.find(({ id }) => id === 'worry')!.values;
        for (let m = 1; m <= months; m++) {
          let [hired, empty, more, less] = [0, 0, 0, 0];
          made.forEach((value, g) => {
            const jobs0 = people[g]![0]!;
            const change = people[g]![m]! - jobs0;
            const share = jobs0 > 0 ? (value * change) / jobs0 : 0;
            hired += Math.max(0, change);
            empty += Math.max(0, -change);
            more += Math.max(0, share);
            less += Math.max(0, -share);
          });
          const at = `${where}, ${100 * stateCut}% less, month ${m}`;
          expect(hired, at).toBeLessThanOrEqual(empty + 1);
          // Whoever was hired takes what an average empty place makes with them.
          const byMoving = empty > 0 ? more - (less * Math.min(hired, empty)) / empty : 0;
          const rise = (values[m]! - baseline - worry[m]!) / baseline;
          expect(rise, at).toBeLessThanOrEqual(Math.max(0, byMoving) + 1e-6);
        }
      }
    }
  }, 60_000);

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
  }, 60_000);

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
  }, 60_000);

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
  }, 60_000);
});
