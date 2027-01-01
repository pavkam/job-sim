/**
 * What a move of the central bank's rate does to loans that people and companies already have, and to their money in banks. A loan
 * keeps its rate until it is set anew, or follows the bank's at once if the contract says so. What borrowers pay less, somebody gets
 * less: funds and lenders abroad on what they lent, savers by what their bank pays them less, and the banks here the rest. All in
 * dollars a year against the start, so nothing moves while the bank stands still. In a run: loansHere.ts. See docs/model/rate.md,
 * part 1. The debt of the state has a book of its own (stateDebt.ts).
 */

export type Borrower = 'households' | 'companies';
/** Who has money at the banks here. */
export type Saver = 'households' | 'companies' | 'abroad';

/** Loans that are alike, such as home loans or bonds of companies. */
export interface LoanKind {
  readonly owedBy: Borrower;
  /** What is owed at the start, dollars. */
  readonly owed0: number;
  /** Part of it whose rate follows the bank's by contract. */
  readonly follows: number;
  /** Part of it whose rate the law or a program of the state sets, whatever the bank does. */
  readonly byLaw: number;
  /** Of all loans in this class, the share within byLaw linked to a statutory index. */
  readonly indexed?: number;
  /** Part of the others whose rate is set anew each month: 0 never, 1 every month. */
  readonly setAnew: number;
  /** Years for which such a new rate is set. */
  readonly years: number;
  /** Part of these loans that fails in a year, and the part of such a loan that is lost. */
  readonly failing: number;
  readonly lost: number;
  /** Who lent it, as parts of it: funds here and lenders abroad. The rest comes from the banks here. */
  readonly byFunds: number;
  readonly fromAbroad: number;
}

/** Money at the banks here. */
export interface Savings {
  readonly of: Saver;
  /** Dollars at the start. */
  readonly held0: number;
  /** What the banks pay on it at the start, a share a year. */
  readonly rate0: number;
  /** Part of a move of the central bank's rate that the banks pass on. */
  readonly passedOn: number;
}

/** What a month brings. Amounts in dollars at prices of the start. */
export interface LoansMonth {
  /** How far the central bank's rate stands from its start, a share a year. */
  readonly bankMoved: number;
  /** How far the statutory index moved, relative to the same month without the shock. */
  readonly referenceMoved?: number;
  /** The same for its mean over the coming years, as everybody expects it (ratePath.ts). */
  readonly expectedMoved: (years: number) => number;
  /** Prices of the month before over those of this month: loans are owed in money. */
  readonly weighsMore: number;
  /** What is owed and saved this month, in the order of the start. */
  readonly owed: ArrayLike<number>;
  readonly held: ArrayLike<number>;
}

/** What the move of the rate changes, dollars a year. Below 0 is less than at the start's rates. */
export interface InterestMoved {
  readonly paid: Readonly<Record<Borrower, number>>;
  /** The same by kind of loan, in the order of the start. */
  readonly byKind: readonly number[];
  readonly got: {
    readonly savers: Readonly<Record<Saver, number>>;
    readonly funds: number;
    readonly lendersAbroad: number;
    /** What is left to the banks here, and so to their owners. */
    readonly banks: number;
  };
}

export interface RunningLoans {
  /** Months in order. A rate that is set anew this month is paid from this month on. */
  step(month: LoansMonth): InterestMoved;
}

/** What a bank must ask for a new loan, a share a year. */
export interface LoanPrice {
  /** What the bank itself pays for the money, a share a year. */
  readonly funding: number;
  /** Its costs, taxes and margin, a share of the loan a year. */
  readonly costs: number;
  readonly failing: number;
  readonly lost: number;
}

/** By how much a new loan gets dearer when the money for it costs a point more: those who pay carry those who don't. */
export const perPointOfFunding = ({ failing, lost }: Pick<LoanPrice, 'failing' | 'lost'>): number =>
  1 / (1 - failing * lost);

/** The rate of a new loan at which the bank earns its costs after what fails. */
export const newLoanRate = (price: LoanPrice): number =>
  (price.funding + price.costs + price.failing * price.lost) * perPointOfFunding(price);

export function beginRunningLoans(
  kinds: readonly LoanKind[],
  savings: readonly Savings[],
): RunningLoans {
  /** Loans with a rate that was set for some time: how many there are, and how far their mean rate has moved. */
  const books = kinds.map(kind => ({
    kind,
    dearer: perPointOfFunding(kind),
    isSet: kind.owed0 * (1 - kind.follows - kind.byLaw),
    moved: 0,
  }));

  return {
    step({ bankMoved, referenceMoved = 0, expectedMoved, weighsMore, owed, held }) {
      const paid = { households: 0, companies: 0 };
      const savers = { households: 0, companies: 0, abroad: 0 };
      let [funds, lendersAbroad, banks] = [0, 0, 0];
      const byKind = books.map((book, k) => {
        const { kind } = book;
        const isSet = owed[k]! * (1 - kind.follows - kind.byLaw);
        const kept = book.isSet * weighsMore * (1 - kind.setAnew);
        // Where less is owed than what kept its rate, loans of all days were paid back alike, and their mean rate stays.
        if (isSet > kept) {
          const today = expectedMoved(kind.years) * book.dearer;
          book.moved += ((today - book.moved) * (isSet - kept)) / isSet;
        }
        book.isSet = isSet;
        // The margin of a loan that follows the bank stands in the contract, so its rate moves one for one.
        const more =
          owed[k]! * kind.follows * bankMoved +
          isSet * book.moved +
          owed[k]! * (kind.indexed ?? 0) * referenceMoved;
        paid[kind.owedBy] += more;
        funds += more * kind.byFunds;
        lendersAbroad += more * kind.fromAbroad;
        banks += more * (1 - kind.byFunds - kind.fromAbroad);
        return more;
      });
      savings.forEach((one, k) => {
        // Nobody pays to have money at the bank: the rate of savers stops at zero.
        const more = held[k]! * Math.max(one.passedOn * bankMoved, -Math.max(0, one.rate0));
        savers[one.of] += more;
        banks -= more;
      });
      return { paid, byKind, got: { savers, funds, lendersAbroad, banks } };
    },
  };
}
