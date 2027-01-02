import { expect, test } from 'vitest';
import { indianDebt } from './india-bulletin.mjs';
import { duration, lawFacts, lagosAdvance, fundValue, traceRent } from './national-cases.mjs';

// Invented numbers. Each block has different weight. State governments
// within other holders must never count twice.
const labels = [
  'Commercial Banks',
  'Co-operative Banks',
  'Non-Bank PDs',
  'Insurance Companies',
  'Mutual Funds',
  'Provident Funds',
  'Pension Funds',
  'Financial Institutions',
  'Corporates',
  'Foreign Portfolio Investors',
  'RBI',
  'Others',
];
function block(title: string, letter: string, total: number, bank: number) {
  const shares = [bank, 2, 3, 6, 5, 4, 3, 2, 5, 10, 10, 50 - bank];
  return [
    title,
    'Category 2025 2026 Jun. Sep. Dec. Mar. Jun. 1 2 3 4 5 (' +
      letter +
      ') Total (in ₹ Crore) 1 2 3 4',
    total,
    ...shares.map((share, index) => index + 1 + '. ' + labels[index] + ' 1 2 3 4 ' + share),
    '12.1 State Governments 1 2 3 4 2',
  ].join(' ');
}
const sample = [
  '47. Ownership Pattern of Central and State Governments Securities Date : Nov 25, 2026',
  block('Central Government Dated Securities', 'A', 300, 30),
  block('State Governments Securities', 'B', 100, 10),
  block('Treasury Bills', 'C', 100, 20),
  'Notes:',
].join(' ');
test('uses the named June columns and weights, then replaces portfolio holdings', () => {
  const { parts, rounded, portfolio, debt } = indianDebt(sample, 40, 50, 400);
  expect(debt).toBe(200);
  expect(portfolio).toBeCloseTo(0.1);
  expect(parts.abroad).toBeCloseTo(0.2);
  expect(parts.banks).toBeCloseTo(((0.24 + 0.02 + 0.03) * 0.8) / 0.9);
  expect(parts.others).toBeCloseTo(((0.05 + 0.26) * 0.8) / 0.9);
  expect(rounded).toBeCloseTo(1, 3);
});
test('refuses another bulletin, a bad table or an access denial', () => {
  for (const bad of [
    sample.replace('47.', '45.'),
    sample.replace('Nov 25', 'Oct 25'),
    sample.replace('Mar. Jun.', 'Mar. Sep.'),
    sample.replace('Non-Bank PDs', 'Other'),
    sample.replace('1. Commercial Banks', '2. Co-operative Banks'),
    '<title>Request Rejected</title> ' + sample,
  ]) {
    expect(() => indianDebt(bad, 40, 50, 400)).toThrow();
  }
  expect(() => indianDebt(sample, 400, 50, 400)).toThrow();
});
test('the 2011 example needs covered Lagos premises and a known tenancy', () => {
  expect(lagosAdvance(true, 'new')).toBe(12);
  expect(lagosAdvance(true, 'sitting monthly')).toBe(6);
  expect(lagosAdvance(true, 'sitting yearly')).toBe(12);
  expect(lagosAdvance(false, 'new')).toBeUndefined();
  expect(lagosAdvance(true, 'unknown')).toBeUndefined();
});
test('a change in contribution history can move the last benefit', () => {
  expect([11, 12, 36, 47, 48, 60, 143, 144, 156].map(n => duration('VNM', n))).toEqual([
    0, 3, 3, 3, 4, 5, 11, 12, 12,
  ]);
  expect([5, 6, 24, 25, 60, 120, 121, 180, 181, 240, 241].map(n => duration('IRN', n))).toEqual([
    0, 6, 6, 12, 12, 12, 18, 18, 26, 26, 36,
  ]);
  for (const [iso, year, rate, last] of [
    ['IRN', 1990, 0.55, 36],
    ['VNM', 2026, 0.6, 12],
  ] as const) {
    const facts = lawFacts(iso);
    expect(facts.every(f => f.year === year)).toBe(true);
    expect(facts.map(f => [f.indicator, f.category, f.value])).toEqual([
      ['benefit_replacement', '', rate],
      ['benefit_months', '', last],
      ['benefit_steps', 'm1', rate],
      ['benefit_steps', 'm' + (last + 1), 0],
      ['benefit_paid_months', '', last],
    ]);
  }
});
test('fiscal year, budget plan and GDP currency remain distinct', () => {
  expect(fundValue('AUS', 2994326857000)).toBe(0.09682);
  expect(fundValue('KOR', 1881747653000)).toBe(0.1233);
  expect(() => fundValue('KOR', 2994326857000)).toThrow();
  expect(fundValue('NOR')).toBe(0.8674);
  expect(fundValue('SGP')).toBe(0.174);
});
test('all rent estimates carry one dated proxy warning', () => {
  for (const indicator of [
    'actual_rent_share',
    'actual_rent_share_by_income',
    'home_tenure_by_income',
  ]) {
    const note = traceRent('IND', indicator, 'An estimate.');
    expect(note).toContain('13.1%');
    expect(traceRent('IND', indicator, note)).toBe(note);
    expect(traceRent('BRA', indicator, 'A survey.')).toBe('A survey.');
  }
});
