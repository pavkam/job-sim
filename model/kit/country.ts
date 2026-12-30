/** A country: its facts in sections, its money and its taxes with their rules, and its large tables. */
import type { Currency } from '../money/currency';
import type { Taxation } from '../taxation/normal';
import type { Code } from './names';
import type * as part from './sections';

export interface Country {
  readonly name: string;
  readonly code: Code;
  readonly region:
    'Africa' | 'Americas' | 'Arab States' | 'Asia and the Pacific' | 'Europe and Central Asia';
  readonly incomeLevel:
    'Low income' | 'Lower-middle income' | 'Upper-middle income' | 'High income';
  readonly currency: Currency;
  readonly taxation: Taxation;
  readonly population: part.Population;
  readonly work: part.Work;
  /** What someone gets who loses a job. */
  readonly jobLoss: part.JobLoss;
  readonly leavingWork: part.LeavingWork;
  readonly households: part.Households;
  readonly state: part.State;
  readonly economy: part.Economy;
  readonly companies: part.Companies;
  readonly banks: part.Banks;
  readonly abroad: part.Abroad;
  readonly crime: part.Crime;
  readonly industries: part.Industries;
  readonly jobs: part.Jobs;
  readonly baskets: part.Baskets;
  /** People at risk, as counted in a survey of those who lost their jobs. Only a few countries have one. */
  readonly cohorts?: part.Cohorts;
  /** What the law takes of pay, step by step. Left out where nobody has read it yet. */
  readonly taxLaw?: part.TaxLaw;
}
export const countryModel = (country: Country): Country => country;

/** A territory that is only on the map, because nobody has counted who works there. What is unknown may be left out. */
export type OnlyOnMap = Pick<Country, 'name' | 'code' | 'region' | 'incomeLevel'> & {
  readonly [K in Exclude<keyof Country, 'name' | 'code' | 'region' | 'incomeLevel'>]?: Partial<
    Country[K]
  >;
};
