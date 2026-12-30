import { describe, expect, it } from 'vitest';
import type { Book } from './book';
import type { Effects } from './effects';
import { CLOSE_WITHIN, FELT_WITHIN, holds } from './centralBank';
import {
  followingCurrency,
  ownCurrency,
  sharedCurrency,
  stillMoney,
  type Currency,
} from './currency';
import { beginMoney, PUSH_PER_EFFECT } from './money';
import type { Work } from './month';

/** All the bank reads of the labour market itself. */
const NOBODY_INFORMAL = { informalNet: 0 } as Work;

/** The money effects at the defaults of data/effects/money.csv. */
const RULES: Record<string, number> = {
  phillips_slope: -0.2,
  phillips_kink: 0.05,
  inflation_anchoring: 0.8,
  rate_rule_inflation: 1.5,
  rate_smoothing: 0.85,
  rate_floor: 0,
  qe_points: 1.2,
  rate_on_gdp_slump: 0.6,
  rate_unemployment_fade: 0.01,
  rate_on_gdp: -0.006,
  cost_price_pass_through: 0.85,
  // Normal unemployment stands still here, but in the test of its own.
  nairu_follow_speed: 0,
};
const effects = { of: (id: string) => RULES[id]! } as unknown as Effects;
/**
 * A book whose unemployment stands this far above its start, with GDP below what companies can make by twice as much (Okun), so
 * that the rule on the output gap cuts as the rule on unemployment would.
 */
const bookWith = (gap: number) =>
  ({
    change: (id: string) => (id === 'gdp' ? -2 * gap * 1000 : id === 'capacity' ? 0 : gap),
    part: () => 0,
  }) as unknown as Book;
/** One of each kind, all with a rate of 4% at the start, the union's member with a quarter of its GDP. */
const CURRENCIES = {
  target: ownCurrency(0.04),
  union: sharedCurrency(0.04, 0.25, {
    decidedBy: 'the European Central Bank',
    members: 'the euro',
  }),
  peg: followingCurrency('peg', 0.04, {}),
  basket: followingCurrency('basket', 0.04, {}),
  dollarised: followingCurrency('dollarised', 0.04, {}),
} satisfies Record<string, Currency>;
const setup = {
  effects,
  gdp0: 1000,
  consumption0: 600,
  investment0: 200,
};
const run = (use: keyof typeof CURRENCIES | Currency, gap: number, months: number, more = {}) => {
  const money = beginMoney(typeof use === 'string' ? CURRENCIES[use] : use, { ...setup, ...more });
  let now = money.step(1, NOBODY_INFORMAL, bookWith(gap));
  for (let m = 2; m <= months; m++) {
    now = money.step(m, NOBODY_INFORMAL, bookWith(gap));
  }
  return now;
};

describe('money', () => {
  it('passes a part of the pay companies save on to prices over some years, and counts it as inflation', () => {
    // 10 a year saved on what is still made, with nobody out of work: prices fall by the part passed on, and nothing else moves them.
    const money = beginMoney(CURRENCIES.peg, { ...setup, savedPay: () => 10, months: 120 });
    let now = money.step(1, NOBODY_INFORMAL, bookWith(0));
    for (let m = 2; m <= 120; m++) {
      now = money.step(m, NOBODY_INFORMAL, bookWith(0));
    }
    // Within some years nearly all of it: a twenty-fourth of what is left each month.
    expect(now.cheaper).toBeGreaterThan(0.99 * 0.85 * 10);
    expect(now.cheaper).toBeLessThan(0.85 * 10);
    // Prices also follow what people come to expect, so they end a little below what the saving alone gives.
    expect(now.priceLevel).toBeLessThan(1 - (0.85 * 10) / 1000 + 1e-4);
    expect(now.priceLevel).toBeGreaterThan(1 - (2 * 0.85 * 10) / 1000);
    const run = money.finish!();
    const costs = run.priceLevel.causes.find(({ id }) => id === 'costs')!;
    expect(costs.values[120]!).toBeLessThan(0);
    const parts = run.priceLevel.causes.reduce((sum, { values }) => sum + values[120]!, 0);
    expect(parts).toBeCloseTo(run.priceLevel.values[120]! - 1, 10);
  });

  it('leaves prices and the rate where they started where nothing is known of the money, and needs the effects for any other', () => {
    const money = beginMoney(stillMoney, {});
    const first = money.step(1, NOBODY_INFORMAL, {} as Book);
    const { expectedRate, ...rest } = first;
    expect(expectedRate(5)).toBeUndefined();
    expect(rest).toEqual({
      inflation: 0,
      priceLevel: 1,
      policyRate: 0,
      realRate: 0,
      ratePush: 0,
      spendingPush: 0,
      investmentPush: 0,
      cheaper: 0,
      costLevel: 1,
    });
    expect(money.step(2, NOBODY_INFORMAL, {} as Book)).toBe(first);
    expect(() => beginMoney(CURRENCIES.basket, {})).toThrow(/needs the effects/);
  });

  it('moves nothing without a slump', () => {
    for (const use of ['target', 'union', 'peg'] as const) {
      const now = run(use, 0, 60);
      const moved = [
        now.inflation,
        now.priceLevel - 1,
        now.policyRate - 0.04,
        now.realRate,
        now.spendingPush,
      ];
      expect(moved.every(x => x === 0)).toBe(true);
    }
  });

  it('lowers prices no further once unemployment is past the kink, because pay is seldom cut', () => {
    // Ten points more out of work push as hard as five: in the long run a quarter more, once expectations follow.
    const deep = run('target', 0.1, 360);
    expect(deep.inflation).toBeCloseTo((-0.2 * 0.05) / 0.8, 5);
    expect(run('target', 0.05, 360).inflation).toBeCloseTo(deep.inflation, 8);
    // Fourteen years of a deep slump take prices about 1.2% a year below their path, not a quarter in all.
    expect(1 - run('target', 0.1, 168).priceLevel).toBeLessThan(0.17);
  });

  it('lets the push of a lasting slump fade, as normal unemployment follows it', () => {
    RULES.nairu_follow_speed = 0.1;
    try {
      const early = run('target', 0.05, 24);
      const late = run('target', 0.05, 360);
      expect(early.inflation).toBeLessThan(0);
      // After thirty years at five points more, normal unemployment has nearly caught up: the push is nearly gone.
      expect(late.inflation).toBeLessThan(0);
      expect(Math.abs(late.inflation)).toBeLessThan(0.2 * Math.abs(early.inflation));
    } finally {
      RULES.nairu_follow_speed = 0;
    }
  });

  it('lowers prices a little and the rate by the rule, at most to the floor', () => {
    // One point more unemployment: the curve lowers inflation by 0.2 points, a quarter more once expectations follow.
    const now = run('target', 0.01, 240);
    expect(now.inflation).toBeCloseTo(-0.002 / 0.8, 5);
    // A gap that lasts: the bank cuts on until the floor, since its cut never closes a gap that stays.
    expect(now.policyRate).toBe(0);
    expect(run('target', 0.1, 120).policyRate).toBe(0);
    // It moves to the rate that closes the gap over the 18 months until its rate is felt in full: with GDP 2% below what
    // companies can make and 0.6% of GDP per point of rate, 2/0.6 points over 18 months. The first month in full, then by less,
    // since a part of its help is on its way.
    const money = beginMoney(CURRENCIES.target, { ...setup, months: 12 });
    for (let m = 1; m <= 12; m++) {
      money.step(m, NOBODY_INFORMAL, bookWith(0.01));
    }
    const closing = money.finish!().policyRate!.causes.find(({ id }) => id === 'sales')!.values;
    expect(closing[2]).toBeCloseTo(-0.02 / 0.6 / CLOSE_WITHIN, 10);
    expect(closing[12]! - closing[11]!).toBeLessThan(0);
    expect(closing[12]! - closing[11]!).toBeGreaterThan(closing[2]!);
    // Cheaper money pushes spending and investment up, by their shares.
    expect(now.spendingPush).toBeGreaterThan(0);
    expect(now.spendingPush / now.investmentPush).toBeCloseTo(3, 6);
  });

  it('hands the run its rate and prices, with causes that add up, and says who decides', () => {
    const money = beginMoney(CURRENCIES.union, { ...setup, months: 120 });
    for (let m = 1; m <= 120; m++) {
      money.step(m, NOBODY_INFORMAL, bookWith(m < 60 ? 0.08 : 0.02));
    }
    const made = money.finish!();
    expect(made).toMatchObject({
      regime: 'union',
      decidedBy: 'the European Central Bank',
      members: 'the euro',
    });
    for (const series of [made.policyRate!, made.priceLevel]) {
      for (const m of [1, 30, 61, 120]) {
        const sum = series.causes.reduce((all, { values }) => all + values[m]!, 0);
        expect(sum).toBeCloseTo(series.values[m]! - series.baseline, 12);
      }
    }
    expect(made.priceLevel.values[120]).toBeLessThan(1);
    const franc = followingCurrency('peg', 0.04, { decidedBy: 'the European Central Bank' });
    const peg = beginMoney(franc, { ...setup, months: 12 });
    expect(peg.finish!()).toMatchObject({
      regime: 'peg',
      decidedBy: 'the European Central Bank',
      policyRate: { causes: [] },
    });
  });

  it('cuts less for the jobless where inflation already stands far above what people expect', () => {
    const anchored = run('target', 0.01, 12);
    const high = run('target', 0.01, 12, { inflationAbove0: () => 0.05 });
    const halfway = run('target', 0.01, 12, { inflationAbove0: () => 0.015 });
    expect(high.policyRate).toBeGreaterThan(halfway.policyRate);
    expect(halfway.policyRate).toBeGreaterThan(anchored.policyRate);
    // Two points above or more: only falling prices move the bank.
    expect(high.policyRate).toBeCloseTo(
      run('target', 0.01, 12, { inflationAbove0: () => 0.2 }).policyRate,
      10,
    );
  });

  it("gives a basket and another country's currency the rate from abroad, as a peg", () => {
    const plain = ({ expectedRate, ...rest }: ReturnType<typeof run>) => ({
      ...rest,
      in5: expectedRate(5),
    });
    const peg = run('peg', 0.03, 120);
    expect(plain(run('basket', 0.03, 120))).toEqual(plain(peg));
    expect(plain(run('dollarised', 0.03, 120))).toEqual(plain(peg));
    expect(peg.policyRate).toBe(0.04);
  });

  /** GDP that lacks 2% for good, but for what the bank's help makes of it: the gap a month later. */
  const lastingGap = (use: 'target' | 'union', months: number, more = {}) => {
    const money = beginMoney(CURRENCIES[use], { ...setup, ...more });
    const gaps = [-0.02];
    for (let m = 1; m <= months; m++) {
      const gdp = gaps.at(-1)! * 1000;
      const book = { change: (id: string) => (id === 'gdp' ? gdp : 0), part: () => 0 };
      const now = money.step(m, NOBODY_INFORMAL, book as unknown as Book);
      gaps.push(-0.02 + (now.spendingPush + now.investmentPush) / PUSH_PER_EFFECT / 1000);
    }
    return gaps;
  };

  it('closes a gap that would last, and hardly passes it on the way', () => {
    const gaps = lastingGap('target', 240);
    expect(gaps.at(-1)).toBeCloseTo(0, 6);
    expect(Math.max(...gaps)).toBeLessThan(0.02 / 10);
    // Where inflation is high it waits, and gets there all the same.
    const slow = lastingGap('target', 1200, { inflationAbove0: () => 0.015 });
    expect(slow[36]).toBeLessThan(gaps[36]!);
    expect(slow.at(-1)).toBeCloseTo(0, 6);
  });

  it("closes the union's gap, not that of one member: with a quarter of the union, three quarters of it stay", () => {
    expect(lastingGap('union', 480).at(-1)).toBeCloseTo(-0.02 * 0.75, 6);
  });

  it('lets a union member move its bank by its weight, and a peg not at all', () => {
    // The first move, before any help is felt.
    const own = run('target', 0.01, 2).policyRate - 0.04;
    expect(run('union', 0.01, 2).policyRate - 0.04).toBeCloseTo(0.25 * own, 10);
    const pegged = run('peg', 0.01, 240);
    expect(pegged.policyRate).toBe(0.04);
    // Prices fall all the same, so money gets dearer after inflation and spending falls.
    expect(pegged.realRate).toBeGreaterThan(0);
    expect(pegged.spendingPush).toBeLessThan(0);
  });

  it('feels a held rate in full within about half a year, and buys bonds for part of a cut below the floor', () => {
    const held = run({ ...CURRENCIES.peg, bank: holds(0.01) }, 0, FELT_WITHIN * 6);
    expect(held.ratePush).toBeCloseTo(1, 2);
    const deep = run('target', 0.1, 240);
    // The rule wants far below zero; bonds stand in for qe_points of it. Expected inflation, a quarter point lower past the
    // kink, takes back a little.
    expect(deep.policyRate).toBe(0);
    expect(deep.realRate).toBeCloseTo(0 - 0.012 - 0.04 + (0.2 * 0.2 * 0.05) / 0.8, 4);
  });

  it('shows no rate where nobody publishes it, and takes that of the bank it follows', () => {
    const line = (value: number) => new Float64Array(13).fill(value);
    const anchor = { rate: 0.04, change: line(-0.01), bonds: line(0), lasts: line(6) };
    const unknown = beginMoney(followingCurrency('peg', undefined, {}, { follows: 'USD' }), {
      ...setup,
      months: 12,
      abroad: () => ({ anchor }),
    });
    const now = unknown.step(1, NOBODY_INFORMAL, bookWith(0));
    expect(now.policyRate).toBeCloseTo(0.03, 12);
    expect(now.realRate).toBeCloseTo(-0.01, 12);
    // A point lower for 6 months, then back within 18: over the year that is (6 + 6 - (0 + 1 + ... + 5) / 18) / 12 of the point.
    expect(now.expectedRate(1)).toBeCloseTo(0.04 - (0.01 * (12 - 15 / 18)) / 12, 12);
    expect(unknown.finish!().policyRate).toBeUndefined();
    const alone = beginMoney(followingCurrency('peg', undefined, {}, { follows: 'USD' }), setup);
    expect(alone.step(1, NOBODY_INFORMAL, bookWith(0)).expectedRate(1)).toBeUndefined();
  });
});
