import { expect, it } from 'vitest';
import type { Book } from './book';
import type { Effects } from './effects';
import { beginMoney } from './money';
import type { Work } from './month';

/**
 * Real crises, to test the price block alone: the unemployment that happened goes in, prices come out.
 * World Bank API, read 2026-12-29: SL.UEM.TOTL.NE.ZS (unemployment, % of the labour force, national estimate) and FP.CPI.TOTL.ZG
 * (consumer prices, yearly %). `unemployment` runs from the year before the crisis, `from`, to its end; `inflation` from the year
 * after `from`. `before` is the mean inflation of the five years up to `from` (for Japan up to 1996). The path without the crisis is
 * the bank's target, as the app starts from it: 2% a year; Japan had none until 2013, so its five-year mean. `before` shows the other reading, on which the straight curve fits better.
 */
const CRISES = {
  GRC: {
    from: 2008,
    before: 3.21,
    unemployment: [7.664, 9.546, 12.719, 17.973, 24.731, 27.686, 26.708, 24.981, 23.514],
    inflation: [1.21, 4.71, 3.33, 1.5, -0.92, -1.31, -1.73, -0.84],
  },
  ESP: {
    from: 2008,
    before: 3.15,
    unemployment: [11.254, 17.857, 19.86, 21.39, 24.789, 26.094, 24.441, 22.057, 19.635],
    inflation: [-0.29, 1.8, 3.2, 2.45, 1.41, -0.15, -0.5, -0.2],
  },
  JPN: {
    from: 1997,
    before: 0.74,
    unemployment: [
      3.4, 4.1, 4.7, 4.748, 5.02, 5.386, 5.251, 4.734, 4.446, 4.192, 3.888, 4.002, 5.068, 5.102,
      4.55, 4.358,
    ],
    inflation: [
      0.66, -0.34, -0.68, -0.74, -0.92, -0.26, -0.01, -0.28, 0.25, 0.06, 1.38, -1.35, -0.73, -0.27,
      -0.04,
    ],
  },
  USA: {
    from: 2007,
    before: 2.63,
    unemployment: [4.622, 5.784, 9.254, 9.633, 8.949, 8.069],
    inflation: [3.84, -0.36, 1.64, 3.16, 2.07],
  },
} as const;
type Crisis = (typeof CRISES)[keyof typeof CRISES];

/** The defaults of data/effects/money.csv. */
const RULES: Record<string, number> = {
  phillips_slope: -0.2,
  phillips_kink: 0.05,
  // data/effects/automation_cost.csv
  nairu_follow_speed: 0.1,
  inflation_anchoring: 0.8,
  rate_rule_inflation: 1.5,
  rate_rule_output_gap: 1,
  rate_smoothing: 0.85,
  rate_floor: 0,
  qe_points: 1.2,
  rate_on_gdp_slump: 0.6,
  rate_unemployment_fade: 0.01,
  rate_on_gdp: -0.006,
};

/** Prices at the end of the crisis against its start, in %: as the block makes them, and as they were. */
export function pricesAfter(
  crisis: Crisis,
  kink = RULES.phillips_kink!,
  path: number = crisis === CRISES.JPN ? crisis.before : 2,
): { model: number; real: number } {
  const effects = {
    of: (id: string) => (id === 'phillips_kink' ? kink : RULES[id]!),
  } as unknown as Effects;
  const money = beginMoney('target', { policyRate0: () => 0.04, effects });
  const u = crisis.unemployment;
  let model = 1;
  let real = 1;
  for (let y = 1; y < u.length; y++) {
    for (let m = 1; m <= 12; m++) {
      const gap = (u[y - 1]! + ((u[y]! - u[y - 1]!) * m) / 12 - u[0]) / 100;
      const now = money.step(
        (y - 1) * 12 + m,
        {} as Work,
        { change: () => gap } as unknown as Book,
      );
      model *= (1 + path / 100 + now.inflation) ** (1 / 12);
    }
    real *= 1 + crisis.inflation[y - 1]! / 100;
  }
  return { model: (model - 1) * 100, real: (real - 1) * 100 };
}

const DEEP = [CRISES.GRC, CRISES.ESP, CRISES.USA];
/** How far the block misses the prices at the end, summed over the crises where unemployment rose far. */
const missed = (kink: number, path?: (crisis: Crisis) => number) =>
  DEEP.reduce((sum, crisis) => {
    const { model, real } = pricesAfter(crisis, kink, path?.(crisis));
    return sum + Math.abs(model - real);
  }, 0);

it('misses the prices of real crises least with the bend at five points, from the bank’s target', () => {
  expect(missed(0.05)).toBeLessThan(missed(0.0195));
  expect(missed(0.0195)).toBeLessThan(missed(Infinity));
  expect(missed(0.05)).toBeLessThan(8);
});

it('is not sure: from the five years before the crisis, a straight curve fits better', () => {
  expect(missed(Infinity, crisis => crisis.before)).toBeLessThan(
    missed(0.05, crisis => crisis.before),
  );
});

it('does not see Japan, where prices fell because people came to expect it, not because many were out of work', () => {
  for (const kink of [0.0195, 0.05, Infinity]) {
    const { model, real } = pricesAfter(CRISES.JPN, kink);
    expect(model - real).toBeGreaterThan(5);
  }
});
