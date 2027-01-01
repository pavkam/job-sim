/** What owners of companies ask a year on top of a safe return, because they can lose their money. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const lowIncome = asEstimated(
  middle('owners_ask_for_risk', 'share', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.damodaranCountryRisk.at(where, 2026, note.ownersAskForRisk),
    ),
  ),
);

export const ownersAskForRisk = {
  AFG: lowIncome,
  BDI: lowIncome,
  BTN: lowIncome,
  COM: lowIncome,
  DJI: lowIncome,
  GUM: lowIncome,
  LCA: lowIncome,
  LSO: lowIncome,
  MRT: lowIncome,
  NCL: lowIncome,
  PRI: lowIncome,
  PSE: lowIncome,
  PYF: lowIncome,
  STP: lowIncome,
  TCD: lowIncome,
  TKM: lowIncome,
  TLS: lowIncome,
  TON: lowIncome,
  VUT: lowIncome,
  WSM: lowIncome,
} satisfies ByCountry;
