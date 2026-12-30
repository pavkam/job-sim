/** Chance that someone out of work finds a job within a month. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.teamLabourGroups,
  'long_term_unemployed_share 0.588 (estimated), fitted on 35 countries',
  { error: noneKnown, note: note.jobFindingRate2, method: method.jobFindingFromLongTerm },
);

const shared = list.of(0.0369, 2025, {
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (59%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared2 = list.of(0.0875, 2025, {
  at: 'long_term_unemployed_share 0.267 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (27%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared3 = list.of(0.1471, 2025, {
  at: 'long_term_unemployed_share 0.166 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (17%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared4 = list.of(0.0896, 2025, {
  at: 'long_term_unemployed_share 0.261 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (26%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared5 = list.of(0.109, 2025, {
  at: 'long_term_unemployed_share 0.218 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (22%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared6 = list.of(0.1329, 2025, {
  at: 'long_term_unemployed_share 0.182 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (18%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});
const shared7 = list.of(0.0478, 2025, {
  at: 'long_term_unemployed_share 0.463 (estimated), fitted on 35 countries',
  note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (46%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
});

export const findWorkInAMonth = {
  AFG: list.of(0.0846, 2021, {
    at: 'long_term_unemployed_share 0.275 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (27%). Typical error about 2.4 percentage points.',
  }),
  AGO: list.of(0.0269, 2025, {
    at: 'long_term_unemployed_share 0.785 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (78%). Typical error about 2.4 percentage points.',
  }),
  ALB: list.of(0.0276, 2024, {
    at: 'long_term_unemployed_share 0.766 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (77%). Typical error about 2.4 percentage points.',
  }),
  ARE: list.of(0.0509, 2025, {
    at: 'long_term_unemployed_share 0.438 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (44%). Typical error about 2.4 percentage points.',
  }),
  ARG: list.of(0.0768, 2025, {
    at: 'long_term_unemployed_share 0.301 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (30%). Typical error about 2.4 percentage points.',
  }),
  ARM: list.of(0.106, 2023, {
    at: 'long_term_unemployed_share 0.224 (measured), fitted on 35 countries',
  }),
  AUS: list.of(0.109, 2025, {
    at: 'long_term_unemployed_share 0.218 (measured), fitted on 35 countries',
  }),
  AZE: list.of(0.032, 2013, {
    at: 'long_term_unemployed_share 0.670 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (67%). Typical error about 2.4 percentage points.',
  }),
  BDI: list.of(0.0217, 2014, {
    at: 'long_term_unemployed_share 0.955 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (96%). Typical error about 2.4 percentage points.',
  }),
  BEN: shared,
  BFA: list.of(0.0271, 2024, {
    at: 'long_term_unemployed_share 0.780 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (78%). Typical error about 2.4 percentage points.',
  }),
  BGD: list.of(0.1459, 2024, {
    at: 'long_term_unemployed_share 0.167 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (17%). Typical error about 2.4 percentage points.',
  }),
  BHR: shared2,
  BHS: list.of(0.0703, 2024, {
    at: 'long_term_unemployed_share 0.326 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (33%). Typical error about 2.4 percentage points.',
  }),
  BLR: list.of(0.0743, 2025, {
    at: 'long_term_unemployed_share 0.310 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (31%). Typical error about 2.4 percentage points.',
  }),
  BLZ: list.of(0.0503, 2025, {
    at: 'long_term_unemployed_share 0.443 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (44%). Typical error about 2.4 percentage points.',
  }),
  BOL: list.of(0.1085, 2025, {
    at: 'long_term_unemployed_share 0.219 (measured), fitted on 35 countries',
  }),
  BRA: list.of(0.0763, 2025, {
    at: 'long_term_unemployed_share 0.302 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (30%). Typical error about 2.4 percentage points.',
  }),
  BRB: shared3,
  BRN: list.of(0.0426, 2025, {
    at: 'long_term_unemployed_share 0.515 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (51%). Typical error about 2.4 percentage points.',
  }),
  BTN: list.of(0.122, 2024, {
    at: 'long_term_unemployed_share 0.197 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%). Typical error about 2.4 percentage points.',
  }),
  BWA: list.of(0.0377, 2024, {
    at: 'long_term_unemployed_share 0.576 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (58%). Typical error about 2.4 percentage points.',
  }),
  CAN: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.076 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (8%). Typical error about 2.4 percentage points.',
  }),
  CHL: list.of(0.1241, 2025, {
    at: 'long_term_unemployed_share 0.194 (measured), fitted on 35 countries',
    note: note.jobFindingRate,
  }),
  CHN: list.of(0.1212, 2025, {
    at: 'long_term_unemployed_share 0.198 (estimated), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
  }),
  CIV: list.of(0.0315, 2019, {
    at: 'long_term_unemployed_share 0.679 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (68%). Typical error about 2.4 percentage points.',
  }),
  CMR: list.of(0.0313, 2021, {
    at: 'long_term_unemployed_share 0.684 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (68%). Typical error about 2.4 percentage points.',
  }),
  COD: list.of(0.0221, 2016, {
    at: 'long_term_unemployed_share 0.940 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (94%). Typical error about 2.4 percentage points.',
  }),
  COG: shared,
  COL: list.of(0.0802, 2025, {
    at: 'long_term_unemployed_share 0.289 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (29%). Typical error about 2.4 percentage points.',
  }),
  COM: list.of(0.0263, 2021, {
    at: 'long_term_unemployed_share 0.800 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (80%). Typical error about 2.4 percentage points.',
  }),
  CPV: list.of(0.0633, 2019, {
    at: 'long_term_unemployed_share 0.359 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (36%). Typical error about 2.4 percentage points.',
  }),
  CRI: list.of(0.2037, 2025, {
    at: 'long_term_unemployed_share 0.123 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (12%). Typical error about 2.4 percentage points.',
  }),
  CUB: shared4,
  DJI: list.of(0.0333, 2025, {
    at: 'long_term_unemployed_share 0.646 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (65%). Typical error about 2.4 percentage points.',
  }),
  DOM: list.of(0.1562, 2025, {
    at: 'long_term_unemployed_share 0.157 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (16%). Typical error about 2.4 percentage points.',
  }),
  DZA: list.of(0.0341, 2017, {
    at: 'long_term_unemployed_share 0.631 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (63%). Typical error about 2.4 percentage points.',
  }),
  ECU: list.of(0.1863, 2025, {
    at: 'long_term_unemployed_share 0.134 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (13%). Typical error about 2.4 percentage points.',
  }),
  EGY: list.of(0.1337, 2025, {
    at: 'long_term_unemployed_share 0.181 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (18%). Typical error about 2.4 percentage points.',
  }),
  ETH: list.of(0.3, 2021, {
    at: 'long_term_unemployed_share 0.026 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (3%). Typical error about 2.4 percentage points.',
  }),
  FJI: list.of(0.0468, 2024, {
    at: 'long_term_unemployed_share 0.473 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (47%). Typical error about 2.4 percentage points.',
  }),
  GAB: list.of(0.0338, 2024, {
    at: 'long_term_unemployed_share 0.636 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (64%). Typical error about 2.4 percentage points.',
  }),
  GBR: list.of(0.0995, 2025, {
    at: 'long_term_unemployed_share 0.237 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (24%). Typical error about 2.4 percentage points.',
  }),
  GEO: list.of(0.0604, 2025, {
    at: 'long_term_unemployed_share 0.375 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (37%). Typical error about 2.4 percentage points.',
  }),
  GHA: list.of(0.0387, 2025, {
    at: 'long_term_unemployed_share 0.562 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (56%). Typical error about 2.4 percentage points.',
  }),
  GIN: shared,
  GMB: list.of(0.0784, 2025, {
    at: 'long_term_unemployed_share 0.295 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (29%). Typical error about 2.4 percentage points.',
  }),
  GNB: list.of(0.0497, 2022, {
    at: 'long_term_unemployed_share 0.448 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (45%). Typical error about 2.4 percentage points.',
  }),
  GTM: list.of(0.1131, 2025, {
    at: 'long_term_unemployed_share 0.211 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (21%). Typical error about 2.4 percentage points.',
  }),
  GUM: shared5,
  GUY: list.of(0.0687, 2024, {
    at: 'long_term_unemployed_share 0.333 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (33%). Typical error about 2.4 percentage points.',
  }),
  HKG: list.of(0.1618, 2025, {
    at: 'long_term_unemployed_share 0.152 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (15%). Typical error about 2.4 percentage points.',
  }),
  HND: list.of(0.0666, 2025, {
    at: 'long_term_unemployed_share 0.342 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (34%). Typical error about 2.4 percentage points.',
  }),
  HTI: list.of(0.1206, 2025, {
    at: 'long_term_unemployed_share 0.199 (estimated), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
  }),
  IDN: list.of(0.0429, 2024, {
    at: 'long_term_unemployed_share 0.512 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (51%). Typical error about 2.4 percentage points.',
  }),
  IND: shared6,
  IRN: list.of(0.0386, 2017, {
    at: 'long_term_unemployed_share 0.563 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (56%). Typical error about 2.4 percentage points.',
  }),
  IRQ: list.of(0.0733, 2021, {
    at: 'long_term_unemployed_share 0.314 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (31%). Typical error about 2.4 percentage points.',
  }),
  ISR: list.of(0.1477, 2025, {
    at: 'long_term_unemployed_share 0.165 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (17%). Typical error about 2.4 percentage points.',
  }),
  JAM: list.of(0.0567, 2024, {
    at: 'long_term_unemployed_share 0.397 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (40%). Typical error about 2.4 percentage points.',
  }),
  JOR: list.of(0.0452, 2025, {
    at: 'long_term_unemployed_share 0.488 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (49%). Typical error about 2.4 percentage points.',
  }),
  JPN: list.of(0.0619, 2017, {
    at: 'long_term_unemployed_share 0.366 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (37%). Typical error about 2.4 percentage points.',
  }),
  KAZ: list.of(0.0908, 2022, {
    at: 'long_term_unemployed_share 0.258 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (26%). Typical error about 2.4 percentage points.',
  }),
  KEN: list.of(0.0367, 2021, {
    at: 'long_term_unemployed_share 0.590 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (59%). Typical error about 2.4 percentage points.',
  }),
  KGZ: list.of(0.0986, 2023, {
    at: 'long_term_unemployed_share 0.239 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (24%). Typical error about 2.4 percentage points.',
  }),
  KHM: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.057 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (6%). Typical error about 2.4 percentage points.',
  }),
  KOR: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.005 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (0%). Typical error about 2.4 percentage points.',
  }),
  KWT: shared2,
  LAO: list.of(0.0563, 2022, {
    at: 'long_term_unemployed_share 0.400 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (40%). Typical error about 2.4 percentage points.',
  }),
  LBN: list.of(0.0384, 2019, {
    at: 'long_term_unemployed_share 0.566 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (57%). Typical error about 2.4 percentage points.',
  }),
  LBR: list.of(0.0348, 2017, {
    at: 'long_term_unemployed_share 0.620 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (62%). Typical error about 2.4 percentage points.',
  }),
  LBY: list.of(0.0358, 2025, {
    at: 'long_term_unemployed_share 0.603 (estimated), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (60%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
  }),
  LCA: list.of(0.0526, 2016, {
    at: 'long_term_unemployed_share 0.425 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (43%). Typical error about 2.4 percentage points.',
  }),
  LKA: list.of(0.0839, 2025, {
    at: 'long_term_unemployed_share 0.277 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (28%). Typical error about 2.4 percentage points.',
  }),
  LSO: list.of(0.0381, 2024, {
    at: 'long_term_unemployed_share 0.571 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (57%). Typical error about 2.4 percentage points.',
  }),
  MAC: list.of(0.3, 2013, {
    at: 'long_term_unemployed_share 0.029 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (3%). Typical error about 2.4 percentage points.',
  }),
  MAR: list.of(0.031, 2022, {
    at: 'long_term_unemployed_share 0.688 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (69%). Typical error about 2.4 percentage points.',
  }),
  MDA: list.of(0.2404, 2025, {
    at: 'long_term_unemployed_share 0.106 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (11%). Typical error about 2.4 percentage points.',
  }),
  MDG: list.of(0.1142, 2022, {
    at: 'long_term_unemployed_share 0.209 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (21%). Typical error about 2.4 percentage points.',
  }),
  MDV: list.of(0.0602, 2025, {
    at: 'long_term_unemployed_share 0.376 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (38%). Typical error about 2.4 percentage points.',
  }),
  MEX: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.022 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (2%). Typical error about 2.4 percentage points.',
  }),
  MLI: list.of(0.0259, 2024, {
    at: 'long_term_unemployed_share 0.811 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (81%). Typical error about 2.4 percentage points.',
  }),
  MLT: list.of(0.1198, 2025, {
    at: 'long_term_unemployed_share 0.200 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%). Typical error about 2.4 percentage points.',
  }),
  MMR: list.of(0.1531, 2020, {
    at: 'long_term_unemployed_share 0.160 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (16%). Typical error about 2.4 percentage points.',
  }),
  MNG: list.of(0.143, 2025, {
    at: 'long_term_unemployed_share 0.170 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (17%). Typical error about 2.4 percentage points.',
  }),
  MOZ: list.of(0.0803, 2022, {
    at: 'long_term_unemployed_share 0.289 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (29%). Typical error about 2.4 percentage points.',
  }),
  MRT: shared,
  MUS: list.of(0.1264, 2024, {
    at: 'long_term_unemployed_share 0.191 (measured), fitted on 35 countries',
    note: note.jobFindingRate,
  }),
  MWI: list.of(0.0531, 2013, {
    at: 'long_term_unemployed_share 0.421 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (42%). Typical error about 2.4 percentage points.',
  }),
  MYS: list.of(0.3, 2022, {
    at: 'long_term_unemployed_share 0.083 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (8%). Typical error about 2.4 percentage points.',
  }),
  NAM: list.of(0.0316, 2018, {
    at: 'long_term_unemployed_share 0.677 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (68%). Typical error about 2.4 percentage points.',
  }),
  NCL: list.of(0.0523, 2014, {
    at: 'long_term_unemployed_share 0.427 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (43%). Typical error about 2.4 percentage points.',
  }),
  NER: list.of(0.0461, 2022, {
    at: 'long_term_unemployed_share 0.480 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (48%). Typical error about 2.4 percentage points.',
  }),
  NGA: list.of(0.0418, 2025, {
    at: 'long_term_unemployed_share 0.525 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (52%). Typical error about 2.4 percentage points.',
  }),
  NIC: list.of(0.3, 2012, {
    at: 'long_term_unemployed_share 0.081 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (8%). Typical error about 2.4 percentage points.',
  }),
  NPL: list.of(0.0781, 2017, {
    at: 'long_term_unemployed_share 0.296 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (30%). Typical error about 2.4 percentage points.',
  }),
  NZL: list.of(0.0813, 2025, {
    at: 'long_term_unemployed_share 0.285 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (29%). Typical error about 2.4 percentage points.',
  }),
  OMN: shared2,
  PAK: list.of(0.1064, 2021, {
    at: 'long_term_unemployed_share 0.223 (measured), fitted on 35 countries',
  }),
  PAN: list.of(0.059, 2025, {
    at: 'long_term_unemployed_share 0.382 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (38%). Typical error about 2.4 percentage points.',
  }),
  PER: list.of(0.3, 2021, {
    at: 'long_term_unemployed_share 0.004 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (0%). Typical error about 2.4 percentage points.',
  }),
  PHL: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.002 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (0%). Typical error about 2.4 percentage points.',
  }),
  PNG: shared6,
  PRI: shared3,
  PRY: list.of(0.1013, 2025, {
    at: 'long_term_unemployed_share 0.233 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (23%). Typical error about 2.4 percentage points.',
  }),
  PSE: list.of(0.0562, 2025, {
    at: 'long_term_unemployed_share 0.400 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (40%). Typical error about 2.4 percentage points.',
  }),
  PYF: shared5,
  QAT: list.of(0.1067, 2022, {
    at: 'long_term_unemployed_share 0.223 (measured), fitted on 35 countries',
  }),
  RUS: list.of(0.1292, 2025, {
    at: 'long_term_unemployed_share 0.187 (measured), fitted on 35 countries',
    note: note.jobFindingRate,
  }),
  RWA: list.of(0.1207, 2025, {
    at: 'long_term_unemployed_share 0.199 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%). Typical error about 2.4 percentage points.',
  }),
  SAU: shared2,
  SDN: list.of(0.0302, 2022, {
    at: 'long_term_unemployed_share 0.705 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (70%). Typical error about 2.4 percentage points.',
  }),
  SEN: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.048 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (5%). Typical error about 2.4 percentage points.',
  }),
  SGP: list.of(0.2416, 2025, {
    at: 'long_term_unemployed_share 0.105 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (11%). Typical error about 2.4 percentage points.',
  }),
  SLB: shared6,
  SLE: list.of(0.0342, 2014, {
    at: 'long_term_unemployed_share 0.631 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (63%). Typical error about 2.4 percentage points.',
  }),
  SLV: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.013 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (1%). Typical error about 2.4 percentage points.',
  }),
  SOM: list.of(0.0516, 2022, {
    at: 'long_term_unemployed_share 0.432 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (43%). Typical error about 2.4 percentage points.',
  }),
  STP: list.of(0.0478, 2017, {
    at: 'long_term_unemployed_share 0.463 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (46%). Typical error about 2.4 percentage points.',
  }),
  SUR: list.of(0.0491, 2022, {
    at: 'long_term_unemployed_share 0.452 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (45%). Typical error about 2.4 percentage points.',
  }),
  SWZ: list.of(0.037, 2025, {
    at: 'long_term_unemployed_share 0.586 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (59%). Typical error about 2.4 percentage points.',
  }),
  TCD: list.of(0.1264, 2022, {
    at: 'long_term_unemployed_share 0.191 (measured), fitted on 35 countries',
    note: note.jobFindingRate,
  }),
  TGO: list.of(0.0401, 2022, {
    at: 'long_term_unemployed_share 0.545 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (54%). Typical error about 2.4 percentage points.',
  }),
  THA: list.of(0.2545, 2025, {
    at: 'long_term_unemployed_share 0.101 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (10%). Typical error about 2.4 percentage points.',
  }),
  TJK: shared7,
  TKM: list.of(0.0604, 2025, {
    at: 'long_term_unemployed_share 0.375 (estimated), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (37%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
  }),
  TLS: list.of(0.3, 2021, {
    at: 'long_term_unemployed_share 0.051 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (5%). Typical error about 2.4 percentage points.',
  }),
  TON: list.of(0.3, 2018, {
    at: 'long_term_unemployed_share 0.045 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (4%). Typical error about 2.4 percentage points.',
  }),
  TTO: shared3,
  TUN: list.of(0.0336, 2021, {
    at: 'long_term_unemployed_share 0.639 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (64%). Typical error about 2.4 percentage points.',
  }),
  TWN: shared5,
  TZA: list.of(0.0946, 2025, {
    at: 'long_term_unemployed_share 0.248 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (25%). Typical error about 2.4 percentage points.',
  }),
  UGA: list.of(0.044, 2024, {
    at: 'long_term_unemployed_share 0.500 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (50%). Typical error about 2.4 percentage points.',
  }),
  UKR: list.of(0.0937, 2021, {
    at: 'long_term_unemployed_share 0.251 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (25%). Typical error about 2.4 percentage points.',
  }),
  URY: list.of(0.3, 2025, {
    at: 'long_term_unemployed_share 0.005 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (1%). Typical error about 2.4 percentage points.',
  }),
  UZB: shared7,
  VCT: shared4,
  VEN: list.of(0.1357, 2017, {
    at: 'long_term_unemployed_share 0.179 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (18%). Typical error about 2.4 percentage points.',
  }),
  VNM: list.of(0.1239, 2024, {
    at: 'long_term_unemployed_share 0.194 (measured), fitted on 35 countries',
    note: note.jobFindingRate,
  }),
  VUT: shared6,
  WSM: list.of(0.1186, 2012, {
    at: 'long_term_unemployed_share 0.202 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (20%). Typical error about 2.4 percentage points.',
  }),
  YEM: list.of(0.0497, 2025, {
    at: 'long_term_unemployed_share 0.448 (estimated), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (45%), which is itself estimated for this country. Typical error about 2.4 percentage points.',
  }),
  ZAF: list.of(0.0271, 2025, {
    at: 'long_term_unemployed_share 0.779 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (78%). Typical error about 2.4 percentage points.',
  }),
  ZMB: list.of(0.0338, 2024, {
    at: 'long_term_unemployed_share 0.637 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (64%). Typical error about 2.4 percentage points.',
  }),
  ZWE: list.of(0.0458, 2025, {
    at: 'long_term_unemployed_share 0.482 (measured), fitted on 35 countries',
    note: 'Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (48%). Typical error about 2.4 percentage points.',
  }),
} satisfies ByCountry;
