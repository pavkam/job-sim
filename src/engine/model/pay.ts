/** How pay moves from one month to the next. */

/** What it takes from model/effects: months until pay has followed, and the share of people whose pay is never cut in money terms. */
export interface PayRules {
  readonly payMonths: number;
  readonly neverCut: number;
}

/**
 * A month's step of pay towards where it heads. Pay usually rises with prices, by `usualRise` a year, so it can fall behind them
 * without a cut in money. A faster fall is a cut, and those whose pay is never cut don't take that part of it.
 */
export function payStep(
  pay: number,
  heads: number,
  usualRise: number,
  { payMonths, neverCut }: PayRules,
): number {
  const step = (heads - pay) / payMonths;
  const withoutCut = -Math.max(0, usualRise) / 12;
  return step < withoutCut ? withoutCut + (1 - neverCut) * (step - withoutCut) : step;
}
