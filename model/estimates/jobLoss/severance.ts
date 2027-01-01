/** Months of pay that the law gives a worker in a layoff. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'months',
  from.wbEmployingWorkers,
  'Highest of 45 countries: Lower-middle income',
  {
    error: noneKnown,
    note: 'Months of pay that the law gives a worker in a layoff. The law there allowed no layoff for lack of work, so there is no figure',
    method: method.highestOfSimilar,
  },
);

const americasUpperMiddleIncome = asEstimated(
  middle('severance_months', 'months', ['y1', 'y5', 'y10'], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.wbEmployingWorkers.at(where, 2019, note.severanceMonths),
    ),
  ),
);

export const severance = {
  BOL: list.of({ y1: 3, y5: 10, y10: 20 }, 2019),
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  MAC: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  OMN: list.of({ y1: 0.692, y5: 3.462, y10: 7.5 }, 2019, {
    at: 'Highest of 5 countries: Arab States, High income',
  }),
  PYF: americasUpperMiddleIncome,
  TKM: americasUpperMiddleIncome,
  TON: list.of({ y1: 4, y5: 14, y10: 22.5 }, 2019, {
    at: 'Highest of 14 countries: Asia and the Pacific, Upper-middle income',
  }),
  VEN: list.of({ y1: 3, y5: 10, y10: 20 }, 2019),
} satisfies ByCountry;
