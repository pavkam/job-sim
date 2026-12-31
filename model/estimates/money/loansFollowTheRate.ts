/** How many points the rate on loans moves within a year for each point that the central bank moves its own. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.imfMfsIrLoans,
  'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to {year}-M09',
  {
    error: noneKnown,
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.95",
    method: method.loanRateFollows,
  },
);

export const loansFollowTheRate = {
  AGO: list.of(0.362, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 142 pairs of months, correlation 0.27",
  }),
  ALB: list.of(0.393, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M09',
    note: "Against the central bank's rate, 129 pairs of months, correlation 0.27",
  }),
  ARG: list.of(0.96, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M06',
    note: "Against the central bank's rate, 126 pairs of months, correlation 0.96",
  }),
  ARM: list.of(0.165, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.23",
  }),
  AUS: list.of(0.705, 2019, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2019-M11',
    note: "Against the central bank's rate, 59 pairs of months, correlation 0.92",
  }),
  AZE: list.of(0, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 142 pairs of months, correlation -0.26. Loans moved the other way (-0.10), so we take 0",
  }),
  BLR: list.of(0.582, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.84",
  }),
  BOL: list.of(0.298, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2026-M11',
    note: 'Against its discount rate, 143 pairs of months, correlation 0.57',
  }),
  BRA: list.of(1.637, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.83",
  }),
  BRB: list.of(0, 2023, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2023-M02',
    note: 'Against its discount rate, 98 pairs of months, correlation 0.00',
  }),
  BWA: list.of(0.363, 2025, {
    note: 'Against its discount rate, 129 pairs of months, correlation 0.36',
  }),
  CHE: list.of(0.095, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.70",
  }),
  CHL: list.of(1.753, 2018, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2018-M12',
    note: "Against the central bank's rate, 48 pairs of months, correlation 0.78",
  }),
  COD: list.of(0.022, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M06',
    note: "Against the central bank's rate, 138 pairs of months, correlation 0.09",
  }),
  COL: list.of(1.115, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
  }),
  COM: list.of(0.476, 2022, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2022-M12',
    note: 'Against its discount rate, 96 pairs of months, correlation 0.18',
  }),
  CPV: list.of(0.206, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.24",
  }),
  CRI: list.of(0.567, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M11',
    note: "Against the central bank's rate, 143 pairs of months, correlation 0.74",
  }),
  CZE: list.of(0.171, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M01',
    note: "Against the central bank's rate, 133 pairs of months, correlation 0.78",
  }),
  DOM: list.of(0.703, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M10',
    note: "Against the central bank's rate, 130 pairs of months, correlation 0.59",
  }),
  EGY: list.of(0.808, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M11 to 2025-M08',
    note: "Against the central bank's rate, 109 pairs of months, correlation 0.95",
  }),
  GEO: list.of(0.549, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M08',
    note: "Against the central bank's rate, 138 pairs of months, correlation 0.60",
  }),
  GMB: list.of(0.41, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 105 pairs of months, correlation 0.35",
  }),
  GTM: list.of(0.052, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M11',
    note: "Against the central bank's rate, 143 pairs of months, correlation 0.16",
  }),
  HKG: list.of(0.156, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.76",
  }),
  HND: list.of(0.756, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.63",
  }),
  HUN: list.of(1.102, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M12',
    note: "Against the central bank's rate, 132 pairs of months, correlation 0.97",
  }),
  IDN: list.of(0.306, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 142 pairs of months, correlation 0.66",
  }),
  ISL: list.of(0.824, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
  }),
  ISR: list.of(0.947, 2022, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2022-M03',
    note: "Against the central bank's rate, 87 pairs of months, correlation 0.89",
  }),
  JAM: list.of(0.224, 2022, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2022-M12',
    note: "Against the central bank's rate, 82 pairs of months, correlation 0.42",
  }),
  JOR: list.of(0.443, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.86",
  }),
  KEN: list.of(0.643, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M09',
    note: "Against the central bank's rate, 129 pairs of months, correlation 0.64",
  }),
  KGZ: list.of(0.307, 2024, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2024-M11',
    note: "Against the central bank's rate, 119 pairs of months, correlation 0.35",
  }),
  KOR: list.of(0.821, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
  }),
  KWT: list.of(0.521, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.92',
  }),
  LCA: list.of(0.122, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.55',
  }),
  LKA: list.of(0.515, 2020, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2020-M05',
    note: 'Against its discount rate, 65 pairs of months, correlation 0.22',
  }),
  LSO: list.of(0.828, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2025-M05',
    note: 'Against its discount rate, 123 pairs of months, correlation 0.90',
  }),
  MDA: list.of(0.3, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 140 pairs of months, correlation 0.82",
  }),
  MDV: list.of(0.073, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: 'Against its discount rate, 142 pairs of months, correlation 0.10',
  }),
  MEX: list.of(0.959, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.99",
  }),
  MKD: list.of(0.275, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: 'Against its discount rate, 142 pairs of months, correlation 0.75',
  }),
  MMR: list.of(0.495, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2021-M05',
    note: 'Against its discount rate, 77 pairs of months, correlation 0.98',
  }),
  MNG: list.of(0.154, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.42",
  }),
  MUS: list.of(0.923, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 142 pairs of months, correlation 0.94",
  }),
  MWI: list.of(1.055, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2015-M01 to 2026-M09',
    note: 'Against its discount rate, 129 pairs of months, correlation 0.84',
  }),
  NGA: list.of(0.396, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M04',
    note: "Against the central bank's rate, 136 pairs of months, correlation 0.70",
  }),
  NOR: list.of(0.859, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.96",
  }),
  PAK: list.of(0.689, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2021-M12',
    note: 'Against its discount rate, 84 pairs of months, correlation 0.92',
  }),
  PER: list.of(0.522, 2023, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2023-M04',
    note: "Against the central bank's rate, 100 pairs of months, correlation 0.68",
  }),
  PHL: list.of(0.504, 2019, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2019-M12',
    note: "Against the central bank's rate, 60 pairs of months, correlation 0.72",
  }),
  PNG: list.of(0.216, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M03',
    note: "Against the central bank's rate, 119 pairs of months, correlation 0.35",
  }),
  PRY: list.of(0.668, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2021-M11',
    note: "Against the central bank's rate, 83 pairs of months, correlation 0.62",
  }),
  QAT: list.of(0.698, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: "Against the central bank's rate, 142 pairs of months, correlation 0.87",
  }),
  ROU: list.of(0.794, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M03',
    note: "Against the central bank's rate, 135 pairs of months, correlation 0.91",
  }),
  RUS: list.of(0.772, 2024, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2024-M05',
    note: "Against the central bank's rate, 113 pairs of months, correlation 0.94",
  }),
  RWA: list.of(0.035, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2025-M08',
    note: 'Against its discount rate, 128 pairs of months, correlation 0.07',
  }),
  SLE: list.of(0.118, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M04',
    note: "Against the central bank's rate, 136 pairs of months, correlation 0.26",
  }),
  STP: list.of(0.074, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M07',
    note: "Against the central bank's rate, 98 pairs of months, correlation 0.05",
  }),
  SWZ: list.of(0.999, 2025, {
    note: 'Against its discount rate, 129 pairs of months, correlation 1.00',
  }),
  THA: list.of(0.618, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 0.75",
  }),
  TJK: list.of(0.625, 2020, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2020-M06',
    note: "Against the central bank's rate, 66 pairs of months, correlation 0.40",
  }),
  TTO: list.of(1.392, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M09',
    note: "Against the central bank's rate, 141 pairs of months, correlation 0.62",
  }),
  TZA: list.of(0, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2021-M02',
    note: 'Against its discount rate, 74 pairs of months, correlation -0.54. Loans moved the other way (-0.19), so we take 0',
  }),
  URY: list.of(0.245, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2026-M10',
    note: 'Against its discount rate, 142 pairs of months, correlation 0.44',
  }),
  USA: list.of(0.982, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2021-M08',
    note: "Against the central bank's rate, 80 pairs of months, correlation 0.99",
  }),
  UZB: list.of(0.926, 2025, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2025-M08',
    note: "Against the central bank's rate, 128 pairs of months, correlation 0.68",
  }),
  VCT: list.of(0.095, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.44',
  }),
  VUT: list.of(0.054, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.09',
  }),
  ZAF: list.of(1, 2026, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against MFS166_RT_PT_A_PT, monthly, 2014-M01 to 2026-M05',
    note: "Against the central bank's rate, 137 pairs of months, correlation 1.00",
  }),
  ZMB: list.of(0.373, 2021, {
    at: 'IMF MFS_IR, MFS162_RT_PT_A_PT against DISR_RT_PT_A_PT, monthly, 2014-M01 to 2021-M06',
    note: 'Against its discount rate, 78 pairs of months, correlation 0.74',
  }),
  AIA: list.of(0.115, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.07',
  }),
  ATG: list.of(0.184, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.60',
  }),
  DMA: list.of(0.167, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.53',
  }),
  GRD: list.of(0.159, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.55',
  }),
  KNA: list.of(0.206, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.71',
  }),
  MSR: list.of(0.071, 2026, {
    note: 'Against its discount rate, 141 pairs of months, correlation 0.34',
  }),
} satisfies ByCountry;
