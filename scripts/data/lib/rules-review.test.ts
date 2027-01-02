import { describe, expect, it } from 'vitest';
import * as rules from './rules-review.mjs';
import { RULES, UNTESTED, FILES, japanPays } from './short-time-rules.mjs';

describe('leaving work early', () => {
  const even = rules.agesOf(Array.from({ length: 11 }, () => 10));
  it('puts eleven ages into five groups that add up', () => {
    expect(even?.map(a => a.part).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(even?.slice(0, 4).map(a => a.age)).toEqual([30, 50, 57.5, 62.5]);
  });
  it('gives nothing when an age is missing', () => {
    expect(rules.agesOf([1, 2, 3])).toBeUndefined();
  });
  it('counts whoever is over the pension age with no years', () => {
    expect(rules.yearsToPension(even ?? [], [0, 0, 0, 0, 1], 65)).toBe(0);
    expect(rules.yearsToPension(even ?? [], [0, 0, 1, 0, 0], 65)).toBeCloseTo(7.5, 12);
    expect(rules.yearsToPension(even ?? [], [0, 0, 1, 1, 0], 60)).toBeCloseTo(1.25, 12);
  });
  it('holds the result of every rounding between the two ends', () => {
    const shares = [0.0005, 0.0085, 0.0645, 0.219, 0.4013];
    const result = (rates: number[]) => rules.leaving(even ?? [], rates);
    const [low, high] = rules.withRounded(shares, 0.00005, result);
    expect(high - low).toBeCloseTo(0.0001, 10);
    expect(result(shares)).toBeGreaterThan(low);
    expect(result(shares)).toBeLessThan(high);
  });
});

describe('time in the job and rents', () => {
  it('weighs the usual years by the people in each step', () => {
    const people = { M_LT12: 1, Y_1T2: 1, Y_3T4: 0, Y_5T9: 0, Y_GE10: 2 };
    expect(rules.yearsFromSteps(people, { M_LT12: 0.5, Y_1T2: 1.5, Y_3T4: 9, Y_5T9: 9, Y_GE10: 20 })).toBe(10.5);
  });
  it.each([
    ['month to month', 1],
    ['9 years or below 3 years', 108],
    ['6-12 months', 6],
    ['Duration of rent varies by type of lease: 3 + 2 years (agreed rent contract), 4 + 4 years', 36],
    ['open-ended', undefined],
  ])('reads %s', (words, months) => {
    expect(rules.leaseMonths(words)).toBe(months);
  });
  it.each([
    ['Annual rent increases are calculated based on the Net Price Index.', '', 'prices'],
    ['Landlords can increase the rent freely, however not more often than once every 12 months.', '', 'landlord'],
    ['Rent increases are based on changes in the average mortgage rate or other costs. Linked to changes in CPI.', '', 'costs'],
    ['Rent can be freely negotiated but shall not exceed rent of comparable units by too far', '', 'local_level'],
    ['', '12 months', 'contract_end'],
    ['', '', undefined],
  ])('sorts “%s”', (remark, lease, rule) => {
    expect(rules.rentRule(remark, lease)).toBe(rule);
  });
  it('compounds five yearly moves back to the five years', () => {
    expect(1 - (1 - rules.movedInYear(0.406)) ** 5).toBeCloseTo(0.406, 12);
  });
});

describe('open places', () => {
  it('divides a stock by the starts of one month and leaves out periods without both', () => {
    const found = rules.emptyMonths([
      { year: '2020', open: 20, started: 30, span: 3 },
      { year: '2021', open: 40, started: 30, span: 3 },
      { year: '2021', open: NaN, started: 30, span: 3 },
    ]);
    expect(found).toEqual({ months: 3, count: 2, years: [['2020', 2], ['2021', 4]] });
  });
  it('turns a part of all places into empty ones for each filled one', () => {
    expect(rules.emptyOverFilled(0.2)).toBeCloseTo(0.25, 12);
  });
});

describe('shorter hours by law', () => {
  const rates = { benefit: 0.5, company: 0.2, worker: 0.1 };
  const find = (iso3: string, what: string) => RULES[iso3]?.find(([name]) => name === what)?.[1](rates) ?? NaN;
  it('keeps shares between nought and one and rests each line on a text that we hold', () => {
    for (const lines of Object.values(RULES)) {
      for (const [what, value, where] of lines) {
        expect(value(rates)).toBeGreaterThanOrEqual(0);
        expect(value(rates)).toBeLessThanOrEqual(what === 'months' ? 36 : 1);
        expect(FILES[where.text]).toBeDefined();
      }
    }
  });
  it('splits Norway into days that the company pays and weeks that it doesn’t', () => {
    expect(find('NOR', 'pay')).toBeCloseTo(find('NOR', 'cost') + (1 - find('NOR', 'cost')) * 0.5, 12);
    expect(find('NOR', 'dues')).toBeCloseTo(0.2 * find('NOR', 'cost'), 12);
  });
  it('asks Japan’s companies for more after thirty days without training', () => {
    expect(japanPays(30, false)).toBeCloseTo(0.25, 12);
    expect(japanPays(100, true)).toBeCloseTo(0.25, 12);
    expect(japanPays(100, false)).toBeCloseTo(0.3375, 12);
  });
  it('never has both a reading and a reason not to read', () => {
    const read = Object.entries(RULES).flatMap(([iso3, lines]) => lines.map(([what]) => iso3 + ' ' + what));
    for (const id of Object.keys(UNTESTED)) {
      expect(read).not.toContain(id.slice(0, 3) + (id.endsWith('_pay') ? ' pay' : ' dues'));
    }
  });
});
