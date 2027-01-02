import { describe, expect, it } from 'vitest';
import { buyersOf, homesSplit, statusShares, yearOfMonths } from './farm-building-review.ts';

describe('the second look at farms and building', () => {
  it('shares out those with a status, and says how many have none', () => {
    const { shares, unclear } = statusShares({ 1: 20, 3: 50, 4: 10, 5: 10, 6: 10, TOTAL: 100 });
    expect([...shares]).toEqual([
      ['employees', 20 / 90],
      ['alone', 60 / 90],
      ['helping', 10 / 90],
    ]);
    expect(unclear).toBeCloseTo(0.1);
  });
  it('adds up a year only when all twelve months are there', () => {
    const names = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const months = new Map(names.map((name, i) => [name + '-25', i + 1]));
    expect(yearOfMonths(months, 2025)).toBe(78);
    months.delete('May-25');
    expect(() => yearOfMonths(months, 2025)).toThrow('missing');
    expect(() => yearOfMonths(months, 2024)).toThrow('missing');
  });
  it('refuses buyers who do not add up to all work', () => {
    const four = { homes_new: 30, homes_renovation: 10, business: 40, state: 20 };
    expect(buyersOf(four, 100)).toEqual({
      homes_new: 0.3,
      homes_renovation: 0.1,
      business: 0.4,
      state: 0.2,
    });
    expect(() => buyersOf(four, 101)).toThrow('add up');
    expect(() => buyersOf({ ...four, state: Number.NaN }, 100)).toThrow('add up');
  });
  it('takes the mean of the countries, each counting once', () => {
    const one = { homes_new: 0.3, homes_renovation: 0.1, business: 0.4, state: 0.2 };
    const other = { homes_new: 3, homes_renovation: 9, business: 4, state: 2 };
    expect(homesSplit([one, other])).toBeCloseTo(0.5);
  });
});
