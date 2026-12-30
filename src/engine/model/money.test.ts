import { describe, expect, it } from 'vitest';
import type { Book } from './book';
import type { Effects } from './effects';
import { beginMoney, FELT_WITHIN } from './money';
import type { Work } from './month';

/** The money effects at the defaults of data/effects/money.csv. */
const RULES: Record<string, number> = {
  phillips_slope: -0.2,
  phillips_kink: 0.05,
  inflation_anchoring: 0.8,
  rate_rule_inflation: 1.5,
  rate_rule_output_gap: 1,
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
  }) as unknown as Book;
const setup = {
  policyRate0: () => 0.04,
  unionWeight: () => 0.25,
  effects,
  gdp0: 1000,
  consumption0: 600,
  investment0: 200,
};
const run = (
  use: 'target' | 'union' | 'peg' | 'basket' | 'dollarised',
  gap: number,
  months: number,
  more = {},
) => {
  const money = beginMoney(use, { ...setup, ...more });
  let now = money.step(1, {} as Work, bookWith(gap));
  for (let m = 2; m <= months; m++) {
    now = money.step(m, {} as Work, bookWith(gap));
  }
  return now;
};

describe('money', () => {
  it('passes a part of the pay companies save on to prices over some years, and counts it as inflation', () => {
    // 10 a year saved on what is still made, with nobody out of work: prices fall by the part passed on, and nothing else moves them.
    const money = beginMoney('peg', { ...setup, savedPay: () => 10, months: 120 });
    let now = money.step(1, {} as Work, bookWith(0));
    for (let m = 2; m <= 120; m++) {
      now = money.step(m, {} as Work, bookWith(0));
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

  it("leaves prices and the rate where they started under 'none', and needs the effects for any other kind", () => {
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
      cheaper: 0,
      costLevel: 1,
    });
    expect(money.step(2, {} as Work, {} as Book)).toBe(first);
    expect(() => beginMoney('basket', { policyRate0: () => 0.04 })).toThrow(/needs the effects/);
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
    // The rule: 1.5 times inflation and twice the gap, smoothed, in full after twenty years.
    expect(now.policyRate).toBeCloseTo(0.04 + 1.5 * -0.0025 - 2 * 0.01, 4);
    expect(run('target', 0.1, 120).policyRate).toBe(0);
    // Cheaper money pushes spending and investment up, by their shares.
    expect(now.spendingPush).toBeGreaterThan(0);
    expect(now.spendingPush / now.investmentPush).toBeCloseTo(3, 6);
  });

  it('hands the run its rate and prices, with causes that add up, and says who decides', () => {
    const money = beginMoney('union', { ...setup, months: 120, regime: 'union|none|EMU' });
    for (let m = 1; m <= 120; m++) {
      money.step(m, {} as Work, bookWith(m < 60 ? 0.08 : 0.02));
    }
    const made = money.finish!();
    expect(made).toMatchObject({
      regime: 'union',
      decidedBy: 'the European Central Bank',
      members: 'the euro',
    });
    for (const series of [made.policyRate, made.priceLevel]) {
      for (const m of [1, 30, 61, 120]) {
        const sum = series.causes.reduce((all, { values }) => all + values[m]!, 0);
        expect(sum).toBeCloseTo(series.values[m]! - series.baseline, 12);
      }
    }
    expect(made.priceLevel.values[120]).toBeLessThan(1);
    const peg = beginMoney('peg', { ...setup, months: 12, regime: 'union|EUR|WAEMU' });
    expect(peg.finish!()).toMatchObject({
      decidedBy: 'the European Central Bank',
      members: 'the West African CFA franc',
      policyRate: { causes: [] },
    });
  });

  it('cuts less for the jobless where inflation already stands far above what people expect', () => {
    const anchored = run('target', 0.01, 60);
    const high = run('target', 0.01, 60, { inflationAbove0: () => 0.05 });
    const halfway = run('target', 0.01, 60, { inflationAbove0: () => 0.015 });
    expect(high.policyRate).toBeGreaterThan(halfway.policyRate);
    expect(halfway.policyRate).toBeGreaterThan(anchored.policyRate);
    // Two points above or more: only falling prices move the bank.
    expect(high.policyRate).toBeCloseTo(
      run('target', 0.01, 60, { inflationAbove0: () => 0.2 }).policyRate,
      10,
    );
  });

  it("gives a basket and another country's currency the rate from abroad, as a peg", () => {
    const peg = run('peg', 0.03, 120);
    expect(run('basket', 0.03, 120)).toEqual(peg);
    expect(run('dollarised', 0.03, 120)).toEqual(peg);
    expect(peg.policyRate).toBe(0.04);
  });

  it('lets a union member move its bank by its weight, and a peg not at all', () => {
    const own = run('target', 0.01, 240).policyRate - 0.04;
    expect(run('union', 0.01, 240).policyRate - 0.04).toBeCloseTo(0.25 * own, 6);
    const pegged = run('peg', 0.01, 240);
    expect(pegged.policyRate).toBe(0.04);
    // Prices fall all the same, so money gets dearer after inflation and spending falls.
    expect(pegged.realRate).toBeGreaterThan(0);
    expect(pegged.spendingPush).toBeLessThan(0);
  });

  it('feels a held rate in full within about half a year, and buys bonds for part of a cut below the floor', () => {
    const held = run('peg', 0, FELT_WITHIN * 6, { heldAt: 0.01 });
    expect(held.ratePush).toBeCloseTo(1, 2);
    const deep = run('target', 0.1, 240);
    // The rule wants far below zero; bonds stand in for qe_points of it. Expected inflation, a quarter point lower past the
    // kink, takes back a little.
    expect(deep.policyRate).toBe(0);
    expect(deep.realRate).toBeCloseTo(0 - 0.012 - 0.04 + (0.2 * 0.2 * 0.05) / 0.8, 4);
  });
});
