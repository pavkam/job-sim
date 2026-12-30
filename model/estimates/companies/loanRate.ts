/** What companies pay a year on new bank loans. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.wbLendingRate,
  'median of the 56 measured countries of high income in this file',
  { error: noneKnown, note: note.lendingRateCompanies, method: method.banksFill },
);

const shared = list.of(0.1092, 2025, {
  at: 'median of the 36 measured countries of lower-middle income in this file',
});
const shared2 = list.of(0.0899, 2025, {
  at: 'median of the 47 measured countries of upper-middle income in this file',
});
const shared3 = list.of(0.1543, 2025, {
  at: 'median of the 16 measured countries of low income in this file',
});

export const loanRate = {
  ARE: list.of(0.0475, 2025),
  CMR: shared,
  COG: shared,
  CUB: shared2,
  DJI: shared,
  DNK: list.of(0.0475, 2025),
  ECU: shared2,
  ETH: shared3,
  GAB: shared2,
  GBR: list.of(0.0475, 2025),
  GHA: shared,
  GIN: shared,
  GUM: list.of(0.0475, 2025),
  KAZ: shared2,
  KHM: shared,
  LAO: shared,
  LBY: shared2,
  MAR: shared,
  NCL: list.of(0.0475, 2025),
  NPL: shared,
  POL: list.of(0.0475, 2025),
  PRI: list.of(0.0475, 2025),
  PYF: list.of(0.0475, 2025),
  SAU: list.of(0.0475, 2025),
  SDN: shared3,
  SLV: shared2,
  SOM: shared3,
  SRB: shared2,
  SWE: list.of(0.0475, 2025),
  TCD: shared3,
  TKM: shared2,
  TUN: shared,
  TUR: shared2,
  TWN: list.of(0.0475, 2025),
  YEM: shared3,
} satisfies ByCountry;
