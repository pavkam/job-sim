import { describe, expect, it } from 'vitest';
import { linkBanks } from './banks';
import { followingCurrency, ownCurrency, sharedCurrency } from './model/currency';
import type { MoneyTold } from './model/money';

const told = (over: Partial<MoneyTold>): MoneyTold => ({
  inflation: 0,
  outputGap: 0,
  unsold: 0,
  short: 0,
  above: 0,
  felt: 1,
  change: 0,
  bonds: 0,
  lasts: 0,
  bankNow: { needed: 0, forGap: 0, forPrices: 0 },
  interest: 0,
  homePrices: 0,
  heldBack: 0,
  wished: 0,
  ...over,
});
const dollar = ownCurrency(0.04, 'USD');
const peg = followingCurrency('peg', 0.045, {}, { follows: 'USD' });
const large = sharedCurrency(0.02, 0.3, {}, 'EUR');
const small = sharedCurrency(0.02, 0.1, {}, 'EUR');

describe('banks of several countries', () => {
  it('tell their rate to whoever holds on to their money, a month later', () => {
    const { heard, pass } = linkBanks([dollar, peg], 3);
    pass([told({ change: -0.01, bonds: 0.002, lasts: 9 }), told({ change: 0.5 })], 2);
    expect(heard[0]).toBeUndefined();
    expect(Array.from(heard[1]!.anchor!.change)).toEqual([0, 0, -0.01, 0]);
    expect(heard[1]!.anchor!.bonds[2]).toBe(0.002);
    expect(heard[1]!.anchor!.lasts[2]).toBe(9);
  });

  it('see all who share a currency together, each by its part of their GDP', () => {
    const { heard, pass } = linkBanks([large, dollar, small], 2);
    pass([told({ outputGap: -0.04 }), told({ outputGap: 9 }), told({ outputGap: 0 })], 1);
    expect(heard[0]).toEqual(heard[2]);
    expect(heard[0]!.together!.weight).toBeCloseTo(0.4, 12);
    expect(heard[0]!.together!.outputGap[1]).toBeCloseTo(-0.03, 12);
  });

  it('leave a member that is alone in the run to its own eyes, and a peg without its bank as it was', () => {
    expect(linkBanks([large, peg], 2).heard).toEqual([undefined, undefined]);
  });

  it('pass a rate on through a money that itself holds on to another, a month later each time', () => {
    const inBetween = followingCurrency('peg', 0.05, {}, { follows: 'USD', code: 'HKD' });
    const last = followingCurrency('peg', undefined, {}, { follows: 'HKD' });
    const { heard, pass } = linkBanks([last, inBetween, dollar], 3);
    pass([told({}), told({}), told({ change: -0.01 })], 1);
    expect(heard[1]!.anchor!.change[1]).toBe(-0.01);
    expect(heard[0]!.anchor!.change[1]).toBe(0);
    expect(heard[0]!.anchor!.rate).toBe(0.05);
    pass([told({}), told({ change: heard[1]!.anchor!.change[1]! }), told({ change: -0.02 })], 2);
    expect(heard[0]!.anchor!.change[2]).toBe(-0.01);
  });

  it('let a country that holds on to the euro hear any of its members', () => {
    const { heard, pass } = linkBanks(
      [followingCurrency('peg', 0.03, {}, { follows: 'EUR' }), small, large],
      1,
    );
    pass([told({}), told({ change: -0.005 }), told({ change: -0.005 })], 1);
    expect(heard[0]!.anchor!.change[1]).toBe(-0.005);
  });
});
