/**
 * The bill of an answer: one sum over the whole run, never an amount of one month (DESIGN.md, "What could be done?").
 * Only over the whole run do the parts add up: paid, minus what comes back, plus interest, what banks cost more and what prices do to the debt, is the debt added at the end.
 * No screen, no React.
 */
import type { DifferenceRanges, MetricId, Run } from '../contract';

export interface Bill {
  /** What the answer paid out, all months together, dollars. For the profit tax: what companies paid. */
  readonly paid: number;
  /** More revenue and less spending on services and transfers than without the answer. */
  readonly back: number;
  /** More interest than without the answer. */
  readonly interest: number;
  /** What rescuing banks costs more than without the answer. Below zero where the answer keeps loans from failing. */
  readonly banks: number;
  /** How much more the debt weighs at the end because prices fell, than without the answer. Debts are fixed in money. */
  readonly prices: number;
  /** Debt at the end above that of the run without the answer, dollars. */
  readonly debt: number;
  /** The year the run ends in. */
  readonly until: number;
}

/** A flow in dollars a year, summed over the months of the run. Entry 0 is the start, before the first month. */
export function overRun(run: Run, id: MetricId): number {
  const values = run.metrics[id].values;
  let sum = 0;
  for (let month = 1; month < values.length; month++) {
    sum += (values[month] ?? 0) / 12;
  }
  return sum;
}

const lastOf = (values: Float64Array) => values.at(-1) ?? 0;
export const debtAtEnd = ({ metrics }: Run) => lastOf(metrics.debtOwed.values);

/** What banks cost until the end, in dollars: the share is of a year's GDP before the shock. */
const banksAtEnd = ({ metrics }: Run) => lastOf(metrics.bankRescue.values) * metrics.gdp.baseline;

/** Revaluation of debt, from inflation and from what debt in another currency now costs. */
const byPrices = ({ metrics }: Run) =>
  metrics.debtOwed.causes
    .filter(({ id }) => id === 'prices' || id === 'inflation' || id === 'moneys')
    .reduce((sum, { values }) => sum + (values.at(-1) ?? 0), 0);

/** Taxes already include rent, property and interest. The transfer from the central bank is the only other revenue. */
function receipts(run: Run) {
  const transfers = run.metrics.budgetBalance.causes.find(cause => cause.id === 'centralBank');
  return (
    overRun(run, 'taxRevenue') +
    (transfers?.values.reduce((sum, value, m) => (m > 0 ? sum + value / 12 : sum), 0) ?? 0)
  );
}

function usualSpending(run: Run) {
  return (
    overRun(run, 'welfareCost') +
    overRun(run, 'healthCost') +
    overRun(run, 'policingCost') +
    overRun(run, 'otherStateSpending')
  );
}

export function billOf(run: Run, without: Run): Bill {
  const paid = overRun(run, 'policyCost') - overRun(without, 'policyCost');
  const interest = overRun(run, 'interestCost') - overRun(without, 'interestCost');
  const debt = debtAtEnd(run) - debtAtEnd(without);
  const banks = banksAtEnd(run) - banksAtEnd(without);
  const prices = byPrices(run) - byPrices(without);
  return {
    paid,
    back: receipts(run) - receipts(without) + (usualSpending(without) - usualSpending(run)),
    interest,
    banks,
    prices,
    debt,
    until: run.scenario.to,
  };
}

/** The range of the debt added at the end, in dollars, from the range of the difference between the two runs. */
export function debtRange(ranges: DifferenceRanges | undefined) {
  if (!ranges) {
    return undefined;
  }
  const band = ranges.metrics.debtOwed;
  const low = band.low[band.low.length - 1];
  const high = band.high[band.high.length - 1];
  return low === undefined || high === undefined ? undefined : { low, high };
}

export interface BillParts {
  readonly paid: number;
  /** More tax and other income of the state. For the profit tax, the tax itself is in it. */
  readonly tax: number;
  /** Less for welfare, health, police and the rest of the state's spending. */
  readonly saved: number;
  readonly interest: number;
  /** More for bank rescues, or less below zero. */
  readonly banks: number;
  /** What prices do to the weight of the debt, more or less. */
  readonly prices: number;
  /** Paid, minus tax, minus saved, plus interest, banks and prices: the sum of the rounded parts, so that it adds up where it stands. */
  readonly debt: number;
}

/** The parts of the bill, rounded once to three places of the largest, so that the sum adds up on the screen (DESIGN.md). */
const roundTo3 = (value: number) => {
  if (value === 0) {
    return 0;
  }
  const unit = 10 ** (Math.floor(Math.log10(Math.abs(value))) - 2);
  return Math.round(value / unit) * unit;
};

export function billParts(run: Run, without: Run): BillParts {
  const bill = billOf(run, without);
  const tax = receipts(run) - receipts(without);
  const saved = bill.back - tax;
  const largest = Math.max(
    Math.abs(bill.paid),
    Math.abs(tax),
    Math.abs(saved),
    Math.abs(bill.interest),
    Math.abs(bill.banks),
    Math.abs(bill.prices),
    1,
  );
  const unit = 10 ** (Math.floor(Math.log10(largest)) - 2);
  const round = (value: number) => Math.round(value / unit) * unit;
  // The debt is rounded as the table rounds it; "saved" takes what rounding leaves, so the sum still adds up.
  const paid = round(bill.paid);
  const taxBack = round(tax);
  const interest = round(bill.interest);
  const banks = round(bill.banks);
  const prices = round(bill.prices);
  // To three places of its own, as the table writes it.
  const debt = roundTo3(bill.debt);
  const savedRest = paid - taxBack + interest + banks + prices - debt;
  return { paid, tax: taxBack, saved: savedRest, interest, banks, prices, debt };
}
