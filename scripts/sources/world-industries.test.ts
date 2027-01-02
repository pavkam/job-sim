import { test, expect } from 'vitest';
import { sectors, withinBranches, combine } from '../data/lib/world-industries.mjs';

const totals = {
  gdp: 100,
  va_agri: 4,
  va_mining_mfg_utilities: 19,
  va_manufacturing: 14,
  va_construction: 5,
  va_trade_hotels: 14,
  va_transport_comms: 10,
  va_other: 43,
};
const base = Object.fromEntries(sectors.map(s => [s, 0.01]));
test('use the same GDP coverage for each industry and keep seven separate branch totals', () => {
  const { results, noIncome, incomplete, gdp } = withinBranches(totals, [
    { iso3: 'AAA', gdp: 200, shares: { ...base, mining: 0.03, utilities: -0.01 } },
    { iso3: 'BBB', gdp: 100, shares: { ...base, mining: 0, utilities: 0.06 } },
    { iso3: 'CCC', gdp: NaN, shares: base },
    { iso3: 'DDD', gdp: 100, shares: { agri: 0.3 } },
    { iso3: 'WLD', gdp: 20000, shares: base },
  ]);
  expect(noIncome).toEqual(['CCC']);
  expect(incomplete).toEqual(['DDD']);
  expect(gdp).toBe(300);
  const weights = Object.fromEntries(results.map(r => [r.category, r.value]));
  expect(results).toHaveLength(28);
  expect(weights.agri).toBe(0.04);
  expect(weights.construction).toBe(0.05);
  expect(weights.mining).toBeCloseTo(0.03, 12);
  expect(weights.utilities).toBeCloseTo(0.02, 12);
  const branches = new Set(results.map(r => r.isic));
  expect(branches.size).toBe(7);
  for (const branch of branches) {
    const rows = results.filter(row => row.isic === branch);
    expect(rows.reduce((n, r) => n + r.value, 0)).toBeCloseTo(rows[0]!.target, 12);
  }
  expect(results.reduce((n, r) => n + r.value, 0)).toBeCloseTo(0.95, 12);
  expect(() => withinBranches({ ...totals, va_manufacturing: 20 }, [])).toThrow(/negative/);
});
test('world pay ratios only count economies with both a ratio and a positive weight', () => {
  const { count, value, total } = combine(
    [
      { value: 0, weight: 100 },
      { value: 0.5, weight: 300 },
      { value: NaN, weight: 60 },
      { value: 0.2, weight: 0 },
      { value: 0.1, weight: NaN },
    ],
    4,
  );
  expect({ count, value, total }).toEqual({ count: 2, value: 0.375, total: 400 });
  expect(() => combine([], 4)).toThrow();
});
