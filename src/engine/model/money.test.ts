import { describe, expect, it } from 'vitest';
import type { Book } from './book';
import { beginMoney } from './money';
import type { Work } from './month';

describe('money', () => {
  it("leaves prices and the rate where they started under 'none', and refuses a kind that does not run yet", () => {
    const money = beginMoney('none', { policyRate0: () => 0.04 });
    const first = money.step(1, {} as Work, {} as Book);
    expect({ ...first }).toEqual({
      inflation: 0,
      priceLevel: 1,
      policyRate: 0.04,
      realRate: 0,
      ratePush: 0,
      spendingPush: 0,
      investmentPush: 0,
    });
    expect(money.step(2, {} as Work, {} as Book)).toBe(first);
    expect(() => beginMoney('target', { policyRate0: () => 0.04 })).toThrow(/does not run yet/);
  });
});
