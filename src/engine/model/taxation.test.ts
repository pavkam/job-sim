import { describe, expect, it } from 'vitest';
import { normalTaxation, shopTaxes } from './taxation';

const brings = {
  income: 100,
  social: 60,
  profit: 40,
  consumption: 80,
  property: 10,
  trade: 5,
  other: 5,
};
const taxes = normalTaxation({ brings, onPay: 150 });

describe('normal taxation', () => {
  it('brings in the same while nothing moves', () => {
    expect([
      taxes.onPay(150),
      taxes.onSpending(0, 1000),
      taxes.onImports(0),
      taxes.onProfits(0),
      taxes.onHomes(0),
    ]).toEqual([0, 0, 0, 0, 0]);
  });

  it('loses what people at work pay less', () => {
    expect(taxes.onPay(130)).toBe(-20);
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

describe('a change at the till', () => {
  it('only the imported part bears duty, and the same money buys less by exactly the extra charge', () => {
    const price = shopTaxes(brings, 1000, 400, 0.2, { consumption: () => 0.5, customs: () => 1 })(
      1,
    );
    expect(price.sales).toBeCloseTo(0.04, 12);
    expect(price.customs).toBeCloseTo(0.0025, 12);
    for (const budget of [0, 20, 1_000_000]) {
      const bought = budget + price.volume(budget);
      expect(bought * (1 + price.perDollar)).toBeCloseTo(budget, 8);
    }
    expect(shopTaxes(brings, 1000, 0, 0.2, { customs: () => 1 })(1).customs).toBe(0);
    expect(shopTaxes(brings, 1000, 400, 0, { customs: () => 1 })(1).customs).toBe(0);
    expect(shopTaxes(brings, 1000, 400, 1, { customs: () => 1 })(1).customs).toBeCloseTo(0.005, 12);
  });
  it('a cut reaches buyers in full but never refunds more than the original tax', () => {
    const price = shopTaxes(brings, 1000, 400, 0.2, { consumption: () => -2, customs: () => -3 })(
      1,
    );
    expect(price.volume(917.5)).toBeCloseTo(82.5, 10);
    expect(() => shopTaxes(brings, 1000, 400, 0.2, { consumption: () => NaN })(1)).toThrow(
      'finite',
    );
  });
});
