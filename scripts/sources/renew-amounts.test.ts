import { expect, test } from 'vitest';
import { normalise } from '../data/lib/amount-checks.mjs';
import { splitLoans } from '../data/lib/debt-checks.mjs';
import { revenueRows, revenueBounds, amountsFromRows } from '../data/lib/tax-checks.mjs';

test('normalise after taking the medians and keep legitimate zero shares', () => {
  expect(normalise([0, 0.1, 0.3])[1]).toBeCloseTo(0.25, 12);
  expect(normalise([0, 5, 5])).toEqual([0, 0.5, 0.5]);
  expect(() => normalise([0, 0])).toThrow();
  expect(() => normalise([1, -0.01])).toThrow();
});

test('the most recent complete quarter wins regardless of row order', () => {
  const rows = [
    { iso: 'EST', kind: 'homes', period: '2026-Q3', value: 82 },
    { iso: 'EST', kind: 'all', period: '2026-Q1', value: 80 },
    { iso: 'EST', kind: 'homes', period: '2026-Q2', value: 57 },
    { iso: 'EST', kind: 'all', period: '2026-Q2', value: 100 },
  ] as const;
  expect(splitLoans(rows, 'table').get('EST')).toMatchObject({ period: '2026-Q2', ratio: 0.57 });
  expect(splitLoans(rows.slice(0, 2), 'table').size).toBe(0);
  expect(() => splitLoans([...rows, rows[2]], 'table')).toThrow();
});

test('quoted tax and income percentages give opposite bounds in a ratio and tax cannot exceed state receipts', () => {
  const [lo, hi] = revenueBounds('34.6', '44.18', 0.413);
  expect(lo).toBeCloseTo((0.413 * 34.55) / 44.185, 6);
  expect(hi).toBeCloseTo((0.413 * 34.65) / 44.175, 6);
  expect(lo).toBeLessThan(0.323472);
  expect(hi).toBeGreaterThan(0.323472);
  expect(revenueBounds('51.20', '45.00', 0.3)).toEqual([0.3, 0.3]);
});

test('keep central and general government separate and require the right revenue year', () => {
  const make = (sector: string, items: Record<string, string>) =>
    Object.entries(items).map(([k, v]) => ({
      COUNTRY: 'GRC',
      SECTOR: sector,
      TIME_PERIOD: '2024',
      INDICATOR: k + '_POGDP_PT_R',
      OBS_VALUE: v,
    }));
  const rows = [
    ...make('S13', { G1: '50', G11: '25', G121: '5', G114: '10' }),
    ...make('S1311MIXED', { G1: '40', G11: '20', G13: '3', G14: '15' }),
  ];
  const archive = revenueRows(rows);
  const wide = amountsFromRows(archive, 'GRC/2024/S13', 0.4);
  const narrow = amountsFromRows(archive, 'GRC/2024/S1311MIXED', 0.4);
  expect(wide.all).toBeCloseTo(0.24, 12);
  expect(wide.composition?.consumption).toBeCloseTo(1 / 3, 12);
  expect(narrow.all).toBeCloseTo(0.22, 12);
  expect(narrow.composition?.social).toBeCloseTo(2 / 22, 12);
  expect(amountsFromRows(archive, 'GRC/2024/S13', 0.4, 0.42).all).toBeCloseTo(0.336, 12);
  expect(() => amountsFromRows(archive, 'GRC/2023/S13', 0.4)).toThrow();
  expect(() => revenueRows([...rows, ...rows])).toThrow();
});
