/** Of those who retire after losing a job, the mean years until the usual pension age, from the age of the workers. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listCpsDws2026 = guesses(
  'years',
  from.cpsDws2026,
  'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, {year}; pension age 66.7',
  { error: noneKnown, note: note.earlyExitRetireYears3, method: method.earlyExitYears },
);
const listOurFill = guesses('years', from.ourFill, 'Median of 66 countries: High income', {
  error: noneKnown,
  note: 'Estimated, not measured; donors have values from different years, reference year {year}',
  method: method.fillMedian,
});

const asiaAndThePacificUpperMiddleIncome = listOurFill.of(1.1, 2025, {
  at: 'Median of 14 countries: Asia and the Pacific, Upper-middle income',
});
const africaLowerMiddleIncome = listOurFill.of(2.215, 2025, {
  at: 'Median of 22 countries: Africa, Lower-middle income',
});
const americasUpperMiddleIncome = listOurFill.of(0.79, 2025, {
  at: 'Median of 16 countries: Americas, Upper-middle income',
});
const asiaAndThePacificHighIncome = listOurFill.of(2.565, 2025, {
  at: 'Median of 14 countries: Asia and the Pacific, High income',
});

export const retireEarlyYears = {
  USA: listCpsDws2026.of(3.05, 2025, {
    note: 'Mean years from leaving until the usual pension age of 66.7 (OECD); those 65 or older at the layoff count with none',
  }),
  AFG: listCpsDws2026.of(2.75, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15715, 2021; pension age 64.4',
  }),
  AGO: listCpsDws2026.of(2.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13951, 2025; pension age 64.4',
  }),
  ALB: listCpsDws2026.of(0.54, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:480, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ARE: listCpsDws2026.of(5.71, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:716, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  ARG: listCpsDws2026.of(1.53, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:150, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  ARM: listCpsDws2026.of(0.47, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:173, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  AUS: listCpsDws2026.of(3.55, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:518, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  AUT: listCpsDws2026.of(2.42, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:103, 2025; pension age 62.8',
    note: 'Mean years from leaving until the usual pension age of 62.8 (OECD); those 65 or older at the layoff count with none',
  }),
  AZE: listCpsDws2026.of(2.16, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:125, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BDI: listCpsDws2026.of(1.97, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7040, 2020; pension age 64.4',
  }),
  BEL: listCpsDws2026.of(3.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2257, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  BEN: listCpsDws2026.of(2.19, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:426, 2022; pension age 64.4',
  }),
  BFA: listCpsDws2026.of(2.19, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:904, 2025; pension age 64.4',
  }),
  BGD: listCpsDws2026.of(2.37, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:673, 2024; pension age 64.4',
  }),
  BGR: listCpsDws2026.of(2.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2258, 2025; pension age 63.4',
    note: 'Mean years from leaving until the usual pension age of 63.4 (OECD); those 65 or older at the layoff count with none',
  }),
  BHR: listOurFill.of(2.97, 2025),
  BHS: listCpsDws2026.of(2.66, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BIH: listCpsDws2026.of(1.06, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:493, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BLR: listCpsDws2026.of(1.4, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13362, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BLZ: listCpsDws2026.of(0.89, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:934, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  BOL: listCpsDws2026.of(1.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:74, 2025; pension age 64.4',
  }),
  BRA: listCpsDws2026.of(2.21, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  BRB: listCpsDws2026.of(2.67, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:338, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BRN: listCpsDws2026.of(4.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8230, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  BTN: listCpsDws2026.of(2.05, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:625, 2025; pension age 64.4',
  }),
  BWA: listCpsDws2026.of(0.87, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15710, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  CAN: listCpsDws2026.of(2.56, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:147, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CHE: listCpsDws2026.of(2.68, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:253, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  CHL: listCpsDws2026.of(2.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:460, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CHN: asiaAndThePacificUpperMiddleIncome,
  CIV: listCpsDws2026.of(2.52, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16197, 2022; pension age 64.4',
  }),
  CMR: listCpsDws2026.of(2.03, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:7419, 2021; pension age 64.4',
  }),
  COD: listCpsDws2026.of(2.18, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7091, 2020; pension age 64.4',
  }),
  COG: africaLowerMiddleIncome,
  COL: listCpsDws2026.of(0.79, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:358, 2025; pension age 59.5',
    note: 'Mean years from leaving until the usual pension age of 59.5 (OECD); those 65 or older at the layoff count with none',
  }),
  COM: listCpsDws2026.of(1.85, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14125, 2021; pension age 64.4',
  }),
  CPV: listCpsDws2026.of(1.71, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7395, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  CRI: listCpsDws2026.of(2.15, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12883, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  CUB: americasUpperMiddleIncome,
  CYP: listCpsDws2026.of(3.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:36, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  CZE: listCpsDws2026.of(2.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:149, 2025; pension age 64.2',
    note: 'Mean years from leaving until the usual pension age of 64.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DEU: listCpsDws2026.of(3.72, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025; pension age 66.2',
    note: 'Mean years from leaving until the usual pension age of 66.2 (OECD); those 65 or older at the layoff count with none',
  }),
  DJI: listCpsDws2026.of(3.52, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16955, 2025; pension age 64.4',
  }),
  DNK: listCpsDws2026.of(3.77, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2487, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  DOM: listCpsDws2026.of(0.71, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13413, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  DZA: listCpsDws2026.of(2.22, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:269, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ECU: listCpsDws2026.of(0.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  EGY: listCpsDws2026.of(3.67, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:582, 2025; pension age 64.4',
  }),
  ESP: listCpsDws2026.of(4.07, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2244, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  EST: listCpsDws2026.of(2.24, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:42, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  ETH: listCpsDws2026.of(1.87, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1126, 2021; pension age 64.4',
  }),
  FIN: listCpsDws2026.of(2.9, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2486, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  FJI: listCpsDws2026.of(1.13, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1135, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  FRA: listCpsDws2026.of(3.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:148, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  GAB: listCpsDws2026.of(1.22, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:583, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GBR: listCpsDws2026.of(3.36, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:666, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GEO: listCpsDws2026.of(0.33, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13950, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GHA: listCpsDws2026.of(1.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1163, 2025; pension age 64.4',
  }),
  GIN: listCpsDws2026.of(1.92, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15631, 2019; pension age 64.4',
  }),
  GMB: listCpsDws2026.of(2.76, 2026, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7014, 2026; pension age 64.4',
  }),
  GNB: listCpsDws2026.of(2.08, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15952, 2022; pension age 64.4',
  }),
  GRC: listCpsDws2026.of(1.85, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:317, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  GTM: listCpsDws2026.of(0.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:660, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GUM: asiaAndThePacificHighIncome,
  GUY: listCpsDws2026.of(3.17, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1214, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  HKG: listCpsDws2026.of(2.47, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:231, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  HND: listCpsDws2026.of(1.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:504, 2025; pension age 64.4',
  }),
  HRV: listCpsDws2026.of(3.49, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2251, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  HTI: listOurFill.of(2.345, 2025, { at: 'Median of 42 countries: Lower-middle income' }),
  HUN: listCpsDws2026.of(2.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:656, 2025; pension age 63.5',
    note: 'Mean years from leaving until the usual pension age of 63.5 (OECD); those 65 or older at the layoff count with none',
  }),
  IDN: listCpsDws2026.of(0.51, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:510, 2024; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IND: listCpsDws2026.of(0.64, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025; pension age 58.0',
    note: 'Mean years from leaving until the usual pension age of 58.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRL: listCpsDws2026.of(3.44, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:772, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  IRN: listCpsDws2026.of(1.67, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:675, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  IRQ: listCpsDws2026.of(2.09, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16073, 2021; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  ISL: listCpsDws2026.of(3.37, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2255, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  ISR: listOurFill.of(3.02, 2025, {
    at: 'Median of 34 countries: Europe and Central Asia, High income',
  }),
  ITA: listCpsDws2026.of(3.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2238, 2025; pension age 64.3',
    note: 'Mean years from leaving until the usual pension age of 64.3 (OECD); those 65 or older at the layoff count with none',
  }),
  JAM: listCpsDws2026.of(0.74, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:65, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  JOR: listCpsDws2026.of(2.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:682, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  JPN: listCpsDws2026.of(1.61, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:259, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  KAZ: listCpsDws2026.of(2.04, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:632, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  KEN: listCpsDws2026.of(1.63, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:3465, 2021; pension age 64.4',
  }),
  KGZ: listCpsDws2026.of(3.15, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:496, 2023; pension age 64.4',
  }),
  KHM: listCpsDws2026.of(1.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1321, 2025; pension age 64.4',
  }),
  KOR: listCpsDws2026.of(0.88, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:222, 2025; pension age 63.0',
    note: 'Mean years from leaving until the usual pension age of 63.0 (OECD); those 65 or older at the layoff count with none',
  }),
  KWT: listOurFill.of(2.97, 2025),
  LAO: listCpsDws2026.of(2.51, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:6651, 2022; pension age 64.4',
  }),
  LBN: listCpsDws2026.of(2.32, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14074, 2019; pension age 64.4',
  }),
  LBR: listCpsDws2026.of(2.05, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16, 2017; pension age 64.4',
  }),
  LBY: listOurFill.of(1.43, 2025, { at: 'Median of 7 countries: Africa, Upper-middle income' }),
  LCA: listCpsDws2026.of(0.68, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1352, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  LKA: listCpsDws2026.of(0.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1359, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  LSO: listCpsDws2026.of(1.58, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13, 2024; pension age 64.4',
  }),
  LTU: listCpsDws2026.of(2.5, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2245, 2025; pension age 64.5',
    note: 'Mean years from leaving until the usual pension age of 64.5 (OECD); those 65 or older at the layoff count with none',
  }),
  LUX: listCpsDws2026.of(2.82, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2261, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  LVA: listCpsDws2026.of(2.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2246, 2025; pension age 64.8',
    note: 'Mean years from leaving until the usual pension age of 64.8 (OECD); those 65 or older at the layoff count with none',
  }),
  MAC: listCpsDws2026.of(3.83, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:241, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  MAR: africaLowerMiddleIncome,
  MDA: listCpsDws2026.of(0.31, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:571, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MDG: listCpsDws2026.of(2.47, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:220, 2022; pension age 64.4',
  }),
  MDV: listCpsDws2026.of(2.17, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17293, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MEX: listCpsDws2026.of(2.4, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:463, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  MKD: listCpsDws2026.of(1.44, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:501, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MLI: listCpsDws2026.of(2.54, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:219, 2024; pension age 64.4',
  }),
  MLT: listCpsDws2026.of(3.14, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:341, 2025; pension age 64.0',
    note: 'Mean years from leaving until the usual pension age of 64.0 (OECD); those 65 or older at the layoff count with none',
  }),
  MMR: listCpsDws2026.of(3.31, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7009, 2020; pension age 64.4',
  }),
  MNE: listCpsDws2026.of(1.01, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14129, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MNG: listCpsDws2026.of(1.86, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:702, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MOZ: listCpsDws2026.of(1.72, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:8363, 2022; pension age 64.4',
  }),
  MRT: listCpsDws2026.of(2.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17292, 2025; pension age 64.4',
  }),
  MUS: listCpsDws2026.of(1.43, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:82, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MWI: listCpsDws2026.of(1.66, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7392, 2020; pension age 64.4',
  }),
  MYS: asiaAndThePacificUpperMiddleIncome,
  NAM: listCpsDws2026.of(3.85, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1467, 2023; pension age 64.4',
  }),
  NCL: listCpsDws2026.of(4.21, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15961, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  NER: listCpsDws2026.of(1.87, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:13367, 2022; pension age 64.4',
  }),
  NGA: listCpsDws2026.of(2.23, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8313, 2025; pension age 64.4',
  }),
  NIC: listOurFill.of(2.345, 2025, { at: 'Median of 42 countries: Lower-middle income' }),
  NLD: listCpsDws2026.of(3.96, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2236, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  NOR: listCpsDws2026.of(3.75, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2250, 2025; pension age 67.0',
    note: note.earlyExitRetireYears6,
  }),
  NPL: listCpsDws2026.of(3.12, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7344, 2022; pension age 64.4',
  }),
  NZL: listCpsDws2026.of(2.14, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:117, 2025; pension age 65.0',
    note: note.earlyExitRetireYears5,
  }),
  OMN: listOurFill.of(2.97, 2025),
  PAK: listCpsDws2026.of(2.89, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:538, 2025; pension age 64.4',
  }),
  PAN: listCpsDws2026.of(1.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:511, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PER: listCpsDws2026.of(0.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16208, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PHL: listCpsDws2026.of(0.86, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:629, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PNG: listCpsDws2026.of(2.43, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:16221, 2022; pension age 64.4',
  }),
  POL: listCpsDws2026.of(2.03, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:432, 2025; pension age 62.5',
    note: 'Mean years from leaving until the usual pension age of 62.5 (OECD); those 65 or older at the layoff count with none',
  }),
  PRI: listCpsDws2026.of(2.9, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1553, 2020; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PRT: listCpsDws2026.of(3.2, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2252, 2025; pension age 65.3',
    note: 'Mean years from leaving until the usual pension age of 65.3 (OECD); those 65 or older at the layoff count with none',
  }),
  PRY: listCpsDws2026.of(0.79, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:14043, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  PSE: listCpsDws2026.of(3.6, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:592, 2025; pension age 64.4',
  }),
  PYF: asiaAndThePacificHighIncome,
  QAT: listCpsDws2026.of(4.72, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:696, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  ROU: listCpsDws2026.of(3.98, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:436, 2025; pension age 63.6',
    note: 'Mean years from leaving until the usual pension age of 63.6 (OECD); those 65 or older at the layoff count with none',
  }),
  RUS: listCpsDws2026.of(3.65, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:120, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  RWA: listCpsDws2026.of(1.76, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1590, 2025; pension age 64.4',
  }),
  SAU: listOurFill.of(2.97, 2025),
  SDN: listCpsDws2026.of(1.68, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1603, 2022; pension age 64.4',
  }),
  SEN: listCpsDws2026.of(2.57, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13368, 2025; pension age 64.4',
  }),
  SGP: listCpsDws2026.of(1.73, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:5873, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  SLB: listOurFill.of(2.4, 2025, {
    at: 'Median of 12 countries: Asia and the Pacific, Lower-middle income',
  }),
  SLE: listCpsDws2026.of(2.17, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15953, 2018; pension age 64.4',
  }),
  SLV: listCpsDws2026.of(0.74, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:461, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  SOM: listCpsDws2026.of(2.77, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15656, 2019; pension age 64.4',
  }),
  SRB: listCpsDws2026.of(0.69, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:467, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  STP: listCpsDws2026.of(2.54, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16233, 2017; pension age 64.4',
  }),
  SUR: listCpsDws2026.of(1.76, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15691, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  SVK: listCpsDws2026.of(2.56, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:398, 2025; pension age 63.2',
    note: 'Mean years from leaving until the usual pension age of 63.2 (OECD); those 65 or older at the layoff count with none',
  }),
  SVN: listCpsDws2026.of(2.29, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:446, 2025; pension age 62.0',
    note: 'Mean years from leaving until the usual pension age of 62.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWE: listCpsDws2026.of(3.22, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2519, 2025; pension age 66.0',
    note: 'Mean years from leaving until the usual pension age of 66.0 (OECD); those 65 or older at the layoff count with none',
  }),
  SWZ: listCpsDws2026.of(2.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1672, 2025; pension age 64.4',
  }),
  TCD: listCpsDws2026.of(1.78, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15712, 2022; pension age 64.4',
  }),
  TGO: listCpsDws2026.of(2, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16196, 2022; pension age 64.4',
  }),
  THA: listCpsDws2026.of(0.82, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:741, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  TJK: listCpsDws2026.of(4.43, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:498, 2016; pension age 64.4',
  }),
  TKM: listOurFill.of(1.01, 2025, {
    at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
  }),
  TLS: listCpsDws2026.of(1.48, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:7002, 2022; pension age 64.4',
  }),
  TON: listCpsDws2026.of(0.87, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16119, 2025; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  TTO: listCpsDws2026.of(3.69, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:549, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  TUN: listCpsDws2026.of(3.89, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:743, 2023; pension age 64.4',
  }),
  TUR: listCpsDws2026.of(0.24, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:622, 2025; pension age 50.5',
    note: 'Mean years from leaving until the usual pension age of 50.5 (OECD); those 65 or older at the layoff count with none',
  }),
  TWN: listCpsDws2026.of(3.22, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1733, 2020; pension age 64.4',
  }),
  TZA: listCpsDws2026.of(1.92, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1743, 2025; pension age 64.4',
  }),
  UGA: listCpsDws2026.of(1.93, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1745, 2024; pension age 64.4',
  }),
  UKR: listCpsDws2026.of(2.08, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:475, 2017; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  URY: listCpsDws2026.of(2.66, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:348, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  UZB: listCpsDws2026.of(7.02, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15965, 2020; pension age 64.4',
  }),
  VCT: americasUpperMiddleIncome,
  VEN: listCpsDws2026.of(2.61, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:382, 2020; pension age 64.4',
  }),
  VNM: listCpsDws2026.of(0.81, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1788, 2024; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  VUT: listCpsDws2026.of(1.91, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16938, 2025; pension age 64.4',
  }),
  WSM: listCpsDws2026.of(1.33, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1794, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  YEM: listOurFill.of(2.05, 2025, { at: 'Median of 19 countries: Low income' }),
  ZAF: listCpsDws2026.of(1.76, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:595, 2025; pension age 60.0',
    note: 'Mean years from leaving until the usual pension age of 60.0 (OECD); those 65 or older at the layoff count with none',
  }),
  ZMB: listCpsDws2026.of(2.24, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2212, 2024; pension age 64.4',
  }),
  ZWE: listCpsDws2026.of(1.54, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1823, 2025; pension age 64.4',
  }),
  ATG: listCpsDws2026.of(3.09, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16714, 2023; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  COK: listCpsDws2026.of(2.31, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15665, 2023; pension age 64.4',
  }),
  CUW: listCpsDws2026.of(3.8, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12900, 2018; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  CYM: listCpsDws2026.of(3.38, 2015, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:30, 2015; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  FLK: listCpsDws2026.of(2.21, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1140, 2016; pension age 64.4',
  }),
  GNQ: listCpsDws2026.of(0.54, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16937, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  GRD: listCpsDws2026.of(0.63, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1193, 2023; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  IMN: listCpsDws2026.of(3, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1248, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  KIR: listCpsDws2026.of(2.8, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15723, 2023; pension age 64.4',
  }),
  MCO: listCpsDws2026.of(2.55, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1389, 2016; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  MHL: listCpsDws2026.of(1.07, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1406, 2021; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  MSR: listCpsDws2026.of(2.23, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15746, 2020; pension age 64.4',
  }),
  NIU: listCpsDws2026.of(1.79, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1497, 2022; pension age 64.4',
  }),
  NRU: listCpsDws2026.of(2.66, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14049, 2024; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  PLW: listCpsDws2026.of(2.94, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14046, 2023; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  SYC: listCpsDws2026.of(3.43, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2524, 2025; pension age 64.8',
    note: note.earlyExitRetireYears4,
  }),
  TUV: listCpsDws2026.of(1.54, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1732, 2022; pension age 59.8',
    note: note.earlyExitRetireYears2,
  }),
  WLF: listCpsDws2026.of(1.36, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:12841, 2023; pension age 64.4',
  }),
} satisfies ByCountry;
