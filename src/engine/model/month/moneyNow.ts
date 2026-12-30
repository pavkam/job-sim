import type { ExpectedNow } from '../capitalCost';

/**
 * Prices, the central bank's rate and what they do to demand this month. Under the money 'none' prices stand still and the rate
 * stays at its start, so nothing here moves.
 */
export interface MoneyNow {
  /** Rise of all prices over a year, rents among them. */
  readonly inflation: number;
  /** Prices of everything but rent against the start, which is 1. What tenants pay is measured in them. */
  readonly priceLevel: number;
  /** The central bank's rate, a share a year. Where its level isn't known, only its change against the start means something. */
  readonly policyRate: number;
  /** That rate after inflation. */
  readonly realRate: number;
  /** How far the rate pushes demand, in its own units. */
  readonly ratePush: number;
  /** What the rate adds to what households and companies spend, dollars a year. */
  readonly spendingPush: number;
  readonly investmentPush: number;
  /** What households pay against the start for the same goods, from costs alone: what they buy from abroad doesn't get cheaper. */
  readonly costLevel: number;
  /** Prices, without rents, against those that people reckoned with when they took the loans that they still owe: 0 where all came as expected. */
  readonly pricesAgainstLoans: number;
  /** What the country's money is worth against all others, 1 at the start (worth.ts). */
  readonly value: number;
  /** What is made here costs against the start, in the country's own money: all of it, and from what it costs to make it alone. */
  readonly homePrice: number;
  readonly homeCost: number;
  /** How much dearer what is bought abroad is in the shops by now, because the money is worth less. Below 0 cheaper. */
  readonly importsDearer: number;
  /**
   * The mean of the rate people expect over the coming years, a share a year: the bank's rule as they see it. The rate stays as far
   * from its start as now while the gap lasts, as long as its shrinking over the past year says, then comes back to the start
   * within the lag of rate_on_gdp. A long rate is this mean; it needs no number of its own. Undefined where nobody publishes the
   * rate and its anchor isn't in the run: a change of it is still known (`realRate`), its level isn't.
   */
  readonly expectedRate: (years: number) => number | undefined;
  /** How far the bank's rate and that mean have moved from their start: known also where nobody publishes the rate. */
  readonly rateMoved: number;
  readonly expectedMoved: (years: number) => number;
  /** The same change and that of inflation, in what money buys (pricePath.ts). Only where people read a path of the rate. */
  readonly expectedReal?: ExpectedNow;
}
