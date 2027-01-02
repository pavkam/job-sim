import { test, expect } from 'vitest';
import { industryShare, method, maths } from '../data/lib/employment-split.mjs';

// Canada, earlier employment shares and OECD Trade in Employment, EMPN, 2022.
test('manufacturing keeps the ILO section and uses OECD people to divide it', () => {
  // The independently rounded section total is 1,719,500. The split
  // partitions the 1,719,400 people in the component rows exactly.
  const components = [
    316100, 35700, 190700, 231900, 7000, 95700, 104800, 59000, 247700, 145500, 94800, 190500,
  ];
  const section = components.reduce((sum, n) => sum + n, 0);
  expect(section).toBe(1719400);
  expect(industryShare(0.087836, 316100, section)).toBe(0.016148);
  expect(method.formula).toContain(
    'ILO share of jobs in the section × OECD workers in the industry',
  );
  expect(maths.formula_tex.indexOf('ILO')).toBeLessThan(maths.formula_tex.indexOf('OECD'));
});
test('transport and logistics partition the earlier jobs share', () => {
  const a = industryShare(0.045446, 496900 + 15800 + 74200, 1021600);
  const b = industryShare(0.045446, 256500 + 178200, 1021600);
  expect([a, b]).toEqual([0.026108, 0.019338]);
  expect(a + b).toBeCloseTo(0.045446, 6);
  expect(() => industryShare(0.045446, 0, 0)).toThrow();
  expect(() => industryShare(0.045446, 12, 10)).toThrow();
});
