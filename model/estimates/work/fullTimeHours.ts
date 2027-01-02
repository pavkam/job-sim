/** A full-time week over the average week of all employees. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatHours = guesses(
  'ratio',
  from.ilostatHours,
  'EES_TEES_SEX_HOW_NB_A, {code}, {year}, BA:15715, bands of weekly hours',
  { error: noneKnown, method: method.fullTimeHoursByBands },
);
const listIlostatHoursFullTimeHoursFill = guesses(
  'ratio',
  from.ilostatHours,
  'EES_TEES_SEX_HOW_NB_A, middle of 22 countries of the same income',
  { error: noneKnown, note: note.fullTimeHours, method: method.fullTimeHoursFill },
);

const shared = listIlostatHoursFullTimeHoursFill.of(1.018, 2025, {
  at: 'EES_TEES_SEX_HOW_NB_A, middle of 39 countries of the same income',
});
const shared2 = listIlostatHoursFullTimeHoursFill.of(1.018, 2025, {
  at: 'EES_TEES_SEX_HOW_NB_A, middle of 38 countries of the same income',
});

export const fullTimeHours = {
  AFG: listIlostatHours.of(1.107, 2021),
  AGO: listIlostatHours.of(1.008, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, AGO, 2025, BA:13951, bands of weekly hours',
  }),
  ALB: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, ALB, 2024, BA:480, bands of weekly hours',
  }),
  ARE: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ARE, 2025, BA:716, bands of weekly hours',
  }),
  ARG: listIlostatHours.of(1.151, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ARG, 2025, BA:150, bands of weekly hours',
  }),
  ARM: listIlostatHours.of(1, 2018, {
    at: 'EES_TEES_SEX_HOW_NB_A, ARM, 2018, BB:173, bands of weekly hours',
  }),
  AUS: listIlostatHours.of(1.177, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, AUS, 2015, BA:518, bands of weekly hours',
  }),
  AZE: shared,
  BDI: listIlostatHours.of(1.039, 2014, {
    at: 'EES_TEES_SEX_HOW_NB_A, BDI, 2014, BB:7040, bands of weekly hours',
  }),
  BEN: shared2,
  BFA: listIlostatHours.of(1.027, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, BFA, 2025, BA:904, bands of weekly hours',
  }),
  BGD: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, BGD, 2024, BA:673, bands of weekly hours',
  }),
  BHR: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  BHS: listIlostatHours.of(1, 2023, {
    at: 'EES_TEES_SEX_HOW_NB_A, BHS, 2023, BA:17, bands of weekly hours',
  }),
  BLR: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, BLR, 2024, BA:13362, bands of weekly hours',
  }),
  BLZ: listIlostatHours.of(1.038, 2019, {
    at: 'EES_TEES_SEX_HOW_NB_A, BLZ, 2019, BA:934, bands of weekly hours',
  }),
  BOL: listIlostatHours.of(1.121, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, BOL, 2025, BA:74, bands of weekly hours',
  }),
  BRA: listIlostatHours.of(1.022, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, BRA, 2025, BX:6355, bands of weekly hours',
  }),
  BRB: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  BRN: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, BRN, 2025, BA:8230, bands of weekly hours',
  }),
  BTN: listIlostatHours.of(1, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, BTN, 2022, BA:625, bands of weekly hours',
  }),
  BWA: listIlostatHours.of(1.027, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, BWA, 2024, BX:15710, bands of weekly hours',
  }),
  CAN: listIlostatHours.of(1.12, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, CAN, 2025, BA:147, bands of weekly hours',
  }),
  CHL: listIlostatHours.of(1.018, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, CHL, 2025, BA:460, bands of weekly hours',
  }),
  CHN: shared,
  CIV: listIlostatHours.of(1.076, 2019, {
    at: 'EES_TEES_SEX_HOW_NB_A, CIV, 2019, BA:7345, bands of weekly hours',
  }),
  CMR: shared2,
  COD: listIlostatHours.of(1.233, 2016, {
    at: 'EES_TEES_SEX_HOW_NB_A, COD, 2016, BX:16939, bands of weekly hours',
  }),
  COG: shared2,
  COL: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, COL, 2025, BA:358, bands of weekly hours',
  }),
  COM: listIlostatHours.of(1.13, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, COM, 2021, BA:14125, bands of weekly hours',
  }),
  CPV: shared,
  CRI: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, CRI, 2025, BA:12883, bands of weekly hours',
  }),
  CUB: shared,
  DJI: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, DJI, 2025, BA:16955, bands of weekly hours',
  }),
  DOM: listIlostatHours.of(1.028, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, DOM, 2025, BA:13413, bands of weekly hours',
  }),
  DZA: listIlostatHours.of(1.023, 2014, {
    at: 'EES_TEES_SEX_HOW_NB_A, DZA, 2014, BA:269, bands of weekly hours',
  }),
  ECU: listIlostatHours.of(1.088, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ECU, 2025, BA:19, bands of weekly hours',
  }),
  EGY: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, EGY, 2025, BA:582, bands of weekly hours',
  }),
  ETH: listIlostatHours.of(1.085, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, ETH, 2021, BA:1126, bands of weekly hours',
  }),
  FJI: listIlostatHours.of(1.001, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, FJI, 2024, BA:1135, bands of weekly hours',
  }),
  GAB: listIlostatHours.of(1.053, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, GAB, 2024, BA:583, bands of weekly hours',
  }),
  GEO: listIlostatHours.of(1.026, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, GEO, 2025, BA:13950, bands of weekly hours',
  }),
  GHA: listIlostatHours.of(1.073, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, GHA, 2024, BB:16203, bands of weekly hours',
  }),
  GIN: shared2,
  GMB: listIlostatHours.of(1.113, 2026, {
    at: 'EES_TEES_SEX_HOW_NB_A, GMB, 2026, BA:7014, bands of weekly hours',
  }),
  GNB: listIlostatHours.of(1.179, 2018, {
    at: 'EES_TEES_SEX_HOW_NB_A, GNB, 2018, BA:15635, bands of weekly hours',
  }),
  GTM: listIlostatHours.of(1.064, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, GTM, 2025, BA:660, bands of weekly hours',
  }),
  GUM: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  GUY: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, GUY, 2024, BA:1214, bands of weekly hours',
  }),
  HKG: listIlostatHours.of(1.01, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, HKG, 2015, BA:231, bands of weekly hours',
  }),
  HND: listIlostatHours.of(1.05, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, HND, 2025, BX:504, bands of weekly hours',
  }),
  HTI: listIlostatHours.of(1.093, 2012, {
    at: 'EES_TEES_SEX_HOW_NB_A, HTI, 2012, BB:7725, bands of weekly hours',
  }),
  IDN: listIlostatHours.of(1.063, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, IDN, 2024, BA:510, bands of weekly hours',
  }),
  IND: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, IND, 2025, BA:14121, bands of weekly hours',
  }),
  IRN: listIlostatHours.of(1.032, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, IRN, 2024, BA:675, bands of weekly hours',
  }),
  IRQ: listIlostatHours.of(1.376, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, IRQ, 2021, BA:16073, bands of weekly hours',
  }),
  ISR: listIlostatHours.of(1.081, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ISR, 2025, BA:706, bands of weekly hours',
  }),
  JAM: listIlostatHours.of(1, 2023, {
    at: 'EES_TEES_SEX_HOW_NB_A, JAM, 2023, BA:65, bands of weekly hours',
  }),
  JOR: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, JOR, 2025, BA:682, bands of weekly hours',
  }),
  JPN: listIlostatHours.of(1.108, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, JPN, 2015, BA:259, bands of weekly hours',
  }),
  KAZ: listIlostatHours.of(1, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, KAZ, 2015, BA:632, bands of weekly hours',
  }),
  KEN: listIlostatHours.of(1.078, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, KEN, 2021, BX:3465, bands of weekly hours',
  }),
  KGZ: listIlostatHours.of(1, 2023, {
    at: 'EES_TEES_SEX_HOW_NB_A, KGZ, 2023, BA:496, bands of weekly hours',
  }),
  KHM: listIlostatHours.of(1.013, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, KHM, 2025, BA:1321, bands of weekly hours',
  }),
  KOR: listIlostatHours.of(1.071, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, KOR, 2025, BA:222, bands of weekly hours',
  }),
  KWT: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  LAO: listIlostatHours.of(1.02, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, LAO, 2022, BA:6651, bands of weekly hours',
  }),
  LBN: listIlostatHours.of(1.026, 2019, {
    at: 'EES_TEES_SEX_HOW_NB_A, LBN, 2019, BA:14074, bands of weekly hours',
  }),
  LBR: listIlostatHours.of(1.036, 2017, {
    at: 'EES_TEES_SEX_HOW_NB_A, LBR, 2017, BA:16, bands of weekly hours',
  }),
  LBY: shared,
  LCA: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, LCA, 2025, BA:1352, bands of weekly hours',
  }),
  LKA: listIlostatHours.of(1.018, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, LKA, 2025, BA:1359, bands of weekly hours',
  }),
  LSO: listIlostatHours.of(1.03, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, LSO, 2024, BA:13, bands of weekly hours',
  }),
  MAC: listIlostatHours.of(1, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, MAC, 2015, BA:241, bands of weekly hours',
  }),
  MAR: listIlostatHours.of(1, 2012, {
    at: 'EES_TEES_SEX_HOW_NB_A, MAR, 2012, BA:615, bands of weekly hours',
  }),
  MDA: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, MDA, 2025, BA:571, bands of weekly hours',
  }),
  MDG: listIlostatHours.of(1.224, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, MDG, 2022, BX:220, bands of weekly hours',
  }),
  MDV: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, MDV, 2025, BA:17293, bands of weekly hours',
  }),
  MEX: listIlostatHours.of(1.031, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, MEX, 2025, BA:463, bands of weekly hours',
  }),
  MLI: listIlostatHours.of(1.026, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, MLI, 2024, BA:219, bands of weekly hours',
  }),
  MMR: listIlostatHours.of(1, 2019, {
    at: 'EES_TEES_SEX_HOW_NB_A, MMR, 2019, BA:7009, bands of weekly hours',
  }),
  MNG: listIlostatHours.of(1, 2023, {
    at: 'EES_TEES_SEX_HOW_NB_A, MNG, 2023, BA:702, bands of weekly hours',
  }),
  MOZ: listIlostatHours.of(1.03, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, MOZ, 2022, BB:8363, bands of weekly hours',
  }),
  MRT: listIlostatHours.of(1.064, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, MRT, 2025, BA:17292, bands of weekly hours',
  }),
  MUS: listIlostatHours.of(1.068, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, MUS, 2024, BA:82, bands of weekly hours',
  }),
  MWI: listIlostatHours.of(1.611, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, MWI, 2024, BA:1448, bands of weekly hours',
  }),
  MYS: listIlostatHours.of(1, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, MYS, 2015, BA:544, bands of weekly hours',
  }),
  NAM: listIlostatHours.of(1.001, 2018, {
    at: 'EES_TEES_SEX_HOW_NB_A, NAM, 2018, BA:1468, bands of weekly hours',
  }),
  NCL: listIlostatHours.of(1.035, 2019, {
    at: 'EES_TEES_SEX_HOW_NB_A, NCL, 2019, BA:15961, bands of weekly hours',
  }),
  NER: listIlostatHours.of(1.171, 2017, {
    at: 'EES_TEES_SEX_HOW_NB_A, NER, 2017, BA:14071, bands of weekly hours',
  }),
  NGA: listIlostatHours.of(1.129, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, NGA, 2024, BX:7338, bands of weekly hours',
  }),
  NIC: listIlostatHours.of(1.023, 2012, {
    at: 'EES_TEES_SEX_HOW_NB_A, NIC, 2012, BA:692, bands of weekly hours',
  }),
  NPL: listIlostatHours.of(1.049, 2017, {
    at: 'EES_TEES_SEX_HOW_NB_A, NPL, 2017, BA:1510, bands of weekly hours',
  }),
  NZL: listIlostatHours.of(1.128, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, NZL, 2015, BA:117, bands of weekly hours',
  }),
  OMN: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  PAK: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PAK, 2025, BA:538, bands of weekly hours',
  }),
  PAN: listIlostatHours.of(1.009, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PAN, 2025, BA:511, bands of weekly hours',
  }),
  PER: listIlostatHours.of(1.078, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PER, 2025, BA:16208, bands of weekly hours',
  }),
  PHL: listIlostatHours.of(1.037, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PHL, 2025, BA:629, bands of weekly hours',
  }),
  PNG: shared2,
  PRI: listIlostatHours.of(1.058, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, PRI, 2015, AA:1553, bands of weekly hours',
  }),
  PRY: listIlostatHours.of(1.063, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PRY, 2025, BX:14043, bands of weekly hours',
  }),
  PSE: listIlostatHours.of(1.001, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, PSE, 2025, BA:592, bands of weekly hours',
  }),
  PYF: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  QAT: listIlostatHours.of(1, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, QAT, 2015, BA:696, bands of weekly hours',
  }),
  RUS: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, RUS, 2025, BA:120, bands of weekly hours',
  }),
  RWA: listIlostatHours.of(1.533, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, RWA, 2025, BA:1590, bands of weekly hours',
  }),
  SAU: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  SDN: listIlostatHours.of(1.021, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, SDN, 2022, BA:1603, bands of weekly hours',
  }),
  SEN: listIlostatHours.of(1.005, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, SEN, 2025, BA:13368, bands of weekly hours',
  }),
  SGP: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  SLB: listIlostatHours.of(1.016, 2013, {
    at: 'EES_TEES_SEX_HOW_NB_A, SLB, 2013, BB:14050, bands of weekly hours',
  }),
  SLE: listIlostatHours.of(1.1, 2018, {
    at: 'EES_TEES_SEX_HOW_NB_A, SLE, 2018, BX:15953, bands of weekly hours',
  }),
  SLV: listIlostatHours.of(1.015, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, SLV, 2025, BX:461, bands of weekly hours',
  }),
  SOM: listIlostatHours.of(1.684, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, SOM, 2022, BB:16925, bands of weekly hours',
  }),
  STP: shared2,
  SUR: shared,
  SWZ: listIlostatHours.of(1.022, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, SWZ, 2025, BA:1672, bands of weekly hours',
  }),
  TCD: listIlostatHoursFullTimeHoursFill.of(1.1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, middle of 19 countries of the same income',
  }),
  TGO: shared2,
  THA: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, THA, 2025, BA:741, bands of weekly hours',
  }),
  TJK: listIlostatHours.of(1.038, 2016, {
    at: 'EES_TEES_SEX_HOW_NB_A, TJK, 2016, BA:498, bands of weekly hours',
  }),
  TKM: shared,
  TLS: listIlostatHours.of(1.19, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, TLS, 2021, BA:3050, bands of weekly hours',
  }),
  TON: listIlostatHours.of(1.061, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, TON, 2025, BB:16119, bands of weekly hours',
  }),
  TTO: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, TTO, 2024, BA:549, bands of weekly hours',
  }),
  TUN: listIlostatHours.of(1.025, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, TUN, 2021, BB:16926, bands of weekly hours',
  }),
  TWN: listIlostatHoursFullTimeHoursFill.of(1.014, 2025),
  TZA: listIlostatHours.of(1.01, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, TZA, 2025, BA:1743, bands of weekly hours',
  }),
  UGA: listIlostatHours.of(1.078, 2021, {
    at: 'EES_TEES_SEX_HOW_NB_A, UGA, 2021, BA:13047, bands of weekly hours',
  }),
  UKR: listIlostatHours.of(1, 2015, {
    at: 'EES_TEES_SEX_HOW_NB_A, UKR, 2015, BA:475, bands of weekly hours',
  }),
  URY: listIlostatHours.of(1.099, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, URY, 2025, BA:348, bands of weekly hours',
  }),
  USA: listIlostatHours.of(1.056, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, USA, 2025, BA:453, bands of weekly hours',
  }),
  UZB: shared2,
  VCT: shared,
  VEN: listIlostatHours.of(1, 2017, {
    at: 'EES_TEES_SEX_HOW_NB_A, VEN, 2017, BA:382, bands of weekly hours',
  }),
  VNM: listIlostatHours.of(1, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, VNM, 2024, BA:1788, bands of weekly hours',
  }),
  VUT: listIlostatHours.of(1.2, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, VUT, 2025, BA:16938, bands of weekly hours',
  }),
  WSM: listIlostatHours.of(1, 2022, {
    at: 'EES_TEES_SEX_HOW_NB_A, WSM, 2022, BA:1794, bands of weekly hours',
  }),
  YEM: listIlostatHours.of(1.084, 2014, {
    at: 'EES_TEES_SEX_HOW_NB_A, YEM, 2014, BA:13360, bands of weekly hours',
  }),
  ZAF: listIlostatHours.of(1, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ZAF, 2025, BA:595, bands of weekly hours',
  }),
  ZMB: listIlostatHours.of(1.011, 2024, {
    at: 'EES_TEES_SEX_HOW_NB_A, ZMB, 2024, BA:2212, bands of weekly hours',
  }),
  ZWE: listIlostatHours.of(1.01, 2025, {
    at: 'EES_TEES_SEX_HOW_NB_A, ZWE, 2025, BA:1823, bands of weekly hours',
  }),
} satisfies ByCountry;
