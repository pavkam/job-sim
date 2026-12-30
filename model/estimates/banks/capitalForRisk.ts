/** Banks' capital against their assets weighted by risk. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.wbGfddCapital,
  'median of the 31 measured countries of lower-middle income in wb_gfdd_capital',
  { error: noneKnown, note: note.bankCapitalToRiskAssets2, method: method.banksFill },
);

const shared = list.of(0.2127, 2025, {
  at: 'median of the 11 measured countries of low income in wb_gfdd_capital',
});
const shared2 = list.of(0.1919, 2025, {
  at: 'median of the 55 measured countries of high income in wb_gfdd_capital',
});
const shared3 = list.of(0.1881, 2025, {
  at: 'median of the 40 measured countries of upper-middle income in wb_gfdd_capital',
});

export const capitalForRisk = {
  AFG: shared,
  AGO: list.of(0.1613, 2025),
  BEN: list.of(0.1613, 2025),
  BFA: shared,
  BHS: shared2,
  BLZ: shared3,
  BRB: shared2,
  CIV: list.of(0.1613, 2025),
  COD: shared,
  COM: list.of(0.1613, 2025),
  CPV: shared3,
  CUB: shared3,
  GMB: shared,
  GNB: shared,
  GUM: shared2,
  GUY: shared2,
  HTI: list.of(0.1613, 2025),
  IRN: shared3,
  IRQ: shared3,
  JAM: shared3,
  LAO: list.of(0.1613, 2025),
  LBR: shared,
  LBY: shared3,
  LCA: shared3,
  MAR: list.of(0.1613, 2025),
  MLI: shared,
  MNE: shared3,
  MNG: shared3,
  NCL: shared2,
  NER: shared,
  NIC: list.of(0.1613, 2025),
  PNG: list.of(0.1613, 2025),
  PRI: shared2,
  PSE: list.of(0.1613, 2025),
  PYF: shared2,
  SDN: shared,
  SOM: shared,
  SRB: shared3,
  STP: list.of(0.1613, 2025),
  SUR: shared3,
  TGO: list.of(0.1613, 2025),
  TKM: shared3,
  TLS: list.of(0.1613, 2025),
  TWN: shared2,
  VEN: list.of(0.1613, 2025),
  YEM: shared,
  ZWE: list.of(0.1613, 2025),
} satisfies ByCountry;
