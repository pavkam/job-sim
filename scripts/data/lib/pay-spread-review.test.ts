import { describe, expect, it } from 'vitest';
import {
  borderOfTenths,
  giniOfAll,
  giniOfMedian,
  pointWith,
  shareUnder,
  spreadOfGini,
  spreadWithin,
  topTenthFrom,
} from './pay-spread-review.ts';

describe('the second look at how far pay spreads', () => {
  it('knows the normal distribution near and far', () => {
    expect(shareUnder(0)).toBe(0.5);
    expect(shareUnder(1.959963985)).toBeCloseTo(0.975, 9);
    expect(shareUnder(-5) / 2.866515719e-7).toBeCloseTo(1, 7);
    expect(shareUnder(3.999999) - shareUnder(4)).toBeCloseTo(0, 9);
    expect(pointWith(0.9)).toBeCloseTo(1.281551566, 8);
  });
  it('goes from the median to the Gini index and back', () => {
    const spread = 0.5;
    const gini = giniOfMedian(Math.exp(-(spread ** 2) / 2));
    expect(spreadOfGini(gini)).toBeCloseTo(spread, 9);
  });
  it('finds the pay at the border of two tenths', () => {
    const spread = 0.7;
    const upTo = (share: number) => (share === 1 ? 1 : shareUnder(pointWith(share) - spread));
    const median = borderOfTenths(upTo(0.5) - upTo(0.4), upTo(0.6) - upTo(0.5), 0.5);
    expect(median).toBeCloseTo(Math.exp(-(spread ** 2) / 2), 8);
    const top = borderOfTenths(upTo(0.9) - upTo(0.8), 1 - upTo(0.9), 0.9);
    expect(top).toBeCloseTo(topTenthFrom(median), 8);
  });
  it('adds up the distribution: one occupation has its own Gini index, and the pay level does not matter', () => {
    const spread = 0.6;
    const alone = 2 * shareUnder(spread / Math.SQRT2) - 1;
    expect(giniOfAll([{ share: 3, pay: 50 }], spread)).toBeCloseTo(alone, 7);
  });
  it('has nearly only the gap between occupations where nobody differs within', () => {
    const jobs = [
      { share: 1, pay: 1 },
      { share: 1, pay: 3 },
    ];
    expect(giniOfAll(jobs, 0.001)).toBeCloseTo(0.25, 3);
    expect(spreadWithin(jobs, 0.2)).toBeUndefined();
    const spread = spreadWithin(jobs, 0.4)!;
    expect(giniOfAll(jobs, spread)).toBeCloseTo(0.4, 9);
  });
});
