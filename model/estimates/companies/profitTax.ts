/** The tax on company profits in the law, of the state, regions and towns together. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const lowIncome = asEstimated(
  middle('profit_tax_rate', 'share', [''], (value, where) =>
    estimated(value, method.fillMedian, from.oecdProfitTaxLaw.at(where, 2025, note.profitTaxRate)),
  ),
);

export const profitTax = {
  AFG: lowIncome,
  BDI: lowIncome,
  BGD: lowIncome,
  BLR: lowIncome,
  BOL: lowIncome,
  BTN: lowIncome,
  COM: lowIncome,
  CUB: lowIncome,
  CYP: lowIncome,
  DZA: lowIncome,
  ECU: lowIncome,
  ETH: lowIncome,
  GHA: lowIncome,
  GIN: lowIncome,
  GMB: lowIncome,
  GNB: lowIncome,
  GUM: lowIncome,
  GUY: lowIncome,
  IRN: lowIncome,
  IRQ: lowIncome,
  KGZ: lowIncome,
  KHM: lowIncome,
  LAO: lowIncome,
  LBN: lowIncome,
  LBY: lowIncome,
  LSO: lowIncome,
  MDG: lowIncome,
  MLI: lowIncome,
  MMR: lowIncome,
  MOZ: lowIncome,
  MWI: lowIncome,
  NCL: lowIncome,
  NER: lowIncome,
  NIC: lowIncome,
  NPL: lowIncome,
  PRI: lowIncome,
  PSE: lowIncome,
  PYF: lowIncome,
  RUS: lowIncome,
  RWA: lowIncome,
  SDN: lowIncome,
  SLB: lowIncome,
  SLV: lowIncome,
  SOM: lowIncome,
  STP: lowIncome,
  SUR: lowIncome,
  TCD: lowIncome,
  TJK: lowIncome,
  TKM: lowIncome,
  TLS: lowIncome,
  TON: lowIncome,
  TWN: lowIncome,
  TZA: lowIncome,
  UGA: lowIncome,
  VEN: lowIncome,
  VUT: lowIncome,
  YEM: lowIncome,
  ZWE: lowIncome,
} satisfies ByCountry;
