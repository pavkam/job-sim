/** A country: its facts in sections, its money and its taxes with their rules, and its large tables. */
import type { Currency } from '../money/currency';
import { ESTIMATES } from '../estimates';
import type { Taxation } from '../taxation/normal';
import { isEstimate, resultOf, type NotWorkedOut, type Said } from './estimate';
import type { Outward } from './link';
import type { Code } from './names';
import { isKnown, withWords, type Known, type Sealed } from './number';
import type * as part from './sections';
import { remember } from './declared';
import { resolveMedian } from './medians';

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
/** Every fact in its words, and what a method gives in the place of its name. */
function complete(said: {
  readonly name: string;
  readonly code: Code;
}): Readonly<Record<string, unknown>> {
  const inWords = (known: Sealed): Sealed =>
    withWords(known, words =>
      words.replaceAll('{country}', said.name).replaceAll('{code}', said.code),
    );
  // The method may need a survey from a country declared after this one.
  // Read a method only when someone reads the fact, then keep the answer.
  const completeSection = (section: string, own: object) => {
    const entries: Record<string, unknown> = {};
    for (const [fact, one] of Object.entries(own) as [string, unknown][]) {
      if (isEstimate(one)) {
        let answer: Sealed | undefined;
        Object.defineProperty(entries, fact, {
          enumerable: true,
          get: () =>
            (answer ??= inWords(
              resultOf(ESTIMATES, resolveMedian, [section, fact, said.code], one),
            )),
        });
      } else {
        entries[fact] = isKnown(one) ? inWords(one) : one;
      }
    }
    return entries;
  };
  const made = Object.fromEntries(
    Object.entries(said).map(([section, own]: [string, unknown]) => [
      section,
      typeof own !== 'object' || own === null || section === 'currency'
        ? own
        : completeSection(section, own),
    ]),
  );
  remember(made, said);
  return made;
}
export function countryModel<const C extends Code>(said: CountrySaid<C>): Country {
  return complete(said) as unknown as Country;
}

type Name = 'name' | 'code' | 'region' | 'incomeLevel';
/** Any of the facts of a section may be missing, and a table may have only some of its names. */
type Partly<P> = {
  readonly [F in keyof P]?: P[F] extends Known<infer U, infer V> | undefined
    ? Known<U, V extends number ? V : Partial<V>>
    : P[F];
};
/** A place that is only on the map, because nobody has counted who works there. What is unknown is left out. */
export type OnlyOnMap = Pick<Country, 'name' | 'code'> & {
  /** The ILO sorts places by region and income. Some tiny ones it doesn't list. */
  readonly region?: Country['region'];
  readonly incomeLevel?: Country['incomeLevel'];
  readonly currency?: Currency;
} & {
  readonly [S in Exclude<keyof Country, Name | 'currency'>]?: Partly<Country[S]>;
};
/** Such a place as its file says it. */
export type PlaceSaid<C extends Code> = {
  readonly [S in keyof OnlyOnMap]: S extends 'code'
    ? C
    : S extends 'currency'
      ? OnlyOnMap[S]
      : SaidIn<OnlyOnMap[S], S, C>;
};
export function placeOnMap<const C extends Code>(said: PlaceSaid<C>): OnlyOnMap {
  return complete(said) as unknown as OnlyOnMap;
}

/** The world as a whole, for the page of the world. It has no money and no bank of its own. */
export type World = Omit<OnlyOnMap, 'code' | 'currency'> & {
  readonly code: 'WLD';
  readonly currency?: undefined;
};
