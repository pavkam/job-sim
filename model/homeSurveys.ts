/**
 * Japan's survey of people who bought a home, by kind of home. It gives the two guesses that the model has for Japan, the part bought
 * without a loan and the years of a loan, and no loan over the price. See docs/model/home-loan-numbers.md.
 */
import type { LoanAnswers } from '../src/engine/model/loanEvidence';
import { measured, share, years, type Known } from './kit/number';
import { mlitHousingSurvey } from './sources';

const LOANS = mlitHousingSurvey.at(
  'Report for fiscal 2025, section 2.4.3 (1), households with a home loan',
  2025,
);
const YEARS = mlitHousingSurvey.at(
  'Report for fiscal 2025, section 2.4.3 (4), length of loans',
  2025,
);

export interface BuyersOf {
  readonly home: string;
  readonly where: 'whole country' | 'three largest city regions';
  readonly answers: { readonly [K in keyof LoanAnswers]: Known<'share'> };
  /** Average length of their home loans. */
  readonly loanYears: Known<'years'>;
}
const CITIES = 'three largest city regions';
export const JAPANESE_BUYERS: readonly BuyersOf[] = [
  {
    home: 'built to order, new or in place of an old one',
    where: 'whole country',
    answers: {
      withLoan: measured(share(0.741), LOANS),
      without: measured(share(0.186), LOANS),
      noAnswer: measured(share(0.073), LOANS),
    },
    loanYears: measured(years(34.4), YEARS),
  },
  {
    home: 'new house from a developer',
    where: CITIES,
    answers: {
      withLoan: measured(share(0.668), LOANS),
      without: measured(share(0.106), LOANS),
      noAnswer: measured(share(0.226), LOANS),
    },
    loanYears: measured(years(34.2), YEARS),
  },
  {
    home: 'new flat',
    where: CITIES,
    answers: {
      withLoan: measured(share(0.559), LOANS),
      without: measured(share(0.163), LOANS),
      noAnswer: measured(share(0.278), LOANS),
    },
    loanYears: measured(years(32.4), YEARS),
  },
  {
    home: 'used house',
    where: CITIES,
    answers: {
      withLoan: measured(share(0.486), LOANS),
      without: measured(share(0.229), LOANS),
      noAnswer: measured(share(0.285), LOANS),
    },
    loanYears: measured(years(29), YEARS),
  },
  {
    home: 'used flat',
    where: CITIES,
    answers: {
      withLoan: measured(share(0.495), LOANS),
      without: measured(share(0.249), LOANS),
      noAnswer: measured(share(0.256), LOANS),
    },
    loanYears: measured(years(28.5), YEARS),
  },
];
