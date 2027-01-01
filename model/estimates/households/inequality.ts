/** Inequality of income after tax and transfers: 0 if all are equal, 100 if one person has it all. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const lowIncome = asEstimated(
  middle('gini', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.gini)),
  ),
);

export const inequality = {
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
