/** Rules of the states that need more than a date, and what it would take to speak of the whole country. */
import { dueAfter, firstDay, type Day } from '../../src/engine/model/homeAssessment';
import { sharesOfPlaces } from '../../src/engine/model/homeTax';
import { count, notStated, ratio, statistic } from '../kit/number';
import { northCarolinaReappraisal } from '../sources';
import { US_A } from './usA';
import { US_B } from './usB';

const at = northCarolinaReappraisal.at('Page 8, counties that have to act earlier', 2026);
export const NC_PEOPLE = statistic(
  count(75_000),
  notStated,
  at,
  'People from whom on a county is under the rule',
);
export const NC_LOW = statistic(
  ratio(0.85),
  notStated,
  at,
  'Assessed value over sales price, lower bound',
);
export const NC_HIGH = statistic(
  ratio(1.15),
  notStated,
  at,
  'Assessed value over sales price, upper bound',
);

export interface CountyOfNorthCarolina {
  readonly people: number;
  /** Year of the last reappraisal. */
  readonly last: Day;
  /** Assessed values over sales prices, and the year in which the county was told. */
  readonly told?: { readonly ratio: number; readonly in: Day };
}
/** The latest 1 January by which a county has to reappraise. */
export function northCarolinaDue({ people, last, told }: CountyOfNorthCarolina): string {
  const usual = dueAfter(last, '8 years')!;
  const strays = told && (told.ratio < NC_LOW.value || told.ratio > NC_HIGH.value);
  if (!strays || people < NC_PEOPLE.value) {
    return usual;
  }
  const earlier = dueAfter(told.in, '3 years')!;
  return firstDay(earlier < usual ? earlier : usual);
}

const STATES = [...US_A, ...US_B].filter(({ level }) => level === 'state').map(({ id }) => id);
/**
 * The share of the country's tax on homes that each state collects, for an experiment with the whole country. The national receipts stay those
 * of the Bureau of Economic Analysis: the rules of the states say nothing about their sum.
 */
export const sharesOfStates = (shares: Readonly<Record<string, number>>, evidence: string) =>
  sharesOfPlaces(STATES, shares, evidence);
