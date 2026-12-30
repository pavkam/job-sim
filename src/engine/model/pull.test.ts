import { expect, it } from 'vitest';
import { beginPull } from './pull';
import type { Rules } from './rules';

const RULES = { tradeSoon: 0.9, tradeInTheEnd: 2, tradeMonths: 34 } as Rules;
const after = (
  months: number,
  setup: { priceAbroad?: (homePrice: number) => number; billedAtHome: number },
  now: object,
) => {
  const pull = beginPull(RULES, { kept: 0.7, ...setup });
  for (let m = 1; m <= months; m++) {
    pull.step({ homePrice: 1, value: 1, ...now });
  }
  return pull;
};

it('gains customers in full for a money that stays a tenth lower, in whatever money it bills', () => {
  const tenth = -Math.log(0.9);
  for (const billedAtHome of [0, 0.5, 1]) {
    const long = after(360, { billedAtHome }, { value: 0.9 });
    // 0.7 of what it sells is made at home, and only that gets cheaper for others.
    expect(long.exports(360)).toBeCloseTo(0.7 * 2 * tenth, 3);
    expect(long.replaced(360)).toBeCloseTo(0.7 * 0.7 * 2 * tenth, 3);
  }
  // At first only the bills in its own money get cheaper.
  const soon = [0, 1].map(billedAtHome => after(3, { billedAtHome }, { value: 0.9 }).exports(3));
  expect(soon[0]!).toBeLessThan(0.3 * soon[1]!);
});

it('wins no customers with prices that fall everywhere', () => {
  expect(
    after(120, { priceAbroad: price => price, billedAtHome: 1 }, { homePrice: 0.9 }).exports(120),
  ).toBeCloseTo(0, 12);
  // Its money can still be worth less than that of others.
  expect(
    after(120, { priceAbroad: price => price, billedAtHome: 1 }, { value: 0.9 }).exports(120),
  ).toBeGreaterThan(0.1);
  expect(after(120, { billedAtHome: 1 }, { homePrice: 0.9 }).exports(120)).toBeGreaterThan(0.1);
  // Where prices fell further abroad than here, goods from here are the dear ones.
  expect(
    after(120, { priceAbroad: () => 0.8, billedAtHome: 1 }, { homePrice: 0.9 }).exports(120),
  ).toBeLessThan(-0.1);
});
