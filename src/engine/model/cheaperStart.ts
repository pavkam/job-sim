/**
 * What changes for a kind of business when its start takes less work: how much cheaper it gets, and what customers spend there. No dollar is
 * new, so what they spend more on it they spend less on everything. Two controls stand for what nobody has measured, and neither is a finding.
 * A pure part, not in a run yet. Design: docs/model/cheaper-start.md.
 */
import { sumOf } from './numbers';
import { costOf, type StartCost } from './startCost';

/** The part of what a start cost that is saved, where only `workLeft` of the work before the first sale is still needed. */
export function savedOf({ money, months }: StartCost, without: number, workLeft: number): number {
  const before = costOf({ money, months }, without);
  return before > 0 ? 1 - costOf({ money, months: months * workLeft }, without) / before : 0;
}

/**
 * By kind of business, what customers bring against before. `more`: how much more they would spend on a kind that costs nothing to start any
 * more, as a part of what they spent there. Where a start gets less cheap it is as much less. All of it is taken from every kind alike.
 */
export function customersMove(
  sales: ArrayLike<number>,
  saved: ArrayLike<number>,
  more: number,
): Float64Array {
  if (!(more >= 0)) {
    throw new RangeError(`Nobody spends ${more} more on what gets cheap`);
  }
  const all = sumOf(sales);
  let extra = 0;
  for (let s = 0; s < sales.length; s++) {
    extra += sales[s]! * saved[s]! * more;
  }
  const taken = all > 0 ? extra / all : 0;
  return Float64Array.from(sales, (_, s) => 1 + saved[s]! * more - taken);
}
