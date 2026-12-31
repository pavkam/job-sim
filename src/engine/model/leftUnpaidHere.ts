/**
 * What the places of each kind of business owe in a country, from its facts: to lenders, and to staff by the law when a place closes. Only
 * reads facts. What a country lacks is named, and that part of the sum is then left out. See docs/model/closing.md.
 */
import { factOf, type Country, type IndicatorId } from '../../contract';
import { debtsByKind, monthsByLaw, type OwedByKind } from './leftUnpaid';
import type { PlaceKind } from './openPlaces';

const TENURES = ['y1', 'y5', 'y10'] as const;
const LAW = ['notice_months', 'severance_months'] as const satisfies readonly IndicatorId[];

/**
 * Months of pay that the law gives somebody whose place closes, through the notice and on top, for somebody who has been there as long as
 * people are on average. Undefined where a fact is missing. How long that is doesn't matter where the law gives everybody the same.
 */
export function lawMonthsOf(country: Country): number | undefined {
  const months = LAW.map(id => TENURES.map(years => factOf(country, id, years)?.value));
  const [one, five, ten] = TENURES.map((_, k) =>
    months.reduce<number | undefined>(
      (sum, of) => (sum === undefined || of[k] === undefined ? undefined : sum + of[k]),
      0,
    ),
  );
  if (one === undefined || five === undefined || ten === undefined) {
    return undefined;
  }
  if (one === five && five === ten) {
    return one;
  }
  const years = factOf(country, 'job_tenure_years')?.value;
  return years === undefined ? undefined : monthsByLaw(years, [one, five, ten]);
}

export interface OwedHere {
  /** By kind of business. Undefined where its places aren't followed. */
  readonly kinds: readonly (OwedByKind | undefined)[];
  /** Whether what is owed to lenders and to staff is known here. */
  readonly lenders: boolean;
  readonly staff: boolean;
}

/**
 * `sales`: what the places of each kind sell in a year, in dollars. Debts are shared out by the interest that each kind pays. So they are
 * known only where every kind that companies run has a figure for it.
 */
export function owedHere(
  country: Country,
  places: readonly (PlaceKind | undefined)[],
  sales: readonly number[],
  {
    gdp,
    smallestStaff,
    complete,
  }: {
    readonly gdp: number;
    readonly smallestStaff: number;
    /** Every kind that companies run has its accounts. */
    readonly complete: boolean;
  },
): OwedHere {
  const debt = complete ? factOf(country, 'company_debt')?.value : undefined;
  const lawMonths = lawMonthsOf(country);
  const debts = debtsByKind(
    (debt ?? 0) * gdp,
    places.map((kind, s) => (kind ? kind.costs.debts * sales[s]! : 0)),
  );
  return {
    kinds: places.map(
      (kind, s) =>
        kind && {
          sales: sales[s]!,
          debts: debts[s]!,
          staffPay: (kind.costs.endsWithDoor / smallestStaff) * sales[s]!,
          smallestStaff,
          lawMonths: lawMonths ?? 0,
        },
    ),
    lenders: debt !== undefined,
    staff: lawMonths !== undefined,
  };
}
