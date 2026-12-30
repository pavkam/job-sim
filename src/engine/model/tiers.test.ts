import { expect, test } from 'vitest';
import { GROUP_IDS, causesAt, emptyScenario, yearCount, type Run } from '../../contract';
import { exampleCountry, exampleRun } from '../example';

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

test('buyers who leave the expensive places come to the cheap ones', () => {
  for (const run of runs) {
    for (const { basic, higher } of tiersOf(run)) {
      const [come, left] = [basic, higher].map(
        ({ causes }) => causes.find(({ id }) => id === 'moved')!.values[run.months]!,
      );
      expect(come! * left!).toBeLessThanOrEqual(0);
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
