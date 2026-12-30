import { describe, expect, it } from 'vitest';
import { normalTaxation } from './taxation';

const brings = {
  income: 100,
  social: 60,
  profit: 40,
  consumption: 80,
  property: 10,
  trade: 5,
  other: 5,
};
const taxes = normalTaxation({ brings, onIncome: 1.5 });

describe('normal taxation', () => {
  it('brings in the same while nothing moves', () => {
    expect([
      taxes.onPay({ jobs: 1, pay: 1, income: 1 }),
      taxes.onSpending(0, 1000),
      taxes.onImports(0),
      taxes.onProfits(0),
      taxes.onHomes(0),
    ]).toEqual([0, 0, 0, 0, 0]);
  });

  it('loses in proportion to jobs, and more than in proportion to pay', () => {
    expect(taxes.onPay({ jobs: 0.9, pay: 1, income: 0.9 })).toBeCloseTo(-10 - 6, 10);
    expect(taxes.onPay({ jobs: 1, pay: 0.9, income: 0.9 })).toBeCloseTo(
      100 * (0.9 ** 1.5 - 1) - 6,
      10,
    );
  });

  it('takes from spending, imports and homes by what they lose', () => {
    expect(taxes.onSpending(-100, 1000)).toBeCloseTo(-8, 10);
    expect(taxes.onImports(-0.2)).toBeCloseTo(-1, 10);
    expect(taxes.onHomes(-0.5)).toBeCloseTo(-5, 10);
  });

  it('never loses more than a tax brought in', () => {
    expect(taxes.onProfits(-3)).toBe(-40);
    expect(taxes.onImports(-3)).toBe(-5);
  });
});
