import { describe, expect, it } from 'vitest';
import file from './nearest.json' with { type: 'json' };
import {
  type Donor,
  filled,
  inside,
  meanError,
  nearest,
  nineTenths,
  rangeOf,
  test,
} from './nearest.ts';

const donor = (iso3: string, income: number, debt: number, owned: number, euro = true): Donor => ({
  iso3,
  income,
  debt,
  owned,
  euro,
});
const SOME = [
  donor('A', 10, 0.1, 1),
  donor('B', 20, 0.2, 2),
  donor('C', 30, 0.3, 3),
  donor('D', 40, 0.4, 4),
  donor('E', 50, 0.5, 5),
  donor('F', 1000, 0.9, 60),
];

describe('the total that households own, from the countries most alike', () => {
  it('takes the middle of the five nearest, and never the country itself', () => {
    expect(filled({ iso3: 'X', income: 25, debt: 0.25 }, SOME)).toBe(3);
    expect(
      nearest(SOME[0]!, SOME)
        .map(({ iso3 }) => iso3)
        .sort(),
    ).toEqual(['B', 'C', 'D', 'E', 'F']);
    expect(() => nearest(SOME[0]!, SOME.slice(0, 5))).toThrow('only 4');
    expect(() => nearest({ iso3: 'X', income: 25, debt: 0 }, SOME)).toThrow('no income or no debt');
  });

  it('draws nothing out beyond what was seen', () => {
    expect(inside({ iso3: 'X', income: 25, debt: 0.25 }, SOME)).toBe(true);
    expect(inside({ iso3: 'X', income: 25, debt: 0.95 }, SOME)).toBe(false);
    expect(inside({ iso3: 'X', income: 5, debt: 0.25 }, SOME)).toBe(false);
  });

  it('passes both trials of the note', () => {
    const [all, outside] = [test(file.donors), test(file.donors, true)];
    expect([all.length, outside.length]).toEqual([35, 15]);
    expect([meanError(all, 'middle'), meanError(all, 'five')].map(one => one.toFixed(3))).toEqual([
      '0.412',
      '0.285',
    ]);
    expect(
      [meanError(outside, 'middle'), meanError(outside, 'five')].map(one => one.toFixed(3)),
    ).toEqual(['0.429', '0.270']);
    expect([nineTenths(all), nineTenths(outside)].map(one => one.toFixed(2))).toEqual([
      '1.74',
      '1.82',
    ]);
  });

  it('fills eleven places, each with a range that holds 1.82 times as much and as little', () => {
    expect(file.rows.map(({ iso3 }) => iso3)).toEqual(
      'ALB ARE CHN CRI HKG KAZ MKD MUS MYS SAU THA'.split(' '),
    );
    for (const row of file.rows) {
      const five = file.donors.filter(({ iso3 }) => row.five.includes(iso3));
      expect(five, row.iso3).toHaveLength(5);
      expect(row.high, row.iso3).toBeGreaterThanOrEqual(Number((1.82 * row.value).toPrecision(3)));
      expect(row.low, row.iso3).toBeLessThanOrEqual(Number((row.value / 1.82).toPrecision(3)));
      expect(rangeOf(row.value, five).high, row.iso3).toBeCloseTo(row.high, 1);
    }
  });
});
