/**
 * What people earn in a year: the middle person at work, where the best paid tenth begins, and who lives below the poverty line.
 * Equations and their marks: docs/model/equations.md, section "What people earn".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  nodeIndex,
  type Run,
  type Scenario,
} from '../../contract';
import { openLibrary } from '../data/library';
import { explainRun } from '../explain';
import { partBelow, payAt, type Kind } from '../model/earnings';
import { beginRun, simulate } from '../model/run';
import type { Simulation } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { apart, byGroup, openProofs, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const load = (path: string) =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown);
const { drawCases, places } = openProofs(load);
const library = openLibrary(load);

const ran = async (scenario: Scenario): Promise<{ run: Run; simulation: Simulation }> => {
  const [country, effects] = await Promise.all([
    library.country(scenario.where),
    library.effects(),
  ]);
  const simulation = beginRun(country, scenario, effects, TAXONOMY);
  const months = (scenario.to - scenario.from + 1) * 12;
  for (let m = 1; m <= months; m++) {
    simulation.step(m);
  }
  const run = simulation.finish();
  return { run: { ...run, earn: simulation.earn(run) }, simulation };
};
const countOf = (kinds: readonly Kind[]): number =>
  kinds.reduce((sum, { count }) => sum + count, 0);
const paidOf = (kinds: readonly Kind[]): number =>
  kinds.reduce((sum, { count, pay }) => sum + count * pay, 0);

describe('the curve of pay', () => {
  // Theory: ln x is normal with mean ln mu - s^2/2 and spread s, so the mean of x is mu whatever s is. For one kind of people the
  // middle one gets mu exp(-s^2/2) and the best paid tenth begins at mu exp(1.2815516 s - s^2/2) (Q1).
  it('Q1 meets the closed form for one kind of people, and its mean is the average pay', () => {
    for (const spread of [0.3, 0.67, 1.2]) {
      const one = [{ count: 7, pay: 50_000 }];
      expect(apart(payAt(one, spread, 0.5), 50_000 * Math.exp(-(spread ** 2) / 2))).toBeLessThan(
        1e-6,
      );
      expect(
        apart(payAt(one, spread, 0.9), 50_000 * Math.exp(1.2815515655 * spread - spread ** 2 / 2)),
      ).toBeLessThan(1e-6);
    }
    // The mean of a mixture is the area above its curve: the integral of 1 - F(x) over all pay.
    const mixed = [
      { count: 3, pay: 20_000 },
      { count: 5, pay: 60_000 },
      { count: 1, pay: 200_000 },
    ];
    const step = 50;
    let area = 0;
    for (let x = step / 2; x < 6_000_000; x += step) {
      area += (1 - partBelow(mixed, 0.6, x)) * step;
    }
    expect(apart(area, paidOf(mixed) / countOf(mixed))).toBeLessThan(1e-4);
    // And a search from anywhere ends at the same pay.
    expect(apart(payAt(mixed, 0.6, 0.5, 900), payAt(mixed, 0.6, 0.5, 9_000_000))).toBeLessThan(
      1e-9,
    );
  });
});

describe('what people earn in a run', () => {
  // Theory: the spread only shares out what the labour market pays. So the kinds of people add up to everyone at work and to
  // their pay, in every month, with crowding, informal work, state jobs and shorter hours alike (Q2).
  it('Q2, Q5 the kinds add up to all at work and to the average pay, and nobody is counted twice', async () => {
    let informal = 0;
    let out = 0;
    for (const one of await drawCases(24, 4101)) {
      const { run, simulation } = await ran(one.scenario);
      const { averagePay } = run.metrics;
      const died = run.people[nodeIndex('diedEarly')]!;
      const isWork = (node: number): boolean => node < GROUP_IDS.length;
      const halves = run.flows.filter(({ from, to }) => isWork(from) !== isWork(to)).length / 2;
      for (let m = 0; m <= run.months; m++) {
        const kinds = simulation.earnKinds(run, m);
        const working = GROUP_IDS.reduce((sum, _, g) => sum + run.people[g]![m]!, 0);
        const at = told(one, `month ${m}`);
        // The run shows whole people, the kinds hold parts of them. Each route is off by half a person at most (ledger.ts).
        expect(Math.abs(countOf(kinds.working) - working), at).toBeLessThanOrEqual(halves);
        expect(
          apart(paidOf(kinds.working) / countOf(kinds.working), averagePay.values[m]!),
          at,
        ).toBeLessThan(1e-9);
        // Everyone at work at the start is still in one place, or died. Who found work since comes on top, at most all of them.
        const all = countOf(kinds.working) + countOf(kinds.out);
        const alive = atWorkBefore(run) - died[m]!;
        expect(all, at).toBeGreaterThan(alive - 20);
        expect(all, at).toBeLessThan(run.total - died[m]! + 20);
        out += countOf(kinds.out) > 0 ? 1 : 0;
      }
      informal += run.informal.some(count => count > 0) ? 1 : 0;
    }
    expect(informal, 'some cases have people in informal work').toBeGreaterThan(5);
    expect(out, 'some months have people out of work').toBeGreaterThan(100);
  });

  // Theory: at the start the published figures stand, and without a shock nothing moves (Q3). Half the people earn less than the
  // middle one, so the best paid tenth begins above it, and the line, which keeps what it buys, never moves (Q4).
  it('Q3, Q4 begins at the published figures, stays there without a shock, and the line never moves', async () => {
    const wrong: string[] = [];
    let shown = 0;
    let poor = 0;
    const effects = await library.effects();
    for (const iso3 of await places()) {
      const country = await library.country(iso3);
      if (country.cannotRun) {
        continue;
      }
      const { earn, metrics } = simulate(
        country,
        emptyScenario(iso3, 2027, 2027),
        effects,
        TAXONOMY,
      );
      if (earn === undefined) {
        continue;
      }
      shown++;
      const { medianPay, topTenthPay, povertyLine, belowPovertyLine } = earn;
      const fact = (id: 'pay_median' | 'pay_top_tenth_from' | 'below_poverty_line'): number =>
        factOf(country, id)!.value;
      const average = metrics.averagePay.baseline;
      const still = [medianPay, topTenthPay, povertyLine, belowPovertyLine].every(
        series => series?.values.every(value => apart(value, series.baseline, 1e-9) < 1e-9) ?? true,
      );
      const begins =
        apart(medianPay.baseline, fact('pay_median') * average) < 1e-9 &&
        apart(topTenthPay.baseline, fact('pay_top_tenth_from') * average) < 1e-9 &&
        (belowPovertyLine === undefined ||
          belowPovertyLine.baseline === fact('below_poverty_line'));
      if (
        !still ||
        !begins ||
        topTenthPay.baseline <= medianPay.baseline ||
        povertyLine.baseline <= 0
      ) {
        wrong.push(iso3);
      }
      poor += belowPovertyLine === undefined ? 0 : 1;
    }
    expect(wrong).toEqual([]);
    expect(shown).toBeGreaterThan(150);
    expect(poor, 'countries whose start the model comes near by itself').toBeGreaterThan(70);
  });

  // Theory: who loses a job gets less than before, and more people looking for work hold down the pay of the others. So twice the
  // losses never leave fewer people below a line that stands still (Q6).
  it('Q6 twice the losses never leave fewer people below the line', async () => {
    const effects = await library.effects();
    for (const where of ['USA', 'DEU', 'ESP', 'BRA', 'IND', 'POL']) {
      const country = await library.country(where);
      const poorAfter = (lost: number) => {
        const quiet = emptyScenario(where, 2027, 2032);
        const groups = byGroup(id => ({
          ...quiet.groups[id],
          lost: quiet.groups[id].lost.map(() => lost),
        }));
        return simulate(country, { ...quiet, groups }, effects, TAXONOMY).earn!.belowPovertyLine!
          .values;
      };
      const [once, twice] = [poorAfter(0.02), poorAfter(0.04)];
      expect(once.at(-1), where).toBeGreaterThan(once[0]!);
      const fewer = twice.findIndex((value, m) => value < once[m]! - 1e-9);
      expect(
        fewer,
        `${where}, month ${fewer}: ${twice[fewer]} after twice the losses, ${once[fewer]} after once`,
      ).toBe(-1);
    }
  });
});

describe('the (i) of what people earn', () => {
  it('names the number, the facts behind it and its limits', async () => {
    const [country, effects, records, sources] = await Promise.all([
      library.country('USA'),
      library.effects(),
      library.records('USA'),
      library.sources(),
    ]);
    const { run } = await ran(emptyScenario('USA', 2027, 2028));
    for (const id of ['medianPay', 'topTenthPay', 'povertyLine', 'belowPovertyLine'] as const) {
      const told = explainRun(
        country,
        run,
        { kind: 'simulated', scenario: run.scenario, month: 24, figure: { of: 'earn', id } },
        effects,
        { records, library: sources },
      );
      expect(told.value, id).toBe(run.earn![id]!.values[24]);
      expect(told.facts.length, id).toBeGreaterThan(3);
      expect(
        told.facts.every(({ source }) => source !== undefined),
        id,
      ).toBe(true);
      expect(told.limits.length, id).toBeGreaterThan(100);
    }
  });
});

/** Everyone at work at the start. */
function atWorkBefore(run: Run): number {
  return run.metrics.employed.baseline;
}
