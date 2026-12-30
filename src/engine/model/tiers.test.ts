import { expect, test } from 'vitest';
import { GROUP_IDS, causesAt, emptyScenario, yearCount, type Run } from '../../contract';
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
