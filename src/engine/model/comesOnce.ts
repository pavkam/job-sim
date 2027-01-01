/**
 * What people here earn on orders that come once. To close a gap in capital is asked for once, and only what replaces wear comes again each
 * year. Companies know that (capital.ts), so whoever works or owns there doesn't take the pay and the profit on such an order for lasting
 * either: one dollar, one view of the future. It is theirs all the same, and what they don't spend of it they own (ownHere.ts). Goods made
 * abroad bring nobody here an income. What people buy with that pay ends with the order too, so companies build nothing for it either, and
 * what is earned on it comes once as well. On the way down it is the mirror: what is missing while less is built than wears out comes back too.
 * Homes are left out: nobody in a run tells those that close a gap from the others. Design: docs/model/lasting-shortage.md, "What comes once".
 */
import { clamp, sumOf } from './numbers';
import { GROUP_IDS } from '../../contract';
import type { SectorStart } from './start';

export interface OnceSetup {
  readonly sectors: Pick<
    SectorStart,
    'count' | 'valueAdded' | 'jobs' | 'pay' | 'byInvestment' | 'invested'
  >;
  /** At the start, US dollars a year. */
  readonly gdp: number;
  /** The part that the state takes at the start, of pay, of profit and of what people spend. */
  readonly takes: { readonly pay: number; readonly profit: number; readonly spending: number };
  /** Where a dollar goes that everybody spends: how much the sales of each kind of business move with it, a share of them. */
  readonly everyone: ArrayLike<number>;
  /** Of a dollar of pay that may pass, what people spend at once. */
  readonly spentAtOnce: number;
}

/** This month, US dollars a year: what is earned here on such orders after tax, with what is earned on what people buy with the pay for them. */
export interface Once {
  readonly pay: number;
  readonly profit: number;
}

export interface ComesOnce {
  /**
   * `built`: what companies got last month beyond what replaces wear. `got`: of what buyers asked for last month, the part that they got.
   */
  step(built: number, got: number): Once;
  /** Of last month's sales of a kind of business, against the start, those that don't leave with the orders. */
  staying(sector: number, sales: number): number;
}

export function beginComesOnce({
  sectors,
  gdp,
  takes,
  everyone,
  spentAtOnce,
}: OnceSetup): ComesOnce {
  const groups = GROUP_IDS.length;
  /** What people here earn after tax on a dollar that moves the sales of each kind of business so much. */
  const earnedOn = (moves: ArrayLike<number>, each: number): Once => {
    let [pay, profit] = [0, 0];
    for (let s = 0; s < sectors.count; s++) {
      // All suppliers are in it, and what is bought abroad isn't.
      const added = sectors.valueAdded[s]! * moves[s]! * each;
      const made = sectors.valueAdded[s]! * gdp;
      const paid = sumOf(
        GROUP_IDS.map((_, g) => sectors.jobs[s * groups + g]! * sectors.pay[s * groups + g]!),
      );
      const paidPart = made > 0 ? clamp(paid / made, 0, 1) : 0;
      pay += added * paidPart;
      profit += added * (1 - paidPart);
    }
    return { pay: pay * (1 - takes.pay), profit: profit * (1 - takes.profit) };
  };
  const onOrder = earnedOn(sectors.byInvestment, sectors.invested > 0 ? 1 / sectors.invested : 0);
  const onSpending = earnedOn(everyone, gdp);
  const profitOnSpending = onSpending.profit - takes.spending;
  /** What people wanted to buy last month with the pay on such orders, and what of it they got, US dollars a year. */
  let [wanted, sold] = [0, 0];
  return {
    // Who is paid for an order spends a part of it, others earn on that and spend a part again, a round a month. All of it ends with the order.
    step(built, got) {
      sold = wanted * got;
      const pay = built * onOrder.pay + sold * onSpending.pay;
      wanted = spentAtOnce * pay;
      return { pay, profit: built * onOrder.profit + sold * profitOnSpending };
    },
    staying: (sector, sales) => sales - sold * everyone[sector]!,
  };
}
