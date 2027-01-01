import { expect, test } from 'vitest';
import { salesOf } from './tiers';
import { explainRun } from '../explain';
import {
  biggestCut,
  BUYER_NAMES,
  GROUP_IDS,
  causesAt,
  emptyScenario,
  yearCount,
  type Run,
} from '../../contract';
import { EXAMPLE_EFFECTS, exampleCountry, exampleRun } from '../example';

/** A tenth of all jobs over four years. */
const runs: readonly Run[] = ['USA', 'DEU', 'IND', 'ETH'].map(iso3 => {
  const quiet = emptyScenario(iso3, 2027, 2036);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 4 ? 0.025 : 0));
  const groups = Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }]));
  return exampleRun(exampleCountry(iso3), {
    ...quiet,
    groups: { ...quiet.groups, ...groups },
  });
});

const tiersOf = (run: Run) => run.sectors.flatMap(({ tiers }) => (tiers ? [tiers] : []));

test('who cuts, who moves to cheap places and the other buyers add up to what cheap and expensive places sell', () => {
  for (const run of runs) {
    expect(tiersOf(run)).toHaveLength(2);
    for (const series of tiersOf(run).flatMap(({ basic, higher }) => [basic, higher])) {
      for (let month = 0; month <= run.months; month += 6) {
        const sum = series.causes.reduce((all, { values }) => all + values[month]!, 0);
        expect(1 + sum).toBeCloseTo(series.values[month]!, 9);
      }
    }
  }
});

test('what leaves the expensive places arrives at the cheap ones, and other buyers cut both alike', () => {
  for (const run of runs) {
    for (const [k, { basic, higher }] of tiersOf(run).entries()) {
      const id = run.sectors.filter(({ tiers }) => tiers)[k]!.id;
      const cheap = EXAMPLE_EFFECTS.find(one => one.id === `tier_basic_share_${id}`)!.default;
      const of = (series: typeof basic, cause: string) =>
        series.causes.find(one => one.id === cause)!.values;
      for (let month = 0; month <= run.months; month += 6) {
        expect(of(basic, 'moved')[month]! * cheap).toBeCloseTo(
          -of(higher, 'moved')[month]! * (1 - cheap),
          9,
        );
        expect(of(basic, 'others')[month]!).toBeCloseTo(of(higher, 'others')[month]!, 9);
      }
    }
  }
});

test('in a slump expensive restaurants lose more than cheap ones, and the reasons name people and not only sums', () => {
  const [usa] = runs;
  const { basic, higher } = usa!.sectors.find(({ id }) => id === 'food_service')!.tiers!;
  expect(higher.values[usa!.months]!).toBeLessThan(basic.values[usa!.months]!);
  const names = causesAt(higher, usa!.months).map(({ name }) => name);
  expect(names).toContain('Buyers go to the cheap places instead');
  expect(names).toContain('Professionals spend less here');
});

test('delivered sales and all their causes agree in each industry and across the two price tiers', () => {
  let limited = 0;
  let error = 0;
  const constrained = exampleRun(exampleCountry('USA'), { ...runs[0]!.scenario, outputKept: 0 });
  for (const run of [...runs, constrained]) {
    for (const sector of run.sectors) {
      const orders = salesOf(run, sector.id)!;
      const share = EXAMPLE_EFFECTS.find(
        one => one.id === 'tier_basic_share_' + sector.id,
      )?.default;
      for (let m = 0; m <= run.months; m++) {
        const sum = orders.causes.reduce((total, row) => total + row.values[m]!, 1);
        error = Math.max(error, Math.abs(sum - sector.sales[m]!));
        if (sector.tiers && share !== undefined) {
          const { basic, higher } = sector.tiers;
          const together = basic.values[m]! * share + higher.values[m]! * (1 - share);
          error = Math.max(error, Math.abs(together - sector.sales[m]!));
          if (run.customers!.orders[run.sectors.indexOf(sector)]![m]! > sector.sales[m]! + 1e-8) {
            limited++;
          }
        }
      }
    }
  }
  expect(error).toBeLessThan(1e-10);
  expect(limited).toBeGreaterThan(0);
});

test('the explanation of sales and employment names the group that cut the most at those businesses', () => {
  const run = runs[0]!;
  const country = exampleCountry('USA');
  const month = run.months;
  const sources = { records: {}, library: { sources: {}, methods: {}, equations: {} } };
  const id = 'food_service';
  const buyer = biggestCut(run, month, { sector: id })!;
  const why = explainRun(
    country,
    run,
    { kind: 'simulated', scenario: run.scenario, month, figure: { of: 'sectorSales', id } },
    EXAMPLE_EFFECTS,
    sources,
  );
  expect(why.what).toContain(BUYER_NAMES[buyer]);
  expect(why.causes.find(c => c.cause.id === buyer)!.amount).toBeLessThan(0);
  expect(why.effects.some(effect => effect.id.startsWith('spending_cut_'))).toBe(true);
  const group = biggestCut(run, month, { group: 'services' })!;
  const jobs = explainRun(
    country,
    run,
    { kind: 'simulated', scenario: run.scenario, month, figure: { of: 'people', id: 'services' } },
    EXAMPLE_EFFECTS,
    sources,
  );
  expect(jobs.what).toContain(BUYER_NAMES[group]);
  expect(biggestCut(run, 0)).toBeUndefined();
  expect(biggestCut(run, month, { sector: 'missing' })).toBeUndefined();
});
