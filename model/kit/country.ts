/** A country: its facts in sections, its money and its taxes with their rules, and its large tables. */
import type { Currency } from '../money/currency';
import { ESTIMATES } from '../estimates';
import type { Taxation } from '../taxation/normal';
import { isEstimate, resultOf, type NotWorkedOut, type Said } from './estimate';
import type { Outward } from './link';
import type { Code } from './names';
import { isKnown, withWords, type Sealed } from './number';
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
  /** What it sells to each other country, and what it owns there. */
  readonly links?: Outward;
  readonly crime: part.Crime;
  readonly homes?: part.Homes;
  readonly farms?: part.Farms;
  readonly money?: part.Money;
  readonly industries: part.Industries;
  readonly jobs: part.Jobs;
  readonly baskets: part.Baskets;
  /** People at risk, as counted in a survey of those who lost their jobs. Only a few countries have one. */
  readonly cohorts?: part.Cohorts;
  /** What the law takes of pay, step by step. Left out where nobody has read it yet. */
  readonly taxLaw?: part.TaxLaw;
}

/** What our methods gave for a fact of a country, so that an editor shows it where the country names the method. */
type Given<S, F, C> = S extends keyof Estimates
  ? F extends keyof Estimates[S]
    ? C extends keyof Estimates[S][F]
      ? Estimates[S][F][C]
      : NotWorkedOut
    : NotWorkedOut
  : NotWorkedOut;
type Estimates = typeof ESTIMATES;
type SaidIn<P, S, C> = { readonly [F in keyof P]: Said<P[F], Given<S, F, C>> };
/** A country as its file says it: what nobody published is given by a method that the file names. */
export type CountrySaid<C extends Code> = {
  readonly [S in keyof Country]: S extends 'code'
    ? C
    : S extends 'currency'
      ? Country[S]
      : SaidIn<Country[S], S, C>;
};
export function countryModel<const C extends Code>(said: CountrySaid<C>): Country {
  const inWords = (known: Sealed): Sealed =>
    withWords(known, words =>
      words.replaceAll('{country}', said.name).replaceAll('{code}', said.code),
    );
  const facts = Object.entries(said).map(([section, own]) => [
    section,
    typeof own !== 'object' || section === 'currency'
      ? own
      : Object.fromEntries(
          Object.entries(own).map(([fact, one]: [string, unknown]) => [
            fact,
            isEstimate(one)
              ? inWords(resultOf(ESTIMATES, [section, fact, said.code], one))
              : isKnown(one)
                ? inWords(one)
                : one,
          ]),
        ),
  ]);
  return Object.fromEntries(facts) as Country;
}

/** A territory that is only on the map, because nobody has counted who works there. What is unknown may be left out. */
export type OnlyOnMap = Pick<Country, 'name' | 'code' | 'region' | 'incomeLevel'> & {
  readonly [K in Exclude<keyof Country, 'name' | 'code' | 'region' | 'incomeLevel'>]?: Partial<
    Country[K]
  >;
};
