import { expect, test } from 'vitest';
import { checksIn, WHOLE, type Check } from './kit/check';
import { yearsUntilRepaid } from './checks/state/yearsUntilRepaid';
import { dueWithinYear } from './checks/state/dueWithinYear';
import { ecbGfsDebtDue, wbQpsdDue } from './sources';
import { countries } from './kit/taxonomy/countries';

function observed(checks: readonly Check[]) {
  return countries.flatMap(({ iso3 }) =>
    (checksIn(checks, iso3, []).get(WHOLE) ?? [])
      .filter(look => look.source === ecbGfsDebtDue || look.source === wbQpsdDue)
      .map(look => ({ iso3, ...look })),
  );
}
test('both estimates of a constant renewal period survive the old migration, with vintage and scope', () => {
  const comparisons = observed(yearsUntilRepaid);
  expect(comparisons).toHaveLength(44);
  expect(new Set(comparisons.map(c => c.iso3)).size).toBe(36);
  expect(comparisons.filter(c => c.result === 'agrees')).toHaveLength(18);
  expect(comparisons.filter(c => c.result === 'differs_open')).toHaveLength(26);
  expect(comparisons.filter(c => c.source === ecbGfsDebtDue)).toHaveLength(22);
  for (const [who, source] of [
    ['BEL MLT PRT SWE', ecbGfsDebtDue],
    ['ISL LCA MUS TUR', wbQpsdDue],
  ] as const) {
    for (const iso of who.split(' ')) {
      expect(comparisons.some(c => c.iso3 === iso && c.source === source)).toBe(true);
    }
  }
  for (const row of comparisons) {
    expect(row.note).toContain(row.source === ecbGfsDebtDue ? '2025 Q4' : '60% minimum');
    expect(row.note).toContain('indirect comparison');
    expect(Math.abs(row.off!) <= 25).toBe(row.result === 'agrees');
  }
  const portugal = comparisons.find(c => c.iso3 === 'PRT')!;
  expect(portugal.value! / (1 + portugal.off! / 100)).toBeCloseTo(7.7, 10);
  expect(portugal.value).toBeCloseTo(1 / 0.273622, 10);
  expect(comparisons.find(c => c.iso3 === 'LCA')!.note).toContain('2024Q3');
  expect(comparisons.find(c => c.iso3 === 'CZE')!.note).toContain('estimated');
  expect(comparisons.find(c => c.iso3 === 'BEL')!.note).toContain('provisional');
});
test('all eight partial comparisons use the same quarter as the government totals', () => {
  const second = observed(dueWithinYear);
  expect(second.map(c => c.iso3).sort()).toEqual([
    'BGR',
    'DEU',
    'ITA',
    'LTU',
    'MLT',
    'ROU',
    'SVK',
    'SWE',
  ]);
  for (const c of second) {
    expect(c.note).toContain('2025Q4');
    expect(c.note).toContain('partial');
    expect(c.year).toBe(2025);
    expect(c.source).toBe(wbQpsdDue);
    expect(c.own).toBe(true);
  }
});
