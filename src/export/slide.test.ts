import { expect, test } from 'vitest';
import { emptyScenario, fifthsRatio } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
import { metricChange } from '../stage/words';
import { scaledTo } from '../world/twoCountries';
import { fromOwnStart } from './slide';

test("another country's gap is measured from its own start, not from ours (UX, task 313)", () => {
  // Bosnia starts at 5 times, the Emirates at 8: 9.8% higher for the Emirates stays 9.8% higher.
  const other = fromOwnStart({ values: [8, 8.784], baseline: 8 }, 5);
  expect(other[0]).toBeCloseTo(5);
  expect(other[1]! / 5 - 1).toBeCloseTo(0.098);
  // The same country, or money already scaled to it: nothing changes.
  expect(fromOwnStart({ values: [3, 4], baseline: 3 }, 3)).toEqual([3, 4]);
});

test('the picture says for the other country what the screen says, row by row (lead, task 313)', () => {
  const own = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2045));
  const other = scaledTo(own, exampleRun(exampleCountry('DEU'), emptyScenario('DEU', 2027, 2045)));
  const entry = 120;
  // The screen: each country's change from its own start.
  const screen = (values: ArrayLike<number>, start: number) =>
    metricChange('gini', values[entry]!, start);
  const ownGap = fifthsRatio(own);
  const otherGap = fifthsRatio(other);
  const picture = fromOwnStart({ values: otherGap, baseline: otherGap[0]! }, ownGap[0]!);
  expect(metricChange('gini', picture[entry]!, ownGap[0]!)).toBe(screen(otherGap, otherGap[0]!));
  for (const id of ['gdp', 'consumption', 'taxRevenue', 'averagePay'] as const) {
    const metric = other.metrics[id];
    const laid = fromOwnStart(metric, own.metrics[id].baseline);
    expect(metricChange(id, laid[entry]!, own.metrics[id].baseline)).toBe(
      screen(metric.values, metric.baseline),
    );
  }
});
