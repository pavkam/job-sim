import { describe, expect, it } from 'vitest';
import { earners } from '../data/lib/household-editions.mjs';
import { collapse } from '../data/lib/household-rent.mjs';
import { fromCensus, fitted } from '../data/lib/household-tenure.mjs';
import { compareRent } from '../data/lib/rent-caps.mjs';
import { ownership, normal, quantile } from '../data/lib/survey-money.mjs';
import { annualIn } from '../data/lib/household-transitions.mjs';
import { graduated } from '../data/lib/household-work.mjs';
import { slices } from '../data/lib/household-spending.mjs';
import { part } from '../data/lib/household-care.mjs';

describe('household comparisons read independently', () => {
  it('weights the chance of another earner by people at work in each family type', () => {
    // Five workers living alone, ten with a partner, five in wider families.
    const n = { O: 10, C: 10, K: 0, L: 0, E: 10 };
    const rates = { TO: 0.5, TC: 1, TK: 0, TL: 0, TE: 0.5, FC: 0.5, MC: 1, FK: 1, MK: 1 };
    expect(earners({ n, rates })).toBeCloseTo(((10 * 2) / 3 + 5 / 2) / 20);
  });
  it('allocates ties on both sides of an income boundary proportionally regardless of input order', () => {
    const people = [
      { NORMINC: 1, WGT: 1, HEQUITY: 0 },
      { NORMINC: 1, WGT: 3, HEQUITY: 1 },
      { NORMINC: 2, WGT: 6, HEQUITY: 0 },
    ];
    const expected = [0.75, 0.75, 0.75, 0.75, 0, 0, 0, 0, 0, 0];
    expect(ownership(people)).toEqual(expected);
    expect(ownership(people.toReversed())).toEqual(expected);
    expect(() => ownership([{ ...people[0]!, WGT: 0 }])).toThrow();
  });
  it('recovers published normal percentiles without a lookup table', () => {
    expect(quantile(0.975)).toBeCloseTo(1.959963985, 8);
    expect(normal(0)).toBe(0.5);
    expect(normal(quantile(0.017))).toBeCloseTo(0.017, 12);
    expect(() => quantile(0)).toThrow();
  });
  it('splits uneven income groups across fifths without moving their mass', () => {
    expect(slices([3, 5, 2])).toEqual([
      [2, 0, 0],
      [1, 1, 0],
      [0, 2, 0],
      [0, 2, 0],
      [0, 0, 2],
    ]);
    expect(() => slices([1, 0, 2])).toThrow();
  });
  it('counts child care once inside the two parent industries', () => {
    expect(part({ 623: 30, 624: 70, 6244: 15 })).toBe(0.15);
    expect(() => part({ 623: 3, 624: 7, 6244: 8 })).toThrow();
  });
  it('preserves both tenths of each rent share and rejects missing, empty and negative weights', () => {
    const rents = [0.1, 0.2, 0.3, 0.4, 0.5];
    expect(collapse(rents, [2 / 10, 0, 0, 0, 0, 0, 0, 0, 0, 8 / 10])).toBeCloseTo(0.42);
    expect(() => collapse(rents, Array<number>(10).fill(0))).toThrow();
    expect(() => collapse(rents, [1])).toThrow();
    expect(() => collapse(rents, [1, 0, 0, 0, 0, 0, 0, 0, 0, -0.01])).toThrow();
  });
  it('allows zero renters and separates a missing breakdown or too many unknown tenures', () => {
    const household = {
      Total: 100,
      'Member of household owns the housing unit': 60,
      'Member of household rents all or a part of the housing unit': 0,
    };
    expect(fromCensus(household)).toBe(0);
    expect(fromCensus({ Total: 100 })).toBeUndefined();
    expect(fromCensus({ ...household, Unknown: 15 })).toBeUndefined();
    expect(fitted(0.8, [0, 0.5, 1.4])).toEqual([0, 0.4, 0.95]);
  });
  it('detects a lost rent country, source, duplicate, year or blank even if the value is zero', () => {
    const old = {
      iso3: 'ABC',
      indicator: 'rent',
      category: 'q1',
      year: '2024',
      value: '0',
      source_id: 'office',
    };
    for (const rows of [
      [],
      [old, old],
      [{ ...old, year: 2023 }],
      [{ ...old, source_id: 'other' }],
      [{ ...old, value: '' }],
    ]) {
      expect(() => compareRent([old], rows)).toThrow();
    }
  });
  it('takes the two-year transition back to one year, including no flows', () => {
    expect(
      annualIn([
        [83, 17],
        [34, 66],
      ]),
    ).toBeCloseTo(0.1);
    expect(
      annualIn([
        [100, 0],
        [0, 100],
      ]),
    ).toBe(0);
    expect(() =>
      annualIn([
        [2, 8],
        [6, 4],
      ]),
    ).toThrow();
  });
  it('keeps cumulative hardship below the share with no second earner', () => {
    expect(() => graduated(0.6, [0, 0.3, 0.6])).not.toThrow();
    expect(() => graduated(0.6, [0.2, 0.1])).toThrow();
    expect(() => graduated(0.6, [0.7])).toThrow();
  });
});
