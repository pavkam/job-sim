/**
 * What it brings to hold a money whose rate is expected to lie away from its start, over all the months to come. Lenders pay that much more
 * for it at once. A gap that stays counts only as long as trade needs to answer prices: by then the country owns or owes so much more abroad
 * that lenders ask for the difference. What they ask for debts abroad is counted over the same months (dealings.ts), so a gap and a
 * premium of the same size weigh the same. Not tied into a run yet. See docs/model/exchange-rates.md.
 */

/** How far a rate is expected to lie from its path without the shock so many months from now, 0 for this month, a share a year. */
export type GapPath = (months: number) => number;

/** So many times the months of trade are added up one by one. By then a path has come to where it stays. */
const FOLLOWED = 6;

/**
 * `tradeMonths`: months that trade needs to answer prices. In each month one part in so many of what is left of a gap closes. So who holds the
 * money for a month gets the gap of that month and nothing more, and a gap that stays counts for just these months. The result is a
 * share of what the money is worth, above 0 where it brings more.
 */
export function gapAhead(away: GapPath, tradeMonths: number): number {
  if (!(tradeMonths >= 1)) {
    throw new RangeError(`trade needs a month or more to answer prices, not ${tradeMonths}`);
  }
  const left = 1 - 1 / tradeMonths;
  const last = Math.ceil(FOLLOWED * tradeMonths);
  let weight = 1;
  let sum = 0;
  for (let month = 0; month < last; month++) {
    sum += away(month) * weight;
    weight *= left;
  }
  // All months after that, at the last gap.
  return (sum + away(last) * weight * tradeMonths) / 12;
}
