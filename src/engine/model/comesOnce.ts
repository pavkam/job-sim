/**
 * What people here earn on orders that come once. To close a gap in capital is asked for once, and only what replaces wear comes again each
 * year. Companies know that (capital.ts), so whoever works or owns there doesn't take the pay and the profit on such an order for lasting
 * either: one dollar, one view of the future. It is theirs all the same, and what they don't spend of it they own (ownHere.ts). Goods made
 * abroad bring nobody here an income. On the way down it is the mirror: what is missing while less is built than wears out comes back too.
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
  /** The part that the state takes at the start, of pay and of profit. */
  readonly takes: { readonly pay: number; readonly profit: number };
}

/** Of what companies build beyond what replaces wear, US dollars a year: what is earned on it here, after tax. */
export interface Once {
  readonly pay: number;
  readonly profit: number;
}

export function comesOnceOf({ sectors, gdp, takes }: OnceSetup): (built: number) => Once {
  const groups = GROUP_IDS.length;
  let [pay, profit] = [0, 0];
  for (let s = 0; s < sectors.count; s++) {
    // All suppliers are in it, and what is bought abroad isn't.
    const added = sectors.valueAdded[s]! * sectors.byInvestment[s]!;
    const made = sectors.valueAdded[s]! * gdp;
    const paid = sumOf(
      GROUP_IDS.map((_, g) => sectors.jobs[s * groups + g]! * sectors.pay[s * groups + g]!),
    );
    const paidPart = made > 0 ? clamp(paid / made, 0, 1) : 0;
    pay += added * paidPart;
    profit += added * (1 - paidPart);
  }
  const each = sectors.invested > 0 ? 1 / sectors.invested : 0;
  const perBuilt = {
    pay: pay * each * (1 - takes.pay),
    profit: profit * each * (1 - takes.profit),
  };
  return built => ({ pay: built * perBuilt.pay, profit: built * perBuilt.profit });
}
export type ComesOnce = ReturnType<typeof comesOnceOf>;
