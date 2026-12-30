import { expect, test } from 'vitest';
import { reachTogether, standApart, togetherChange, togetherRange } from './fourLines';

const line = (...values: number[]) => Float64Array.from(values);
const lines = {
  gdp: line(0, -0.05, -0.1),
  taxRevenue: line(0, -0.1, -0.2),
  welfareCost: line(0, 0.02, 0.03),
  publicDebt: line(0, 0.3, 9),
};
const height = ([low, high]: readonly [number, number]) => high - low;

test('GDP, tax and welfare keep their part of the height, however far the debt goes', () => {
  const reach = reachTogether([lines], 'change');
  expect(reach[0]).toBeCloseTo(-0.2);
  expect(0.23 / height(reach)).toBeCloseTo(0.45);
  // A debt that fits is shown whole.
  const small = reachTogether([{ ...lines, publicDebt: line(0, 0.1, 0.2) }], 'change');
  expect(small[1]).toBeCloseTo(0.2);
  // One that is paid back leaves below.
  const paid = reachTogether([{ ...lines, publicDebt: line(0, -1, -3) }], 'change');
  expect(paid[1]).toBeCloseTo(0.03);
  expect(0.23 / height(paid)).toBeCloseTo(0.45);
});

test('all of the debt is shown in dollars, and when someone points at it', () => {
  expect(reachTogether([lines], 'money')).toEqual([-0.2, 9]);
  expect(reachTogether([lines], 'change', true)).toEqual([-0.2, 9]);
});

test('where hardly anything changes the lines look flat', () => {
  const still = line(0, 0.001, 0.001);
  const reach = reachTogether(
    [{ gdp: still, taxRevenue: still, welfareCost: still, publicDebt: still }],
    'change',
  );
  expect(height(reach)).toBeCloseTo(0.04);
});

test('names keep the order of their lines, never overlap and stay inside', () => {
  const at = standApart([60, 2, 61, 119], 26, 124);
  expect(at.map(Math.round)).toEqual([59, 13, 85, 111]);
  expect(standApart([50], 26, 124)).toEqual([50]);
  const crowded = standApart([124, 124, 124, 124], 26, 124).toSorted((a, b) => a - b);
  crowded.slice(1).forEach((one, k) => expect(one - crowded[k]!).toBeGreaterThanOrEqual(26));
  expect(crowded.at(-1)).toBeLessThanOrEqual(111);
});

test('debt says what it was, whether it grew a little or doubled', () => {
  expect(togetherChange('publicDebt', 0.19, 0.147)).toBe('was 15% of GDP');
  expect(togetherChange('publicDebt', 2.52, 1.244)).toBe('was 124% of GDP');
  expect(togetherChange('publicDebt', 0.55, 0.62)).toBe('was 62% of GDP');
  // Both would be written the same.
  expect(togetherChange('publicDebt', 0.624, 0.62)).toBe('hardly changed');
  expect(togetherChange('gdp', 88, 100)).toBe('12.0% lower');
  const ends = { low: Float32Array.of(1.1), high: Float32Array.of(1.62) };
  expect(togetherRange('publicDebt', ends, 0.54, 0)).toBe('(110% to 162%)');
});

test('a run beside it widens the scale, and still leaves its part to the three', () => {
  const deeper = { ...lines, gdp: line(0, -0.2, -0.4) };
  const reach = reachTogether([lines, deeper], 'change');
  expect(reach[0]).toBeCloseTo(-0.4);
  expect(0.43 / height(reach)).toBeCloseTo(0.45);
});
