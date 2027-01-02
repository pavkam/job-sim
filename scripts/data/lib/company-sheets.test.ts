import { describe, expect, it } from 'vitest';
import * as sheets from './company-sheets.mjs';

const row = (more: Record<string, string>) => ({
  REF_AREA: 'COL', TIME_PERIOD: '2024', INSTR_ASSET: 'F4', ACCOUNTING_ENTRY: 'L', CURRENCY_DENOM: '_T', SECTOR: 'S11', COUNTERPART_AREA: 'W',
  COUNTERPART_SECTOR: 'S1', TRANSACTION: 'LE', UNIT_MEASURE: 'XDC', MATURITY: 'T', UNIT_MULT: '6', OBS_VALUE: '40', ...more,
});
const wanted = { country: 'COL', period: '2024', item: 'F4', side: 'L' };

describe('one amount of a balance sheet', () => {
  const rows = [row({ CURRENCY_DENOM: 'XDC', OBS_VALUE: '25' }), row({}), row({ UNIT_MEASURE: 'USD', OBS_VALUE: '9' }), row({ MATURITY: 'S', OBS_VALUE: '11' })];
  it('takes contracts in all currencies, not the first row in national money', () => {
    expect(sheets.amount(rows, wanted)).toBe(40e6);
    expect(sheets.amount(rows, { ...wanted, denomination: 'XDC' })).toBe(25e6);
  });
  it('finds nothing rather than nought where a row is missing or empty', () => {
    expect(sheets.amount(rows, { ...wanted, item: 'F3' })).toBeUndefined();
    expect(sheets.amount([row({ OBS_VALUE: '' })], wanted)).toBeUndefined();
  });
  it('refuses two amounts for one thing', () => {
    expect(() => sheets.amount([row({}), row({ OBS_VALUE: '41' })], wanted)).toThrow('2 amounts');
  });
});

it('sets loans and bonds against all capital, and needs all three', () => {
  expect(sheets.borrowed({ loans: 20, bonds: 5, shares: 75 })).toBe(0.25);
  expect(sheets.borrowed({ loans: 20, shares: 75 })).toBeUndefined();
});

describe('countries like this one', () => {
  const countries = new Map<string, { region: string; income: string }>();
  for (const [region, income, names] of [
    ['East', 'High income', 'ABCD'],
    ['West', 'High income', 'EF'],
    ['West', 'Upper-middle income', 'GHIJ'],
    ['West', 'Low income', 'KL'],
    ['West', 'Lower-middle income', 'M'],
  ] as const) {
    for (const name of names) {
      countries.set(name, { region, income });
    }
  }
  const known = [...'BCDEFGHIJ'];
  it('widens step by step until there are four, and never counts the country itself', () => {
    expect(sheets.alike('A', known, countries).join('')).toBe('BCDEF');
    expect(sheets.alike('M', known, countries).join('')).toBe('GHIJ');
    expect(sheets.alike('K', known, countries).join('')).toBe('BCDEFGHIJ');
    expect(sheets.alike('G', known, countries).join('')).toBe('BCDEFHIJ');
  });
});
