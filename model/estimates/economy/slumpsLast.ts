/** Months until a country makes as much again as before a slump, on average over its own past. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbGrowthHistory = guesses(
  'months',
  from.wbGrowthHistory,
  'NY.GDP.MKTP.KD.ZG, 1961 to {year}: 6 slumps, 13 years in all below the best year before',
  { error: noneKnown, note: note.slumpMonths, method: method.slumpMonths },
);
const listWbGrowthHistoryFillMedian = guesses(
  'months',
  from.wbGrowthHistory,
  'Median of 23 countries: Africa, Lower-middle income',
  { error: noneKnown, note: note.slumpMonths, method: method.fillMedian },
);

const shared = listWbGrowthHistory.of(14, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 7 years in all below the best year before',
});
const shared2 = listWbGrowthHistory.of(12, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 3 years in all below the best year before',
});
const shared3 = listWbGrowthHistory.of(57, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 19 years in all below the best year before',
});
const shared4 = listWbGrowthHistory.of(12, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 5 years in all below the best year before',
});
const shared5 = listWbGrowthHistory.of(18, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 6 years in all below the best year before',
});
const shared6 = listWbGrowthHistory.of(33.6, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 14 years in all below the best year before',
});
const shared7 = listWbGrowthHistory.of(28, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 7 years in all below the best year before',
});
const shared8 = listWbGrowthHistory.of(15.4, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 9 years in all below the best year before',
});
const shared9 = listWbGrowthHistory.of(15, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 5 years in all below the best year before',
});
const shared10 = listWbGrowthHistory.of(30, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 10 years in all below the best year before',
});
const shared11 = listWbGrowthHistory.of(32, 2025, {
  at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 8 years in all below the best year before',
});

export const slumpsLast = {
  USA: shared,
  AFG: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2001 to 2024: 2 slumps, 6 years in all below the best year before, the last one not over',
  }),
  AGO: listWbGrowthHistory.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  ALB: listWbGrowthHistory.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 14 years in all below the best year before',
  }),
  ARE: listWbGrowthHistory.of(33.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 14 years in all below the best year before',
  }),
  ARG: listWbGrowthHistory.of(27.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 14 slumps, 32 years in all below the best year before',
  }),
  ARM: listWbGrowthHistory.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  AUS: shared2,
  AUT: listWbGrowthHistory.of(18.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 11 years in all below the best year before, the last one not over',
  }),
  AZE: shared3,
  BDI: listWbGrowthHistory.of(40.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 27 years in all below the best year before',
  }),
  BEL: shared4,
  BEN: shared,
  BFA: listWbGrowthHistory.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 4 years in all below the best year before',
  }),
  BGD: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  BGR: listWbGrowthHistory.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 22 years in all below the best year before',
  }),
  BHR: listWbGrowthHistory.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 4 slumps, 10 years in all below the best year before',
  }),
  BHS: listWbGrowthHistory.of(49.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 29 years in all below the best year before',
  }),
  BIH: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  BLR: shared3,
  BLZ: listWbGrowthHistory.of(26, 2025),
  BOL: listWbGrowthHistory.of(64, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 16 years in all below the best year before, the last one not over',
  }),
  BRA: listWbGrowthHistory.of(38.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 16 years in all below the best year before',
  }),
  BRB: listWbGrowthHistory.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 36 years in all below the best year before, the last one not over',
  }),
  BRN: listWbGrowthHistory.of(282, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1975 to 2025: 2 slumps, 47 years in all below the best year before, the last one not over',
  }),
  BTN: listWbGrowthHistory.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 5 years in all below the best year before',
  }),
  BWA: listWbGrowthHistory.of(16.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 7 years in all below the best year before, the last one not over',
  }),
  CAN: shared5,
  CHE: listWbGrowthHistory.of(19.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 8 years in all below the best year before',
  }),
  CHL: shared6,
  CHN: shared7,
  CIV: listWbGrowthHistory.of(75, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 25 years in all below the best year before',
  }),
  CMR: listWbGrowthHistory.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 20 years in all below the best year before',
  }),
  COD: listWbGrowthHistory.of(80, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 40 years in all below the best year before',
  }),
  COG: listWbGrowthHistory.of(38.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 29 years in all below the best year before, the last one not over',
  }),
  COL: listWbGrowthHistory.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 3 years in all below the best year before',
  }),
  COM: listWbGrowthHistory.of(13.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 7 slumps, 8 years in all below the best year before',
  }),
  CPV: listWbGrowthHistory.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 2 slumps, 4 years in all below the best year before',
  }),
  CRI: listWbGrowthHistory.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 5 years in all below the best year before',
  }),
  CUB: listWbGrowthHistory.of(69, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2024: 4 slumps, 23 years in all below the best year before, the last one not over',
  }),
  CYP: listWbGrowthHistory.of(28, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1976 to 2025: 3 slumps, 7 years in all below the best year before',
  }),
  CZE: listWbGrowthHistory.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 14 years in all below the best year before',
  }),
  DEU: listWbGrowthHistory.of(19.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 13 years in all below the best year before, the last one not over',
  }),
  DJI: listWbGrowthHistoryFillMedian.of(30, 2025),
  DNK: listWbGrowthHistory.of(31.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 13 years in all below the best year before',
  }),
  DOM: listWbGrowthHistory.of(16, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 8 years in all below the best year before',
  }),
  DZA: listWbGrowthHistory.of(22.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 13 years in all below the best year before',
  }),
  ECU: shared8,
  EGY: listWbGrowthHistory.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 1 years in all below the best year before',
  }),
  ESP: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 12 years in all below the best year before',
  }),
  EST: listWbGrowthHistory.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 22 years in all below the best year before, the last one not over',
  }),
  ETH: listWbGrowthHistory.of(22, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 6 slumps, 11 years in all below the best year before',
  }),
  FIN: listWbGrowthHistory.of(48, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 16 years in all below the best year before',
  }),
  FJI: listWbGrowthHistory.of(22.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 19 years in all below the best year before',
  }),
  FRA: shared5,
  GAB: listWbGrowthHistory.of(132, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 33 years in all below the best year before',
  }),
  GBR: shared6,
  GEO: listWbGrowthHistory.of(444, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 37 years in all below the best year before',
  }),
  GHA: listWbGrowthHistory.of(68, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 17 years in all below the best year before',
  }),
  GIN: listWbGrowthHistory.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 2 slumps, 2 years in all below the best year before',
  }),
  GMB: listWbGrowthHistory.of(18.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 7 slumps, 11 years in all below the best year before',
  }),
  GNB: listWbGrowthHistory.of(21, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 14 years in all below the best year before',
  }),
  GRC: listWbGrowthHistory.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 25 years in all below the best year before, the last one not over',
  }),
  GTM: listWbGrowthHistory.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 7 years in all below the best year before',
  }),
  GUM: listWbGrowthHistory.of(32, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 3 slumps, 8 years in all below the best year before, the last one not over',
  }),
  GUY: listWbGrowthHistory.of(46.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 27 years in all below the best year before',
  }),
  HKG: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 3 slumps, 9 years in all below the best year before',
  }),
  HND: shared9,
  HRV: listWbGrowthHistory.of(92, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 23 years in all below the best year before',
  }),
  HTI: listWbGrowthHistory.of(103, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 43 years in all below the best year before, the last one not over',
  }),
  HUN: listWbGrowthHistory.of(42, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 21 years in all below the best year before',
  }),
  IDN: shared7,
  IND: shared9,
  IRL: listWbGrowthHistory.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 9 years in all below the best year before',
  }),
  IRN: listWbGrowthHistory.of(79.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 33 years in all below the best year before, the last one not over',
  }),
  IRQ: listWbGrowthHistory.of(51.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 30 years in all below the best year before, the last one not over',
  }),
  ISL: listWbGrowthHistory.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 18 years in all below the best year before',
  }),
  ISR: shared2,
  ITA: listWbGrowthHistory.of(64, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 16 years in all below the best year before',
  }),
  JAM: listWbGrowthHistory.of(88.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 5 slumps, 37 years in all below the best year before, the last one not over',
  }),
  JOR: listWbGrowthHistory.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1977 to 2025: 4 slumps, 6 years in all below the best year before',
  }),
  JPN: listWbGrowthHistory.of(26, 2025),
  KAZ: listWbGrowthHistory.of(84, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 14 years in all below the best year before',
  }),
  KEN: shared9,
  KGZ: listWbGrowthHistory.of(66, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1987 to 2025: 4 slumps, 22 years in all below the best year before',
  }),
  KHM: listWbGrowthHistory.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1976 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  KOR: shared2,
  KWT: listWbGrowthHistory.of(93.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 39 years in all below the best year before, the last one not over',
  }),
  LAO: listWbGrowthHistory.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1985 to 2025: 1 slump, 2 years in all below the best year before',
  }),
  LBN: listWbGrowthHistory.of(44, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1989 to 2025: 3 slumps, 11 years in all below the best year before, the last one not over',
  }),
  LBR: listWbGrowthHistory.of(192, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 48 years in all below the best year before, the last one not over',
  }),
  LBY: listWbGrowthHistory.of(123, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 41 years in all below the best year before, the last one not over',
  }),
  LCA: listWbGrowthHistory.of(22.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 8 slumps, 15 years in all below the best year before, the last one not over',
  }),
  LKA: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 3 slumps, 9 years in all below the best year before, the last one not over',
  }),
  LSO: listWbGrowthHistory.of(27.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 16 years in all below the best year before',
  }),
  LTU: listWbGrowthHistory.of(114, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 19 years in all below the best year before',
  }),
  LUX: listWbGrowthHistory.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 12 years in all below the best year before, the last one not over',
  }),
  LVA: listWbGrowthHistory.of(81, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 27 years in all below the best year before',
  }),
  MAC: listWbGrowthHistory.of(102, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1983 to 2025: 2 slumps, 17 years in all below the best year before, the last one not over',
  }),
  MAR: listWbGrowthHistory.of(14, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1967 to 2025: 6 slumps, 7 years in all below the best year before',
  }),
  MDA: listWbGrowthHistory.of(420, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 1 slump, 35 years in all below the best year before, the last one not over',
  }),
  MDG: listWbGrowthHistory.of(43.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 29 years in all below the best year before',
  }),
  MDV: listWbGrowthHistory.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 9 years in all below the best year before',
  }),
  MEX: listWbGrowthHistory.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 15 years in all below the best year before',
  }),
  MKD: listWbGrowthHistory.of(51, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 17 years in all below the best year before',
  }),
  MLI: listWbGrowthHistory.of(25.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1968 to 2025: 8 slumps, 17 years in all below the best year before',
  }),
  MLT: listWbGrowthHistory.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 4 slumps, 4 years in all below the best year before',
  }),
  MMR: listWbGrowthHistory.of(40.8, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 17 years in all below the best year before, the last one not over',
  }),
  MNE: listWbGrowthHistory.of(44, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1998 to 2025: 3 slumps, 11 years in all below the best year before',
  }),
  MNG: listWbGrowthHistory.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1982 to 2025: 3 slumps, 15 years in all below the best year before',
  }),
  MOZ: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 12 years in all below the best year before, the last one not over',
  }),
  MRT: listWbGrowthHistory.of(21, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 12 slumps, 21 years in all below the best year before',
  }),
  MUS: listWbGrowthHistory.of(52, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 13 years in all below the best year before',
  }),
  MWI: shared8,
  MYS: shared5,
  NAM: listWbGrowthHistory.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 10 years in all below the best year before',
  }),
  NCL: listWbGrowthHistory.of(40, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 6 slumps, 20 years in all below the best year before, the last one not over',
  }),
  NER: listWbGrowthHistory.of(62.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 26 years in all below the best year before',
  }),
  NGA: listWbGrowthHistory.of(42.9, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 25 years in all below the best year before',
  }),
  NIC: listWbGrowthHistory.of(96, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 32 years in all below the best year before',
  }),
  NLD: shared10,
  NOR: listWbGrowthHistory.of(16, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 4 years in all below the best year before',
  }),
  NPL: listWbGrowthHistory.of(13.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 8 years in all below the best year before',
  }),
  NZL: listWbGrowthHistory.of(32.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 19 years in all below the best year before, the last one not over',
  }),
  OMN: listWbGrowthHistory.of(20.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 12 years in all below the best year before',
  }),
  PAK: listWbGrowthHistory.of(12, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 2 slumps, 2 years in all below the best year before',
  }),
  PAN: shared11,
  PER: listWbGrowthHistory.of(32, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 16 years in all below the best year before',
  }),
  PHL: shared10,
  PNG: listWbGrowthHistory.of(29.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 22 years in all below the best year before',
  }),
  POL: listWbGrowthHistory.of(24, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 2 slumps, 4 years in all below the best year before',
  }),
  PRI: listWbGrowthHistory.of(78, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 26 years in all below the best year before, the last one not over',
  }),
  PRT: listWbGrowthHistory.of(34, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 17 years in all below the best year before',
  }),
  PRY: listWbGrowthHistory.of(26, 2025),
  PSE: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1995 to 2025: 4 slumps, 12 years in all below the best year before, the last one not over',
  }),
  PYF: listWbGrowthHistory.of(38.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 10 slumps, 32 years in all below the best year before',
  }),
  QAT: listWbGrowthHistory.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 15 years in all below the best year before',
  }),
  ROU: listWbGrowthHistory.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  RUS: listWbGrowthHistory.of(55.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1990 to 2025: 5 slumps, 23 years in all below the best year before',
  }),
  RWA: listWbGrowthHistory.of(33, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 22 years in all below the best year before',
  }),
  SAU: listWbGrowthHistory.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 24 years in all below the best year before',
  }),
  SDN: listWbGrowthHistory.of(42.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 9 slumps, 32 years in all below the best year before, the last one not over',
  }),
  SEN: listWbGrowthHistory.of(15.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 13 years in all below the best year before',
  }),
  SGP: shared4,
  SLB: listWbGrowthHistory.of(43.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 5 slumps, 18 years in all below the best year before',
  }),
  SLE: listWbGrowthHistory.of(54, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 27 years in all below the best year before',
  }),
  SLV: listWbGrowthHistory.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1966 to 2025: 3 slumps, 19 years in all below the best year before',
  }),
  SOM: listWbGrowthHistory.of(25.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 21 years in all below the best year before',
  }),
  SRB: listWbGrowthHistory.of(40, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1996 to 2025: 3 slumps, 10 years in all below the best year before',
  }),
  STP: listWbGrowthHistory.of(252, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 1 slump, 21 years in all below the best year before',
  }),
  SUR: listWbGrowthHistory.of(144, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 36 years in all below the best year before, the last one not over',
  }),
  SVK: listWbGrowthHistory.of(27, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 9 years in all below the best year before',
  }),
  SVN: listWbGrowthHistory.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 3 slumps, 15 years in all below the best year before',
  }),
  SWE: listWbGrowthHistory.of(20, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 10 years in all below the best year before',
  }),
  SWZ: listWbGrowthHistory.of(18, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 2 slumps, 3 years in all below the best year before',
  }),
  TCD: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 11 slumps, 33 years in all below the best year before',
  }),
  TGO: listWbGrowthHistory.of(34.3, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 20 years in all below the best year before',
  }),
  THA: shared11,
  TJK: listWbGrowthHistory.of(156, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1986 to 2025: 2 slumps, 26 years in all below the best year before',
  }),
  TKM: listWbGrowthHistory.of(90, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 2 slumps, 15 years in all below the best year before',
  }),
  TLS: listWbGrowthHistory.of(45, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2025: 4 slumps, 15 years in all below the best year before, the last one not over',
  }),
  TON: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1982 to 2025: 5 slumps, 15 years in all below the best year before',
  }),
  TTO: listWbGrowthHistory.of(112, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 3 slumps, 28 years in all below the best year before, the last one not over',
  }),
  TUN: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1962 to 2025: 6 slumps, 18 years in all below the best year before',
  }),
  TUR: listWbGrowthHistory.of(14.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 6 years in all below the best year before',
  }),
  TWN: listWbGrowthHistoryFillMedian.of(38.4, 2025, {
    at: 'Median of 15 countries: Asia and the Pacific, High income',
  }),
  TZA: listWbGrowthHistory.of(240, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 1 slump, 20 years in all below the best year before',
  }),
  UGA: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1983 to 2025: 1 slump, 3 years in all below the best year before',
  }),
  UKR: listWbGrowthHistory.of(432, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 1 slump, 36 years in all below the best year before, the last one not over',
  }),
  URY: listWbGrowthHistory.of(44.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 7 slumps, 26 years in all below the best year before',
  }),
  UZB: listWbGrowthHistory.of(120, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1988 to 2025: 1 slump, 10 years in all below the best year before',
  }),
  VCT: listWbGrowthHistory.of(50.4, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 5 slumps, 21 years in all below the best year before',
  }),
  VEN: listWbGrowthHistory.of(46.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 31 years in all below the best year before, the last one not over',
  }),
  VNM: listWbGrowthHistoryFillMedian.of(36, 2025, {
    at: 'Median of 15 countries: Asia and the Pacific, Upper-middle income',
  }),
  VUT: listWbGrowthHistory.of(45, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1980 to 2025: 4 slumps, 15 years in all below the best year before',
  }),
  WSM: listWbGrowthHistory.of(58, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 6 slumps, 29 years in all below the best year before',
  }),
  YEM: listWbGrowthHistory.of(96, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1991 to 2018: 1 slump, 8 years in all below the best year before, the last one not over',
  }),
  ZAF: listWbGrowthHistory.of(26, 2025),
  ZMB: listWbGrowthHistory.of(25, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 12 slumps, 25 years in all below the best year before',
  }),
  ZWE: listWbGrowthHistory.of(62, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 6 slumps, 31 years in all below the best year before',
  }),
  ABW: listWbGrowthHistory.of(39, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1987 to 2025: 4 slumps, 13 years in all below the best year before',
  }),
  AND: listWbGrowthHistory.of(72, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 18 years in all below the best year before',
  }),
  ASM: listWbGrowthHistory.of(216, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 1 slump, 18 years in all below the best year before, the last one not over',
  }),
  ATG: listWbGrowthHistory.of(60, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 4 slumps, 20 years in all below the best year before',
  }),
  BMU: listWbGrowthHistory.of(81, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 4 slumps, 27 years in all below the best year before, the last one not over',
  }),
  CAF: listWbGrowthHistory.of(39.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 10 slumps, 33 years in all below the best year before, the last one not over',
  }),
  CUW: listWbGrowthHistory.of(76, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2001 to 2025: 3 slumps, 19 years in all below the best year before, the last one not over',
  }),
  DMA: listWbGrowthHistory.of(45.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 5 slumps, 19 years in all below the best year before',
  }),
  FSM: listWbGrowthHistory.of(40.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 27 years in all below the best year before',
  }),
  GNQ: listWbGrowthHistory.of(57, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1981 to 2025: 4 slumps, 19 years in all below the best year before, the last one not over',
  }),
  GRD: listWbGrowthHistory.of(25.7, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 7 slumps, 15 years in all below the best year before',
  }),
  GRL: listWbGrowthHistory.of(36, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2023: 6 slumps, 18 years in all below the best year before',
  }),
  IMN: listWbGrowthHistory.of(30, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1985 to 2023: 2 slumps, 5 years in all below the best year before, the last one not over',
  }),
  KIR: listWbGrowthHistory.of(160, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 3 slumps, 40 years in all below the best year before',
  }),
  KNA: listWbGrowthHistory.of(33.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1978 to 2025: 5 slumps, 14 years in all below the best year before, the last one not over',
  }),
  LIE: listWbGrowthHistory.of(28, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2009: 3 slumps, 7 years in all below the best year before, the last one not over',
  }),
  MCO: listWbGrowthHistory.of(19.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 8 years in all below the best year before',
  }),
  MHL: listWbGrowthHistory.of(69.6, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 5 slumps, 29 years in all below the best year before, the last one not over',
  }),
  MNP: listWbGrowthHistory.of(228, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 1 slump, 19 years in all below the best year before, the last one not over',
  }),
  NRU: listWbGrowthHistory.of(600, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 1 slump, 50 years in all below the best year before, the last one not over',
  }),
  PLW: listWbGrowthHistory.of(53.1, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 7 slumps, 31 years in all below the best year before, the last one not over',
  }),
  SMR: listWbGrowthHistory.of(192, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1998 to 2023: 1 slump, 16 years in all below the best year before, the last one not over',
  }),
  SYC: listWbGrowthHistory.of(31.5, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2025: 8 slumps, 21 years in all below the best year before',
  }),
  SYR: listWbGrowthHistory.of(31.2, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1961 to 2022: 10 slumps, 26 years in all below the best year before, the last one not over',
  }),
  TUV: listWbGrowthHistory.of(51, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 1971 to 2025: 8 slumps, 34 years in all below the best year before, the last one not over',
  }),
  VIR: listWbGrowthHistory.of(90, 2025, {
    at: 'NY.GDP.MKTP.KD.ZG, 2003 to 2022: 2 slumps, 15 years in all below the best year before, the last one not over',
  }),
} satisfies ByCountry;
