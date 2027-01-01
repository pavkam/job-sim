/** Share of all employees whose job has an end date. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const lowIncome = asEstimated(
  middle('temporary_share', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ilostatContracts.at(where, 2025, note.temporaryShare)),
  ),
);

export const temporary = {
  AFG: lowIncome,
  AZE: lowIncome,
  BEN: lowIncome,
  BHR: lowIncome,
  BLZ: lowIncome,
  BRA: lowIncome,
  BRB: lowIncome,
  BTN: lowIncome,
  CHN: lowIncome,
  COG: lowIncome,
  CUB: lowIncome,
  GIN: lowIncome,
  GUM: lowIncome,
  HKG: lowIncome,
  HND: lowIncome,
  IRN: lowIncome,
  KAZ: lowIncome,
  KWT: lowIncome,
  LBN: lowIncome,
  LBY: lowIncome,
  LCA: lowIncome,
  MAC: lowIncome,
  MAR: lowIncome,
  MYS: lowIncome,
  OMN: lowIncome,
  PNG: lowIncome,
  PRI: lowIncome,
  PYF: lowIncome,
  QAT: lowIncome,
  SAU: lowIncome,
  SLB: lowIncome,
  STP: lowIncome,
  TCD: lowIncome,
  THA: lowIncome,
  TJK: lowIncome,
  TKM: lowIncome,
  TTO: lowIncome,
  TWN: lowIncome,
  UKR: lowIncome,
  UZB: lowIncome,
  VCT: lowIncome,
  VEN: lowIncome,
} satisfies ByCountry;
