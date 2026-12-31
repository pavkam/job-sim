/** Part of all spending of households that is done by those short of money. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbGdpPersonPpp = guesses(
  'share',
  from.wbGdpPersonPpp,
  'households_short_of_money of {code} (99%), less the gap for spending in the United States and Mexico',
  { error: noneKnown, note: note.shortOfMoneyPartOfSpending6, method: method.shortOfMoneyLoans },
);
const listEurostatSilcBill = guesses(
  'share',
  from.eurostatSilcBill,
  'households_short_of_money of {code} (43%), less the gap for spending in the United States and Mexico',
  {
    error: noneKnown,
    note: 'A guess. Between 31% and 41% if the share of households is right',
    method: method.shortOfMoneyLoans,
  },
);
const listOecdWealth = guesses(
  'share',
  from.oecdWealth,
  'households_short_of_money of {code} (30%), less the gap for spending in the United States and Mexico',
  {
    error: noneKnown,
    note: 'A guess. Between 20% and 29% if the share of households is right',
    method: method.shortOfMoneyLoans,
  },
);

const shared = listWbGdpPersonPpp.of(0.979, 2024, {
  note: 'A guess. Between 97% and 98% if the share of households is right',
});

export const shortOfMoneySpending = {
  AFG: shared,
  AGO: listWbGdpPersonPpp.of(0.809, 2025, {
    at: 'households_short_of_money of AGO (85%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 77% and 84% if the share of households is right',
  }),
  ALB: listEurostatSilcBill.of(0.36, 2025),
  ARE: listWbGdpPersonPpp.of(0.233, 2025, {
    at: 'households_short_of_money of ARE (29%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 19% and 28% if the share of households is right',
  }),
  ARG: listWbGdpPersonPpp.of(0.498, 2025, {
    at: 'households_short_of_money of ARG (57%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 44% and 55% if the share of households is right',
  }),
  ARM: listWbGdpPersonPpp.of(0.581, 2025, {
    at: 'households_short_of_money of ARM (65%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 53% and 64% if the share of households is right',
  }),
  AUS: listOecdWealth.of(0.283, 2020, {
    at: 'households_short_of_money of AUS (34%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 24% and 33% if the share of households is right',
  }),
  AUT: listOecdWealth.of(0.154, 2021, {
    at: 'households_short_of_money of AUT (20%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 12% and 19% if the share of households is right',
  }),
  AZE: listWbGdpPersonPpp.of(0.565, 2025, {
    at: 'households_short_of_money of AZE (63%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 51% and 62% if the share of households is right',
  }),
  BDI: listWbGdpPersonPpp.of(0.993, 2025, {
    at: 'households_short_of_money of BDI (100%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 99% and 100% if the share of households is right',
  }),
  BEL: listOecdWealth.of(0.24, 2020),
  BEN: listWbGdpPersonPpp.of(0.907, 2025, {
    at: 'households_short_of_money of BEN (93%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 88% and 93% if the share of households is right',
  }),
  BFA: listWbGdpPersonPpp.of(0.963, 2025, {
    at: 'households_short_of_money of BFA (98%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 95% and 97% if the share of households is right',
  }),
  BGD: listWbGdpPersonPpp.of(0.811, 2025, {
    at: 'households_short_of_money of BGD (85%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 77% and 85% if the share of households is right',
  }),
  BGR: listEurostatSilcBill.of(0.422, 2025, {
    at: 'households_short_of_money of BGR (49%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 37% and 48% if the share of households is right',
  }),
  BHR: listWbGdpPersonPpp.of(0.277, 2025, {
    at: 'households_short_of_money of BHR (34%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 23% and 33% if the share of households is right',
  }),
  BHS: listWbGdpPersonPpp.of(0.395, 2025, {
    at: 'households_short_of_money of BHS (46%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 34% and 45% if the share of households is right',
  }),
  BIH: listWbGdpPersonPpp.of(0.56, 2025, {
    at: 'households_short_of_money of BIH (63%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 50% and 61% if the share of households is right',
  }),
  BLR: listWbGdpPersonPpp.of(0.479, 2025, {
    at: 'households_short_of_money of BLR (55%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 42% and 54% if the share of households is right',
  }),
  BLZ: listWbGdpPersonPpp.of(0.723, 2025, {
    at: 'households_short_of_money of BLZ (78%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 67% and 77% if the share of households is right',
  }),
  BOL: listWbGdpPersonPpp.of(0.758, 2025, {
    at: 'households_short_of_money of BOL (81%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 71% and 80% if the share of households is right',
  }),
  BRA: listWbGdpPersonPpp.of(0.597, 2025, {
    at: 'households_short_of_money of BRA (66%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 54% and 65% if the share of households is right',
  }),
  BRB: listWbGdpPersonPpp.of(0.568, 2025, {
    at: 'households_short_of_money of BRB (64%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 51% and 62% if the share of households is right',
  }),
  BRN: listWbGdpPersonPpp.of(0.213, 2025, {
    at: 'households_short_of_money of BRN (27%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 17% and 26% if the share of households is right',
  }),
  BTN: listWbGdpPersonPpp.of(0.646, 2025, {
    at: 'households_short_of_money of BTN (71%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 59% and 70% if the share of households is right',
  }),
  BWA: listWbGdpPersonPpp.of(0.633, 2025, {
    at: 'households_short_of_money of BWA (70%), less the gap for spending in the United States and Mexico',
  }),
  CAN: listOecdWealth.of(0.245, 2023),
  CHE: listEurostatSilcBill.of(0.199, 2024, {
    at: 'households_short_of_money of CHE (25%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 16% and 24% if the share of households is right',
  }),
  CHL: listOecdWealth.of(0.435, 2021, {
    at: 'households_short_of_money of CHL (50%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 38% and 49% if the share of households is right',
  }),
  CHN: listWbGdpPersonPpp.of(0.53, 2025, {
    at: 'households_short_of_money of CHN (60%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 47% and 59% if the share of households is right',
  }),
  CIV: listWbGdpPersonPpp.of(0.851, 2025, {
    at: 'households_short_of_money of CIV (89%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 82% and 88% if the share of households is right',
  }),
  CMR: listWbGdpPersonPpp.of(0.904, 2025, {
    at: 'households_short_of_money of CMR (93%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 88% and 93% if the share of households is right',
  }),
  COD: listWbGdpPersonPpp.of(0.984, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  COG: listWbGdpPersonPpp.of(0.872, 2025, {
    at: 'households_short_of_money of COG (91%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 84% and 90% if the share of households is right',
  }),
  COL: listWbGdpPersonPpp.of(0.607, 2025, {
    at: 'households_short_of_money of COL (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  COM: listWbGdpPersonPpp.of(0.939, 2025, {
    at: 'households_short_of_money of COM (96%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 92% and 95% if the share of households is right',
  }),
  CPV: listWbGdpPersonPpp.of(0.771, 2025, {
    at: 'households_short_of_money of CPV (82%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 73% and 81% if the share of households is right',
  }),
  CRI: listWbGdpPersonPpp.of(0.487, 2025, {
    at: 'households_short_of_money of CRI (56%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 43% and 54% if the share of households is right',
  }),
  CUB: listWbGdpPersonPpp.of(0.618, 2024, {
    at: 'households_short_of_money of CUB (68%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending5,
  }),
  CYP: listEurostatSilcBill.of(0.318, 2025, {
    at: 'households_short_of_money of CYP (38%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 27% and 37% if the share of households is right',
  }),
  CZE: listOecdWealth.of(0.211, 2021, {
    at: 'households_short_of_money of CZE (26%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 17% and 25% if the share of households is right',
  }),
  DEU: listOecdWealth.of(0.24, 2021),
  DJI: listWbGdpPersonPpp.of(0.849, 2025, {
    at: 'households_short_of_money of DJI (89%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 81% and 88% if the share of households is right',
  }),
  DNK: listOecdWealth.of(0.163, 2022, {
    at: 'households_short_of_money of DNK (21%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 13% and 20% if the share of households is right',
  }),
  DOM: listWbGdpPersonPpp.of(0.537, 2025, {
    at: 'households_short_of_money of DOM (61%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 48% and 59% if the share of households is right',
  }),
  DZA: listWbGdpPersonPpp.of(0.663, 2025, {
    at: 'households_short_of_money of DZA (73%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 61% and 71% if the share of households is right',
  }),
  ECU: listWbGdpPersonPpp.of(0.692, 2025, {
    at: 'households_short_of_money of ECU (75%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 64% and 74% if the share of households is right',
  }),
  EGY: listWbGdpPersonPpp.of(0.64, 2025, {
    at: 'households_short_of_money of EGY (70%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 59% and 69% if the share of households is right',
  }),
  ESP: listOecdWealth.of(0.259, 2021, {
    at: 'households_short_of_money of ESP (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  EST: listOecdWealth.of(0.305, 2021, {
    at: 'households_short_of_money of EST (37%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 26% and 36% if the share of households is right',
  }),
  ETH: listWbGdpPersonPpp.of(0.952, 2025, {
    at: 'households_short_of_money of ETH (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 94% and 96% if the share of households is right',
  }),
  FIN: listOecdWealth.of(0.265, 2019, {
    at: 'households_short_of_money of FIN (33%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  FJI: listWbGdpPersonPpp.of(0.699, 2025, {
    at: 'households_short_of_money of FJI (76%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 65% and 75% if the share of households is right',
  }),
  FRA: listOecdWealth.of(0.253, 2020, {
    at: 'households_short_of_money of FRA (31%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 21% and 30% if the share of households is right',
  }),
  GAB: listWbGdpPersonPpp.of(0.611, 2025, {
    at: 'households_short_of_money of GAB (68%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 56% and 66% if the share of households is right',
  }),
  GBR: listOecdWealth.of(0.288, 2017, {
    at: 'households_short_of_money of GBR (35%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 24% and 34% if the share of households is right',
  }),
  GEO: listWbGdpPersonPpp.of(0.527, 2025, {
    at: 'households_short_of_money of GEO (60%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 47% and 58% if the share of households is right',
  }),
  GHA: listWbGdpPersonPpp.of(0.843, 2025, {
    at: 'households_short_of_money of GHA (88%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 81% and 87% if the share of households is right',
  }),
  GIN: listWbGdpPersonPpp.of(0.86, 2025, {
    at: 'households_short_of_money of GIN (90%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 83% and 89% if the share of households is right',
  }),
  GMB: listWbGdpPersonPpp.of(0.95, 2025, {
    at: 'households_short_of_money of GMB (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 93% and 96% if the share of households is right',
  }),
  GNB: listWbGdpPersonPpp.of(0.959, 2025, {
    at: 'households_short_of_money of GNB (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 94% and 97% if the share of households is right',
  }),
  GRC: listOecdWealth.of(0.399, 2021, {
    at: 'households_short_of_money of GRC (47%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 35% and 45% if the share of households is right',
  }),
  GTM: listWbGdpPersonPpp.of(0.717, 2025, {
    at: 'households_short_of_money of GTM (77%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 67% and 76% if the share of households is right',
  }),
  GUM: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of GUM (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  GUY: listWbGdpPersonPpp.of(0.201, 2025, {
    at: 'households_short_of_money of GUY (25%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 16% and 24% if the share of households is right',
  }),
  HKG: listWbGdpPersonPpp.of(0.245, 2025, {
    at: 'households_short_of_money of HKG (30%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 20% and 29% if the share of households is right',
  }),
  HND: listWbGdpPersonPpp.of(0.858, 2025, {
    at: 'households_short_of_money of HND (89%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 82% and 89% if the share of households is right',
  }),
  HRV: listOecdWealth.of(0.717, 2020, {
    at: 'households_short_of_money of HRV (77%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 67% and 76% if the share of households is right',
  }),
  HTI: listWbGdpPersonPpp.of(0.962, 2025, {
    at: 'households_short_of_money of HTI (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 95% and 97% if the share of households is right',
  }),
  HUN: listOecdWealth.of(0.383, 2020, {
    at: 'households_short_of_money of HUN (45%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 33% and 44% if the share of households is right',
  }),
  IDN: listWbGdpPersonPpp.of(0.677, 2025, {
    at: 'households_short_of_money of IDN (74%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 63% and 73% if the share of households is right',
  }),
  IND: listWbGdpPersonPpp.of(0.778, 2025, {
    at: 'households_short_of_money of IND (83%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 73% and 82% if the share of households is right',
  }),
  IRL: listOecdWealth.of(0.351, 2020, {
    at: 'households_short_of_money of IRL (42%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 30% and 40% if the share of households is right',
  }),
  IRN: listWbGdpPersonPpp.of(0.642, 2025, {
    at: 'households_short_of_money of IRN (71%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 59% and 69% if the share of households is right',
  }),
  IRQ: listWbGdpPersonPpp.of(0.758, 2025, {
    at: 'households_short_of_money of IRQ (81%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 71% and 80% if the share of households is right',
  }),
  ISL: listWbGdpPersonPpp.of(0.237, 2025, {
    at: 'households_short_of_money of ISL (29%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 20% and 28% if the share of households is right',
  }),
  ISR: listWbGdpPersonPpp.of(0.319, 2025, {
    at: 'households_short_of_money of ISR (38%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 27% and 37% if the share of households is right',
  }),
  ITA: listOecdWealth.of(0.223, 2020, {
    at: 'households_short_of_money of ITA (28%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 18% and 27% if the share of households is right',
  }),
  JAM: listWbGdpPersonPpp.of(0.75, 2025, {
    at: 'households_short_of_money of JAM (80%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 70% and 79% if the share of households is right',
  }),
  JOR: listWbGdpPersonPpp.of(0.763, 2025, {
    at: 'households_short_of_money of JOR (81%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 72% and 80% if the share of households is right',
  }),
  JPN: listOecdWealth.of(0.137, 2019, {
    at: 'households_short_of_money of JPN (18%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 11% and 17% if the share of households is right',
  }),
  KAZ: listWbGdpPersonPpp.of(0.407, 2025, {
    at: 'households_short_of_money of KAZ (48%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  KEN: listWbGdpPersonPpp.of(0.877, 2025, {
    at: 'households_short_of_money of KEN (91%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 85% and 90% if the share of households is right',
  }),
  KGZ: listWbGdpPersonPpp.of(0.83, 2025, {
    at: 'households_short_of_money of KGZ (87%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 79% and 86% if the share of households is right',
  }),
  KHM: listWbGdpPersonPpp.of(0.844, 2025, {
    at: 'households_short_of_money of KHM (88%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 81% and 88% if the share of households is right',
  }),
  KOR: listOecdWealth.of(0.104, 2023, {
    at: 'households_short_of_money of KOR (14%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 8% and 13% if the share of households is right',
  }),
  KWT: listWbGdpPersonPpp.of(0.337, 2025, {
    at: 'households_short_of_money of KWT (40%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 29% and 39% if the share of households is right',
  }),
  LAO: listWbGdpPersonPpp.of(0.805, 2025, {
    at: 'households_short_of_money of LAO (85%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 76% and 84% if the share of households is right',
  }),
  LBN: listWbGdpPersonPpp.of(0.775, 2025, {
    at: 'households_short_of_money of LBN (82%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 73% and 81% if the share of households is right',
  }),
  LBR: listWbGdpPersonPpp.of(0.983, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  LBY: listWbGdpPersonPpp.of(0.684, 2025, {
    at: 'households_short_of_money of LBY (74%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 63% and 73% if the share of households is right',
  }),
  LCA: listWbGdpPersonPpp.of(0.537, 2025, {
    at: 'households_short_of_money of LCA (61%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 48% and 59% if the share of households is right',
  }),
  LKA: listWbGdpPersonPpp.of(0.687, 2025, {
    at: 'households_short_of_money of LKA (75%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 64% and 73% if the share of households is right',
  }),
  LSO: listWbGdpPersonPpp.of(0.96, 2025, {
    at: 'households_short_of_money of LSO (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 95% and 97% if the share of households is right',
  }),
  LTU: listOecdWealth.of(0.621, 2021, {
    at: 'households_short_of_money of LTU (69%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 57% and 67% if the share of households is right',
  }),
  LUX: listOecdWealth.of(0.236, 2021, {
    at: 'households_short_of_money of LUX (29%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 20% and 28% if the share of households is right',
  }),
  LVA: listOecdWealth.of(0.453, 2020, {
    at: 'households_short_of_money of LVA (52%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 40% and 51% if the share of households is right',
  }),
  MAC: listWbGdpPersonPpp.of(0.139, 2025, {
    at: 'households_short_of_money of MAC (18%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 11% and 17% if the share of households is right',
  }),
  MAR: listWbGdpPersonPpp.of(0.789, 2025, {
    at: 'households_short_of_money of MAR (84%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 75% and 83% if the share of households is right',
  }),
  MDA: listWbGdpPersonPpp.of(0.645, 2025, {
    at: 'households_short_of_money of MDA (71%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 59% and 70% if the share of households is right',
  }),
  MDG: listWbGdpPersonPpp.of(0.983, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  MDV: listWbGdpPersonPpp.of(0.538, 2025, {
    at: 'households_short_of_money of MDV (61%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 48% and 59% if the share of households is right',
  }),
  MEX: estimated(
    share(0.838),
    method.shortOfMoneyLoans,
    from.inegiEnfih.at(
      'The middle of households_short_of_money and short_of_money_part_of_income of MEX',
      2019,
      'A guess. Between 83% and 85%',
    ),
  ),
  MKD: listEurostatSilcBill.of(0.456, 2024, {
    at: 'households_short_of_money of MKD (53%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 40% and 51% if the share of households is right',
  }),
  MLI: listWbGdpPersonPpp.of(0.954, 2025, {
    at: 'households_short_of_money of MLI (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 94% and 97% if the share of households is right',
  }),
  MLT: listEurostatSilcBill.of(0.186, 2025, {
    at: 'households_short_of_money of MLT (24%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 15% and 23% if the share of households is right',
  }),
  MMR: listWbGdpPersonPpp.of(0.899, 2025, {
    at: 'households_short_of_money of MMR (93%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending7,
  }),
  MNE: listEurostatSilcBill.of(0.478, 2024, {
    at: 'households_short_of_money of MNE (55%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 42% and 53% if the share of households is right',
  }),
  MNG: listWbGdpPersonPpp.of(0.632, 2025, {
    at: 'households_short_of_money of MNG (70%), less the gap for spending in the United States and Mexico',
  }),
  MOZ: listWbGdpPersonPpp.of(0.987, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  MRT: listWbGdpPersonPpp.of(0.864, 2025, {
    at: 'households_short_of_money of MRT (90%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 83% and 89% if the share of households is right',
  }),
  MUS: listWbGdpPersonPpp.of(0.466, 2025, {
    at: 'households_short_of_money of MUS (54%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 41% and 52% if the share of households is right',
  }),
  MWI: listWbGdpPersonPpp.of(0.984, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  MYS: listWbGdpPersonPpp.of(0.426, 2025, {
    at: 'households_short_of_money of MYS (50%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 37% and 48% if the share of households is right',
  }),
  NAM: listWbGdpPersonPpp.of(0.775, 2025, {
    at: 'households_short_of_money of NAM (82%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 73% and 81% if the share of households is right',
  }),
  NCL: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of NCL (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  NER: listWbGdpPersonPpp.of(0.98, 2025, { note: note.shortOfMoneyPartOfSpending8 }),
  NGA: listWbGdpPersonPpp.of(0.823, 2025, {
    at: 'households_short_of_money of NGA (87%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 78% and 86% if the share of households is right',
  }),
  NIC: listWbGdpPersonPpp.of(0.828, 2025, {
    at: 'households_short_of_money of NIC (87%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 79% and 86% if the share of households is right',
  }),
  NLD: listOecdWealth.of(0.0627, 2023, {
    at: 'households_short_of_money of NLD (9%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 5% and 8% if the share of households is right',
  }),
  NOR: listOecdWealth.of(0.149, 2022, {
    at: 'households_short_of_money of NOR (19%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 12% and 18% if the share of households is right',
  }),
  NPL: listWbGdpPersonPpp.of(0.896, 2025, {
    at: 'households_short_of_money of NPL (92%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending7,
  }),
  NZL: listOecdWealth.of(0.379, 2018, {
    at: 'households_short_of_money of NZL (45%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 33% and 43% if the share of households is right',
  }),
  OMN: listWbGdpPersonPpp.of(0.421, 2025, {
    at: 'households_short_of_money of OMN (49%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 37% and 48% if the share of households is right',
  }),
  PAK: listWbGdpPersonPpp.of(0.887, 2025, {
    at: 'households_short_of_money of PAK (92%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 86% and 91% if the share of households is right',
  }),
  PAN: listWbGdpPersonPpp.of(0.409, 2025, {
    at: 'households_short_of_money of PAN (48%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 36% and 46% if the share of households is right',
  }),
  PER: listWbGdpPersonPpp.of(0.66, 2025, {
    at: 'households_short_of_money of PER (72%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 61% and 71% if the share of households is right',
  }),
  PHL: listWbGdpPersonPpp.of(0.764, 2025, {
    at: 'households_short_of_money of PHL (81%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 72% and 80% if the share of households is right',
  }),
  PNG: listWbGdpPersonPpp.of(0.916, 2025, {
    at: 'households_short_of_money of PNG (94%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 89% and 94% if the share of households is right',
  }),
  POL: listOecdWealth.of(0.359, 2016, {
    at: 'households_short_of_money of POL (43%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 31% and 41% if the share of households is right',
  }),
  PRI: listWbGdpPersonPpp.of(0.359, 2025, {
    at: 'households_short_of_money of PRI (43%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 31% and 41% if the share of households is right',
  }),
  PRT: listOecdWealth.of(0.29, 2020, {
    at: 'households_short_of_money of PRT (35%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 24% and 34% if the share of households is right',
  }),
  PRY: listWbGdpPersonPpp.of(0.64, 2025, {
    at: 'households_short_of_money of PRY (70%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 59% and 69% if the share of households is right',
  }),
  PSE: listWbGdpPersonPpp.of(0.922, 2025, {
    at: 'households_short_of_money of PSE (94%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 90% and 94% if the share of households is right',
  }),
  PYF: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of PYF (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  QAT: listWbGdpPersonPpp.of(0.142, 2025, {
    at: 'households_short_of_money of QAT (19%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 11% and 18% if the share of households is right',
  }),
  ROU: listEurostatSilcBill.of(0.376, 2025, {
    at: 'households_short_of_money of ROU (44%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 32% and 43% if the share of households is right',
  }),
  RUS: listWbGdpPersonPpp.of(0.374, 2025, {
    at: 'households_short_of_money of RUS (44%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 32% and 43% if the share of households is right',
  }),
  RWA: listWbGdpPersonPpp.of(0.94, 2025, {
    at: 'households_short_of_money of RWA (96%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 92% and 96% if the share of households is right',
  }),
  SAU: listWbGdpPersonPpp.of(0.266, 2025, {
    at: 'households_short_of_money of SAU (33%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  SDN: listWbGdpPersonPpp.of(0.979, 2025, { note: note.shortOfMoneyPartOfSpending8 }),
  SEN: listWbGdpPersonPpp.of(0.895, 2025, {
    at: 'households_short_of_money of SEN (92%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending7,
  }),
  SGP: listWbGdpPersonPpp.of(0.11, 2025, {
    at: 'households_short_of_money of SGP (15%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 9% and 14% if the share of households is right',
  }),
  SLB: listWbGdpPersonPpp.of(0.969, 2025, {
    at: 'households_short_of_money of SLB (98%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 96% and 98% if the share of households is right',
  }),
  SLE: listWbGdpPersonPpp.of(0.95, 2025, {
    at: 'households_short_of_money of SLE (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 93% and 96% if the share of households is right',
  }),
  SLV: listWbGdpPersonPpp.of(0.736, 2025, {
    at: 'households_short_of_money of SLV (79%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 69% and 78% if the share of households is right',
  }),
  SOM: listWbGdpPersonPpp.of(0.988, 2025, { note: note.shortOfMoneyPartOfSpending9 }),
  SRB: listEurostatSilcBill.of(0.359, 2025),
  STP: listWbGdpPersonPpp.of(0.891, 2025, {
    at: 'households_short_of_money of STP (92%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 86% and 91% if the share of households is right',
  }),
  SUR: listWbGdpPersonPpp.of(0.603, 2025, {
    at: 'households_short_of_money of SUR (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  SVK: listOecdWealth.of(0.335, 2021, {
    at: 'households_short_of_money of SVK (40%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 29% and 39% if the share of households is right',
  }),
  SVN: listOecdWealth.of(0.488, 2021, {
    at: 'households_short_of_money of SVN (56%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 43% and 54% if the share of households is right',
  }),
  SWE: listEurostatSilcBill.of(0.229, 2025, {
    at: 'households_short_of_money of SWE (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  SWZ: listWbGdpPersonPpp.of(0.763, 2025, {
    at: 'households_short_of_money of SWZ (81%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 72% and 80% if the share of households is right',
  }),
  TCD: listWbGdpPersonPpp.of(0.967, 2025, {
    at: 'households_short_of_money of TCD (98%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 95% and 98% if the share of households is right',
  }),
  TGO: listWbGdpPersonPpp.of(0.942, 2025, {
    at: 'households_short_of_money of TGO (96%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 92% and 96% if the share of households is right',
  }),
  THA: listWbGdpPersonPpp.of(0.564, 2025, {
    at: 'households_short_of_money of THA (63%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 51% and 62% if the share of households is right',
  }),
  TJK: listWbGdpPersonPpp.of(0.901, 2025, {
    at: 'households_short_of_money of TJK (93%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending7,
  }),
  TKM: listWbGdpPersonPpp.of(0.608, 2025, {
    at: 'households_short_of_money of TKM (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  TLS: listWbGdpPersonPpp.of(0.923, 2025, {
    at: 'households_short_of_money of TLS (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 90% and 94% if the share of households is right',
  }),
  TON: listWbGdpPersonPpp.of(0.838, 2025, {
    at: 'households_short_of_money of TON (88%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 80% and 87% if the share of households is right',
  }),
  TTO: listWbGdpPersonPpp.of(0.457, 2025, {
    at: 'households_short_of_money of TTO (53%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 40% and 51% if the share of households is right',
  }),
  TUN: listWbGdpPersonPpp.of(0.717, 2025, {
    at: 'households_short_of_money of TUN (77%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 67% and 76% if the share of households is right',
  }),
  TUR: listEurostatSilcBill.of(0.25, 2025, {
    at: 'households_short_of_money of TUR (31%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 21% and 30% if the share of households is right',
  }),
  TWN: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of TWN (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  TZA: listWbGdpPersonPpp.of(0.933, 2025, {
    at: 'households_short_of_money of TZA (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 91% and 95% if the share of households is right',
  }),
  UGA: listWbGdpPersonPpp.of(0.954, 2025, {
    at: 'households_short_of_money of UGA (97%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 94% and 97% if the share of households is right',
  }),
  UKR: listWbGdpPersonPpp.of(0.659, 2025, {
    at: 'households_short_of_money of UKR (72%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 61% and 71% if the share of households is right',
  }),
  URY: listWbGdpPersonPpp.of(0.45, 2025, {
    at: 'households_short_of_money of URY (52%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 39% and 51% if the share of households is right',
  }),
  UZB: listWbGdpPersonPpp.of(0.71, 2025, {
    at: 'households_short_of_money of UZB (77%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 66% and 76% if the share of households is right',
  }),
  VCT: listWbGdpPersonPpp.of(0.607, 2025, {
    at: 'households_short_of_money of VCT (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  VEN: listWbGdpPersonPpp.of(0.843, 2024, {
    at: 'households_short_of_money of VEN (88%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 81% and 87% if the share of households is right',
  }),
  VNM: listWbGdpPersonPpp.of(0.671, 2025, {
    at: 'households_short_of_money of VNM (73%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 62% and 72% if the share of households is right',
  }),
  VUT: listWbGdpPersonPpp.of(0.932, 2025, {
    at: 'households_short_of_money of VUT (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 91% and 95% if the share of households is right',
  }),
  WSM: listWbGdpPersonPpp.of(0.828, 2025, {
    at: 'households_short_of_money of WSM (87%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 79% and 86% if the share of households is right',
  }),
  YEM: shared,
  ZAF: listWbGdpPersonPpp.of(0.695, 2025, {
    at: 'households_short_of_money of ZAF (75%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 64% and 74% if the share of households is right',
  }),
  ZMB: listWbGdpPersonPpp.of(0.934, 2025, {
    at: 'households_short_of_money of ZMB (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 91% and 95% if the share of households is right',
  }),
  ZWE: listWbGdpPersonPpp.of(0.889, 2025, {
    at: 'households_short_of_money of ZWE (92%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 86% and 91% if the share of households is right',
  }),
  ABW: listWbGdpPersonPpp.of(0.348, 2025, {
    at: 'households_short_of_money of ABW (42%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 30% and 40% if the share of households is right',
  }),
  AIA: listWbGdpPersonPpp.of(0.618, 2024, {
    at: 'households_short_of_money of AIA (68%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending5,
  }),
  ALA: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of ALA (70%), less the gap for spending in the United States and Mexico',
  }),
  AND: listWbGdpPersonPpp.of(0.248, 2025, {
    at: 'households_short_of_money of AND (31%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 21% and 29% if the share of households is right',
  }),
  ASM: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of ASM (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  ATF: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of ATF (70%), less the gap for spending in the United States and Mexico',
  }),
  ATG: listWbGdpPersonPpp.of(0.478, 2025, {
    at: 'households_short_of_money of ATG (55%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 42% and 53% if the share of households is right',
  }),
  BLM: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of BLM (70%), less the gap for spending in the United States and Mexico',
  }),
  BMU: listWbGdpPersonPpp.of(0.156, 2025, {
    at: 'households_short_of_money of BMU (20%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 12% and 19% if the share of households is right',
  }),
  CAF: listWbGdpPersonPpp.of(0.982, 2025, { note: note.shortOfMoneyPartOfSpending8 }),
  COK: listWbGdpPersonPpp.of(0.682, 2024, {
    at: 'households_short_of_money of COK (74%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 63% and 73% if the share of households is right',
  }),
  CUW: listWbGdpPersonPpp.of(0.475, 2025, {
    at: 'households_short_of_money of CUW (55%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 42% and 53% if the share of households is right',
  }),
  CYM: listWbGdpPersonPpp.of(0.205, 2025, {
    at: 'households_short_of_money of CYM (26%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 17% and 25% if the share of households is right',
  }),
  DMA: listWbGdpPersonPpp.of(0.604, 2025, {
    at: 'households_short_of_money of DMA (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  ERI: listWbGdpPersonPpp.of(0.979, 2024, { note: note.shortOfMoneyPartOfSpending8 }),
  ESH: listWbGdpPersonPpp.of(0.868, 2024, {
    at: 'households_short_of_money of ESH (90%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 84% and 90% if the share of households is right',
  }),
  FLK: listWbGdpPersonPpp.of(0.402, 2024, {
    at: 'households_short_of_money of FLK (47%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  FRO: listWbGdpPersonPpp.of(0.231, 2025, {
    at: 'households_short_of_money of FRO (29%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 19% and 28% if the share of households is right',
  }),
  FSM: listWbGdpPersonPpp.of(0.929, 2025, {
    at: 'households_short_of_money of FSM (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 91% and 95% if the share of households is right',
  }),
  GGY: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of GGY (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  GIB: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of GIB (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  GLP: listWbGdpPersonPpp.of(0.618, 2024, {
    at: 'households_short_of_money of GLP (68%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending5,
  }),
  GNQ: listWbGdpPersonPpp.of(0.702, 2025, {
    at: 'households_short_of_money of GNQ (76%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 65% and 75% if the share of households is right',
  }),
  GRD: listWbGdpPersonPpp.of(0.618, 2025, {
    at: 'households_short_of_money of GRD (68%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending5,
  }),
  GRL: listWbGdpPersonPpp.of(0.25, 2023, {
    at: 'households_short_of_money of GRL (31%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 21% and 30% if the share of households is right',
  }),
  GUF: listWbGdpPersonPpp.of(0.402, 2024, {
    at: 'households_short_of_money of GUF (47%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  HMD: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of HMD (70%), less the gap for spending in the United States and Mexico',
  }),
  IMN: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of IMN (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  IOT: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of IOT (70%), less the gap for spending in the United States and Mexico',
  }),
  JEY: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of JEY (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  KIR: listWbGdpPersonPpp.of(0.946, 2025, {
    at: 'households_short_of_money of KIR (96%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 93% and 96% if the share of households is right',
  }),
  KNA: listWbGdpPersonPpp.of(0.464, 2025, {
    at: 'households_short_of_money of KNA (53%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 41% and 52% if the share of households is right',
  }),
  LIE: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of LIE (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  MAF: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of MAF (70%), less the gap for spending in the United States and Mexico',
  }),
  MCO: listWbGdpPersonPpp.of(0.262, 2024, {
    at: 'households_short_of_money of MCO (32%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending2,
  }),
  MHL: listWbGdpPersonPpp.of(0.837, 2025, {
    at: 'households_short_of_money of MHL (88%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 80% and 87% if the share of households is right',
  }),
  MNP: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of MNP (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  MSR: listWbGdpPersonPpp.of(0.618, 2024, {
    at: 'households_short_of_money of MSR (68%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending5,
  }),
  MTQ: listWbGdpPersonPpp.of(0.402, 2024, {
    at: 'households_short_of_money of MTQ (47%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  NFK: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of NFK (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  NIU: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of NIU (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  NRU: listWbGdpPersonPpp.of(0.734, 2025, {
    at: 'households_short_of_money of NRU (79%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 69% and 78% if the share of households is right',
  }),
  PCN: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of PCN (70%), less the gap for spending in the United States and Mexico',
  }),
  PLW: listWbGdpPersonPpp.of(0.603, 2025, {
    at: 'households_short_of_money of PLW (67%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending4,
  }),
  PRK: shared,
  REU: listWbGdpPersonPpp.of(0.29, 2024, {
    at: 'households_short_of_money of REU (35%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 24% and 34% if the share of households is right',
  }),
  SGS: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of SGS (70%), less the gap for spending in the United States and Mexico',
  }),
  SHN: listWbGdpPersonPpp.of(0.868, 2024, {
    at: 'households_short_of_money of SHN (90%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 84% and 90% if the share of households is right',
  }),
  SMR: listWbGdpPersonPpp.of(0.25, 2023, {
    at: 'households_short_of_money of SMR (31%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 21% and 30% if the share of households is right',
  }),
  SPM: listWbGdpPersonPpp.of(0.402, 2024, {
    at: 'households_short_of_money of SPM (47%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  SSD: listWbGdpPersonPpp.of(0.979, 2024, { note: note.shortOfMoneyPartOfSpending8 }),
  SXM: listWbGdpPersonPpp.of(0.337, 2025, {
    at: 'households_short_of_money of SXM (40%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 29% and 39% if the share of households is right',
  }),
  SYC: listWbGdpPersonPpp.of(0.47, 2025, {
    at: 'households_short_of_money of SYC (54%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 41% and 53% if the share of households is right',
  }),
  SYR: listWbGdpPersonPpp.of(0.924, 2022, {
    at: 'households_short_of_money of SYR (95%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 90% and 94% if the share of households is right',
  }),
  TCA: listWbGdpPersonPpp.of(0.433, 2025, {
    at: 'households_short_of_money of TCA (50%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 38% and 49% if the share of households is right',
  }),
  TKL: listWbGdpPersonPpp.of(0.896, 2024, {
    at: 'households_short_of_money of TKL (92%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending7,
  }),
  TUV: listWbGdpPersonPpp.of(0.872, 2025, {
    at: 'households_short_of_money of TUV (90%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 84% and 90% if the share of households is right',
  }),
  VAT: listWbGdpPersonPpp.of(0.632, 2024, {
    at: 'households_short_of_money of VAT (70%), less the gap for spending in the United States and Mexico',
  }),
  VGB: listWbGdpPersonPpp.of(0.402, 2024, {
    at: 'households_short_of_money of VGB (47%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending3,
  }),
  VIR: listWbGdpPersonPpp.of(0.373, 2022, {
    at: 'households_short_of_money of VIR (44%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 32% and 43% if the share of households is right',
  }),
  WLF: listWbGdpPersonPpp.of(0.229, 2024, {
    at: 'households_short_of_money of WLF (29%), less the gap for spending in the United States and Mexico',
    note: note.shortOfMoneyPartOfSpending,
  }),
  XKX: listWbGdpPersonPpp.of(0.654, 2025, {
    at: 'households_short_of_money of XKX (72%), less the gap for spending in the United States and Mexico',
    note: 'A guess. Between 60% and 70% if the share of households is right',
  }),
} satisfies ByCountry;
