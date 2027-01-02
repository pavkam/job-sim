import { test, expect } from 'vitest';
import {
  ownBusinessTakings,
  capitalBorrowed,
  fullTimeHoursFill,
  hoursFill,
  reportedSurvival,
} from '../../model/methods';
import survey from '../data/lib/pay/own_earnings.json' with { type: 'json' };
import { spreadByRule } from '../data/lib/pay/rule_earnings';
import { sizeCoverage } from '../data/lib/size-total';

test('size class shares disclose the denominator when published totals differ', () => {
  expect(sizeCoverage(78, 100)).toContain('78.0%');
  expect(sizeCoverage(112, 100)).toContain('112.0%');
  expect(sizeCoverage(999, 1000)).toBe('');
  expect(sizeCoverage(100, undefined)).toBe('');
  expect(sizeCoverage(100, 0)).toBe('');
});

test('the two kinds of borrowed work weeks name the right group of peers', () => {
  expect(fullTimeHoursFill.inputs).toEqual(['full_time_hours']);
  expect(hoursFill.inputs).toEqual(['hours_by_occupation']);
  expect(fullTimeHoursFill.explanation).toContain('fewer than four');
  expect(hoursFill.explanation).toContain('same region');
});

test('a reported survival rate and the two balance sheet bases are explicit', () => {
  expect(reportedSurvival.formula).toContain('percentage / 100');
  expect(capitalBorrowed.explanation).toContain('table 710');
  expect(capitalBorrowed.explanation).toContain('table 720');
});

test('the comparison of annual earnings uses the same population and both example spreads', () => {
  const seen = survey.tables[2023].own.full;
  const words = ownBusinessTakings.explanation;
  expect(words).toContain('$' + seen.at[2]!.toLocaleString('en-US'));
  expect(words).toContain((seen.at[4]! / seen.at[2]!).toFixed(2));
  expect(words).toContain(((seen.zero + seen.loss) * 100).toFixed(2) + '%');
  for (const [differ, months] of [
    [0.4, 12],
    [0.9, 36],
  ] as const) {
    const tried = spreadByRule(
      { differ, finds: 1 / months, stops: 0.0025, asked: 0.0075 },
      { cost: 6, without: 1, customers: 1000 },
    );
    expect(words).toContain(tried.against(0.9).toFixed(2));
  }
  expect(survey.missing.length).toBeGreaterThan(0);
  expect(words).toContain('unverified');
});
