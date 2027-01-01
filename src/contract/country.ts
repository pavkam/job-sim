/** What the app knows about a country before anything happens. */
import type { GroupId, Iso3 } from './ids';
import type { IndicatorId } from './indicators';
import type { Fact, FactKey } from './provenance';

export interface Country {
  readonly iso3: Iso3;
  readonly name: string;
  readonly region: string;
  readonly incomeLevel: string;
  /** rich: many own figures. standard: main figures. filled: most are estimated from similar countries. */
  readonly detail: 'rich' | 'standard' | 'filled';
  /**
   * Set where nobody has counted the people at work, so that nothing can be simulated. `Simulator.country` still gives what is
   * known. The list of countries leaves these places out.
   */
  readonly cannotRun?: true;
  /**
   * Facts by `indicator` or `indicator:category`. In the list of countries only those of SUMMARY_INDICATORS,
   * from `Simulator.country` all of them.
   */
  readonly facts: Readonly<Record<FactKey, Fact>>;
}

/** How well a country is known, by how many of its facts are estimated. */
export function detailOf(estimated: number, all: number): Country['detail'] {
  const share = all === 0 ? 1 : estimated / all;
  return share < 0.35 ? 'rich' : share < 0.7 ? 'standard' : 'filled';
}

/** Loaded for every country at the start, to colour the map and fill the hover card. */
export const SUMMARY_INDICATORS = [
  'population',
  'workforce',
  'gdp',
  'unemployment_rate',
  'gini',
  'tax_revenue',
  'public_debt',
  'employment_by_group',
] as const satisfies readonly IndicatorId[];

export interface Occupation {
  readonly id: string;
  readonly name: string;
  readonly group: GroupId;
  /** Its codes in the international list ISCO-08. Several are parted by a semicolon, as in 52;95, that of most of the people first. */
  readonly isco08: string;
  /** Set on a detail, such as nurses. It is part of its parent and never added to it. */
  readonly parent?: string;
}

/** A kind of business. All firms of one kind act as one. */
export interface Sector {
  readonly id: string;
  readonly name: string;
}

export interface Taxonomy {
  readonly occupations: readonly Occupation[];
  readonly sectors: readonly Sector[];
}

export function factKey(indicator: IndicatorId, ...category: readonly string[]): FactKey {
  return category.length === 0 ? indicator : `${indicator}:${category.join('|')}`;
}

/** What people at work pay out of their pay: from which pay on, and how much of it. Only where somebody read the law. */
export const TAX_STEPS = [
  ['income_tax_from', 'income_tax_rate'],
  ['worker_contribution_from', 'worker_contribution_rate'],
  ['company_contribution_from', 'company_contribution_rate'],
] as const satisfies readonly (readonly [IndicatorId, IndicatorId])[];
/** All three schedules must be present for tax on pay to follow the law. */
export function hasTaxLaw({ facts }: Pick<Country, 'facts'>): boolean {
  return TAX_STEPS.every(
    ([from, rate]) =>
      facts[factKey(from, 's1')] !== undefined && facts[factKey(rate, 's1')] !== undefined,
  );
}

export function factOf(
  country: Country,
  indicator: IndicatorId,
  ...category: readonly string[]
): Fact | undefined {
  return country.facts[factKey(indicator, ...category)];
}
