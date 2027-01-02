import { describe, expect, it } from 'vitest';
import { assign, WAYS } from './unassignedTax';

const taxes = {
  income: 10,
  social: 20,
  profit: 30,
  consumption: 40,
  property: 5,
  trade: 5,
  other: 8,
};
const total = (all: object): number =>
  (Object.values(all) as number[]).reduce((sum, one) => sum + one, 0);

describe('a trial of who paid the income tax without a known payer', () => {
  it('moves it between three taxes and changes no total', () => {
    for (const way of WAYS) {
      const { taxes: after, left } = assign(taxes, { amount: 6, byPeople: 0.25 }, way);
      expect(total(after), way).toBeCloseTo(total(taxes), 12);
      expect(left, way).toBe(0);
      expect([after.social, after.consumption, after.property, after.trade]).toEqual([
        20, 40, 5, 5,
      ]);
    }
    expect(assign(taxes, { amount: 6, byPeople: 0.25 }, 'kept').taxes).toEqual(taxes);
    const split = assign(taxes, { amount: 6, byPeople: 0.25 }, 'as the known part');
    expect([split.toPeople, split.toCompanies]).toEqual([1.5, 4.5]);
  });

  it('takes no more than other taxes hold, and says what is left', () => {
    const { taxes: after, left } = assign(taxes, { amount: 9, byPeople: 0 }, 'companies');
    expect(after.other).toBe(0);
    expect(after.profit).toBe(38);
    expect(left).toBe(1);
    expect(assign({ ...taxes, other: -1 }, { amount: 9, byPeople: 0 }, 'companies').left).toBe(9);
  });

  it('refuses a correction below zero', () => {
    expect(() => assign(taxes, { amount: -1, byPeople: 0 }, 'people')).toThrow('zero or more');
  });
});
