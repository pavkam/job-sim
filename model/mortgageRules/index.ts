/**
 * What lenders in Europe may lend for a home, with the day from which each limit holds. None of it says what buyers borrow: that is
 * `home_loan_to_price`, which is measured and which nothing here fills. See docs/model/loan-rules.md.
 */
import { loanRange, type Borrower, type LoanRange } from '../../src/engine/model/loanRange';
import type { Place } from '../kit/number';
import { bdePowers2026, bdiTypicalLoan, bundesbankPowers2026 } from '../sources';
import { AUSTRIA_TO_IRELAND } from './austriaToIreland';
import { LATVIA_TO_UNITED_KINGDOM } from './latviaToUnitedKingdom';
import { plain, type LimitOfLaw } from './rule';

export const LIMITS: readonly LimitOfLaw[] = [...AUSTRIA_TO_IRELAND, ...LATVIA_TO_UNITED_KINGDOM];

/** Read, and no general limit found. An empty list for a country is no proof that a bank lends any amount. */
export const NO_LIMIT: Readonly<Record<string, { readonly at: Place; readonly what: string }>> = {
  DEU: {
    at: bundesbankPowers2026.at('Tools for home loans', 2026),
    what: 'The law lets the authority limit loans over the worth and ask for repayment. Neither is switched on',
  },
  ESP: {
    at: bdePowers2026.at('Limits on lending conditions', 2026),
    what: 'The central bank may set limits. None was switched on in spring 2026',
  },
  ITA: {
    at: bdiTypicalLoan.at('Home loans', 2026),
    what: 'Banks usually lend up to 80% of the appraisal, and more with other guarantees. That is a habit, not a limit for all',
  },
};

/** The loan that the rules of a country allow one borrower on a day. */
export const legalLoan = (iso3: string, borrower: Borrower, on: string): LoanRange =>
  loanRange(borrower, LIMITS.filter(rule => rule.iso3 === iso3).map(plain), on);
