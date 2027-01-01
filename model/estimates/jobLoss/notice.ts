/** Months between being told and the end of the job in a layoff, as the law asks. */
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
    note: 'Months between being told and the end of the job, as the law asks. The law there allowed no layoff for lack of work, so there is no figure',
    method: method.highestOfSimilar,
  },
);

const americasUpperMiddleIncome = asEstimated(
  middle('notice_months', 'months', ['y1', 'y5', 'y10'], (value, where) =>
    estimated(value, method.fillMedian, from.wbEmployingWorkers.at(where, 2019, note.noticeMonths)),
  ),
);

export const notice = {
  BOL: list.of({ y1: 3, y5: 3, y10: 4 }, 2019),
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  MAC: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  OMN: list.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
    at: 'Highest of 5 countries: Arab States, High income',
  }),
  PYF: americasUpperMiddleIncome,
  TKM: americasUpperMiddleIncome,
  TON: list.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
    at: 'Highest of 14 countries: Asia and the Pacific, Upper-middle income',
  }),
  VEN: list.of({ y1: 3, y5: 3, y10: 4 }, 2019),
} satisfies ByCountry;
