import { expect, test } from 'vitest';
import {
  bahrain,
  countries,
  debt,
  peerDetails,
  rates,
  targets,
} from '../data/lib/bank-publications.mjs';
import { comparison } from '../data/lib/company-rates.mjs';

test('takes the one-week column only on the stated date and catches a change in the headings', () => {
  const rows = `data.addColumn('number', 'O/N Deposit Rate');
 data.addColumn('number', 'One Week Deposit Rate');
 data.addRow([new Date(2026, 8, 16), 4.500, 4.750, 5.250])
 data.addRow([new Date(2026, 11, 9), 4.750, 5.000, 5.500])`;
  expect(bahrain(rows)).toEqual({ overnight: 0.0475, key: rates.BHR[0] });
  expect(() => bahrain(rows.replace('One Week', 'One Month'))).toThrow();
  expect(() => bahrain(rows.replace('11, 9', '10, 9'))).toThrow();
  expect(() => bahrain(rows.replace('5.000', '4.750'))).toThrow();
});

test('excludes the borrower, estimates, old rates and other income levels before taking the middle gap', () => {
  const observed = (iso3: string, value: number, year = '2025', quality = 'measured') => ({
    iso3,
    value,
    year,
    quality,
  });
  const entries = [
    observed('A', 0.06),
    observed('B', 0.07),
    observed('C', 0.08),
    observed('D', 0.09),
    observed('E', 0.22),
    observed('F', 0.7, '2023'),
    observed('G', 0.9, '2025', 'estimated'),
    observed('H', 0.1),
    observed('I', 0.12),
  ];
  const loan = new Map(entries.map(row => [row.iso3, row]));
  const policy = new Map(entries.slice(0, -1).map(({ iso3 }) => [iso3, observed(iso3, 0.05)]));
  const level = new Map(entries.map(({ iso3 }) => [iso3, iso3 === 'H' ? 'one' : 'two']));
  const { usual, usualScore } = comparison(loan, policy, level);
  expect(usualScore.count).toBe(6);
  expect(usual('E').count).toBe(4);
  expect(usual('E').gap).toBeCloseTo(2.5, 10);
  expect(usual('F').gap).toBeCloseTo(3, 10);
  expect(usual('H').count).toBe(5);
  expect(peerDetails('MMR', 0.09, 0.049525, 18)).toContain('4.9525 percentage points');
  expect(peerDetails('BHR', 0.05, 0.0166, 41)).toContain('9 December 2026');
});

test('distinguishes the dated inflation goals from the interest rates and any savings reserve', () => {
  expect([targets.CAN[0], targets.DOM[0], targets.ISL[0], targets.KAZ[0]]).toEqual([
    0.02, 0.04, 0.025, 0.05,
  ]);
  expect(targets.ISL[1]).toContain('27 March 2001');
  expect(targets.KAZ[1]).toMatch(/2015.*2023/);
  expect([rates.MMR[0], rates.PAK[0], rates.TUN[0]]).toEqual([0.09, 0.12, 0.07]);
  expect(rates.MMR[2]).toContain('15 October 2026');
  expect(rates.MMR[3]).toContain('no December reading');
});

test('all six regional debt goals name both publications and leave annual borrowing separate', () => {
  expect(countries).toEqual(['ATG', 'DMA', 'GRD', 'KNA', 'LCA', 'VCT']);
  expect(debt.locator).toMatch(/7 July 2023.*2 March 2023.*60% of GDP by 2035/);
  expect(debt.note).toContain('no annual ceiling');
});
