/**
 * A state that answers, tied into a run: at the end of a month it reads its own books, decides (stateAnswers.ts), and in the next month
 * takes and pays by that. Here is only what goes in and what comes out. The rule and its reasons: docs/model/state-answers.md.
 */
import type { Book } from './book';
import { beginStateAnswers } from './stateAnswers';
import type { StateAnswersHere } from './stateAnswersOf';

export interface StateActsSetup {
  readonly here: StateAnswersHere;
  /** What it takes at the start by the taxes that can change during a run, and what it spends without interest, dollars a year. */
  readonly takes: { readonly pay: number; readonly profits: number };
  readonly spends: { readonly people: number; readonly buys: number };
  /** Mean years until a loan of it falls due. */
  readonly years: number;
}

export interface StateActs {
  /** What it does this month against the start: shares of what a tax brings and of what it pays people by the rules of the start. */
  readonly payTaxHigher: () => number;
  readonly profitTaxHigher: () => number;
  readonly benefitsLower: () => number;
  /** Dollars a year. */
  readonly buysLess: () => number;
  /**
   * The first month in which it would have to save more than all it takes by these taxes and all it spends, to close its books. It can't pay
   * its debt from then on, by any answer it has. What lenders do then has no rule yet, so later months of the run say little.
   */
  readonly cannotPayFrom: () => number | undefined;
  /** Reads the books of the month that ends. */
  learn(month: number, book: Book, loans: LoansNow): void;
}

/** What its loans do. */
export interface LoansNow {
  /** How far the rate of a new loan of so many years stands from the start. */
  readonly expectedMoved: (years: number) => number;
  /** What rising prices and growth take from the debt added since the start, dollars a year. */
  readonly worn: number;
}

/**
 * Of what its loans cost more by their rates today, the part that is expected to stay when they are taken anew: the mean rate over twice
 * their time less that of the first half, against that first half.
 */
export function staysOfInterest(expectedMoved: (years: number) => number, years: number): number {
  const first = expectedMoved(years);
  return first === 0 ? 0 : Math.min(1, Math.max(0, (2 * expectedMoved(2 * years) - first) / first));
}

/** A part of what there is. Where nothing is left there is nothing to change. */
const partOf = (dollars: number, all: number): number => (all > 0 ? dollars / all : 0);

export function beginStateActs(setup: StateActsSetup): StateActs {
  const { here, takes, spends, years } = setup;
  const answer = beginStateAnswers({ ...here, takes, spends });
  const everything = takes.pay + takes.profits + spends.people + spends.buys;
  let now = { pay: 0, profits: 0, people: 0, buys: 0 };
  let cannotPayFrom: number | undefined;
  return {
    payTaxHigher: () => now.pay,
    profitTaxHigher: () => now.profits,
    benefitsLower: () => now.people,
    buysLess: () => now.buys,
    cannotPayFrom: () => cannotPayFrom,
    learn(month, book, { expectedMoved, worn }) {
      const ownTaxes =
        book.part('taxOnPay', 'changed', month) + book.part('taxOnProfits', 'changed', month);
      const ownCut = -book.part('welfareCost', 'changed', month);
      // What it pays its own central bank comes back, and that pays its rate on the money that it made for it.
      const interest =
        book.part('interestCost', 'bank', month) -
        book.part('otherStateIncome', 'centralBank', month);
      const { taxesMore, spendsLess, needs } = answer({
        taxesLost:
          ownTaxes -
          book.change('taxRevenue', month) -
          book.part('otherStateIncome', 'property', month) -
          book.part('otherStateIncome', 'fund', month),
        paysMore:
          book.change('welfareCost', month) +
          ownCut +
          book.change('healthCost', month) +
          book.change('policingCost', month) +
          book.change('policyCost', month) +
          // Leave out only its own choice. The same learning rule as for care and taxes separates
          // temporary delivery failures from orders that go unfilled year after year.
          book.change('otherStateSpending', month) +
          now.buys,
        interest,
        // Only as its loans come due: what it will save on those that still run isn't there to spend.
        interestLasting: interest * staysOfInterest(expectedMoved, years),
        onNewDebt: book.part('interestCost', 'debt', month) - worn,
        owesMore: book.change('debtOwed', month),
      });
      if (needs > everything) {
        cannotPayFrom ??= month;
      }
      const byLaw = {
        pay: book.series.taxOnPay.values[month]! - book.part('taxOnPay', 'changed', month),
        profits:
          book.series.taxOnProfits.values[month]! - book.part('taxOnProfits', 'changed', month),
        people: book.series.welfareCost.values[month]! + ownCut,
      };
      now = {
        pay: partOf(taxesMore.pay, byLaw.pay),
        profits: partOf(taxesMore.profits, byLaw.profits),
        people: partOf(spendsLess.people, byLaw.people),
        buys: spendsLess.buys,
      };
    },
  };
}
