import { expect, test } from 'vitest';
import { divided, allocate } from '../data/lib/job-checks.mjs';
import { apportion } from '../data/lib/industry-checks.mjs';

test('subtract unknown statuses before inferring either missing class, then add counts across divisions', () => {
  const status = divided([
    { TOTAL: 120, X: 20, EES: 60 },
    { TOTAL: 10, SLF: 1 },
  ]);
  expect(status.inferred).toBe(2);
  expect(status.share).toBeCloseTo(41 / 110, 12);
  expect(() => divided([{ TOTAL: 10 }])).toThrow();
  expect(() => divided([{ TOTAL: 10, X: 11, EES: 0 }])).toThrow();
});
test('a zero in the survey is observed and a small negative residual from rounding is zero', () => {
  expect(
    divided([
      { TOTAL: 5, EES: 5, SLF: 0 },
      { TOTAL: 4.999, EES: 5 },
    ]),
  ).toEqual({ share: 0, inferred: 1 });
});
test('a group without a workforce profile takes the economy mix, preserving both margins after fitting', () => {
  const sectors = [0.3, 0.5, 0.2];
  const groups = [0.42, 0.58];
  const mix = [
    [0, 0],
    [4, 2],
    [0, 2],
  ];
  expect(allocate(sectors, groups, mix, 0)[0]?.[0]).toBeCloseTo(0.3 * 0.42, 12);
  const result = allocate(sectors, groups, mix, 40);
  expect(result[2]?.[0]).toBe(0);
  result.forEach((row, i) => expect(row.reduce((x, y) => x + y, 0)).toBeCloseTo(sectors[i]!, 10));
  groups.forEach((v, j) => expect(result.reduce((x, row) => x + row[j]!, 0)).toBeCloseTo(v, 10));
});
test('resplitting only non-food manufacturing preserves its remaining output and zero weights', () => {
  const parts = apportion(0.12, [2, 0, 1, 1]);
  expect(parts).toEqual([0.06, 0, 0.03, 0.03]);
  expect(() => apportion(0.12, [0, 0])).toThrow();
  expect(() => apportion(0.12, [-1, 2])).toThrow();
});
