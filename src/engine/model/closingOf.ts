/**
 * What a place of each kind of business costs in a country, from its own accounts: what openPlaces.ts needs to say how places shut, close
 * and open. A place is one of a business with employees. Who works alone follows a rule of its own (ownWork.ts) and is taken out here on
 * both sides: what they earn is no staff cost of a place, and what they sell is no sale of one (splitOwnWork).
 * Only reads facts. A country that lacks one can't use the rule, and closingLacks names it. Not tied into the run yet. See
 * docs/model/closing.md.
 */
import { readFacts } from './readFacts';
import { factOf, GROUP_IDS, type Country, type IndicatorId, type Taxonomy } from '../../contract';
import { farmSplit } from './farmMix';
import { askedAtStart } from './capitalCost';
import type { PlaceKind } from './openPlaces';
import { splitOwnWork, type OwnCapital } from './ownWork';
import type { Start } from './start';

/** What theory leaves open. */
export interface ClosingAssumed {
  /** Of the staff, the part that is there as long as the doors are open. */
  readonly smallestStaff: number;
  /** Part of the places whose lasting luck changes in a year. */
  readonly newLuck: number;
  /** The part of all differences between places that lasts. The rest is the year that a place has. */
  readonly lasts: number;
  readonly buildMonths: number;
  /** What machines and buildings those have who work alone. Without it as many for each dollar of pay as places have. */
  readonly ownCapital?: OwnCapital;
}

/** The state opens and closes its offices by a budget. A bank lives from interest and closes when its own money is gone. */
export const NOT_BY_SALES: readonly string[] = ['public_admin', 'banking'];
const OF_KIND = [
  'sector_pay_share',
  'employers_closing',
  'closings_for_money',
  'cash_months',
  'business_lease_years',
  'company_cost_rent',
  'company_cost_interest',
] as const satisfies readonly IndicatorId[];
const OF_COUNTRY = [
  'safe_return',
  'owners_ask_for_risk',
  'lenders_ask_for_risk',
  'company_capital_borrowed',
] as const satisfies readonly IndicatorId[];

/** The facts that a country lacks for this rule, by kind of business. Empty where it can be used for all of them. */
export function closingLacks(
  country: Country,
  { sectors }: Taxonomy,
): Readonly<Record<string, readonly IndicatorId[]>> {
  const ofCountry = OF_COUNTRY.filter(fact => factOf(country, fact) === undefined);
  return Object.fromEntries(
    sectors.flatMap(({ id }) => {
      if (NOT_BY_SALES.includes(id)) {
        return [];
      }
      const missing: IndicatorId[] = [
        ...ofCountry,
        ...OF_KIND.filter(fact => factOf(country, fact, id) === undefined),
      ];
      // A kind that adds something with nobody in it is a gap too.
      if (!((factOf(country, 'employment_by_sector', id)?.value ?? 0) > 0)) {
        missing.push('employment_by_sector');
      }
      return missing.length > 0 ? [[id, missing] as const] : [];
    }),
  );
}

/** Of each kind of business, what belongs to people who work alone and what to places with staff. */
export const splitHere = (
  country: Country,
  { sectors, gdp, farms }: Pick<Start, 'sectors' | 'gdp' | 'farms'>,
  taxonomy: Taxonomy,
  ownCapital?: OwnCapital,
  inputs = readFacts(country),
) => {
  const split = splitOwnWork(
    sectors,
    gdp,
    taxonomy.sectors.map(({ id }) =>
      farms && id === 'agri' ? 1 - farms.hired : inputs.or(0, 'sector_self_employed_share', id),
    ),
    ownCapital,
  );
  if (farms) {
    const at = taxonomy.sectors.findIndex(({ id }) => id === 'agri');
    if (at >= 0 && farms.hired < 1) {
      split[at] = farmSplit(farms, split[at]!);
    }
  }
  return split;
};

/**
 * For each kind of business what one place of it costs, as parts of what it sells. Undefined where the rule doesn't hold, or where a fact
 * is missing. Facts that contradict each other are passed on as they are: openPlacesOf refuses them.
 */
export function closingOf(
  country: Country,
  { sectors, gdp, farms }: Pick<Start, 'sectors' | 'gdp' | 'farms'>,
  taxonomy: Taxonomy,
  assumed: ClosingAssumed,
): (PlaceKind | undefined)[] {
  const { smallestStaff, newLuck, lasts, buildMonths } = assumed;
  const lacks = closingLacks(country, taxonomy);
  const split = splitHere(
    country,
    { sectors, gdp, ...(farms && { farms }) },
    taxonomy,
    assumed.ownCapital,
  );
  return taxonomy.sectors.map(({ id }, s) => {
    if (NOT_BY_SALES.includes(id) || lacks[id] !== undefined || !(sectors.sales[s]! > 0)) {
      return undefined;
    }
    const of = (fact: (typeof OF_KIND)[number]): number => factOf(country, fact, id)!.value;
    const all = (fact: (typeof OF_COUNTRY)[number]): number => factOf(country, fact)!.value;
    const { ofPay, ofSales, added } = split[s]!;
    const earned = GROUP_IDS.reduce((sum, _, g) => {
      const at = s * GROUP_IDS.length + g;
      return sum + sectors.jobs[at]! * sectors.pay[at]!;
    }, 0);
    // Of a dollar that places sell, what goes to their staff.
    const soldByPlaces = sectors.sales[s]! * (1 - ofSales);
    const staff = soldByPlaces > 0 ? ((earned / gdp) * (1 - ofPay)) / soldByPlaces : added;
    const [rent, debts] = [of('company_cost_rent'), of('company_cost_interest')];
    const endsWithDoor = smallestStaff * staff;
    const followsSales = Math.max(0, 1 - added - rent) + (1 - smallestStaff) * staff;
    const closing = of('employers_closing');
    return {
      costs: { followsSales, endsWithDoor, rent, debts },
      leaseYears: of('business_lease_years'),
      // The cash is told in months of all costs. The rule counts what still has to be paid when nothing is sold.
      reserves:
        ((of('cash_months') / 12) * (followsSales + endsWithDoor + rent + debts)) /
        (endsWithDoor + rent),
      closing,
      otherReasons: closing * (1 - of('closings_for_money')),
      newLuck,
      lasts,
      buildMonths,
      asked: askedAtStart({
        safeReturn: all('safe_return'),
        ownersForRisk: all('owners_ask_for_risk'),
        lendersForRisk: all('lenders_ask_for_risk'),
        borrowed: all('company_capital_borrowed'),
      }),
    };
  });
}
