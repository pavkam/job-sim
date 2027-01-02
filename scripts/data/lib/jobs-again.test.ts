import { describe, expect, it } from 'vitest';
import * as sums from './jobs-again.mjs';

it('weighs each value by its people', () => {
  expect(sums.weighted([[2, 1], [5, 3]])).toBeCloseTo(4.25, 12);
  expect(sums.median([9, 1, 4])).toBe(4);
  expect(sums.median([9, 1, 4, 6])).toBe(5);
});

describe('groups moved together', () => {
  it('give back the share of all, and keep their order', () => {
    const people = [10, 30, 60];
    const shares = sums.movedTogether([-1, 0, 2], people, 0.2);
    expect(sums.weighted(shares.map((share, i) => [share, people[i]!]))).toBeCloseTo(0.2, 10);
    expect(shares).toEqual(shares.toSorted((a, b) => a - b));
  });
  it('change nothing where the groups already fit', () => {
    const [share] = sums.movedTogether([sums.logOdds(0.3)], [5], 0.3);
    expect(share).toBeCloseTo(0.3, 10);
  });
  it('keep nobody and everybody inside the range of odds', () => {
    expect(Number.isFinite(sums.logOdds(0))).toBe(true);
    expect(sums.fromOdds(sums.logOdds(1))).toBeCloseTo(0.9995, 10);
  });
});

describe('mining, and power with water', () => {
  it('cuts both alike where the line is too small', () => {
    const { mining, utilities, fit } = sums.minesAndPower(0.01, 0.001, 0.0005, 0.019);
    expect(fit).toBeCloseTo(0.5, 12);
    expect([mining, utilities]).toEqual([expect.closeTo(0.0005, 12), expect.closeTo(0.0095, 12)]);
  });
  it('gives the rest to mining only where the ground earns a hundredth of GDP', () => {
    expect(sums.minesAndPower(0.2, 0.1, 0.02, 0.01).mining).toBeCloseTo(0.19, 12);
    expect(sums.minesAndPower(0.2, 0.005, 0.02, 0.01).utilities).toBeCloseTo(0.19, 12);
  });
});

it('counts each year of empty places once', () => {
  expect(sums.monthsEmpty([{ open: 10, started: 120 }, { open: 30, started: 120 }])).toBeCloseTo(2, 12);
});
