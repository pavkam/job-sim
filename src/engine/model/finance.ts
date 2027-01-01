/** Offices, loans and banks: how many loans go bad, from homes, from people who lost income and from empty offices. */
import { equation } from './named';
import type { Book } from './book';
import type { Work } from './month';
import { clamp, sumOf } from './numbers';
import type { Rules } from './rules';

export interface FinanceSetup {
  readonly repayment?: {
    home(month: number): number | undefined;
    foreign(month: number): number;
    business(month: number): number;
  };
  readonly capital?: boolean;
  /** Jobs by group now, and at the start. The first is the labour market's own array, read only. */
  readonly jobs: Float64Array;
  readonly jobs0: Float64Array;
  /** Groups that work at a desk in an office. */
  readonly officeGroups: readonly number[];
  readonly vacancy0: number;
  readonly badLoans0: number;
  /** What is owed, as a share of GDP. */
  readonly debts: { readonly homes: number; readonly other: number; readonly offices: number };
  readonly allDebts: number;
}

export interface Finance {
  /** Returns the share of bad loans. */
  step(month: number, work: Work, book: Book): number;
}

export function beginFinance(e: Rules, setup: FinanceSetup): Finance {
  const { jobs, jobs0, officeGroups, vacancy0, debts, allDebts } = setup;
  return {
    step(month, { incomeLost }, book) {
      const desks = officeGroups.reduce((sum, g) => sum + jobs[g]!, 0);
      const desks0 = officeGroups.reduce((sum, g) => sum + jobs0[g]!, 0);
      const emptied = desks0 > 0 ? e.offices * (1 - desks / desks0) * (1 - vacancy0) : 0;
      const emptyBefore = book.change('officeVacancy', month - 1);
      book.add('officeVacancy', month, {
        desks: clamp(emptyBefore + (emptied - emptyBefore) / 12, -vacancy0, 1 - vacancy0),
      });
      const missed = setup.repayment?.home(month);
      const currency = setup.repayment?.foreign(month) ?? 0;
      const companies = setup.repayment?.business(month) ?? 0;
      const failing = {
        companies: companies / allDebts,
        bills: (((missed ?? 0) + currency) * debts.other) / allDebts,
        homes: (book.change('mortgageDefaults', month) * debts.homes) / allDebts,
        other: missed === undefined ? (e.loans * incomeLost * debts.other) / allDebts : 0,
        offices: (e.officeLoans * book.change('officeVacancy', month) * debts.offices) / allDebts,
      };
      book.set(
        'badLoans',
        month,
        equation(
          'badLoans',
          clamp(
            equation('loansBefore', setup.badLoans0) +
              equation('loanPush', sumOf(Object.values(failing))),
            0,
            1,
          ),
        ),
        failing,
      );
      const badLoans = book.change('badLoans', month);
      if (!setup.capital) {
        book.add('bankLosses', month, {
          loans: equation(
            'lostOnLoans',
            equation('lossRate', e.bankLoss) *
              equation('valueAtRisk', allDebts) *
              equation('moreFailed', badLoans),
          ),
          companies: 0,
          currency: 0,
        });
      }
      // Separate the company stock before applying the bank share of household and office debt.
      return setup.capital ? badLoans - book.part('badLoans', 'companies', month) : badLoans;
    },
  };
}
