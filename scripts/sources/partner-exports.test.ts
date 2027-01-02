import { test, expect } from 'vitest';
import { partnerShares, measuresByYear } from '../data/lib/partner-exports.mjs';

test('retain the biggest fifteen and cap their sum without changing destination weights', () => {
  const flows = new Map(Array.from({ length: 18 }, (_, i) => ['buyer' + i, i + 1]));
  const free = partnerShares(flows, 200, 0.9);
  expect(free.scale).toBe(1);
  expect(free.rows).toHaveLength(15);
  expect(free.rows[0]?.partner).toBe('buyer17');
  expect(free.rows.at(-1)?.partner).toBe('buyer3');
  expect(free.rawTotal).toBeCloseTo(((18 * 19) / 2 - 6) / 200, 14);
  const capped = partnerShares(new Map([...flows].reverse()), 200, 0.3);
  expect(capped.scale).toBeCloseTo(0.3 / free.rawTotal, 14);
  expect(capped.rows.reduce((n, r) => n + r.value, 0)).toBeCloseTo(0.3, 14);
  for (const [i, row] of capped.rows.entries()) {
    expect(row.partner).toBe(free.rows[i]?.partner);
    expect(row.value / 0.3).toBeCloseTo(row.weight, 14);
    expect(row.weight).toBeCloseTo((18 - i) / 165, 14);
  }
});
test('refuse missing amounts, leave the measured zeroes out of the ranking', () => {
  expect(() => partnerShares(new Map([['A', -1]]), 3, 1)).toThrow();
  expect(() => partnerShares(new Map([['A', 1]]), 0, 1)).toThrow();
  expect(
    partnerShares(
      new Map([
        ['A', 0],
        ['B', 2],
      ]),
      4,
      1,
    ).rows,
  ).toHaveLength(1);
});
test('weight commodity shares separately by year even when goods exceed all reported exports', () => {
  const years = ['2022', '2024'];
  expect(
    measuresByYear(
      years,
      () => 50,
      y => (y === '2022' ? 2 : 8),
      () => 4,
    ),
  ).toBe(0.375);
  expect(() =>
    measuresByYear(
      years,
      () => NaN,
      () => 1,
      () => 1,
    ),
  ).toThrow();
  expect(() =>
    measuresByYear(
      ['2024', '2024'],
      () => 10,
      () => 1,
      () => 1,
    ),
  ).toThrow();
});
