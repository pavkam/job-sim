/** Months until a country makes as much again as before a slump, on average over its own past. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'months',
  from.wbGrowthHistory,
  'NY.GDP.MKTP.KD.ZG, 1961 to {year}: 6 slumps, 13 years in all below the best year before',
  { error: noneKnown, note: note.slumpMonths, method: method.slumpMonths },
);

const shared = list.of(12, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 3 years in all below the best year before',
});
const shared2 = list.of(57, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 19 years in all below the best year before',
});
const shared3 = list.of(12, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 5 years in all below the best year before',
});
const shared4 = list.of(14, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 7 years in all below the best year before',
});
const shared5 = list.of(18, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 6 years in all below the best year before',
});
const shared6 = list.of(33.6, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 14 years in all below the best year before',
});
const shared7 = list.of(28, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 7 years in all below the best year before',
});
const africaLowerMiddleIncome = asEstimated(
  middle('slump_months', 'months', [''], (value, where) =>
    estimated(value, method.fillMedian, from.wbGrowthHistory.at(where, 2025, note.slumpMonths)),
  ),
);
const shared8 = list.of(15.4, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 9 years in all below the best year before',
});
const shared9 = list.of(15, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 5 years in all below the best year before',
});
const shared10 = list.of(30, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 10 years in all below the best year before',
});
const shared11 = list.of(32, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 8 years in all below the best year before',
});

export const slumpsLast = {
  AFG: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2001 to 2024: 2 slumps, 6 years in all below the best year before, the last one not over',
  }),
  AGO: list.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  ALB: list.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 14 years in all below the best year before',
  }),
  ARE: list.of(33.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 14 years in all below the best year before',
  }),
  ARG: list.of(27.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 14 slumps, 32 years in all below the best year before',
  }),
  ARM: list.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  AUS: shared,
  AUT: list.of(18.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 11 years in all below the best year before, the last one not over',
  }),
  AZE: shared2,
  BDI: list.of(40.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 27 years in all below the best year before',
  }),
  BEL: shared3,
  BEN: shared4,
  BFA: list.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 4 years in all below the best year before',
  }),
  BGD: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  BGR: list.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 22 years in all below the best year before',
  }),
  BHR: list.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 4 slumps, 10 years in all below the best year before',
  }),
  BHS: list.of(49.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 29 years in all below the best year before',
  }),
  BIH: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  BLR: shared2,
  BLZ: list.of(26, 2025),
  BOL: list.of(64, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 16 years in all below the best year before, the last one not over',
  }),
  BRA: list.of(38.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 16 years in all below the best year before',
  }),
  BRB: list.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 36 years in all below the best year before, the last one not over',
  }),
  BRN: list.of(282, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1975 to 2025: 2 slumps, 47 years in all below the best year before, the last one not over',
  }),
  BTN: list.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 5 years in all below the best year before',
  }),
  BWA: list.of(16.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 7 years in all below the best year before, the last one not over',
  }),
  CAN: shared5,
  CHE: list.of(19.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 8 years in all below the best year before',
  }),
  CHL: shared6,
  CHN: shared7,
  CIV: list.of(75, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 25 years in all below the best year before',
  }),
  CMR: list.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 20 years in all below the best year before',
  }),
  COD: list.of(80, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 40 years in all below the best year before',
  }),
  COG: list.of(38.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 29 years in all below the best year before, the last one not over',
  }),
  COL: list.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 3 years in all below the best year before',
  }),
  COM: list.of(13.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 7 slumps, 8 years in all below the best year before',
  }),
  CPV: list.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 2 slumps, 4 years in all below the best year before',
  }),
  CRI: list.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 5 years in all below the best year before',
  }),
  CUB: list.of(69, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2024: 4 slumps, 23 years in all below the best year before, the last one not over',
  }),
  CYP: list.of(28, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1976 to 2025: 3 slumps, 7 years in all below the best year before',
  }),
  CZE: list.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 14 years in all below the best year before',
  }),
  DEU: list.of(19.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 13 years in all below the best year before, the last one not over',
  }),
  DJI: africaLowerMiddleIncome,
  DNK: list.of(31.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 13 years in all below the best year before',
  }),
  DOM: list.of(16, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 8 years in all below the best year before',
  }),
  DZA: list.of(22.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 13 years in all below the best year before',
  }),
  ECU: shared8,
  EGY: list.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 1 years in all below the best year before',
  }),
  ESP: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 12 years in all below the best year before',
  }),
  EST: list.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 22 years in all below the best year before, the last one not over',
  }),
  ETH: list.of(22, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 6 slumps, 11 years in all below the best year before',
  }),
  FIN: list.of(48, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 16 years in all below the best year before',
  }),
  FJI: list.of(22.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 19 years in all below the best year before',
  }),
  FRA: shared5,
  GAB: list.of(132, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 33 years in all below the best year before',
  }),
  GBR: shared6,
  GEO: list.of(444, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 37 years in all below the best year before',
  }),
  GHA: list.of(68, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 17 years in all below the best year before',
  }),
  GIN: list.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 2 slumps, 2 years in all below the best year before',
  }),
  GMB: list.of(18.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 7 slumps, 11 years in all below the best year before',
  }),
  GNB: list.of(21, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 14 years in all below the best year before',
  }),
  GRC: list.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 25 years in all below the best year before, the last one not over',
  }),
  GTM: list.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 7 years in all below the best year before',
  }),
  GUM: list.of(32, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 3 slumps, 8 years in all below the best year before, the last one not over',
  }),
  GUY: list.of(46.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 27 years in all below the best year before',
  }),
  HKG: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  HND: shared9,
  HRV: list.of(92, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 23 years in all below the best year before',
  }),
  HTI: list.of(103, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 43 years in all below the best year before, the last one not over',
  }),
  HUN: list.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 21 years in all below the best year before',
  }),
  IDN: shared7,
  IND: shared9,
  IRL: list.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 9 years in all below the best year before',
  }),
  IRN: list.of(79.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 33 years in all below the best year before, the last one not over',
  }),
  IRQ: list.of(51.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 30 years in all below the best year before, the last one not over',
  }),
  ISL: list.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 18 years in all below the best year before',
  }),
  ISR: shared,
  ITA: list.of(64, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 16 years in all below the best year before',
  }),
  JAM: list.of(88.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 5 slumps, 37 years in all below the best year before, the last one not over',
  }),
  JOR: list.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1977 to 2025: 4 slumps, 6 years in all below the best year before',
  }),
  JPN: list.of(26, 2025),
  KAZ: list.of(84, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 14 years in all below the best year before',
  }),
  KEN: shared9,
  KGZ: list.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1987 to 2025: 4 slumps, 22 years in all below the best year before',
  }),
  KHM: list.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1976 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  KOR: shared,
  KWT: list.of(93.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 39 years in all below the best year before, the last one not over',
  }),
  LAO: list.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1985 to 2025: 1 slump, 2 years in all below the best year before',
  }),
  LBN: list.of(44, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1989 to 2025: 3 slumps, 11 years in all below the best year before, the last one not over',
  }),
  LBR: list.of(192, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 48 years in all below the best year before, the last one not over',
  }),
  LBY: list.of(123, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 41 years in all below the best year before, the last one not over',
  }),
  LCA: list.of(22.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 8 slumps, 15 years in all below the best year before, the last one not over',
  }),
  LKA: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 3 slumps, 9 years in all below the best year before, the last one not over',
  }),
  LSO: list.of(27.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 16 years in all below the best year before',
  }),
  LTU: list.of(114, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 19 years in all below the best year before',
  }),
  LUX: list.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 12 years in all below the best year before, the last one not over',
  }),
  LVA: list.of(81, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 27 years in all below the best year before',
  }),
  MAC: list.of(102, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1983 to 2025: 2 slumps, 17 years in all below the best year before, the last one not over',
  }),
  MAR: list.of(14, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 6 slumps, 7 years in all below the best year before',
  }),
  MDA: list.of(420, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 1 slump, 35 years in all below the best year before, the last one not over',
  }),
  MDG: list.of(43.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 29 years in all below the best year before',
  }),
  MDV: list.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 9 years in all below the best year before',
  }),
  MEX: list.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 15 years in all below the best year before',
  }),
  MKD: list.of(51, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 17 years in all below the best year before',
  }),
  MLI: list.of(25.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1968 to 2025: 8 slumps, 17 years in all below the best year before',
  }),
  MLT: list.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 4 slumps, 4 years in all below the best year before',
  }),
  MMR: list.of(40.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 17 years in all below the best year before, the last one not over',
  }),
  MNE: list.of(44, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1998 to 2025: 3 slumps, 11 years in all below the best year before',
  }),
  MNG: list.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1982 to 2025: 3 slumps, 15 years in all below the best year before',
  }),
  MOZ: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 12 years in all below the best year before, the last one not over',
  }),
  MRT: list.of(21, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 12 slumps, 21 years in all below the best year before',
  }),
  MUS: list.of(52, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 13 years in all below the best year before',
  }),
  MWI: shared8,
  MYS: shared5,
  NAM: list.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 10 years in all below the best year before',
  }),
  NCL: list.of(40, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 6 slumps, 20 years in all below the best year before, the last one not over',
  }),
  NER: list.of(62.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 26 years in all below the best year before',
  }),
  NGA: list.of(42.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 25 years in all below the best year before',
  }),
  NIC: list.of(96, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 32 years in all below the best year before',
  }),
  NLD: shared10,
  NOR: list.of(16, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 4 years in all below the best year before',
  }),
  NPL: list.of(13.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 8 years in all below the best year before',
  }),
  NZL: list.of(32.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 19 years in all below the best year before, the last one not over',
  }),
  OMN: list.of(20.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 12 years in all below the best year before',
  }),
  PAK: list.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 2 years in all below the best year before',
  }),
  PAN: shared11,
  PER: list.of(32, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 16 years in all below the best year before',
  }),
  PHL: shared10,
  PNG: list.of(29.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 22 years in all below the best year before',
  }),
  POL: list.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 4 years in all below the best year before',
  }),
  PRI: list.of(78, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 26 years in all below the best year before, the last one not over',
  }),
  PRT: list.of(34, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 17 years in all below the best year before',
  }),
  PRY: list.of(26, 2025),
  PSE: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1995 to 2025: 4 slumps, 12 years in all below the best year before, the last one not over',
  }),
  PYF: list.of(38.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 10 slumps, 32 years in all below the best year before',
  }),
  QAT: list.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 15 years in all below the best year before',
  }),
  ROU: list.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  RUS: list.of(55.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1990 to 2025: 5 slumps, 23 years in all below the best year before',
  }),
  RWA: list.of(33, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 22 years in all below the best year before',
  }),
  SAU: list.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 24 years in all below the best year before',
  }),
  SDN: list.of(42.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 32 years in all below the best year before, the last one not over',
  }),
  SEN: list.of(15.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 13 years in all below the best year before',
  }),
  SGP: shared3,
  SLB: list.of(43.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 5 slumps, 18 years in all below the best year before',
  }),
  SLE: list.of(54, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 27 years in all below the best year before',
  }),
  SLV: list.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  SOM: list.of(25.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 21 years in all below the best year before',
  }),
  SRB: list.of(40, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1996 to 2025: 3 slumps, 10 years in all below the best year before',
  }),
  STP: list.of(252, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 1 slump, 21 years in all below the best year before',
  }),
  SUR: list.of(144, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 36 years in all below the best year before, the last one not over',
  }),
  SVK: list.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 9 years in all below the best year before',
  }),
  SVN: list.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 15 years in all below the best year before',
  }),
  SWE: list.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 10 years in all below the best year before',
  }),
  SWZ: list.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 2 slumps, 3 years in all below the best year before',
  }),
  TCD: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 11 slumps, 33 years in all below the best year before',
  }),
  TGO: list.of(34.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 20 years in all below the best year before',
  }),
  THA: shared11,
  TJK: list.of(156, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1986 to 2025: 2 slumps, 26 years in all below the best year before',
  }),
  TKM: list.of(90, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 2 slumps, 15 years in all below the best year before',
  }),
  TLS: list.of(45, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 15 years in all below the best year before, the last one not over',
  }),
  TON: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1982 to 2025: 5 slumps, 15 years in all below the best year before',
  }),
  TTO: list.of(112, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 28 years in all below the best year before, the last one not over',
  }),
  TUN: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 6 slumps, 18 years in all below the best year before',
  }),
  TUR: list.of(14.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 6 years in all below the best year before',
  }),
  TWN: africaLowerMiddleIncome,
  TZA: list.of(240, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 20 years in all below the best year before',
  }),
  UGA: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1983 to 2025: 1 slump, 3 years in all below the best year before',
  }),
  UKR: list.of(432, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 1 slump, 36 years in all below the best year before, the last one not over',
  }),
  URY: list.of(44.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 26 years in all below the best year before',
  }),
  USA: shared4,
  UZB: list.of(120, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 1 slump, 10 years in all below the best year before',
  }),
  VCT: list.of(50.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 21 years in all below the best year before',
  }),
  VEN: list.of(46.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 31 years in all below the best year before, the last one not over',
  }),
  VNM: africaLowerMiddleIncome,
  VUT: list.of(45, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1980 to 2025: 4 slumps, 15 years in all below the best year before',
  }),
  WSM: list.of(58, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 29 years in all below the best year before',
  }),
  YEM: list.of(96, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2018: 1 slump, 8 years in all below the best year before, the last one not over',
  }),
  ZAF: list.of(26, 2025),
  ZMB: list.of(25, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 12 slumps, 25 years in all below the best year before',
  }),
  ZWE: list.of(62, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 31 years in all below the best year before',
  }),
  ABW: list.of(39, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1987 to 2025: 4 slumps, 13 years in all below the best year before',
  }),
  AND: list.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  ASM: list.of(216, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 1 slump, 18 years in all below the best year before, the last one not over',
  }),
  ATG: list.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 4 slumps, 20 years in all below the best year before',
  }),
  BMU: list.of(81, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 27 years in all below the best year before, the last one not over',
  }),
  CAF: list.of(39.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 33 years in all below the best year before, the last one not over',
  }),
  CUW: list.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2001 to 2025: 3 slumps, 19 years in all below the best year before, the last one not over',
  }),
  DMA: list.of(45.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 5 slumps, 19 years in all below the best year before',
  }),
  FSM: list.of(40.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 27 years in all below the best year before',
  }),
  GNQ: list.of(57, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 19 years in all below the best year before, the last one not over',
  }),
  GRD: list.of(25.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 7 slumps, 15 years in all below the best year before',
  }),
  GRL: list.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2023: 6 slumps, 18 years in all below the best year before',
  }),
  IMN: list.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1985 to 2023: 2 slumps, 5 years in all below the best year before, the last one not over',
  }),
  KIR: list.of(160, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 40 years in all below the best year before',
  }),
  KNA: list.of(33.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 5 slumps, 14 years in all below the best year before, the last one not over',
  }),
  LIE: list.of(28, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2009: 3 slumps, 7 years in all below the best year before, the last one not over',
  }),
  MCO: list.of(19.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 8 years in all below the best year before',
  }),
  MHL: list.of(69.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 29 years in all below the best year before, the last one not over',
  }),
  MNP: list.of(228, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 1 slump, 19 years in all below the best year before, the last one not over',
  }),
  NRU: list.of(600, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 1 slump, 50 years in all below the best year before, the last one not over',
  }),
  PLW: list.of(53.1, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 7 slumps, 31 years in all below the best year before, the last one not over',
  }),
  SMR: list.of(192, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1998 to 2023: 1 slump, 16 years in all below the best year before, the last one not over',
  }),
  SYC: list.of(31.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 21 years in all below the best year before',
  }),
  SYR: list.of(31.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2022: 10 slumps, 26 years in all below the best year before, the last one not over',
  }),
  TUV: list.of(51, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 34 years in all below the best year before, the last one not over',
  }),
  VIR: list.of(90, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 2 slumps, 15 years in all below the best year before, the last one not over',
  }),
} satisfies ByCountry;
