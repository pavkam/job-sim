/**
 * The bill of an answer: one sum over the whole run, never an amount of one month (DESIGN.md, "What could be done?").
 * Only over the whole run do the parts add up: paid, minus what comes back, plus interest, is the debt added at the end.
 * No screen, no React.
 */
import type { DifferenceRanges, MetricId, Run } from '../contract';

export interface Bill {
  /** What the answer paid out, all months together, dollars. For the profit tax: what companies paid. */
  readonly paid: number;
  /** More tax and less for welfare, health and police than without the answer. The rest of the sum, so it always adds up. */
  readonly back: number;
  /** More interest than without the answer. */
  readonly interest: number;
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

/** State debt at the end, in dollars: the share is of a year's GDP before the shock. */
export const debtAtEnd = (run: Run) =>
  (run.metrics.publicDebt.values[run.metrics.publicDebt.values.length - 1] ?? 0) *
  run.metrics.gdp.baseline;

export function billOf(run: Run, without: Run): Bill {
  const paid = overRun(run, 'policyCost');
  const interest = overRun(run, 'interestCost') - overRun(without, 'interestCost');
  const debt = debtAtEnd(run) - debtAtEnd(without);
  return { paid, back: paid + interest - debt, interest, debt, until: run.scenario.to };
}

/** The range of the debt added at the end, in dollars, from the range of the difference between the two runs. */
export function debtRange(ranges: DifferenceRanges | undefined, without: Run) {
  if (!ranges) {
    return undefined;
  }
  const band = ranges.metrics.publicDebt;
  const low = band.low[band.low.length - 1];
  const high = band.high[band.high.length - 1];
  return low === undefined || high === undefined
    ? undefined
    : { low: low * without.metrics.gdp.baseline, high: high * without.metrics.gdp.baseline };
}

export interface BillParts {
  readonly paid: number;
  /** More tax and other income of the state. For the profit tax, the tax itself is in it. */
  readonly tax: number;
  /** Less for welfare, health, police and the rest of the state's spending. */
  readonly saved: number;
  readonly interest: number;
  /** Paid, minus tax, minus saved, plus interest: the sum of the rounded parts, so that it adds up where it stands. */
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
  const tax =
    overRun(run, 'taxRevenue') -
    overRun(without, 'taxRevenue') +
    overRun(run, 'otherStateIncome') -
    overRun(without, 'otherStateIncome');
  const saved = bill.back - tax;
  const largest = Math.max(
    Math.abs(bill.paid),
    Math.abs(tax),
    Math.abs(saved),
    Math.abs(bill.interest),
    1,
  );
  const unit = 10 ** (Math.floor(Math.log10(largest)) - 2);
  const round = (value: number) => Math.round(value / unit) * unit;
  // The debt is rounded as the table rounds it; "saved" takes what rounding leaves, so the sum still adds up.
  const paid = round(bill.paid);
  const taxBack = round(tax);
  const interest = round(bill.interest);
  // To three places of its own, as the table writes it.
  const debt = roundTo3(bill.debt);
  return { paid, tax: taxBack, saved: paid - taxBack + interest - debt, interest, debt };
}
