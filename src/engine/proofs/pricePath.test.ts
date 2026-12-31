/** How fast everybody expects prices to rise, and the rate after prices. Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import {
  inWhatItBuys,
  pricesComeBack,
  pricesLearned,
  pricesStay,
  WAYS,
  type PriceRule,
  type WithoutShock,
} from '../model/pricePath';
import { askRate } from '../model/rateAnswer';
import { comesBack } from '../model/ratePath';
import { random } from '../random';

/** Countries with prices that rise by up to 40% a year and calm down. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 15001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const rule: PriceRule = {
    anchoring: between(0.5, 0.95),
    gapFades: between(6, 60),
    costsReach: between(12, 36),
  };
  const now = {
    expected: between(-0.01, 0.01),
    byGap: between(-0.03, 0.03),
    byCosts: between(-0.02, 0.02),
  };
  const [first, last, calms] = [between(0, 0.4), between(0, 0.05), between(12, 60)];
  const inflation = (m: number): number => last + (first - last) * Math.exp(-m / calms);
  const above = between(0, 0.1);
  const without: WithoutShock = { inflation, rate: m => inflation(m) + above, floor: 0 };
  const rate0 = without.rate(0);
  const rate = comesBack({
    rate0,
    floor: 0,
    gapFades: rule.gapFades,
    closesWithin: between(6, 36),
    smoothing: 0.95,
  })({ needed: between(-0.3, 0.02), forGap: between(-0.2, 0.02), forPrices: between(-0.02, 0.02) });
  return { name: `seed ${seed}`, rule, now, without, rate0, rate, between };
});
const STILL = { expected: 0, byGap: 0, byCosts: 0 };
/** The mean over one month alone, the one that begins so many months from now. */
const inMonth = (mean: (years: number) => number, m: number): number =>
  mean((m + 1) / 12) * (m + 1) - (m === 0 ? 0 : mean(m / 12) * m);

describe('the path of prices that everybody expects', () => {
  it('PP1 without a shock nothing moves, however fast prices rise and calm down', () => {
    for (const { name, rule, without } of CASES) {
      for (const expects of [pricesComeBack, pricesStay]) {
        const real = inWhatItBuys(without, { away: () => 0 }, expects(rule)(STILL));
        for (const years of [1 / 12, 1, 7, 30]) {
          expect(real.rateMoved(years), name).toBeCloseTo(0, 15);
          expect(real.inflationMoved(years), name).toBeCloseTo(0, 15);
        }
      }
    }
  });

  it("PP2 where all pushes end, all the inflation to come adds up to what they and today's hopes leave", () => {
    for (const { name, rule, now } of CASES) {
      const path = pricesComeBack(rule)(now);
      let sum = 0;
      for (let m = 0; m < 3000; m++) {
        sum += path(m);
      }
      const pushes =
        now.byGap / (1 - Math.exp(-1 / rule.gapFades)) +
        now.byCosts / (1 - Math.exp(-1 / rule.costsReach));
      expect(sum, name).toBeCloseTo((12 * now.expected + pushes) / rule.anchoring, 8);
      expect(path(3000), name).toBeCloseTo(0, 9);
    }
  });

  it('PP3 where the gap stays, inflation ends at its push over what people trust the bank with', () => {
    for (const { name, rule, now } of CASES) {
      expect(pricesStay(rule)(now)(3000), name).toBeCloseTo(now.byGap / rule.anchoring, 9);
    }
  });

  it('PP4 the rate less inflation is the change of the real rate, month by month', () => {
    for (const { name, rule, now, without, rate0, rate } of CASES) {
      const prices = pricesComeBack(rule)(now);
      const real = inWhatItBuys(without, rate, prices);
      for (const m of [0, 1, 11, 60, 200]) {
        const usual = 1 + without.rate(m);
        const nominal = Math.max(1 + without.floor, usual + rate.rateIn(m) - rate0);
        const moved =
          nominal / (1 + without.inflation(m) + prices(m)) - usual / (1 + without.inflation(m));
        const said = inMonth(real.rateMoved, m) - inMonth(real.inflationMoved, m);
        expect(said, `${name} month ${m}`).toBeCloseTo(moved, 10);
      }
    }
  });

  // Fisher: a lender who gets as much more as prices rise more is where they were.
  it('PP5 a rate that rises with prices moves nothing', () => {
    for (const { name, rule, now, without } of CASES) {
      const prices = pricesStay(rule)(now);
      const away = (m: number): number =>
        ((1 + without.rate(m)) * prices(m)) / (1 + without.inflation(m));
      const real = inWhatItBuys({ ...without, floor: -1 }, { away }, prices);
      for (const years of [1, 10, 30]) {
        expect(real.rateMoved(years) - real.inflationMoved(years), name).toBeCloseTo(0, 12);
      }
    }
  });

  it('PP6 nobody expects a rate below the floor, also once the usual rate has come down', () => {
    for (const { name, rule, without, between } of CASES) {
      const deep = { away: (): number => -between(0.3, 0.6) };
      const real = inWhatItBuys(without, deep, pricesComeBack(rule)(STILL));
      for (const m of [0, 24, 120]) {
        const lowest = -without.rate(m) / (1 + without.inflation(m));
        expect(inMonth(real.rateMoved, m), name).toBeGreaterThanOrEqual(lowest - 1e-10);
      }
    }
  });

  it('PP7 the more people trust the bank, the less a push moves what they expect', () => {
    for (const { name, rule, between } of CASES) {
      const now = { ...STILL, byGap: -between(0.001, 0.03) };
      const firmer = { ...rule, anchoring: between(rule.anchoring, 1) };
      for (const expects of [pricesComeBack, pricesStay]) {
        const [loose, firm] = [expects(rule)(now), expects(firmer)(now)];
        for (const m of [1, 12, 60, 240]) {
          expect(firm(m), name).toBeGreaterThanOrEqual(loose(m) - 1e-15);
        }
      }
    }
  });

  it('PP8 the path begins with the inflation of this month, to the last bit', () => {
    for (const { name, rule, now } of CASES) {
      for (const expects of [pricesComeBack, pricesStay]) {
        expect(expects(rule)(now)(0), name).toBe(now.expected + now.byGap + now.byCosts);
      }
    }
  });

  // Whoever gives the rate, prices and the bank different paces for one gap turns this red.
  it('PP9 the gap fades at one pace in the path of the rate, of prices and in what the bank asks', () => {
    for (const { name, rule } of CASES) {
      const { gapFades } = rule;
      // A bank that closes at once and people who leave out all inflation show the gap as it is.
      const bank = { rate0: 0, floor: -1, gapFades, closesWithin: 1, smoothing: 0 };
      const trusting = { ...rule, anchoring: 1 };
      for (const { rate, prices } of Object.values(WAYS)) {
        const ofRate = rate(bank)({ needed: -0.01, forGap: -0.01, forPrices: 0 });
        const ofPrices = prices(trusting)({ ...STILL, byGap: -0.01 });
        for (const m of [0, 1, 12, 60]) {
          expect(ofRate.rateIn(m), `${name} month ${m}`).toBeCloseTo(ofPrices(m), 14);
        }
      }
      askRate({
        fades: gapFades,
        months: 36,
        higher: 0.01,
        run: asked => {
          const path = pricesComeBack(trusting)({ ...STILL, byGap: 0.01 });
          Array.from(asked, (one, m) => expect(one, name).toBeCloseTo(path(m), 14));
          return asked;
        },
      });
    }
  });

  it('PP10 where nobody trusts the bank and the gap stays, inflation moves on, and its mean is still a number', () => {
    const push = -0.01;
    const path = pricesStay({ anchoring: 0, gapFades: 20, costsReach: 24 })({
      ...STILL,
      byGap: push,
    });
    // Each month what people expect takes a twelfth of the push along.
    expect(path(240)).toBeCloseTo(push * (1 + 240 / 12), 12);
    const without = { inflation: () => 0, rate: () => 0.05, floor: 0 };
    const real = inWhatItBuys(without, { away: () => 0 }, path);
    expect(real.inflationMoved(20)).toBeLessThan(push);
    expect(Number.isFinite(real.inflationMoved(20))).toBe(true);
  });

  it('PP11 what is learned lies between the two ends, and nothing or all of it learned is one of them', () => {
    for (const { name, rule, now, between } of CASES) {
      const [back, stays] = [pricesComeBack(rule)(now), pricesStay(rule)(now)];
      const at = (gapLasts: number) => pricesLearned(rule)({ ...now, gapLasts });
      const [none, some, all] = [at(0), at(between(0, 1)), at(1)];
      for (let m = 0; m < 240; m++) {
        expect(none(m), name).toBe(back(m));
        expect(all(m), name).toBeCloseTo(stays(m), 15);
        expect(some(m), name).toBeGreaterThanOrEqual(Math.min(back(m), stays(m)) - 1e-15);
        expect(some(m), name).toBeLessThanOrEqual(Math.max(back(m), stays(m)) + 1e-15);
      }
    }
  });
});
