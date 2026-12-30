/** Banks' capital against all their assets. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.wbBankCapital,
  'median of the 33 measured countries of lower-middle income in wb_bank_capital',
  { error: noneKnown, note: note.bankCapitalToAssets2, method: method.banksFill },
);

const shared = list.of(0.1112, 2025, {
  at: 'median of the 11 measured countries of low income in wb_bank_capital',
});
const shared2 = list.of(0.0797, 2025, {
  at: 'median of the 58 measured countries of high income in wb_bank_capital',
});
const shared3 = list.of(0.0974, 2025, {
  at: 'median of the 48 measured countries of upper-middle income in wb_bank_capital',
});

export const capital = {
  AFG: shared,
  BEN: list.of(0.0916, 2025),
  BFA: shared,
  BHR: shared2,
  BHS: shared2,
  CIV: list.of(0.0916, 2025),
  CPV: shared3,
  CUB: shared3,
  EGY: list.of(0.0916, 2025),
  GNB: shared,
  GUM: shared2,
  GUY: shared2,
  HTI: list.of(0.0916, 2025),
  IRN: shared3,
  JAM: shared3,
  LAO: list.of(0.0916, 2025),
  LBR: shared,
  LBY: shared3,
  MLI: shared,
  MMR: list.of(0.0916, 2025),
  MRT: list.of(0.0916, 2025),
  NCL: shared2,
  NER: shared,
  NZL: shared2,
  OMN: shared2,
  PRI: shared2,
  PYF: shared2,
  QAT: shared2,
  SDN: shared,
  SEN: list.of(0.0916, 2025),
  SLE: shared,
  SRB: shared3,
  SUR: shared3,
  TCD: shared,
  TGO: list.of(0.0916, 2025),
  TKM: shared3,
  TLS: list.of(0.0916, 2025),
  TUN: list.of(0.0916, 2025),
  TWN: shared2,
  VEN: list.of(0.0916, 2025),
  YEM: shared,
  ZWE: list.of(0.0916, 2025),
} satisfies ByCountry;
