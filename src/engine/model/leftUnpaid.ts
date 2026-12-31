/**
 * What places can't pay when they close, in dollars and by who loses it: lenders, staff and the landlord. Whose lease ends or who stops for
 * reasons of their own pays everybody. Where a new owner runs a place on, staff and lease go on and only lenders lose. Whose money is gone
 * has only its things left. Nothing here goes back into a run yet: what lenders lose belongs into the bank's books. See docs/model/closing.md.
 */
import type { OpenPlacesNow } from './openPlaces';

/** One kind of business, dollars at the start. */
export interface OwedByKind {
  /** What its places sell in a year. */
  readonly sales: number;
  /** All that its places owe to lenders. */
  readonly debts: number;
  /** What all people earn in a year who work in its places, and the part of them that a place can't do without. */
  readonly staffPay: number;
  readonly smallestStaff: number;
  /** Months of pay that the law gives somebody whose place closes: through the notice, and on top. */
  readonly lawMonths: number;
}

/** Dollars that nobody pays, of the month alone: what was owed, before anything comes back. */
export interface Unpaid {
  /** To lenders, by places that close and by those that a new owner runs on. */
  readonly closed: number;
  readonly runOn: number;
  /** What a place can't bear that a new owner runs on: so much of `runOn` its lenders write off. */
  readonly writtenDown: number;
  readonly staff: number;
  /** Rent of the month on leases that nobody pays any more. */
  readonly landlord: number;
}

/** What nobody pays this month, for one kind. */
export function unpaidOf(
  kind: OwedByKind,
  { debtsFail, withStaff, books }: Pick<OpenPlacesNow, 'debtsFail' | 'withStaff' | 'books'>,
): Unpaid {
  const { smallestStaff } = kind;
  // The smallest staff goes by places, the rest by what they sell.
  const staff = smallestStaff * withStaff.places + (1 - smallestStaff) * withStaff.sold;
  return {
    closed: kind.debts * debtsFail.closed,
    runOn: kind.debts * debtsFail.runOn,
    writtenDown: kind.debts * debtsFail.writtenDown,
    staff: staff * kind.staffPay * (kind.lawMonths / 12),
    landlord: (books.rentLost * kind.sales) / 12,
  };
}

/** Who is paid first from what the things of a closed place bring. No fact by country says it yet, so both orders are shown. */
export type PaidFirst = 'staff' | 'lenders';

export interface Losses {
  /** What the things of the closed places bring. It follows from what lenders get back and from the order. */
  readonly things: number;
  readonly lenders: number;
  readonly staff: number;
  readonly landlord: number;
}

/**
 * Who loses what of the places that close without money. `lost` is the part of a debt that lenders don't get back, measured as it is, so
 * after whoever came before them. The landlord comes last and gets nothing, since lenders lose something.
 */
export function lossesOf(
  { closed, staff, landlord }: Pick<Unpaid, 'closed' | 'staff' | 'landlord'>,
  lost: number,
  first: PaidFirst,
): Losses {
  const back = closed * (1 - lost);
  return first === 'staff'
    ? { things: staff + back, lenders: closed - back, staff: 0, landlord }
    : { things: back, lenders: closed - back, staff, landlord };
}

/**
 * What each kind owes: all debts of companies, by what each kind pays in interest. So all pay the same rate, which nobody has measured by
 * kind. A kind without a figure for its interest is counted with none.
 */
export function debtsByKind(all: number, interest: readonly number[]): number[] {
  const sum = interest.reduce((total, one) => total + one, 0);
  return interest.map(one => (sum > 0 ? (all * one) / sum : 0));
}

/** Months of pay by law after so many years in the job, from what the law gives after 1, 5 and 10. In between it is even. */
export function monthsByLaw(
  years: number,
  [one, five, ten]: readonly [number, number, number],
): number {
  if (years <= 5) {
    return one + ((five - one) * (Math.max(1, years) - 1)) / 4;
  }
  return five + ((ten - five) * (Math.min(10, years) - 5)) / 5;
}
