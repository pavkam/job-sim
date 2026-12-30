/**
 * What the countries with the euro share. A country built on it says only what is its own: leaving out a fact that the others don't
 * give it doesn't compile, and what it says itself wins.
 */
import { countryModel, type Country } from '../kit/country';
import { estimated, share } from '../kit/number';
import { officeVacancyNatural } from '../methods';
import { euro } from '../money/euro';
import { shillingVacancy1992 } from '../sources';

const banks = {
  /** No open figure country by country, so each gets what is normal for a market at rest. */
  officesEmpty: estimated(
    share(0.0625),
    officeVacancyNatural,
    shillingVacancy1992.at(
      'Journal of Urban Economics 31, pp. 140-143: mean natural vacancy rates from 3.91% to 8.59%; we take the middle',
      1992,
      'What is normal for a market at rest, from US cities in the 1980s. It says nothing about how many offices stand empty here today',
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
