/**
 * What people here have to spend in a year, and what part of it they do spend. The rest is what keeps their wealth in step with their
 * income in a growing economy. Equations: docs/model/equations.md, "What lasts in an income".
 */

/** All in dollars a year, at the start. */
export interface IncomeHere {
  readonly pay: number;
  /** On pay, on profits, on what people own and buy. */
  readonly taxes: number;
  /** What the state pays people, and its interest to those here. */
  readonly fromState: number;
  /** Before tax, of owners here. What belongs to owners abroad isn't in it. */
  readonly profits: number;
  /** What families abroad send home, less what is sent away, and profits from companies abroad. */
  readonly fromAbroad: number;
  /**
   * What wears out in a year and has to be replaced first, at today's prices: machines and buildings of companies and the state, and
   * homes. The state's is in GDP as its own work, so nobody receives it.
   */
  readonly wear: number;
}

export function incomeHere(from: IncomeHere): number {
  return from.pay + from.fromState + from.profits + from.fromAbroad - from.taxes - from.wear;
}

/** Never more than all of it: where people live on savings, loans or help for a while, that can't last. */
export function spentOfIncome(consumption: number, income: number): number {
  return income > 0 ? Math.min(1, consumption / income) : 1;
}
