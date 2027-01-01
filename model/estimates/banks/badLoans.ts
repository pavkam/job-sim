/** Share of bank loans that are not being repaid. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const africaLowerMiddleIncome = asEstimated(
  middle('bad_loans', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.badLoans)),
  ),
);

export const badLoans = {
  BEN: africaLowerMiddleIncome,
  BFA: africaLowerMiddleIncome,
  BHR: africaLowerMiddleIncome,
  BHS: africaLowerMiddleIncome,
  CIV: africaLowerMiddleIncome,
  CPV: africaLowerMiddleIncome,
  CUB: africaLowerMiddleIncome,
  EGY: africaLowerMiddleIncome,
  GNB: africaLowerMiddleIncome,
  GUM: africaLowerMiddleIncome,
  GUY: africaLowerMiddleIncome,
  HTI: africaLowerMiddleIncome,
  IRN: africaLowerMiddleIncome,
  JAM: africaLowerMiddleIncome,
  LAO: africaLowerMiddleIncome,
  LBR: africaLowerMiddleIncome,
  LBY: africaLowerMiddleIncome,
  MLI: africaLowerMiddleIncome,
  MMR: africaLowerMiddleIncome,
  MRT: africaLowerMiddleIncome,
  NCL: africaLowerMiddleIncome,
  NER: africaLowerMiddleIncome,
  NZL: africaLowerMiddleIncome,
  OMN: africaLowerMiddleIncome,
  PRI: africaLowerMiddleIncome,
  PYF: africaLowerMiddleIncome,
  QAT: africaLowerMiddleIncome,
  SDN: africaLowerMiddleIncome,
  SEN: africaLowerMiddleIncome,
  SLE: africaLowerMiddleIncome,
  SRB: africaLowerMiddleIncome,
  SUR: africaLowerMiddleIncome,
  TGO: africaLowerMiddleIncome,
  TKM: africaLowerMiddleIncome,
  TLS: africaLowerMiddleIncome,
  TUN: africaLowerMiddleIncome,
  TWN: africaLowerMiddleIncome,
  VEN: africaLowerMiddleIncome,
  YEM: africaLowerMiddleIncome,
  ZWE: africaLowerMiddleIncome,
} satisfies ByCountry;
