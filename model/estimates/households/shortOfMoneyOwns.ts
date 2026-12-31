/** Part of all that households own, before debts, that belongs to those short of money. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbGdpPersonPpp = guesses(
  'share',
  from.wbGdpPersonPpp,
  'households_short_of_money of {code} (99%), less the gap for what households own in the United States and Mexico',
  { error: noneKnown, note: note.shortOfMoneyPartOfWealth3, method: method.shortOfMoneyLoans },
);
const listEurostatSilcBill = guesses(
  'share',
  from.eurostatSilcBill,
  'households_short_of_money of {code} (43%), less the gap for what households own in the United States and Mexico',
  {
    error: noneKnown,
    note: 'A guess. Between 9% and 26% if the share of households is right',
    method: method.shortOfMoneyLoans,
  },
);
const listOecdWealth = guesses(
  'share',
  from.oecdWealth,
  'households_short_of_money of {code} (30%), less the gap for what households own in the United States and Mexico',
  { error: noneKnown, note: note.shortOfMoneyPartOfWealth5, method: method.shortOfMoneyLoans },
);

const shared = listWbGdpPersonPpp.of(0.936, 2025, {
  note: 'A guess. Between 88% and 97% if the share of households is right',
});

export const shortOfMoneyOwns = {
  AFG: listWbGdpPersonPpp.of(0.92, 2024, { note: note.shortOfMoneyPartOfWealth8 }),
  AGO: listWbGdpPersonPpp.of(0.599, 2025, {
    at: 'households_short_of_money of AGO (85%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 47% and 72% if the share of households is right',
  }),
  ALB: listEurostatSilcBill.of(0.164, 2025),
  ARE: listWbGdpPersonPpp.of(0.0886, 2025, {
    at: 'households_short_of_money of ARE (29%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 5% and 15% if the share of households is right',
  }),
  ARG: listWbGdpPersonPpp.of(0.266, 2025, {
    at: 'households_short_of_money of ARG (57%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 17% and 39% if the share of households is right',
  }),
  ARM: listWbGdpPersonPpp.of(0.339, 2025, {
    at: 'households_short_of_money of ARM (65%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 23% and 47% if the share of households is right',
  }),
  AUS: listOecdWealth.of(0.116, 2020, {
    at: 'households_short_of_money of AUS (34%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 6% and 19% if the share of households is right',
  }),
  AUT: listOecdWealth.of(0.0505, 2021, {
    at: 'households_short_of_money of AUT (20%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 10% if the share of households is right',
  }),
  AZE: listWbGdpPersonPpp.of(0.324, 2025, {
    at: 'households_short_of_money of AZE (63%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 21% and 45% if the share of households is right',
  }),
  BDI: listWbGdpPersonPpp.of(0.968, 2025, {
    at: 'households_short_of_money of BDI (100%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 93% and 99% if the share of households is right',
  }),
  BEL: listOecdWealth.of(0.0924, 2020),
  BEN: listWbGdpPersonPpp.of(0.758, 2025, {
    at: 'households_short_of_money of BEN (93%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 64% and 85% if the share of households is right',
  }),
  BFA: listWbGdpPersonPpp.of(0.878, 2025, {
    at: 'households_short_of_money of BFA (98%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 80% and 93% if the share of households is right',
  }),
  BGD: listWbGdpPersonPpp.of(0.602, 2025, {
    at: 'households_short_of_money of BGD (85%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 47% and 72% if the share of households is right',
  }),
  BGR: listEurostatSilcBill.of(0.207, 2025, {
    at: 'households_short_of_money of BGR (49%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 12% and 31% if the share of households is right',
  }),
  BHR: listWbGdpPersonPpp.of(0.112, 2025, {
    at: 'households_short_of_money of BHR (34%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 6% and 19% if the share of households is right',
  }),
  BHS: listWbGdpPersonPpp.of(0.187, 2025, {
    at: 'households_short_of_money of BHS (46%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 11% and 29% if the share of households is right',
  }),
  BIH: listWbGdpPersonPpp.of(0.319, 2025, {
    at: 'households_short_of_money of BIH (63%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 21% and 45% if the share of households is right',
  }),
  BLR: listWbGdpPersonPpp.of(0.25, 2025, {
    at: 'households_short_of_money of BLR (55%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 16% and 37% if the share of households is right',
  }),
  BLZ: listWbGdpPersonPpp.of(0.488, 2025, {
    at: 'households_short_of_money of BLZ (78%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 36% and 62% if the share of households is right',
  }),
  BOL: listWbGdpPersonPpp.of(0.532, 2025, {
    at: 'households_short_of_money of BOL (81%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 40% and 66% if the share of households is right',
  }),
  BRA: listWbGdpPersonPpp.of(0.354, 2025, {
    at: 'households_short_of_money of BRA (66%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 24% and 48% if the share of households is right',
  }),
  BRB: listWbGdpPersonPpp.of(0.326, 2025, {
    at: 'households_short_of_money of BRB (64%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 22% and 45% if the share of households is right',
  }),
  BRN: listWbGdpPersonPpp.of(0.0782, 2025, {
    at: 'households_short_of_money of BRN (27%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 4% and 14% if the share of households is right',
  }),
  BTN: listWbGdpPersonPpp.of(0.403, 2025, {
    at: 'households_short_of_money of BTN (71%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 28% and 54% if the share of households is right',
  }),
  BWA: listWbGdpPersonPpp.of(0.389, 2025, {
    at: 'households_short_of_money of BWA (70%), less the gap for what households own in the United States and Mexico',
  }),
  CAN: listOecdWealth.of(0.0946, 2023),
  CHE: listEurostatSilcBill.of(0.0712, 2024, {
    at: 'households_short_of_money of CHE (25%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 4% and 13% if the share of households is right',
  }),
  CHL: listOecdWealth.of(0.216, 2021, {
    at: 'households_short_of_money of CHL (50%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 13% and 33% if the share of households is right',
  }),
  CHN: listWbGdpPersonPpp.of(0.293, 2025, {
    at: 'households_short_of_money of CHN (60%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 19% and 42% if the share of households is right',
  }),
  CIV: listWbGdpPersonPpp.of(0.663, 2025, {
    at: 'households_short_of_money of CIV (89%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 53% and 77% if the share of households is right',
  }),
  CMR: listWbGdpPersonPpp.of(0.753, 2025, {
    at: 'households_short_of_money of CMR (93%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 64% and 85% if the share of households is right',
  }),
  COD: shared,
  COG: listWbGdpPersonPpp.of(0.697, 2025, {
    at: 'households_short_of_money of COG (91%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 57% and 80% if the share of households is right',
  }),
  COL: listWbGdpPersonPpp.of(0.364, 2025, {
    at: 'households_short_of_money of COL (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 25% and 49% if the share of households is right',
  }),
  COM: listWbGdpPersonPpp.of(0.822, 2025, {
    at: 'households_short_of_money of COM (96%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 72% and 90% if the share of households is right',
  }),
  CPV: listWbGdpPersonPpp.of(0.549, 2025, {
    at: 'households_short_of_money of CPV (82%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 42% and 68% if the share of households is right',
  }),
  CRI: listWbGdpPersonPpp.of(0.257, 2025, {
    at: 'households_short_of_money of CRI (56%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 16% and 37% if the share of households is right',
  }),
  CUB: listWbGdpPersonPpp.of(0.375, 2024, {
    at: 'households_short_of_money of CUB (68%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  CYP: listEurostatSilcBill.of(0.137, 2025, {
    at: 'households_short_of_money of CYP (38%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 8% and 22% if the share of households is right',
  }),
  CZE: listOecdWealth.of(0.077, 2021, {
    at: 'households_short_of_money of CZE (26%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 4% and 14% if the share of households is right',
  }),
  DEU: listOecdWealth.of(0.0923, 2021),
  DJI: listWbGdpPersonPpp.of(0.659, 2025, {
    at: 'households_short_of_money of DJI (89%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 53% and 77% if the share of households is right',
  }),
  DNK: listOecdWealth.of(0.0546, 2022, {
    at: 'households_short_of_money of DNK (21%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 3% and 10% if the share of households is right',
  }),
  DOM: listWbGdpPersonPpp.of(0.298, 2025, {
    at: 'households_short_of_money of DOM (61%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 19% and 42% if the share of households is right',
  }),
  DZA: listWbGdpPersonPpp.of(0.421, 2025, {
    at: 'households_short_of_money of DZA (73%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 30% and 55% if the share of households is right',
  }),
  ECU: listWbGdpPersonPpp.of(0.452, 2025, {
    at: 'households_short_of_money of ECU (75%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 32% and 58% if the share of households is right',
  }),
  EGY: listWbGdpPersonPpp.of(0.396, 2025, {
    at: 'households_short_of_money of EGY (70%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 28% and 53% if the share of households is right',
  }),
  ESP: listOecdWealth.of(0.103, 2021, {
    at: 'households_short_of_money of ESP (32%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 5% and 18% if the share of households is right',
  }),
  EST: listOecdWealth.of(0.129, 2021, {
    at: 'households_short_of_money of EST (37%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 7% and 21% if the share of households is right',
  }),
  ETH: listWbGdpPersonPpp.of(0.851, 2025, {
    at: 'households_short_of_money of ETH (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 76% and 92% if the share of households is right',
  }),
  FIN: listOecdWealth.of(0.106, 2019, {
    at: 'households_short_of_money of FIN (33%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  FJI: listWbGdpPersonPpp.of(0.46, 2025, {
    at: 'households_short_of_money of FJI (76%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 33% and 59% if the share of households is right',
  }),
  FRA: listOecdWealth.of(0.099, 2020, {
    at: 'households_short_of_money of FRA (31%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth6,
  }),
  GAB: listWbGdpPersonPpp.of(0.367, 2025, {
    at: 'households_short_of_money of GAB (68%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 25% and 50% if the share of households is right',
  }),
  GBR: listOecdWealth.of(0.119, 2017, {
    at: 'households_short_of_money of GBR (35%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 6% and 20% if the share of households is right',
  }),
  GEO: listWbGdpPersonPpp.of(0.29, 2025, {
    at: 'households_short_of_money of GEO (60%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 19% and 41% if the share of households is right',
  }),
  GHA: listWbGdpPersonPpp.of(0.649, 2025, {
    at: 'households_short_of_money of GHA (88%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 52% and 76% if the share of households is right',
  }),
  GIN: listWbGdpPersonPpp.of(0.677, 2025, {
    at: 'households_short_of_money of GIN (90%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 55% and 79% if the share of households is right',
  }),
  GMB: listWbGdpPersonPpp.of(0.846, 2025, {
    at: 'households_short_of_money of GMB (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 75% and 91% if the share of households is right',
  }),
  GNB: listWbGdpPersonPpp.of(0.868, 2025, {
    at: 'households_short_of_money of GNB (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 78% and 93% if the share of households is right',
  }),
  GRC: listOecdWealth.of(0.19, 2021, {
    at: 'households_short_of_money of GRC (47%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 11% and 29% if the share of households is right',
  }),
  GTM: listWbGdpPersonPpp.of(0.481, 2025, {
    at: 'households_short_of_money of GTM (77%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 35% and 61% if the share of households is right',
  }),
  GUM: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of GUM (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  GUY: listWbGdpPersonPpp.of(0.0723, 2025, {
    at: 'households_short_of_money of GUY (25%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 4% and 13% if the share of households is right',
  }),
  HKG: listWbGdpPersonPpp.of(0.095, 2025, {
    at: 'households_short_of_money of HKG (30%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth5,
  }),
  HND: listWbGdpPersonPpp.of(0.674, 2025, {
    at: 'households_short_of_money of HND (89%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 55% and 78% if the share of households is right',
  }),
  HRV: listOecdWealth.of(0.481, 2020, {
    at: 'households_short_of_money of HRV (77%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 35% and 61% if the share of households is right',
  }),
  HTI: listWbGdpPersonPpp.of(0.875, 2025, {
    at: 'households_short_of_money of HTI (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 79% and 93% if the share of households is right',
  }),
  HUN: listOecdWealth.of(0.179, 2020, {
    at: 'households_short_of_money of HUN (45%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 11% and 28% if the share of households is right',
  }),
  IDN: listWbGdpPersonPpp.of(0.436, 2025, {
    at: 'households_short_of_money of IDN (74%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 31% and 57% if the share of households is right',
  }),
  IND: listWbGdpPersonPpp.of(0.557, 2025, {
    at: 'households_short_of_money of IND (83%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 42% and 68% if the share of households is right',
  }),
  IRL: listOecdWealth.of(0.158, 2020, {
    at: 'households_short_of_money of IRL (42%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 9% and 25% if the share of households is right',
  }),
  IRN: listWbGdpPersonPpp.of(0.398, 2025, {
    at: 'households_short_of_money of IRN (71%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 28% and 53% if the share of households is right',
  }),
  IRQ: listWbGdpPersonPpp.of(0.532, 2025, {
    at: 'households_short_of_money of IRQ (81%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 40% and 66% if the share of households is right',
  }),
  ISL: listWbGdpPersonPpp.of(0.0907, 2025, {
    at: 'households_short_of_money of ISL (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth5,
  }),
  ISR: listWbGdpPersonPpp.of(0.138, 2025, {
    at: 'households_short_of_money of ISR (38%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 8% and 22% if the share of households is right',
  }),
  ITA: listOecdWealth.of(0.0834, 2020, {
    at: 'households_short_of_money of ITA (28%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  JAM: listWbGdpPersonPpp.of(0.522, 2025, {
    at: 'households_short_of_money of JAM (80%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 39% and 65% if the share of households is right',
  }),
  JOR: listWbGdpPersonPpp.of(0.537, 2025, {
    at: 'households_short_of_money of JOR (81%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 41% and 67% if the share of households is right',
  }),
  JPN: listOecdWealth.of(0.043, 2019, {
    at: 'households_short_of_money of JPN (18%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 8% if the share of households is right',
  }),
  KAZ: listWbGdpPersonPpp.of(0.196, 2025, {
    at: 'households_short_of_money of KAZ (48%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 12% and 30% if the share of households is right',
  }),
  KEN: listWbGdpPersonPpp.of(0.705, 2025, {
    at: 'households_short_of_money of KEN (91%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 58% and 81% if the share of households is right',
  }),
  KGZ: listWbGdpPersonPpp.of(0.63, 2025, {
    at: 'households_short_of_money of KGZ (87%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 50% and 75% if the share of households is right',
  }),
  KHM: listWbGdpPersonPpp.of(0.652, 2025, {
    at: 'households_short_of_money of KHM (88%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 52% and 77% if the share of households is right',
  }),
  KOR: listOecdWealth.of(0.0299, 2023, {
    at: 'households_short_of_money of KOR (14%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 1% and 6% if the share of households is right',
  }),
  KWT: listWbGdpPersonPpp.of(0.149, 2025, {
    at: 'households_short_of_money of KWT (40%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 8% and 24% if the share of households is right',
  }),
  LAO: listWbGdpPersonPpp.of(0.595, 2025, {
    at: 'households_short_of_money of LAO (85%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 46% and 72% if the share of households is right',
  }),
  LBN: listWbGdpPersonPpp.of(0.553, 2025, {
    at: 'households_short_of_money of LBN (82%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 42% and 68% if the share of households is right',
  }),
  LBR: listWbGdpPersonPpp.of(0.933, 2025, {
    note: 'A guess. Between 88% and 97% if the share of households is right',
  }),
  LBY: listWbGdpPersonPpp.of(0.443, 2025, {
    at: 'households_short_of_money of LBY (74%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 32% and 58% if the share of households is right',
  }),
  LCA: listWbGdpPersonPpp.of(0.299, 2025, {
    at: 'households_short_of_money of LCA (61%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 19% and 42% if the share of households is right',
  }),
  LKA: listWbGdpPersonPpp.of(0.446, 2025, {
    at: 'households_short_of_money of LKA (75%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 32% and 58% if the share of households is right',
  }),
  LSO: listWbGdpPersonPpp.of(0.87, 2025, {
    at: 'households_short_of_money of LSO (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 79% and 93% if the share of households is right',
  }),
  LTU: listOecdWealth.of(0.377, 2021, {
    at: 'households_short_of_money of LTU (69%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  LUX: listOecdWealth.of(0.0901, 2021, {
    at: 'households_short_of_money of LUX (29%), less the gap for what households own in the United States and Mexico',
  }),
  LVA: listOecdWealth.of(0.23, 2020, {
    at: 'households_short_of_money of LVA (52%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 14% and 34% if the share of households is right',
  }),
  MAC: listWbGdpPersonPpp.of(0.0439, 2025, {
    at: 'households_short_of_money of MAC (18%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 8% if the share of households is right',
  }),
  MAR: listWbGdpPersonPpp.of(0.573, 2025, {
    at: 'households_short_of_money of MAR (84%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 44% and 70% if the share of households is right',
  }),
  MDA: listWbGdpPersonPpp.of(0.402, 2025, {
    at: 'households_short_of_money of MDA (71%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 28% and 53% if the share of households is right',
  }),
  MDG: listWbGdpPersonPpp.of(0.934, 2025, {
    note: 'A guess. Between 88% and 97% if the share of households is right',
  }),
  MDV: listWbGdpPersonPpp.of(0.299, 2025, {
    at: 'households_short_of_money of MDV (61%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 19% and 42% if the share of households is right',
  }),
  MKD: listEurostatSilcBill.of(0.232, 2024, {
    at: 'households_short_of_money of MKD (53%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 14% and 35% if the share of households is right',
  }),
  MLI: listWbGdpPersonPpp.of(0.857, 2025, {
    at: 'households_short_of_money of MLI (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 77% and 92% if the share of households is right',
  }),
  MLT: listEurostatSilcBill.of(0.0649, 2025, {
    at: 'households_short_of_money of MLT (24%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 3% and 12% if the share of households is right',
  }),
  MMR: listWbGdpPersonPpp.of(0.744, 2025, {
    at: 'households_short_of_money of MMR (93%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 63% and 84% if the share of households is right',
  }),
  MNE: listEurostatSilcBill.of(0.25, 2024, {
    at: 'households_short_of_money of MNE (55%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 16% and 37% if the share of households is right',
  }),
  MNG: listWbGdpPersonPpp.of(0.388, 2025, {
    at: 'households_short_of_money of MNG (70%), less the gap for what households own in the United States and Mexico',
  }),
  MOZ: listWbGdpPersonPpp.of(0.947, 2025, {
    note: 'A guess. Between 90% and 97% if the share of households is right',
  }),
  MRT: listWbGdpPersonPpp.of(0.683, 2025, {
    at: 'households_short_of_money of MRT (90%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 56% and 79% if the share of households is right',
  }),
  MUS: listWbGdpPersonPpp.of(0.24, 2025, {
    at: 'households_short_of_money of MUS (54%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 15% and 36% if the share of households is right',
  }),
  MWI: shared,
  MYS: listWbGdpPersonPpp.of(0.209, 2025, {
    at: 'households_short_of_money of MYS (50%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 13% and 32% if the share of households is right',
  }),
  NAM: listWbGdpPersonPpp.of(0.553, 2025, {
    at: 'households_short_of_money of NAM (82%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 42% and 68% if the share of households is right',
  }),
  NCL: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of NCL (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  NER: listWbGdpPersonPpp.of(0.923, 2025, { note: note.shortOfMoneyPartOfWealth8 }),
  NGA: listWbGdpPersonPpp.of(0.621, 2025, {
    at: 'households_short_of_money of NGA (87%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 49% and 74% if the share of households is right',
  }),
  NIC: listWbGdpPersonPpp.of(0.628, 2025, {
    at: 'households_short_of_money of NIC (87%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 50% and 75% if the share of households is right',
  }),
  NLD: listOecdWealth.of(0.0156, 2023, {
    at: 'households_short_of_money of NLD (9%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 1% and 3% if the share of households is right',
  }),
  NOR: listOecdWealth.of(0.0483, 2022, {
    at: 'households_short_of_money of NOR (19%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 9% if the share of households is right',
  }),
  NPL: listWbGdpPersonPpp.of(0.738, 2025, {
    at: 'households_short_of_money of NPL (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 62% and 83% if the share of households is right',
  }),
  NZL: listOecdWealth.of(0.176, 2018, {
    at: 'households_short_of_money of NZL (45%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 10% and 28% if the share of households is right',
  }),
  OMN: listWbGdpPersonPpp.of(0.206, 2025, {
    at: 'households_short_of_money of OMN (49%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 12% and 31% if the share of households is right',
  }),
  PAK: listWbGdpPersonPpp.of(0.722, 2025, {
    at: 'households_short_of_money of PAK (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 60% and 82% if the share of households is right',
  }),
  PAN: listWbGdpPersonPpp.of(0.197, 2025, {
    at: 'households_short_of_money of PAN (48%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 12% and 30% if the share of households is right',
  }),
  PER: listWbGdpPersonPpp.of(0.417, 2025, {
    at: 'households_short_of_money of PER (72%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 29% and 55% if the share of households is right',
  }),
  PHL: listWbGdpPersonPpp.of(0.539, 2025, {
    at: 'households_short_of_money of PHL (81%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 41% and 67% if the share of households is right',
  }),
  PNG: listWbGdpPersonPpp.of(0.776, 2025, {
    at: 'households_short_of_money of PNG (94%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 67% and 86% if the share of households is right',
  }),
  POL: listOecdWealth.of(0.163, 2016, {
    at: 'households_short_of_money of POL (43%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 9% and 26% if the share of households is right',
  }),
  PRI: listWbGdpPersonPpp.of(0.163, 2025, {
    at: 'households_short_of_money of PRI (43%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 9% and 26% if the share of households is right',
  }),
  PRT: listOecdWealth.of(0.12, 2020, {
    at: 'households_short_of_money of PRT (35%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 7% and 20% if the share of households is right',
  }),
  PRY: listWbGdpPersonPpp.of(0.397, 2025, {
    at: 'households_short_of_money of PRY (70%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 28% and 53% if the share of households is right',
  }),
  PSE: listWbGdpPersonPpp.of(0.787, 2025, {
    at: 'households_short_of_money of PSE (94%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 68% and 87% if the share of households is right',
  }),
  PYF: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of PYF (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  QAT: listWbGdpPersonPpp.of(0.0452, 2025, {
    at: 'households_short_of_money of QAT (19%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 9% if the share of households is right',
  }),
  ROU: listEurostatSilcBill.of(0.175, 2025, {
    at: 'households_short_of_money of ROU (44%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 10% and 27% if the share of households is right',
  }),
  RUS: listWbGdpPersonPpp.of(0.173, 2025, {
    at: 'households_short_of_money of RUS (44%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 10% and 27% if the share of households is right',
  }),
  RWA: listWbGdpPersonPpp.of(0.825, 2025, {
    at: 'households_short_of_money of RWA (96%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 73% and 90% if the share of households is right',
  }),
  SAU: listWbGdpPersonPpp.of(0.107, 2025, {
    at: 'households_short_of_money of SAU (33%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  SDN: listWbGdpPersonPpp.of(0.922, 2025, { note: note.shortOfMoneyPartOfWealth8 }),
  SEN: listWbGdpPersonPpp.of(0.737, 2025, {
    at: 'households_short_of_money of SEN (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 62% and 83% if the share of households is right',
  }),
  SGP: listWbGdpPersonPpp.of(0.0324, 2025, {
    at: 'households_short_of_money of SGP (15%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 1% and 7% if the share of households is right',
  }),
  SLB: listWbGdpPersonPpp.of(0.892, 2025, {
    at: 'households_short_of_money of SLB (98%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 82% and 94% if the share of households is right',
  }),
  SLE: listWbGdpPersonPpp.of(0.846, 2025, {
    at: 'households_short_of_money of SLE (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 75% and 91% if the share of households is right',
  }),
  SLV: listWbGdpPersonPpp.of(0.504, 2025, {
    at: 'households_short_of_money of SLV (79%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 37% and 63% if the share of households is right',
  }),
  SOM: listWbGdpPersonPpp.of(0.949, 2025, {
    note: 'A guess. Between 90% and 98% if the share of households is right',
  }),
  SRB: listEurostatSilcBill.of(0.163, 2025),
  STP: listWbGdpPersonPpp.of(0.729, 2025, {
    at: 'households_short_of_money of STP (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 61% and 83% if the share of households is right',
  }),
  SUR: listWbGdpPersonPpp.of(0.359, 2025, {
    at: 'households_short_of_money of SUR (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 24% and 49% if the share of households is right',
  }),
  SVK: listOecdWealth.of(0.147, 2021, {
    at: 'households_short_of_money of SVK (40%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 8% and 24% if the share of households is right',
  }),
  SVN: listOecdWealth.of(0.258, 2021, {
    at: 'households_short_of_money of SVN (56%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 16% and 38% if the share of households is right',
  }),
  SWE: listEurostatSilcBill.of(0.0862, 2025, {
    at: 'households_short_of_money of SWE (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  SWZ: listWbGdpPersonPpp.of(0.538, 2025, {
    at: 'households_short_of_money of SWZ (81%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 41% and 67% if the share of households is right',
  }),
  TCD: listWbGdpPersonPpp.of(0.887, 2025, {
    at: 'households_short_of_money of TCD (98%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 81% and 94% if the share of households is right',
  }),
  TGO: listWbGdpPersonPpp.of(0.829, 2025, {
    at: 'households_short_of_money of TGO (96%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 73% and 90% if the share of households is right',
  }),
  THA: listWbGdpPersonPpp.of(0.322, 2025, {
    at: 'households_short_of_money of THA (63%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 21% and 45% if the share of households is right',
  }),
  TJK: listWbGdpPersonPpp.of(0.748, 2025, {
    at: 'households_short_of_money of TJK (93%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 63% and 84% if the share of households is right',
  }),
  TKM: listWbGdpPersonPpp.of(0.364, 2025, {
    at: 'households_short_of_money of TKM (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 25% and 49% if the share of households is right',
  }),
  TLS: listWbGdpPersonPpp.of(0.79, 2025, {
    at: 'households_short_of_money of TLS (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 68% and 87% if the share of households is right',
  }),
  TON: listWbGdpPersonPpp.of(0.642, 2025, {
    at: 'households_short_of_money of TON (88%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 51% and 76% if the share of households is right',
  }),
  TTO: listWbGdpPersonPpp.of(0.233, 2025, {
    at: 'households_short_of_money of TTO (53%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 14% and 35% if the share of households is right',
  }),
  TUN: listWbGdpPersonPpp.of(0.481, 2025, {
    at: 'households_short_of_money of TUN (77%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 35% and 61% if the share of households is right',
  }),
  TUR: listEurostatSilcBill.of(0.0973, 2025, {
    at: 'households_short_of_money of TUR (31%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth6,
  }),
  TWN: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of TWN (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  TZA: listWbGdpPersonPpp.of(0.811, 2025, {
    at: 'households_short_of_money of TZA (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 71% and 89% if the share of households is right',
  }),
  UGA: listWbGdpPersonPpp.of(0.857, 2025, {
    at: 'households_short_of_money of UGA (97%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 77% and 92% if the share of households is right',
  }),
  UKR: listWbGdpPersonPpp.of(0.416, 2025, {
    at: 'households_short_of_money of UKR (72%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 29% and 55% if the share of households is right',
  }),
  URY: listWbGdpPersonPpp.of(0.227, 2025, {
    at: 'households_short_of_money of URY (52%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 14% and 34% if the share of households is right',
  }),
  UZB: listWbGdpPersonPpp.of(0.473, 2025, {
    at: 'households_short_of_money of UZB (77%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 34% and 61% if the share of households is right',
  }),
  VCT: listWbGdpPersonPpp.of(0.364, 2025, {
    at: 'households_short_of_money of VCT (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 25% and 49% if the share of households is right',
  }),
  VEN: listWbGdpPersonPpp.of(0.651, 2024, {
    at: 'households_short_of_money of VEN (88%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 52% and 76% if the share of households is right',
  }),
  VNM: listWbGdpPersonPpp.of(0.429, 2025, {
    at: 'households_short_of_money of VNM (73%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 30% and 56% if the share of households is right',
  }),
  VUT: listWbGdpPersonPpp.of(0.807, 2025, {
    at: 'households_short_of_money of VUT (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 70% and 89% if the share of households is right',
  }),
  WSM: listWbGdpPersonPpp.of(0.627, 2025, {
    at: 'households_short_of_money of WSM (87%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 50% and 74% if the share of households is right',
  }),
  YEM: listWbGdpPersonPpp.of(0.92, 2024, { note: note.shortOfMoneyPartOfWealth8 }),
  ZAF: listWbGdpPersonPpp.of(0.456, 2025, {
    at: 'households_short_of_money of ZAF (75%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 33% and 59% if the share of households is right',
  }),
  ZMB: listWbGdpPersonPpp.of(0.812, 2025, {
    at: 'households_short_of_money of ZMB (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 71% and 89% if the share of households is right',
  }),
  ZWE: listWbGdpPersonPpp.of(0.725, 2025, {
    at: 'households_short_of_money of ZWE (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 60% and 82% if the share of households is right',
  }),
  ABW: listWbGdpPersonPpp.of(0.156, 2025, {
    at: 'households_short_of_money of ABW (42%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 9% and 25% if the share of households is right',
  }),
  AIA: listWbGdpPersonPpp.of(0.375, 2024, {
    at: 'households_short_of_money of AIA (68%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  ALA: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of ALA (70%), less the gap for what households own in the United States and Mexico',
  }),
  AND: listWbGdpPersonPpp.of(0.0965, 2025, {
    at: 'households_short_of_money of AND (31%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth6,
  }),
  ASM: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of ASM (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  ATF: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of ATF (70%), less the gap for what households own in the United States and Mexico',
  }),
  ATG: listWbGdpPersonPpp.of(0.25, 2025, {
    at: 'households_short_of_money of ATG (55%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 16% and 37% if the share of households is right',
  }),
  BLM: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of BLM (70%), less the gap for what households own in the United States and Mexico',
  }),
  BMU: listWbGdpPersonPpp.of(0.0514, 2025, {
    at: 'households_short_of_money of BMU (20%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 2% and 10% if the share of households is right',
  }),
  CAF: listWbGdpPersonPpp.of(0.93, 2025, {
    note: 'A guess. Between 87% and 96% if the share of households is right',
  }),
  COK: listWbGdpPersonPpp.of(0.441, 2024, {
    at: 'households_short_of_money of COK (74%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 32% and 57% if the share of households is right',
  }),
  CUW: listWbGdpPersonPpp.of(0.247, 2025, {
    at: 'households_short_of_money of CUW (55%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 15% and 36% if the share of households is right',
  }),
  CYM: listWbGdpPersonPpp.of(0.0743, 2025, {
    at: 'households_short_of_money of CYM (26%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 4% and 13% if the share of households is right',
  }),
  DMA: listWbGdpPersonPpp.of(0.361, 2025, {
    at: 'households_short_of_money of DMA (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 25% and 49% if the share of households is right',
  }),
  ERI: listWbGdpPersonPpp.of(0.922, 2024, { note: note.shortOfMoneyPartOfWealth8 }),
  ESH: listWbGdpPersonPpp.of(0.69, 2024, {
    at: 'households_short_of_money of ESH (90%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 56% and 80% if the share of households is right',
  }),
  FLK: listWbGdpPersonPpp.of(0.192, 2024, {
    at: 'households_short_of_money of FLK (47%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth,
  }),
  FRO: listWbGdpPersonPpp.of(0.0872, 2025, {
    at: 'households_short_of_money of FRO (29%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 5% and 15% if the share of households is right',
  }),
  FSM: listWbGdpPersonPpp.of(0.801, 2025, {
    at: 'households_short_of_money of FSM (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 70% and 88% if the share of households is right',
  }),
  GGY: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of GGY (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  GIB: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of GIB (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  GLP: listWbGdpPersonPpp.of(0.375, 2024, {
    at: 'households_short_of_money of GLP (68%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  GNQ: listWbGdpPersonPpp.of(0.463, 2025, {
    at: 'households_short_of_money of GNQ (76%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 34% and 60% if the share of households is right',
  }),
  GRD: listWbGdpPersonPpp.of(0.375, 2025, {
    at: 'households_short_of_money of GRD (68%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  GRL: listWbGdpPersonPpp.of(0.0976, 2023, {
    at: 'households_short_of_money of GRL (31%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth6,
  }),
  GUF: listWbGdpPersonPpp.of(0.192, 2024, {
    at: 'households_short_of_money of GUF (47%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth,
  }),
  HMD: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of HMD (70%), less the gap for what households own in the United States and Mexico',
  }),
  IMN: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of IMN (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  IOT: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of IOT (70%), less the gap for what households own in the United States and Mexico',
  }),
  JEY: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of JEY (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  KIR: listWbGdpPersonPpp.of(0.837, 2025, {
    at: 'households_short_of_money of KIR (96%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 74% and 91% if the share of households is right',
  }),
  KNA: listWbGdpPersonPpp.of(0.238, 2025, {
    at: 'households_short_of_money of KNA (53%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 15% and 35% if the share of households is right',
  }),
  LIE: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of LIE (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  MAF: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of MAF (70%), less the gap for what households own in the United States and Mexico',
  }),
  MCO: listWbGdpPersonPpp.of(0.104, 2024, {
    at: 'households_short_of_money of MCO (32%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth7,
  }),
  MHL: listWbGdpPersonPpp.of(0.641, 2025, {
    at: 'households_short_of_money of MHL (88%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 51% and 76% if the share of households is right',
  }),
  MNP: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of MNP (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  MSR: listWbGdpPersonPpp.of(0.375, 2024, {
    at: 'households_short_of_money of MSR (68%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth2,
  }),
  MTQ: listWbGdpPersonPpp.of(0.192, 2024, {
    at: 'households_short_of_money of MTQ (47%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth,
  }),
  NFK: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of NFK (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  NIU: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of NIU (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  NRU: listWbGdpPersonPpp.of(0.502, 2025, {
    at: 'households_short_of_money of NRU (79%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 37% and 63% if the share of households is right',
  }),
  PCN: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of PCN (70%), less the gap for what households own in the United States and Mexico',
  }),
  PLW: listWbGdpPersonPpp.of(0.359, 2025, {
    at: 'households_short_of_money of PLW (67%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 24% and 49% if the share of households is right',
  }),
  PRK: listWbGdpPersonPpp.of(0.92, 2024, { note: note.shortOfMoneyPartOfWealth8 }),
  REU: listWbGdpPersonPpp.of(0.12, 2024, {
    at: 'households_short_of_money of REU (35%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 7% and 20% if the share of households is right',
  }),
  SGS: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of SGS (70%), less the gap for what households own in the United States and Mexico',
  }),
  SHN: listWbGdpPersonPpp.of(0.69, 2024, {
    at: 'households_short_of_money of SHN (90%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 56% and 80% if the share of households is right',
  }),
  SMR: listWbGdpPersonPpp.of(0.0978, 2023, {
    at: 'households_short_of_money of SMR (31%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth6,
  }),
  SPM: listWbGdpPersonPpp.of(0.192, 2024, {
    at: 'households_short_of_money of SPM (47%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth,
  }),
  SSD: listWbGdpPersonPpp.of(0.922, 2024, { note: note.shortOfMoneyPartOfWealth8 }),
  SXM: listWbGdpPersonPpp.of(0.149, 2025, {
    at: 'households_short_of_money of SXM (40%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 8% and 24% if the share of households is right',
  }),
  SYC: listWbGdpPersonPpp.of(0.243, 2025, {
    at: 'households_short_of_money of SYC (54%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 15% and 36% if the share of households is right',
  }),
  SYR: listWbGdpPersonPpp.of(0.791, 2022, {
    at: 'households_short_of_money of SYR (95%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 68% and 87% if the share of households is right',
  }),
  TCA: listWbGdpPersonPpp.of(0.215, 2025, {
    at: 'households_short_of_money of TCA (50%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 13% and 32% if the share of households is right',
  }),
  TKL: listWbGdpPersonPpp.of(0.738, 2024, {
    at: 'households_short_of_money of TKL (92%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 62% and 83% if the share of households is right',
  }),
  TUV: listWbGdpPersonPpp.of(0.696, 2025, {
    at: 'households_short_of_money of TUV (90%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 57% and 80% if the share of households is right',
  }),
  VAT: listWbGdpPersonPpp.of(0.388, 2024, {
    at: 'households_short_of_money of VAT (70%), less the gap for what households own in the United States and Mexico',
  }),
  VGB: listWbGdpPersonPpp.of(0.192, 2024, {
    at: 'households_short_of_money of VGB (47%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth,
  }),
  VIR: listWbGdpPersonPpp.of(0.172, 2022, {
    at: 'households_short_of_money of VIR (44%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 10% and 27% if the share of households is right',
  }),
  WLF: listWbGdpPersonPpp.of(0.0864, 2024, {
    at: 'households_short_of_money of WLF (29%), less the gap for what households own in the United States and Mexico',
    note: note.shortOfMoneyPartOfWealth4,
  }),
  XKX: listWbGdpPersonPpp.of(0.411, 2025, {
    at: 'households_short_of_money of XKX (72%), less the gap for what households own in the United States and Mexico',
    note: 'A guess. Between 29% and 54% if the share of households is right',
  }),
} satisfies ByCountry;
