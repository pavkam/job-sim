/**
 * What it costs to start for oneself: money, and the months of work until there is something to sell. A month of it costs what it is worth
 * without the business. So for who has no job it is cheaper. AI cuts the work and not the money. Design: docs/model/cheaper-start.md.
 */
export interface StartCost {
  /** Tools, rooms and first goods, dollars. */
  readonly money: number;
  /** Months of work before the first sale. */
  readonly months: number;
}

/** In dollars. `without` is what a month is worth without the business. Where it is worth less than nothing the work costs nothing. */
export const costOf = ({ money, months }: StartCost, without: number): number =>
  money + months * Math.max(0, without);
