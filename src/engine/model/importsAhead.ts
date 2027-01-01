/**
 * What people expect imports to do to prices here. Lenders who pay more for a money because it earns more get that back as it comes down
 * again (gapAhead.ts). So with a money that is dear for its interest, what is bought abroad gets dearer from month to month, and
 * cheaper where the money is cheap for it. Read only where a money goes by the path of the rate. See docs/model/exchange-rates.md.
 */
import type { PricePath } from './pricePath';

export interface ImportsNow {
  /** What the money buys abroad, 1 at the start. */
  readonly buysAbroad: number;
  /** How much of that lenders pay for what it earns more until it has come down, as a log. Below 0 where it earns less. */
  readonly forInterest: number;
  /** Months that trade needs to answer prices: one part in so many of what is left goes each month. */
  readonly tradeMonths: number;
  /** The part of a change of what things cost that companies pass on, and the months within which it reaches the shops. */
  readonly passOn: number;
  readonly passedWithin: number;
  /** How much dearer the shops sell what is bought abroad than at the start, so far. */
  readonly reached: number;
  /** How much of what people buy is made abroad, over what all of it costs against the start. */
  readonly part: number;
  /** What imports do to prices this month, a share a year. */
  readonly push: number;
}

/** What imports add to the rise of prices so many months from now, 0 for this month, a share a year. */
export function importsAhead(now: ImportsNow): PricePath {
  const left = 1 - 1 / now.tradeMonths;
  const path = [now.push];
  let { reached } = now;
  let still = now.forInterest;
  return months => {
    while (path.length <= months) {
      still *= left;
      const buys = now.buysAbroad * Math.exp(still - now.forInterest);
      const before = reached;
      reached += (now.passOn * (1 / buys - 1) - reached) / now.passedWithin;
      path.push(12 * now.part * (reached - before));
    }
    return path[months]!;
  };
}
