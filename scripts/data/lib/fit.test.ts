import { expect, test } from 'vitest';
import { fitTable } from './fit.mjs';

const sum = (list: readonly number[]): number => list.reduce((a, b) => a + b, 0);

test('fits both the kinds of business and the groups', () => {
  const table = fitTable([0.4, 0.6], [0.3, 0.7], [
    [0.5, 0.5],
    [0.5, 0.5],
  ]);
  expect(table.map(sum)).toEqual([expect.closeTo(0.4, 6), expect.closeTo(0.6, 6)]);
  expect(sum(table.map(row => row[0]!))).toBeCloseTo(0.3, 6);
});

test('a group that a survey does not find in a business stays out of it', () => {
  // Farmers are 60% of all workers, farming has room for 50%: nobody of them is moved into shops.
  const table = fitTable([0.5, 0.5], [0.6, 0.4], [
    [0.97, 0.03],
    [undefined, 1],
  ]);
  expect(table[1]).toEqual([0, 0.5]);
  expect(sum(table[0]!)).toBeCloseTo(0.5, 9);
});

test('a business without any row takes the mix of the whole country', () => {
  expect(fitTable([0.5, 0.5], [0.3, 0.7], [undefined, undefined])[0]![0]).toBeCloseTo(0.15, 9);
});
