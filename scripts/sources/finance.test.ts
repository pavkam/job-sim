import { describe, expect, it } from 'vitest';
import { allCurrencyBalance } from '../data/lib/company-balances.mjs';
import { liability, sides } from '../data/lib/confirm-payroll.mjs';
import { annualRate, quotations } from '../data/lib/confirm-markets.mjs';
import { bookShares } from '../data/lib/confirm-holders.mjs';
import { borrowedFraction } from '../data/lib/confirm-capital.mjs';
import { positive, combine, identified } from '../data/lib/confirm-currency.mjs';
import { businessLimit } from '../data/lib/confirm-borrowers.mjs';
import { dataPath, nationalPrices } from '../data/lib/confirm-stock.mjs';

describe('the currency of the contract and the unit of account', () => {
  it('ignores a national-currency subset even when it comes first and is expressed in the same money', () => {
    const base = { UNIT_MEASURE: 'XDC', CURRENCY_DENOM: '_T', OBS_VALUE: '80' };
    const rows = [
      { ...base, CURRENCY_DENOM: 'XDC', OBS_VALUE: '60' },
      { ...base, UNIT_MEASURE: 'USD' },
      base,
    ];
    for (const ordered of [rows, rows.toReversed()]) {
      expect(ordered.filter(allCurrencyBalance)).toEqual([base]);
    }
    expect(allCurrencyBalance({ ...base, OBS_VALUE: '0' })).toBe(true);
    for (const v of ['', null, ' .. ']) {
      expect(allCurrencyBalance({ ...base, OBS_VALUE: v })).toBe(false);
    }
  });
  it('puts debt securities and loans in the numerator and keeps equity in the denominator', () => {
    expect(borrowedFraction(12, 8, 60)).toBe(0.25);
    expect(borrowedFraction(0, 0, 1)).toBe(0);
    expect(() => borrowedFraction(0, 0, 0)).toThrow();
    expect(() => borrowedFraction(0, NaN, 60)).toThrow();
  });
  it('merges the home currency with the dollar without counting it twice', () => {
    expect(identified({ _T: 100, XDC: 60, USD: 60, EUR: 10, OTHC: 30 }, 'USD')).toEqual([
      0, 0.6, 0.1, 0.3,
    ]);
    expect(identified({ _T: 100, XDC: 50, EUR: 5 }, 'own')).toBeUndefined();
    expect(identified({ _T: 100, XDC: 20, USD: 20, EUR: 10 }, 'own')).toBeUndefined();
    expect(positive([0, 0, -1, 0])).toBeUndefined();
  });
  it('weights currency distributions by actual exposure and leaves an unknown total empty', () => {
    expect(
      combine([
        [25, [1, 0, 0, 0]],
        [75, [0, 0, 0.8, 0.2]],
      ]),
    ).toEqual([0.25, 0, 0.6, 0.15]);
    expect(combine([[0, [1, 0, 0, 0]]])).toBeUndefined();
    expect(() => combine([[8, [0, 0, 0.5, 0]]])).toThrow();
  });
  it('selects the labelled month and separates the two classifications of the same loan book', () => {
    const table = [
      ['Title'],
      ['mln. of KZT, at the end of period'],
      ['Reporting period', 'Total'],
      [],
      [
        '',
        '',
        '',
        'national currency',
        'foreign currency',
        'business',
        'Individuals (for purposes not related to business)',
      ],
      ['', '10.26', '100', '96', '4', '40', '60'],
      ['', '11.26', '120', '105', '15', '50', '70'],
    ];
    expect(businessLimit(table, '11.26')).toBe(0.3);
    expect(businessLimit(table, '10.26')).toBe(0.1);
    expect(() => businessLimit(table, '12.26')).toThrow();
    expect(() =>
      businessLimit([...table, ['', '12.26', '100', '90', '10', '40', '59']], '12.26'),
    ).toThrow();
    expect(() =>
      businessLimit([...table, ['', '12.26', '100', '100', '', '40', '60']], '12.26'),
    ).toThrow();
  });
});

describe('annual periods, creditor totals and tax brackets', () => {
  it('keeps foreign holders fixed when domestic claims exceed available debt', () => {
    const claims = { central_bank: 0.1, banks: 0.2, funds: 0.1 };
    const high = bookShares(0.64, claims);
    expect(high.abroad).toBe(0.64);
    expect(high.banks).toBeCloseTo(0.18);
    expect(high.others).toBe(0);
    expect(bookShares(0.1, claims).others).toBeCloseTo(0.5);
    expect(() => bookShares(0.8, claims)).toThrow();
  });
  it('checks both sides of a contribution floor and a cap, with continuity at each', () => {
    const brackets = [
      [0, 0],
      [1, 0.2],
      [2, 0],
    ] as const;
    sides(brackets);
    expect(liability(brackets, 0.8)).toBe(0);
    expect(liability(brackets, 1.5)).toBeCloseTo(0.1);
    expect(liability(brackets, 3)).toBeCloseTo(0.2);
    expect(() =>
      sides([
        [0, 0],
        [1, 0.2],
        [1, 0.3],
      ]),
    ).toThrow();
  });
  it('requires at least three distinct quarters of one year and an annual percent rate', () => {
    const q = (period: string, value: string) => ({
      MEASURE: 'IRLT',
      FREQ: 'Q',
      UNIT_MEASURE: 'PA',
      UNIT_MULT: '0',
      TIME_PERIOD: period,
      OBS_VALUE: value,
    });
    const rows = [q('2025-Q2', '2'), q('2025-Q3', '3'), q('2025-Q4', '7')];
    expect(annualRate(rows, true)).toBe(0.04);
    expect(() => annualRate(rows.slice(1), true)).toThrow();
    expect(() => annualRate([...rows, q('2025-Q4', '8')], true)).toThrow();
    expect(() => annualRate([...rows, q('2026-Q1', '8')], true)).toThrow();
    expect(() => annualRate([...rows, q('2025-Q1', '')], true)).toThrow();
    expect(() => annualRate(rows, false)).toThrow();
  });
  it('uses the trailing median at ten companies and ignores forward estimates', () => {
    const prices = quotations(
      'Data used is as of January 2026<table><tr><th>Country</th><th>count</th><th>median(Forward PE)</th><th>median(Trailing PE)</th></tr><tr><td>A</td><td>9</td><td>7</td><td>4</td></tr><tr><td>B</td><td>10</td><td>7</td><td>12</td></tr></table>',
    );
    expect([...prices.entries()]).toEqual([['B', { n: 10, v: 12 }]]);
  });
});

describe('archived national capital data', () => {
  it('resolves the named worksheet independently of the order of the tabs', () => {
    const doc = '<sheet name="Intro" r:id="r1"/><sheet r:id="r2" name="Data"/>';
    expect(dataPath(doc, '<Relationship Target="worksheets/sheet4.xml" Id="r2"/>')).toBe(
      'xl/worksheets/sheet4.xml',
    );
    expect(() => dataPath(doc, '<Relationship Target="../test" Id="r2"/>')).toThrow();
  });
  it('uses a common complete vintage for real output, stock and depreciation', () => {
    const rows = [
      ['countrycode', 'year', 'rgdpna', 'rnna', 'delta', 'cgdpo'],
      ['AAA', '2023', '10', '30', '.08', '25'],
      ['AAA', '2024', '14', '44', '', '24'],
      ['AAA', '2025', '0', '50', '.12', '22'],
    ];
    expect(nationalPrices(rows).get('AAA')).toEqual({
      year: '2023',
      capital_output_ratio: 3,
      depreciation_rate: 0.08,
    });
    expect(() => nationalPrices([...rows, ['AAA', '2023', '10', '30', '.08', '100']])).toThrow();
    expect(() => nationalPrices([['countrycode', 'year', 'cgdpo', 'rnna', 'delta']])).toThrow();
  });
});
