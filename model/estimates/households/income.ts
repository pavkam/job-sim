/** Share of all income, by tenth of the people, and of the top 1%. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const lowIncome = asEstimated(
  middle(
    'income_share_by_band',
    'share',
    ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'],
    (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.incomeShareByBand)),
  ),
);

export const income = {
  AFG: lowIncome,
  ARG: lowIncome,
  BHR: lowIncome,
  BHS: lowIncome,
  BRN: lowIncome,
  CUB: lowIncome,
  GUM: lowIncome,
  HKG: lowIncome,
  KHM: lowIncome,
  KWT: lowIncome,
  LBY: lowIncome,
  MAC: lowIncome,
  NCL: lowIncome,
  NZL: lowIncome,
  OMN: lowIncome,
  PRI: lowIncome,
  PYF: lowIncome,
  SAU: lowIncome,
  SGP: lowIncome,
  SOM: lowIncome,
  TWN: lowIncome,
  VCT: lowIncome,
} satisfies ByCountry;
