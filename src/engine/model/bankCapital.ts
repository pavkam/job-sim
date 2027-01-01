/** The balance sheet in work/firms (banks.ts), with explicit flows, bounded lending and separate losses on closed businesses. */
export interface BankTerms {
  /** Stock of private bank loans as part of GDP and the risk-weighted assets per dollar of loans. */
  readonly credit: number;
  readonly riskPerLoan: number;
  /** Profit net of normal losses, per year per dollar lent. */
  readonly profitPerLoan: number;
  /** Annual losses on non-performing loans that are replaced by others. */
  readonly yearlyLoss: number;
  /** Capital floor per dollar at risk and time over which banks aim to restore capital. */
  readonly legalRatio: number;
  readonly gapMonths: number;
  readonly first?: 'staff' | 'lenders';
}

export function beginBankCapital(terms: BankTerms, ratio: number) {
  const { credit, riskPerLoan, profitPerLoan, yearlyLoss, legalRatio, gapMonths } = terms;
  if (
    ![credit, riskPerLoan, profitPerLoan, yearlyLoss, legalRatio, gapMonths, ratio].every(
      Number.isFinite,
    ) ||
    credit <= 0 ||
    riskPerLoan <= 0 ||
    ratio <= 0 ||
    yearlyLoss < 0 ||
    legalRatio < 0 ||
    gapMonths < 1
  ) {
    throw new Error(
      'Banks need positive loans, capital and risk weights, a nonnegative capital floor and at least one month to adjust',
    );
  }
  const risk = credit * riskPerLoan;
  const target = risk * ratio;
  const profit = (credit * Math.max(0, profitPerLoan)) / 12;
  // A shortfall present before the shock does not call for a new rescue.
  const floor = Math.min(legalRatio, ratio) * risk;
  let lending = 1;
  let capital = target;
  let paidIn = 0;
  let badBefore = 0;
  return {
    target,
    /** Figures in parts of GDP. Extra bad debt is a stock. A settled company failure is a loss this month only. */
    step(bad: number, lossOnDefault: number, companies: number, exchange = 0) {
      const onLoans = (bad - badBefore) * lossOnDefault + (bad * yearlyLoss) / 12;
      badBefore = bad;
      const lost = companies + onLoans + exchange;
      capital -= lost;
      const short = Math.max(0, target * lending - capital) / gapMonths;
      // Retain earnings first. A release of excess reserves goes to the owners.
      const kept = Math.min(profit, (target - capital) / gapMonths);
      capital += kept;
      if (short > Math.max(0, kept)) {
        lending = Math.max(0, lending - (short - kept) / target);
      } else if (capital > target * lending) {
        lending += (Math.min(1, capital / target) - lending) / gapMonths;
      }
      const rescue = Math.max(0, floor * lending - capital);
      paidIn += rescue;
      capital += rescue;
      return { lending, capital, kept, paidIn, rescue, lost, onLoans };
    },
  };
}
