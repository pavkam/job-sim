/** Of those who retire after losing a job, the mean years until the usual pension age, from the age of the workers. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'years',
  from.cpsDws2026,
  'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15715, {year}; pension age 64.4',
  { error: noneKnown, note: note.earlyExitRetireYears3, method: method.earlyExitYears },
);

const highIncome = asEstimated(
  middle('early_exit_retire_years', 'years', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.earlyExitRetireYears)),
  ),
);

export const retireEarlyYears = {
  AFG: list.of(2.75, 2021),
  AGO: list.of(2.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13951, 2025; pension age 64.4',
  }),
  ALB: list.of(0.54, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:480, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ARE: list.of(5.71, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:716, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  ARG: list.of(1.53, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:150, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  ARM: list.of(0.47, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:173, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  AUS: list.of(3.55, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:518, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  AUT: list.of(2.42, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:103, 2025; pension age 62.8',
    note: 'Mean years from leaving until the usual pension age of 62.8 (OECD); those 65 or older at the layoff count with none',
  }),
  AZE: list.of(2.16, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:125, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BDI: list.of(1.97, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7040, 2020; pension age 64.4',
  }),
  BEL: list.of(3.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2257, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  BEN: list.of(2.19, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:426, 2022; pension age 64.4',
  }),
  BFA: list.of(2.19, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:904, 2025; pension age 64.4',
  }),
  BGD: list.of(2.37, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:673, 2024; pension age 64.4',
  }),
  BGR: list.of(2.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2258, 2025; pension age 63.4',
    note: 'Mean years from leaving until the usual pension age of 63.4 (OECD); those 65 or older at the layoff count with none',
  }),
  BHR: highIncome,
  BHS: list.of(2.66, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BIH: list.of(1.06, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:493, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BLR: list.of(1.4, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13362, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BLZ: list.of(0.89, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:934, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BOL: list.of(1.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:74, 2025; pension age 64.4',
  }),
  BRA: list.of(2.21, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  BRB: list.of(2.67, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:338, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BRN: list.of(4.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8230, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BTN: list.of(2.05, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:625, 2025; pension age 64.4',
  }),
  BWA: list.of(0.87, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15710, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  CAN: list.of(2.56, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:147, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CHE: list.of(2.68, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:253, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  CHL: list.of(2.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:460, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CHN: highIncome,
  CIV: list.of(2.52, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16197, 2022; pension age 64.4',
  }),
  CMR: list.of(2.03, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:7419, 2021; pension age 64.4',
  }),
  COD: list.of(2.18, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7091, 2020; pension age 64.4',
  }),
  COG: highIncome,
  COL: list.of(0.79, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:358, 2025; pension age 59.5',
    note: 'Mean years from leaving until the usual pension age of 59.5 (OECD); those 65 or older at the layoff count with none',
  }),
  COM: list.of(1.85, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14125, 2021; pension age 64.4',
  }),
  CPV: list.of(1.71, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7395, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  CRI: list.of(2.15, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12883, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  CUB: highIncome,
  CYP: list.of(3.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:36, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CZE: list.of(2.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:149, 2025; pension age 64.2',
    note: 'Mean years from leaving until the usual pension age of 64.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DEU: list.of(3.72, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025; pension age 66.2',
    note: 'Mean years from leaving until the usual pension age of 66.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DJI: list.of(3.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16955, 2025; pension age 64.4',
  }),
  DNK: list.of(3.77, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2487, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  DOM: list.of(0.71, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13413, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  DZA: list.of(2.22, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:269, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ECU: list.of(0.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  EGY: list.of(3.67, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:582, 2025; pension age 64.4',
  }),
  ESP: list.of(4.07, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2244, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  EST: list.of(2.24, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:42, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  ETH: list.of(1.87, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1126, 2021; pension age 64.4',
  }),
  FIN: list.of(2.9, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2486, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  FJI: list.of(1.13, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1135, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  FRA: list.of(3.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:148, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  GAB: list.of(1.22, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:583, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GBR: list.of(3.36, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:666, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GEO: list.of(0.33, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13950, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GHA: list.of(1.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1163, 2025; pension age 64.4',
  }),
  GIN: list.of(1.92, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15631, 2019; pension age 64.4',
  }),
  GMB: list.of(2.76, 2026, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7014, 2026; pension age 64.4',
  }),
  GNB: list.of(2.08, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15952, 2022; pension age 64.4',
  }),
  GRC: list.of(1.85, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:317, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GTM: list.of(0.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:660, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GUM: highIncome,
  GUY: list.of(3.17, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1214, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  HKG: list.of(2.47, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:231, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  HND: list.of(1.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:504, 2025; pension age 64.4',
  }),
  HRV: list.of(3.49, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2251, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  HTI: highIncome,
  HUN: list.of(2.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:656, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  IDN: list.of(0.51, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:510, 2024; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IND: list.of(0.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRL: list.of(3.44, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:772, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRN: list.of(1.67, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:675, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  IRQ: list.of(2.09, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16073, 2021; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ISL: list.of(3.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2255, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  ISR: highIncome,
  ITA: list.of(3.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2238, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  JAM: list.of(0.74, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:65, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  JOR: list.of(2.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:682, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  JPN: list.of(1.61, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:259, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  KAZ: list.of(2.04, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:632, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  KEN: list.of(1.63, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:3465, 2021; pension age 64.4',
  }),
  KGZ: list.of(3.15, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:496, 2023; pension age 64.4',
  }),
  KHM: list.of(1.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1321, 2025; pension age 64.4',
  }),
  KOR: list.of(0.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:222, 2025; pension age 63.0',
    note: 'Mean years from leaving until the usual pension age of 63.0 (OECD); those 65 or older at the layoff count with none',
  }),
  KWT: highIncome,
  LAO: list.of(2.51, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:6651, 2022; pension age 64.4',
  }),
  LBN: list.of(2.32, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14074, 2019; pension age 64.4',
  }),
  LBR: list.of(2.05, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16, 2017; pension age 64.4',
  }),
  LBY: highIncome,
  LCA: list.of(0.68, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1352, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  LKA: list.of(0.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1359, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  LSO: list.of(1.58, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13, 2024; pension age 64.4',
  }),
  LTU: list.of(2.5, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2245, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  LUX: list.of(2.82, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2261, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  LVA: list.of(2.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2246, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  MAC: list.of(3.83, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:241, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  MAR: highIncome,
  MDA: list.of(0.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:571, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MDG: list.of(2.47, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:220, 2022; pension age 64.4',
  }),
  MDV: list.of(2.17, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17293, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MEX: list.of(2.4, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:463, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  MKD: list.of(1.44, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:501, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MLI: list.of(2.54, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:219, 2024; pension age 64.4',
  }),
  MLT: list.of(3.14, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:341, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  MMR: list.of(3.31, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7009, 2020; pension age 64.4',
  }),
  MNE: list.of(1.01, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14129, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MNG: list.of(1.86, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:702, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MOZ: list.of(1.72, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:8363, 2022; pension age 64.4',
  }),
  MRT: list.of(2.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17292, 2025; pension age 64.4',
  }),
  MUS: list.of(1.43, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:82, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MWI: list.of(1.66, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7392, 2020; pension age 64.4',
  }),
  MYS: highIncome,
  NAM: list.of(3.85, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1467, 2023; pension age 64.4',
  }),
  NCL: list.of(4.21, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15961, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  NER: list.of(1.87, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:13367, 2022; pension age 64.4',
  }),
  NGA: list.of(2.23, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8313, 2025; pension age 64.4',
  }),
  NIC: highIncome,
  NLD: list.of(3.96, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2236, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  NOR: list.of(3.75, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2250, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  NPL: list.of(3.12, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7344, 2022; pension age 64.4',
  }),
  NZL: list.of(2.14, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:117, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  OMN: highIncome,
  PAK: list.of(2.89, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:538, 2025; pension age 64.4',
  }),
  PAN: list.of(1.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:511, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PER: list.of(0.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16208, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PHL: list.of(0.86, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:629, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PNG: list.of(2.43, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:16221, 2022; pension age 64.4',
  }),
  POL: list.of(2.03, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:432, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  PRI: list.of(2.9, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1553, 2020; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PRT: list.of(3.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2252, 2025; pension age 65.3',
    note: 'Mean years from leaving until the usual pension age of 65.3 (OECD); those 65 or older at the layoff count with none',
  }),
  PRY: list.of(0.79, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:14043, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PSE: list.of(3.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:592, 2025; pension age 64.4',
  }),
  PYF: highIncome,
  QAT: list.of(4.72, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:696, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  ROU: list.of(3.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:436, 2025; pension age 63.6',
    note: 'Mean years from leaving until the usual pension age of 63.6 (OECD); those 65 or older at the layoff count with none',
  }),
  RUS: list.of(3.65, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:120, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  RWA: list.of(1.76, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1590, 2025; pension age 64.4',
  }),
  SAU: highIncome,
  SDN: list.of(1.68, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1603, 2022; pension age 64.4',
  }),
  SEN: list.of(2.57, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13368, 2025; pension age 64.4',
  }),
  SGP: list.of(1.73, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:5873, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  SLB: highIncome,
  SLE: list.of(2.17, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15953, 2018; pension age 64.4',
  }),
  SLV: list.of(0.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:461, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  SOM: list.of(2.77, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15656, 2019; pension age 64.4',
  }),
  SRB: list.of(0.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:467, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  STP: list.of(2.54, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16233, 2017; pension age 64.4',
  }),
  SUR: list.of(1.76, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15691, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  SVK: list.of(2.56, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:398, 2025; pension age 63.2',
    note: 'Mean years from leaving until the usual pension age of 63.2 (OECD); those 65 or older at the layoff count with none',
  }),
  SVN: list.of(2.29, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:446, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWE: list.of(3.22, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2519, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWZ: list.of(2.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1672, 2025; pension age 64.4',
  }),
  TCD: list.of(1.78, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15712, 2022; pension age 64.4',
  }),
  TGO: list.of(2, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16196, 2022; pension age 64.4',
  }),
  THA: list.of(0.82, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:741, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  TJK: list.of(4.43, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:498, 2016; pension age 64.4',
  }),
  TKM: highIncome,
  TLS: list.of(1.48, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:7002, 2022; pension age 64.4',
  }),
  TON: list.of(0.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16119, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  TTO: list.of(3.69, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:549, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  TUN: list.of(3.89, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:743, 2023; pension age 64.4',
  }),
  TUR: list.of(0.24, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:622, 2025; pension age 50.5',
    note: 'Mean years from leaving until the usual pension age of 50.5 (OECD); those 65 or older at the layoff count with none',
  }),
  TWN: list.of(3.22, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1733, 2020; pension age 64.4',
  }),
  TZA: list.of(1.92, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1743, 2025; pension age 64.4',
  }),
  UGA: list.of(1.93, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1745, 2024; pension age 64.4',
  }),
  UKR: list.of(2.08, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:475, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  URY: list.of(2.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:348, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  USA: list.of(3.05, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025; pension age 66.7',
    note: 'Mean years from leaving until the usual pension age of 66.7 (OECD); those 65 or older at the layoff count with none',
  }),
  UZB: list.of(7.02, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15965, 2020; pension age 64.4',
  }),
  VCT: highIncome,
  VEN: list.of(2.61, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:382, 2020; pension age 64.4',
  }),
  VNM: list.of(0.81, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1788, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  VUT: list.of(1.91, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16938, 2025; pension age 64.4',
  }),
  WSM: list.of(1.33, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1794, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  YEM: highIncome,
  ZAF: list.of(1.76, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:595, 2025; pension age 60.0',
    note: 'Mean years from leaving until the usual pension age of 60.0 (OECD); those 65 or older at the layoff count with none',
  }),
  ZMB: list.of(2.24, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2212, 2024; pension age 64.4',
  }),
  ZWE: list.of(1.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1823, 2025; pension age 64.4',
  }),
  ATG: list.of(3.09, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16714, 2023; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  COK: list.of(2.31, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15665, 2023; pension age 64.4',
  }),
  CUW: list.of(3.8, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12900, 2018; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  CYM: list.of(3.38, 2015, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:30, 2015; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  FLK: list.of(2.21, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1140, 2016; pension age 64.4',
  }),
  GNQ: list.of(0.54, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16937, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GRD: list.of(0.63, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1193, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  IMN: list.of(3, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1248, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  KIR: list.of(2.8, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15723, 2023; pension age 64.4',
  }),
  MCO: list.of(2.55, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1389, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  MHL: list.of(1.07, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1406, 2021; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MSR: list.of(2.23, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15746, 2020; pension age 64.4',
  }),
  NIU: list.of(1.79, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1497, 2022; pension age 64.4',
  }),
  NRU: list.of(2.66, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14049, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PLW: list.of(2.94, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14046, 2023; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  SYC: list.of(3.43, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2524, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  TUV: list.of(1.54, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1732, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  WLF: list.of(1.36, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:12841, 2023; pension age 64.4',
  }),
} satisfies ByCountry;
