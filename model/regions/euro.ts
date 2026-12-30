/**
 * What the countries with the euro share. A country built on it says only what is its own: leaving out a fact that the others don't
 * give it doesn't compile, and what it says itself wins.
 */
import { countryModel, type Country } from '../kit/country';
import { estimated, share } from '../kit/number';
import { officeVacancyRegional } from '../methods';
import { euro } from '../money/euro';
import { savillsEuropeOfficeQ32025 } from '../sources';

const banks = {
  /** Nobody publishes it country by country, so each gets the average of Europe's large cities. */
  officesEmpty: estimated(
    share(0.093),
    officeVacancyRegional,
    savillsEuropeOfficeQ32025.at(
      'European Office Occupational Spotlight Q3 2025, p. 2',
      2025,
      'The European average of the large office cities Savills follows, given to each European country; single cities range from under 3% to 17.5% (Dublin)',
    ),
  ),
} satisfies Partial<Country['banks']>;

const shared = {
  currency: euro,
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',
} satisfies Partial<Country>;

type Shared = keyof typeof shared;
type Lent<Own, From> = Omit<Own, keyof From> & Partial<Own>;
export type EuroCountry = Omit<Country, Shared | 'banks'> &
  Partial<Pick<Country, Shared>> & { readonly banks: Lent<Country['banks'], typeof banks> };

export const euroCountry = (own: EuroCountry): Country =>
  countryModel({ ...shared, ...own, banks: { ...banks, ...own.banks } });
