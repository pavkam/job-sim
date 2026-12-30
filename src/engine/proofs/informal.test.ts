/**
 * Informal work: it takes in at most its share of those who lost their place, it has no cliff, and it loses nobody.
 * Equations and their marks: docs/model/equations.md, section "Informal work".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  type Country,
  type Fact,
  type FactKey,
  type Run,
  type Scenario,
} from '../../contract';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Brazil's share of informal work when informal_absorption_share was measured, 2014 (docs/model/work.md). */
const BRAZIL_SHARE = 0.407;

/** The part of those who lost their place that informal work may take in, from the page, not from the code. */
async function absorbed(country: Country): Promise<number> {
  const brazil = (await library.effects()).find(
    effect => effect.id === 'informal_absorption_share',
  )!.default;
  return Math.min(0.99, (brazil * (factOf(country, 'informal_share')?.value ?? 0)) / BRAZIL_SHARE);
}

/** Those who lost their place by month m: to the shock, and to lower sales where those are net losses. */
const lostBy = (run: Run, m: number): number =>
  run.metrics.jobsLostShock.values[m]! + Math.max(0, run.metrics.jobsLostKnockOn.values[m]!);

/** Every group loses share a year for years, from 2027, in a run of 8 years. */
const steady = (where: string, share: number, years = 3): Scenario => {
  const quiet = emptyScenario(where, 2027, 2034);
  return {
    ...quiet,
    groups: byGroup(() => ({
      lost: quiet.groups.farming.lost.map((_, k) => (k < years ? share : 0)),
      created: quiet.groups.farming.created.map(() => 0),
      pay: quiet.groups.farming.pay.map(() => 1),
    })),
  };
};

/** The country with another informal share. */
const withShare = (country: Country, share: number): Country => {
  const facts: Record<FactKey, Fact> = { ...country.facts };
  const own = facts.informal_share;
  facts.informal_share = { ...(own ?? { year: 2025, quality: 'estimated' }), value: share };
  return { ...country, facts };
};

describe('informal work', () => {
  const cases: { one: Case; run: Run; a: number }[] = [];
  beforeAll(async () => {
    for (const one of await drawCases(24, 1701)) {
      const run = await runOf(one.scenario);
      cases.push({ one, run, a: await absorbed(await library.country(one.scenario.where)) });
    }
  }, 60_000);

  // Theory: of those who lost their place, informal work takes in at most the part a that Brazil's evidence allows, scaled by
  // the country's informal share: I_m <= a (L_m + max(0, K_m)), with L the jobs lost to the shock and K those lost to lower
  // sales (I1).
  it('I1 never takes in more than its part of those who lost their place', () => {
    for (const { one, run, a } of cases) {
      const m = run.informal.findIndex(
        (people, m) => !(people <= a * lostBy(run, m) + GROUP_IDS.length * (m + 1)),
      );
      expect(
        m,
        told(
          one,
          `month ${m}: ${run.informal[m]} in informal work, a = ${a}, lost ${lostBy(run, m)}`,
        ),
      ).toBe(-1);
    }
    expect(
      cases.filter(({ run }) => run.informal[run.months]! > 0).length,
      'some cases fall back on informal work',
    ).toBeGreaterThan(5);
  });

  // Theory: a has no threshold in the informal share, so a little more informal work in a country never makes a jump in
  // who falls back on it: over shares from 0 to 0.9 the steps are even, the largest at most three times the median (I2).
  it('I2 has no cliff: the share taken in moves evenly with the informal share', async () => {
    for (const where of ['CHL', 'MEX', 'ZAF']) {
      const country = await library.country(where);
      const shares = Array.from({ length: 19 }, (_, k) => k * 0.05);
      const ends: number[] = [];
      for (const share of shares) {
        const run = await runOf(steady(where, 0.03), withShare(country, share));
        ends.push(run.informal[run.months]! / Math.max(1, lostBy(run, run.months)));
      }
      const steps = ends.slice(1).map((value, k) => Math.abs(value - ends[k]!));
      const median = steps.toSorted((x, y) => x - y)[Math.floor(steps.length / 2)]!;
      const largest = Math.max(...steps);
      expect(ends.at(-1)!, `${where}: more informal work takes in more`).toBeGreaterThan(
        ends[1]! + 0.05,
      );
      expect(
        largest,
        `${where}: parts taken in ${ends.map(v => v.toFixed(4)).join(' ')}`,
      ).toBeLessThanOrEqual(3 * median + 1e-6);
    }
  }, 60_000);
});

/** The run with other strengths for some effects. */
async function runWith(
  scenario: Scenario,
  strengths: Readonly<Record<string, number>>,
): Promise<Run> {
  const effects = (await library.effects()).map(effect =>
    effect.id in strengths ? { ...effect, default: strengths[effect.id]! } : effect,
  );
  return simulate(await library.country(scenario.where), scenario, effects, TAXONOMY);
}

/** The first month in which anyone has fallen back on informal work. */
const firstInformal = (run: Run): number => run.informal.findIndex(people => people > 0);

describe('pay in informal work', () => {
  // Theory: someone who falls back earns (1 - p)(1 - g)/(1 - g s) of the usual pay, times crowding. In the first month with
  // anyone in informal work nothing else has reacted to g yet, so the labour income that g takes is
  // (1 - p) C X g (1 - s)/(1 - g s), with X their usual pay and C crowding, both the same for every g. Two gaps then take
  // labour income in the ratio g1 (1 - g2 s) / (g2 (1 - g1 s)), whatever p, C and X are (W9).
  it('W9 the gap of informal work is (1 - g)/(1 - g s) of the usual pay, and counts once', async () => {
    let tried = 0;
    for (const where of ['IND', 'MEX', 'BRA', 'ZAF', 'CHL']) {
      const s = factOf(await library.country(where), 'informal_share')?.value ?? 0;
      const scenario = steady(where, 0.03);
      const [none, small, large] = await Promise.all(
        [0, 0.15, 0.4].map(g => runWith(scenario, { informal_pay_gap: g })),
      );
      const m = firstInformal(none!);
      if (m < 0 || s <= 0 || s >= 1) {
        continue;
      }
      tried++;
      const taken = (run: Run) =>
        none!.metrics.labourIncome.values[m]! - run.metrics.labourIncome.values[m]!;
      const expected = (0.15 * (1 - 0.4 * s)) / (0.4 * (1 - 0.15 * s));
      expect(taken(large!), `${where}: a larger gap takes more`).toBeGreaterThan(0);
      expect(
        Math.abs(taken(small!) / taken(large!) - expected),
        `${where} month ${m}, s = ${s}: taken ${taken(small!)} and ${taken(large!)}, ratio expected ${expected}`,
      ).toBeLessThanOrEqual(0.01 * expected);
    }
    expect(tried, 'countries with informal work').toBeGreaterThanOrEqual(3);
  }, 60_000);

  // Theory: the gap g counts only for those who fell back. With nobody fallen back, pay is the same for every g, because the
  // usual pay W = s w_i + (1 - s) w_f already holds informal pay: no shock gives the same run for every g (W10).
  it('W10 without anyone fallen back the gap changes nothing', async () => {
    for (const where of ['IND', 'MEX']) {
      const quiet = emptyScenario(where, 2027, 2034);
      const [a, b] = await Promise.all([0, 0.4].map(g => runWith(quiet, { informal_pay_gap: g })));
      expect(a!.metrics.labourIncome.values, where).toEqual(b!.metrics.labourIncome.values);
      expect(a!.metrics.gdp.values, where).toEqual(b!.metrics.gdp.values);
      const shocked = steady(where, 0.03);
      const [c, d] = await Promise.all(
        [0, 0.4].map(g => runWith(shocked, { informal_pay_gap: g })),
      );
      const m = firstInformal(c!);
      expect(c!.metrics.labourIncome.values.slice(0, m), `${where} before month ${m}`).toEqual(
        d!.metrics.labourIncome.values.slice(0, m),
      );
    }
  }, 60_000);

  // Theory: a lost job costs p once. For given g, the income taken by p is the same share (1 - p) of everything those who fell
  // back would earn, so between two p the pay of those who fell back is in the ratio (1 - p1)/(1 - p2) (W11).
  it('W11 who falls back loses p once, on top of the gap', async () => {
    const where = 'MEX';
    const scenario = steady(where, 0.03);
    const runs = await Promise.all(
      [
        [0, 0],
        [0, 0.3],
        [0.2, 0],
        [0.2, 0.3],
      ].map(([p, g]) => runWith(scenario, { lasting_pay_loss: p!, informal_pay_gap: g! })),
    );
    const m = firstInformal(runs[0]!);
    const at = (k: number) => runs[k]!.metrics.labourIncome.values[m]!;
    // g's part of labour income at p = 0 and at p = 0.2: the second is 0.8 of the first.
    const [gapAt0, gapAt2] = [at(0) - at(1), at(2) - at(3)];
    expect(gapAt0, 'the gap takes something').toBeGreaterThan(0);
    expect(
      Math.abs(gapAt2 / gapAt0 - 0.8),
      `month ${m}: ${gapAt0} and ${gapAt2}`,
    ).toBeLessThanOrEqual(0.01);
  }, 60_000);
});
