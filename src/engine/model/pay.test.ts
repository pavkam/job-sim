import { expect, it } from 'vitest';
import { payStep } from './pay';

const RULES = { payMonths: 12, neverCut: 0.28 };
/** Pay after so many months on the way to nine tenths of what it was. */
const after = (months: number, usualRise: number): number => {
  let pay = 1;
  for (let m = 0; m < months; m++) {
    pay += payStep(pay, 0.9, usualRise, RULES);
  }
  return pay;
};

it('lets pay fall behind prices without a cut where they rise fast, and more slowly where they stand still', () => {
  const free = 0.9 + 0.1 * (11 / 12) ** 6;
  expect(after(6, 0.35)).toBeCloseTo(free, 12);
  expect(after(6, 0.02)).toBeGreaterThan(after(6, 0.35));
  expect(after(6, 0)).toBeGreaterThan(after(6, 0.02));
});

it('gets there in the end, and holds nothing back when pay rises', () => {
  expect(after(600, 0)).toBeCloseTo(0.9, 9);
  expect(payStep(1, 1.12, 0, RULES)).toBeCloseTo(0.01, 12);
});
