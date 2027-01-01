/**
 * What buyers can pay for homes: the money that they bring in a month, over the homes that are for sale. Whoever sells one home to buy
 * another brings what they got, so they count on both sides and fall out. What is left are people who buy with a loan and people who
 * pay from what they own. All amounts are after inflation and against the start, where the price is 1.
 *
 * Homes come in all sizes, so with less money people buy less home, and no one is priced out at a line. That is why no number says how
 * strongly prices react: if buyers bring a tenth less, all homes sold together bring a tenth less.
 */

export interface BuyerFacts {
  /** Part of the money that comes from people who need no loan. */
  readonly cash: number;
  /** What who borrows pays from savings, as a share of the price. */
  readonly deposit: number;
  /** Interest on a new home loan at the start, a share a year, and for how many years it runs. */
  readonly rate: number;
  readonly years: number;
}

/** This month, each against the start. */
export interface BuyersNow {
  /** People with work among those who would borrow. Without work nobody gets a loan, and their savings go into living. */
  readonly atWork: number;
  /** What one of them earns, after tax and inflation. */
  readonly pay: number;
  /** What the savings of one of them buy. Above 1 where prices fell. */
  readonly savings: number;
  /** Interest on a new home loan, a share a year. */
  readonly rate: number;
  /** Homes that banks sell because the loan wasn't paid, beyond those of the start, for each home that is sold as usual. */
  readonly forced: number;
}

/** What someone can borrow who pays back 1 a year. */
export function loanPerPayment(rate: number, years: number): number {
  return Math.abs(rate) < 1e-9 ? years : -Math.expm1(-years * Math.log1p(rate)) / rate;
}

/**
 * The price at which the money of the buyers pays for all homes for sale. A bank lends by both of its limits: the payment must fit the
 * income, and the loan must fit the savings. At the start people are taken to borrow as much as either allows.
 */
export function buyersPay(facts: BuyerFacts, now: BuyersNow): number {
  const byIncome =
    (now.pay * loanPerPayment(now.rate, facts.years)) / loanPerPayment(facts.rate, facts.years);
  const loan = Math.min(byIncome, now.savings);
  const borrower = facts.deposit * now.savings + (1 - facts.deposit) * loan;
  return (facts.cash + (1 - facts.cash) * now.atWork * borrower) / (1 + now.forced);
}

/** Nobody pays more than a home is worth, since they could rent instead, and nobody pays more than they can. */
export function priceOfHomes(worth: number, canPay: number): number {
  return Math.min(worth, canPay);
}

export interface SaleFacts {
  /** Homes with a loan on them, as a share of all homes. */
  readonly withLoan: number;
  /** Months from the first payment that is missed to the sale. */
  readonly monthsToSale: number;
  /** Homes sold in a year by people who don't buy another, as a share of all homes. */
  readonly soldAYear: number;
}

/** Homes that banks sell, for each home that is sold as usual. `unpaid`: share of home loans that aren't paid, beyond the start. */
export function forcedSales(
  { withLoan, monthsToSale, soldAYear }: SaleFacts,
  unpaid: number,
): number {
  return (Math.max(0, unpaid) * withLoan * 12) / monthsToSale / soldAYear;
}
