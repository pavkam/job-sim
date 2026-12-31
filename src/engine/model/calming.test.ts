import { expect, it } from 'vitest';
import { exampleCountry } from '../example';
import { calmingOf } from './calming';

const path = (values: readonly number[]) =>
  exampleCountry(
    'TUR',
    Object.fromEntries(values.map((value, k) => [`inflation_expected_by_year:${2026 + k}`, value])),
  );

it('says how far prices still have to calm down, and that the usual rate comes down with them', () => {
  const calming = calmingOf(path([0.3, 0.2, 0.1, 0.05, 0.05, 0.05]), 2026)!;
  const [start, later, end] = [0, 24, 120].map(month => calming.above(month));
  expect(start).toBeGreaterThan(later!);
  expect(later).toBeGreaterThan(0.01);
  expect(end).toBeCloseTo(0, 12);
  expect(calming.usualRate(0)).toBe(0);
  // Eighteen months ahead of the start stands the middle of 2027, 20%. In the end prices rise by 5%.
  expect(calming.usualRate(120)).toBeCloseTo(0.05 - 0.2, 12);
});

it('gives no more room to a bank whose prices will rise faster, and says nothing where nobody publishes anything', () => {
  const calming = calmingOf(path([0.01, 0.02, 0.03, 0.03, 0.03, 0.03]), 2026)!;
  expect(calming.usualRate(60)).toBe(0);
  expect(calming.above(0)).toBeLessThan(0);
  expect(calmingOf(exampleCountry('TUR', {}), 2026)).toBeUndefined();
});

it('takes no room from a bank for a height that prices have yet to reach', () => {
  // Up in the second and third year, and down to where they were.
  const bump = calmingOf(path([0.01, 0.02, 0.027, 0.01, 0.01, 0.01]), 2026)!;
  // The same, and in the end prices rise more slowly than today.
  const lower = calmingOf(path([0.02, 0.02, 0.035, 0.01, 0.01, 0.01]), 2026)!;
  for (const month of [0, 12, 24, 60, 120]) {
    expect(bump.usualRate(month)).toBeCloseTo(0, 12);
  }
  expect(lower.usualRate(120)).toBeCloseTo(0.01 - 0.02, 12);
  // Where prices only calm down, the height they come from is the one that the bank sees, 18 months ahead.
  const falls = [0.3, 0.2, 0.1, 0.05, 0.05, 0.05];
  const calms = calmingOf(path(falls), 2026)!;
  for (const month of [0, 6, 12, 24, 60]) {
    expect(calms.usualRate(month)).toBe(
      Math.min(0, calms.inflation(month + 18) - calms.inflation(18)),
    );
  }
});

it('goes by last year in a run of the past, which begins before the published path', () => {
  const country = exampleCountry('BRA', {
    inflation: 0.09,
    inflation_expected: 0.04,
    'inflation_expected_by_year:2026': 0.05,
  });
  const calming = calmingOf(country, 2014)!;
  expect(calming.above(0)).toBeCloseTo(0.05, 12);
  expect(calming.above(60)).toBeCloseTo(0.05, 12);
  expect(calming.usualRate(60)).toBe(0);
});
