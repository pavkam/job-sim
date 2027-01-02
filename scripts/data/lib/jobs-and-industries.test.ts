import { describe, expect, it } from 'vitest';
import * as sums from './jobs-and-industries.mjs';

describe('sharing out a total', () => {
  it('gives all of it away by weight', () => {
    expect(sums.handOut(12, [1, 2, 3])).toEqual([2, 4, 6]);
  });
  it('refuses a missing or negative weight', () => {
    expect(() => sums.handOut(1, [1, Number.NaN])).toThrow('No weights');
    expect(() => sums.handOut(1, [0, 0])).toThrow('No weights');
    expect(() => sums.handOut(1, [2, -1])).toThrow('No weights');
  });
});

describe('who works where', () => {
  const jobs = sums.fitted([0.6, 0.4], [0.5, 0.5], [[0.9, 0.1], [0.2, 0.8]], 60);
  it('brings out the workers of each business and of each group', () => {
    expect(jobs.map(sums.sumOf).map(one => sums.places(one, 9))).toEqual([0.6, 0.4]);
    expect([0, 1].map(g => sums.places(sums.sumOf(jobs.map(row => row[g] ?? 0)), 9))).toEqual([0.5, 0.5]);
  });
  it('keeps how much likelier a group is in one business than in another', () => {
    const [[a = 0, b = 0] = [], [c = 0, d = 0] = []] = jobs;
    expect((a * d) / (b * c)).toBeCloseTo((0.9 * 0.8) / (0.1 * 0.2), 9);
  });
  it('leaves a business without workers empty', () => {
    expect(sums.fitted([1, 0], [0.5, 0.5], [[0.5, 0.5], [0, 0]], 5)[1]).toEqual([0, 0]);
  });
});

describe('what each group adds', () => {
  it('goes by the pay in each business', () => {
    const { shares, limited } = sums.addedBy([[0.1, 0], [0.2, 0.2]], [1, 3], [0.4, 0.6], 0, 0);
    expect(limited).toBe(true);
    expect(shares[0]).toBeCloseTo(0.4, 12);
    expect(shares[1]).toBeCloseTo(0.6, 12);
  });
  it('leaves farmers alone below the limit', () => {
    const { shares, limited } = sums.addedBy([[0.1, 0.1], [0, 0.8]], [1, 1], [0.4, 0.6], 0, 0);
    expect(limited).toBe(false);
    expect(shares[0]).toBeCloseTo(0.2, 12);
  });
});

it('counts each country by its workers and leaves out those without a number', () => {
  const rows = [{ value: 0.1, weight: 3 }, { value: 0.5, weight: 1 }, { value: Number.NaN, weight: 9 }, { value: 1, weight: 0 }];
  const { mean, count } = sums.meanBy(rows);
  expect(mean).toBeCloseTo(0.2, 12);
  expect(count).toBe(2);
});
