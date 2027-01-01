/** Of those who leave work as disabled after losing a job, the mean years until the usual pension age. */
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
  'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15715, {year}; pension age 64.4',
  { error: noneKnown, note: note.earlyExitDisabledYears3, method: method.earlyExitYears },
);

const highIncome = asEstimated(
  middle('early_exit_disabled_years', 'years', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.earlyExitDisabledYears)),
  ),
);

export const leaveIllYears = {
  AFG: list.of(25.1, 2021),
  AGO: list.of(23.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13951, 2025; pension age 64.4',
  }),
  ALB: list.of(10.83, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:480, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  ARE: list.of(23.78, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:716, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  ARG: list.of(16.68, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:150, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  ARM: list.of(11.28, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:173, 2023; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  AUS: list.of(21.53, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:518, 2025; pension age 67.0',
    note: note.earlyExitDisabledYears6,
  }),
  AUT: list.of(15.8, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:103, 2025; pension age 62.8',
    note: 'Mean years from leaving until the usual pension age of 62.8 (OECD); those 65 or older at the layoff count with none',
  }),
  AZE: list.of(15.67, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:125, 2022; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  BDI: list.of(22.82, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7040, 2020; pension age 64.4',
  }),
  BEL: list.of(17.73, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2257, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  BEN: list.of(22.54, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:426, 2022; pension age 64.4',
  }),
  BFA: list.of(21.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:904, 2025; pension age 64.4',
  }),
  BGD: list.of(21.51, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:673, 2024; pension age 64.4',
  }),
  BGR: list.of(13.81, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2258, 2025; pension age 63.4',
    note: 'Mean years from leaving until the usual pension age of 63.4 (OECD); those 65 or older at the layoff count with none',
  }),
  BHR: highIncome,
  BHS: list.of(18.4, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  BIH: list.of(12.48, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:493, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  BLR: list.of(13.1, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13362, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  BLZ: list.of(16.33, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:934, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  BOL: list.of(19.78, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:74, 2025; pension age 64.4',
  }),
  BRA: list.of(18.83, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  BRB: list.of(16.44, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:338, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  BRN: list.of(21.13, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8230, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  BTN: list.of(19.44, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:625, 2025; pension age 64.4',
  }),
  BWA: list.of(15.44, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15710, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  CAN: list.of(18.93, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:147, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  CHE: list.of(17.1, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:253, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  CHL: list.of(17.75, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:460, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  CHN: highIncome,
  CIV: list.of(20.98, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16197, 2022; pension age 64.4',
  }),
  CMR: list.of(21.71, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:7419, 2021; pension age 64.4',
  }),
  COD: list.of(23.07, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7091, 2020; pension age 64.4',
  }),
  COG: highIncome,
  COL: list.of(14.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:358, 2025; pension age 59.5',
    note: 'Mean years from leaving until the usual pension age of 59.5 (OECD); those 65 or older at the layoff count with none',
  }),
  COM: list.of(19.24, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14125, 2021; pension age 64.4',
  }),
  CPV: list.of(17.12, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7395, 2017; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  CRI: list.of(17.81, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12883, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  CUB: highIncome,
  CYP: list.of(17.58, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:36, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  CZE: list.of(15.5, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:149, 2025; pension age 64.2',
    note: 'Mean years from leaving until the usual pension age of 64.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DEU: list.of(17.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025; pension age 66.2',
    note: 'Mean years from leaving until the usual pension age of 66.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DJI: list.of(20.96, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16955, 2025; pension age 64.4',
  }),
  DNK: list.of(19.71, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2487, 2025; pension age 67.0',
    note: note.earlyExitDisabledYears6,
  }),
  DOM: list.of(14.95, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13413, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  DZA: list.of(17.73, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:269, 2017; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  ECU: list.of(14.53, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  EGY: list.of(19.67, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:582, 2025; pension age 64.4',
  }),
  ESP: list.of(16.63, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2244, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  EST: list.of(16.26, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:42, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  ETH: list.of(24.44, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1126, 2021; pension age 64.4',
  }),
  FIN: list.of(17.29, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2486, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  FJI: list.of(14.76, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1135, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  FRA: list.of(16.72, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:148, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  GAB: list.of(14.18, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:583, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  GBR: list.of(19.06, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:666, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GEO: list.of(9.51, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13950, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  GHA: list.of(18.96, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1163, 2025; pension age 64.4',
  }),
  GIN: list.of(20.14, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15631, 2019; pension age 64.4',
  }),
  GMB: list.of(24.22, 2026, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7014, 2026; pension age 64.4',
  }),
  GNB: list.of(23.22, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15952, 2022; pension age 64.4',
  }),
  GRC: list.of(13.29, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:317, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GTM: list.of(18.77, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:660, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  GUM: highIncome,
  GUY: list.of(22.44, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1214, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  HKG: list.of(16.07, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:231, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  HND: list.of(20.15, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:504, 2025; pension age 64.4',
  }),
  HRV: list.of(16.89, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2251, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  HTI: highIncome,
  HUN: list.of(15.33, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:656, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  IDN: list.of(12.86, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:510, 2024; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IND: list.of(13.22, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRL: list.of(19.22, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:772, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRN: list.of(15.2, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:675, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  IRQ: list.of(17.86, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16073, 2021; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  ISL: list.of(21.04, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2255, 2025; pension age 67.0',
    note: note.earlyExitDisabledYears6,
  }),
  ISR: highIncome,
  ITA: list.of(14.67, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2238, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  JAM: list.of(14.46, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:65, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  JOR: list.of(18.63, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:682, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  JPN: list.of(15.23, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:259, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  KAZ: list.of(15.76, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:632, 2022; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  KEN: list.of(20.41, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:3465, 2021; pension age 64.4',
  }),
  KGZ: list.of(20.08, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:496, 2023; pension age 64.4',
  }),
  KHM: list.of(20.42, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1321, 2025; pension age 64.4',
  }),
  KOR: list.of(12.34, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:222, 2025; pension age 63.0',
    note: 'Mean years from leaving until the usual pension age of 63.0 (OECD); those 65 or older at the layoff count with none',
  }),
  KWT: highIncome,
  LAO: list.of(21.4, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:6651, 2022; pension age 64.4',
  }),
  LBN: list.of(20.05, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14074, 2019; pension age 64.4',
  }),
  LBR: list.of(21.93, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16, 2017; pension age 64.4',
  }),
  LBY: highIncome,
  LCA: list.of(11.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1352, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  LKA: list.of(12.1, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1359, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  LSO: list.of(19.45, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13, 2024; pension age 64.4',
  }),
  LTU: list.of(15.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2245, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  LUX: list.of(16.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2261, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  LVA: list.of(15.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2246, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  MAC: list.of(19.38, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:241, 2016; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  MAR: highIncome,
  MDA: list.of(10, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:571, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MDG: list.of(24.34, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:220, 2022; pension age 64.4',
  }),
  MDV: list.of(19.92, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17293, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MEX: list.of(19.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:463, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  MKD: list.of(12.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:501, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MLI: list.of(22.62, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:219, 2024; pension age 64.4',
  }),
  MLT: list.of(19.53, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:341, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  MMR: list.of(21.38, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7009, 2020; pension age 64.4',
  }),
  MNE: list.of(13.23, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14129, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MNG: list.of(15.4, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:702, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MOZ: list.of(23.7, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:8363, 2022; pension age 64.4',
  }),
  MRT: list.of(20.8, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17292, 2025; pension age 64.4',
  }),
  MUS: list.of(14.24, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:82, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MWI: list.of(24.84, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7392, 2020; pension age 64.4',
  }),
  MYS: highIncome,
  NAM: list.of(22.38, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1467, 2023; pension age 64.4',
  }),
  NCL: list.of(18.43, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15961, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  NER: list.of(22.86, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:13367, 2022; pension age 64.4',
  }),
  NGA: list.of(22.34, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8313, 2025; pension age 64.4',
  }),
  NIC: highIncome,
  NLD: list.of(20.4, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2236, 2025; pension age 67.0',
    note: note.earlyExitDisabledYears6,
  }),
  NOR: list.of(20.19, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2250, 2025; pension age 67.0',
    note: note.earlyExitDisabledYears6,
  }),
  NPL: list.of(22.27, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7344, 2022; pension age 64.4',
  }),
  NZL: list.of(18.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:117, 2025; pension age 65.0',
    note: note.earlyExitDisabledYears5,
  }),
  OMN: highIncome,
  PAK: list.of(22.76, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:538, 2025; pension age 64.4',
  }),
  PAN: list.of(17.05, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:511, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  PER: list.of(14.61, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16208, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  PHL: list.of(15.15, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:629, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  PNG: list.of(21.9, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:16221, 2022; pension age 64.4',
  }),
  POL: list.of(15.38, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:432, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  PRI: list.of(18.38, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1553, 2020; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  PRT: list.of(16.55, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2252, 2025; pension age 65.3',
    note: 'Mean years from leaving until the usual pension age of 65.3 (OECD); those 65 or older at the layoff count with none',
  }),
  PRY: list.of(16.1, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:14043, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  PSE: list.of(22.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:592, 2025; pension age 64.4',
  }),
  PYF: highIncome,
  QAT: list.of(23.8, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:696, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  ROU: list.of(15.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:436, 2025; pension age 63.6',
    note: 'Mean years from leaving until the usual pension age of 63.6 (OECD); those 65 or older at the layoff count with none',
  }),
  RUS: list.of(17.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:120, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  RWA: list.of(22.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1590, 2025; pension age 64.4',
  }),
  SAU: highIncome,
  SDN: list.of(20.73, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1603, 2022; pension age 64.4',
  }),
  SEN: list.of(22.95, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13368, 2025; pension age 64.4',
  }),
  SGP: list.of(15.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:5873, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  SLB: highIncome,
  SLE: list.of(22.45, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15953, 2018; pension age 64.4',
  }),
  SLV: list.of(14.91, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:461, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  SOM: list.of(21.88, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15656, 2019; pension age 64.4',
  }),
  SRB: list.of(11.25, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:467, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  STP: list.of(22.96, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16233, 2017; pension age 64.4',
  }),
  SUR: list.of(15.07, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15691, 2022; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  SVK: list.of(15.29, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:398, 2025; pension age 63.2',
    note: 'Mean years from leaving until the usual pension age of 63.2 (OECD); those 65 or older at the layoff count with none',
  }),
  SVN: list.of(14.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:446, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWE: list.of(18.22, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2519, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWZ: list.of(19.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1672, 2025; pension age 64.4',
  }),
  TCD: list.of(20.43, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15712, 2022; pension age 64.4',
  }),
  TGO: list.of(19.82, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16196, 2022; pension age 64.4',
  }),
  THA: list.of(12.58, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:741, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  TJK: list.of(21.15, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:498, 2016; pension age 64.4',
  }),
  TKM: highIncome,
  TLS: list.of(19.59, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:7002, 2022; pension age 64.4',
  }),
  TON: list.of(15.4, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16119, 2025; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  TTO: list.of(18.92, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:549, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  TUN: list.of(18.66, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:743, 2023; pension age 64.4',
  }),
  TUR: list.of(8.32, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:622, 2025; pension age 50.5',
    note: 'Mean years from leaving until the usual pension age of 50.5 (OECD); those 65 or older at the layoff count with none',
  }),
  TWN: list.of(18.05, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1733, 2020; pension age 64.4',
  }),
  TZA: list.of(23.96, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1743, 2025; pension age 64.4',
  }),
  UGA: list.of(24.27, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1745, 2024; pension age 64.4',
  }),
  UKR: list.of(14.54, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:475, 2017; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  URY: list.of(18.58, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:348, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  USA: list.of(19.78, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025; pension age 66.7',
    note: 'Mean years from leaving until the usual pension age of 66.7 (OECD); those 65 or older at the layoff count with none',
  }),
  UZB: list.of(22.18, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15965, 2020; pension age 64.4',
  }),
  VCT: highIncome,
  VEN: list.of(20.08, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:382, 2020; pension age 64.4',
  }),
  VNM: list.of(13.19, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1788, 2024; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  VUT: list.of(20.56, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16938, 2025; pension age 64.4',
  }),
  WSM: list.of(16.01, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1794, 2022; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  YEM: highIncome,
  ZAF: list.of(15.24, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:595, 2025; pension age 60.0',
    note: 'Mean years from leaving until the usual pension age of 60.0 (OECD); those 65 or older at the layoff count with none',
  }),
  ZMB: list.of(23.48, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2212, 2024; pension age 64.4',
  }),
  ZWE: list.of(20.75, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1823, 2025; pension age 64.4',
  }),
  ATG: list.of(18.71, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16714, 2023; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  COK: list.of(17.17, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15665, 2023; pension age 64.4',
  }),
  CUW: list.of(16.65, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12900, 2018; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  CYM: list.of(18.94, 2015, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:30, 2015; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  FLK: list.of(17.06, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1140, 2016; pension age 64.4',
  }),
  GNQ: list.of(12.58, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16937, 2023; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  GRD: list.of(13.9, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1193, 2023; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  IMN: list.of(17.08, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1248, 2016; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  KIR: list.of(21.82, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15723, 2023; pension age 64.4',
  }),
  MCO: list.of(15.97, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1389, 2016; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  MHL: list.of(15.28, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1406, 2021; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  MSR: list.of(17.22, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15746, 2020; pension age 64.4',
  }),
  NIU: list.of(17.86, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1497, 2022; pension age 64.4',
  }),
  NRU: list.of(24.85, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14049, 2024; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  PLW: list.of(17.17, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14046, 2023; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  SYC: list.of(17.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2524, 2025; pension age 64.8',
    note: note.earlyExitDisabledYears4,
  }),
  TUV: list.of(18.19, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1732, 2022; pension age 59.8',
    note: note.earlyExitDisabledYears2,
  }),
  WLF: list.of(15.33, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:12841, 2023; pension age 64.4',
  }),
} satisfies ByCountry;
