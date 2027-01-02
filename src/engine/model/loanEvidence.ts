/**
 * What a published number about home loans can stand for. Only the average of each buyer's own loan over their own price is a loan over the
 * price. Everything else answers another question, however close it sounds. See docs/model/home-loan-numbers.md.
 */
export type Borrowed = 'home loan' | 'all borrowed money' | 'one product';

export type LoanEvidence =
  | {
      readonly kind: 'average of each loan over its price';
      readonly of: Borrowed;
      /** Whether the loans and the prices are those of the same buyers, all of whom borrowed. */
      readonly sameBuyers: boolean;
      readonly value: number;
    }
  /** All money borrowed over all money paid, buyers without a loan among them. */
  | { readonly kind: 'share of the money'; readonly of: Borrowed; readonly value: number }
  | { readonly kind: 'share of households'; readonly value: number }
  /** So many of those asked lie between two ratios. */
  | {
      readonly kind: 'band';
      readonly over: number;
      readonly upTo: number;
      readonly share: number;
    }
  | { readonly kind: 'most that a lender offers'; readonly value: number };

const WHY: Record<Exclude<LoanEvidence['kind'], 'average of each loan over its price'>, string> = {
  'share of the money': 'It counts buyers without a loan, and dear homes weigh more',
  'share of households': 'It counts who has a loan, not how large it is',
  band: 'Where in the band each buyer is, nobody knows, nor what the others borrowed',
  'most that a lender offers': 'A buyer can borrow less than the lender offers',
};

/** The loan over the price that a number gives, or why it gives none. */
export function loanToPrice(seen: LoanEvidence): number | { readonly why: string } {
  if (seen.kind !== 'average of each loan over its price') {
    return { why: WHY[seen.kind] };
  }
  if (seen.of !== 'home loan') {
    return {
      why: seen.of === 'one product' ? 'Other loans can come on top' : 'It counts other loans too',
    };
  }
  return seen.sameBuyers ? seen.value : { why: 'The loans and the prices are of other buyers' };
}

/** Buyers of one kind of home by whether they have a home loan, as shares that add up to 1. */
export interface LoanAnswers {
  readonly withLoan: number;
  readonly without: number;
  readonly noAnswer: number;
}
/** Buyers without a loan: those who said so, those who said so among all who answered, and with everyone who didn't answer. */
export function boughtWithoutLoan({ withLoan, without }: LoanAnswers) {
  return { said: without, ofAnswers: without / (withLoan + without), atMost: 1 - withLoan };
}

/** What a loan is divided by. They differ most where banks value homes above their price, and where other homes secure the loan too. */
export type Against =
  | 'price'
  | 'appraisal'
  | 'lower of price and appraisal'
  | 'careful value with other security'
  | 'value, not said which';
/** One published number about loans against the worth of homes, with all that decides whether it can stand beside another. */
export interface LoanRatioSeen {
  readonly id: string;
  readonly iso3: string;
  readonly against: Against;
  /** A cap is what a law allows. The others were counted. */
  readonly tells: 'average' | 'median' | 'share above a line' | 'cap';
  readonly weighted: 'by amount lent' | 'each loan alike' | 'not said';
  readonly buyers: 'all' | 'own homes' | 'first buyers' | 'next buyers' | 'not said';
  /** All loans on the home, or only the new one. */
  readonly counts: 'the new loan' | 'all debts on the home';
  /** When the loans were made: a year, a quarter such as 2026Q2, or a day. */
  readonly when: string;
  readonly value: number;
}
/** What a number must be to join a list from which gaps are filled. */
export interface SameKind {
  readonly against: readonly Against[];
}
/** The countries whose numbers are alike enough. Two groups of buyers, or two dates, of one country are one country. */
export function donorsOf(seen: readonly LoanRatioSeen[], { against }: SameKind): readonly string[] {
  const alike = seen.filter(
    one =>
      one.tells === 'average' &&
      one.counts === 'the new loan' &&
      (one.buyers === 'all' || one.buyers === 'own homes') &&
      against.includes(one.against),
  );
  return [...new Set(alike.map(({ iso3 }) => iso3))].sort();
}
/** The average over all loans of groups that are published apart. Each loan counts alike. */
export function averageOf(
  groups: readonly { readonly loans: number; readonly value: number }[],
): number {
  const all = groups.reduce((sum, { loans }) => sum + loans, 0);
  if (!(all > 0)) {
    throw new Error('No loans to take an average of');
  }
  return groups.reduce((sum, { loans, value }) => sum + loans * value, 0) / all;
}
/** Laws and habits differ too much to guess from fewer countries. */
export const DONORS_NEEDED = 10;
