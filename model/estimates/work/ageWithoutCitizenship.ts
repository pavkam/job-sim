/** Average age of the workers who are not citizens of the country. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatAgeCitizenship = guesses(
  'years',
  from.ilostatAgeCitizenship,
  'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, {year}, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, {year}',
  { error: noneKnown, note: note.noncitizenMeanAge, method: method.noncitizenAge },
);
const listIlostatAge = guesses(
  'years',
  from.ilostatAge,
  'ILOSTAT EMP_TEMP_SEX_AGE_NB_A, {year}, AGE_5YRBANDS, all workers',
  { error: noneKnown, note: note.noncitizenMeanAge2, method: method.noncitizenAge },
);

export const ageWithoutCitizenship = {
  USA: listIlostatAgeCitizenship.of(41.52, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.6',
  }),
  AFG: listIlostatAge.of(35, 2021),
  AGO: listIlostatAgeCitizenship.of(38.64, 2019, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2019, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 36.7',
  }),
  ALB: listIlostatAgeCitizenship.of(45.88, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 46.2',
  }),
  ARE: listIlostatAge.of(37.47, 2025),
  ARG: listIlostatAge.of(41.79, 2025),
  ARM: listIlostatAgeCitizenship.of(48.68, 2018, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2018, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2023',
    note: 'Mean age of the workers without citizenship. All workers: 45.8',
  }),
  AUS: listIlostatAgeCitizenship.of(39.64, 2021, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2021, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
  }),
  AUT: listIlostatAgeCitizenship.of(40.96, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.4',
  }),
  AZE: listIlostatAge.of(39.74, 2022),
  BDI: listIlostatAge.of(37.13, 2020),
  BEL: listIlostatAgeCitizenship.of(42.04, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.9',
  }),
  BEN: listIlostatAgeCitizenship.of(37.48, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 37.5',
  }),
  BFA: listIlostatAgeCitizenship.of(36.99, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 38.4',
  }),
  BGD: listIlostatAge.of(38.51, 2024),
  BGR: listIlostatAgeCitizenship.of(48.61, 2020, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 46.2',
  }),
  BHS: listIlostatAgeCitizenship.of(42.48, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 42.0',
  }),
  BIH: listIlostatAgeCitizenship.of(40.3, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 43.8',
  }),
  BLR: listIlostatAgeCitizenship.of(42.33, 2025, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2025, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2024',
    note: 'Mean age of the workers without citizenship. All workers: 42.8',
  }),
  BLZ: listIlostatAge.of(39.4, 2025),
  BOL: listIlostatAgeCitizenship.of(42.78, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 40.5',
  }),
  BRA: listIlostatAge.of(40.35, 2025),
  BRB: listIlostatAgeCitizenship.of(46.19, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 44.1',
  }),
  BRN: listIlostatAgeCitizenship.of(40.27, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 39.6',
  }),
  BTN: listIlostatAgeCitizenship.of(38.15, 2021, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2021, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 41.2',
  }),
  BWA: listIlostatAgeCitizenship.of(39.26, 2024),
  CAN: listIlostatAgeCitizenship.of(38.48, 2021, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2021, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 41.6',
  }),
  CHE: listIlostatAgeCitizenship.of(41.35, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.9',
  }),
  CHL: listIlostatAgeCitizenship.of(40.16, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.4',
  }),
  CIV: listIlostatAgeCitizenship.of(38.63, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 39.2',
  }),
  CMR: listIlostatAgeCitizenship.of(38.16, 2021, {
    note: 'Mean age of the workers without citizenship. All workers: 38.6',
  }),
  COD: listIlostatAge.of(36.92, 2020),
  COL: listIlostatAgeCitizenship.of(36.78, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 41.3',
  }),
  COM: listIlostatAge.of(41.28, 2021),
  CPV: listIlostatAge.of(38.51, 2017),
  CRI: listIlostatAge.of(42.07, 2025),
  CYP: listIlostatAgeCitizenship.of(40.76, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.4',
  }),
  CZE: listIlostatAgeCitizenship.of(42.52, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 45.0',
  }),
  DEU: listIlostatAgeCitizenship.of(41.82, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.1',
  }),
  DJI: listIlostatAgeCitizenship.of(37.17, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 39.3',
  }),
  DNK: listIlostatAgeCitizenship.of(40.04, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.6',
  }),
  DOM: listIlostatAge.of(41.13, 2025),
  DZA: listIlostatAge.of(37.96, 2017),
  ECU: listIlostatAge.of(41.82, 2025),
  EGY: listIlostatAge.of(40.06, 2025),
  ESP: listIlostatAgeCitizenship.of(42.57, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.3',
  }),
  EST: listIlostatAgeCitizenship.of(45.5, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.9',
  }),
  ETH: listIlostatAge.of(35.92, 2021),
  FIN: listIlostatAgeCitizenship.of(40.43, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.4',
  }),
  FJI: listIlostatAge.of(41.23, 2024),
  FRA: listIlostatAgeCitizenship.of(42.9, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.2',
  }),
  GAB: listIlostatAgeCitizenship.of(41.85, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 42.2',
  }),
  GBR: listIlostatAgeCitizenship.of(40.52, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.5',
  }),
  GEO: listIlostatAgeCitizenship.of(50.06, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 49.2',
  }),
  GHA: listIlostatAgeCitizenship.of(38.67, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 41.4',
  }),
  GIN: listIlostatAgeCitizenship.of(39.58, 2019, {
    note: 'Mean age of the workers without citizenship. All workers: 40.1',
  }),
  GMB: listIlostatAgeCitizenship.of(36.89, 2026, {
    note: 'Mean age of the workers without citizenship. All workers: 36.0',
  }),
  GNB: listIlostatAgeCitizenship.of(37.4, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 36.9',
  }),
  GRC: listIlostatAgeCitizenship.of(43.58, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 45.1',
  }),
  GTM: listIlostatAge.of(37.12, 2025),
  GUY: listIlostatAge.of(37.69, 2024),
  HKG: listIlostatAge.of(45.17, 2025),
  HND: listIlostatAge.of(39.99, 2025),
  HRV: listIlostatAgeCitizenship.of(42.65, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.2',
  }),
  HUN: listIlostatAgeCitizenship.of(41.64, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.4',
  }),
  IDN: listIlostatAgeCitizenship.of(42.17, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2024',
    note: 'Mean age of the workers without citizenship. All workers: 41.8',
  }),
  IND: listIlostatAge.of(41.26, 2025),
  IRL: listIlostatAgeCitizenship.of(41.09, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.5',
  }),
  IRN: listIlostatAgeCitizenship.of(36.62, 2024),
  IRQ: listIlostatAge.of(37.61, 2021),
  ISL: listIlostatAgeCitizenship.of(38.64, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 41.3',
  }),
  ITA: listIlostatAgeCitizenship.of(44.22, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 46.0',
  }),
  JAM: listIlostatAge.of(41.6, 2024),
  JOR: listIlostatAgeCitizenship.of(37.43, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 37.6',
  }),
  JPN: listIlostatAge.of(46.77, 2025),
  KAZ: listIlostatAge.of(39.71, 2022),
  KEN: listIlostatAgeCitizenship.of(35.93, 2019, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2019, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2021',
    note: 'Mean age of the workers without citizenship. All workers: 40.0',
  }),
  KGZ: listIlostatAge.of(39.86, 2023),
  KHM: listIlostatAgeCitizenship.of(38.93, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 39.8',
  }),
  KOR: listIlostatAgeCitizenship.of(42.68, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 48.4',
  }),
  LAO: listIlostatAgeCitizenship.of(38.32, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 38.4',
  }),
  LBN: listIlostatAgeCitizenship.of(34.28, 2019, {
    note: 'Mean age of the workers without citizenship. All workers: 39.8',
  }),
  LBR: listIlostatAgeCitizenship.of(37.39, 2017, {
    note: 'Mean age of the workers without citizenship. All workers: 38.7',
  }),
  LCA: listIlostatAge.of(44.72, 2025),
  LKA: listIlostatAge.of(44.72, 2025),
  LSO: listIlostatAgeCitizenship.of(41.06, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 41.1',
  }),
  LTU: listIlostatAgeCitizenship.of(39.67, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.6',
  }),
  LUX: listIlostatAgeCitizenship.of(41.44, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 41.5',
  }),
  LVA: listIlostatAgeCitizenship.of(49.25, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 45.5',
  }),
  MAC: listIlostatAge.of(41, 2016),
  MDA: listIlostatAgeCitizenship.of(47, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 48.6',
  }),
  MDG: listIlostatAgeCitizenship.of(35.29, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 35.5',
  }),
  MDV: listIlostatAgeCitizenship.of(35.73, 2019, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2019, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 36.4',
  }),
  MEX: listIlostatAge.of(41.16, 2025),
  MKD: listIlostatAgeCitizenship.of(44.2, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.1',
  }),
  MLI: listIlostatAgeCitizenship.of(36.15, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 37.2',
  }),
  MLT: listIlostatAgeCitizenship.of(39.41, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 40.3',
  }),
  MMR: listIlostatAge.of(38.44, 2020),
  MNE: listIlostatAgeCitizenship.of(42.47, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.8',
  }),
  MNG: listIlostatAge.of(40.47, 2025),
  MOZ: listIlostatAge.of(36.37, 2022),
  MRT: listIlostatAgeCitizenship.of(35.28, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 39.1',
  }),
  MUS: listIlostatAgeCitizenship.of(38.56, 2022, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2022, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2024',
    note: 'Mean age of the workers without citizenship. All workers: 41.3',
  }),
  MWI: listIlostatAgeCitizenship.of(35.68, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 34.9',
  }),
  MYS: listIlostatAgeCitizenship.of(34.58, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2022',
    note: 'Mean age of the workers without citizenship. All workers: 36.9',
  }),
  NAM: listIlostatAgeCitizenship.of(33.73, 2023, {
    note: 'Mean age of the workers without citizenship. All workers: 37.9',
  }),
  NCL: listIlostatAge.of(42.23, 2024),
  NER: listIlostatAgeCitizenship.of(37.47, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 36.9',
  }),
  NGA: listIlostatAgeCitizenship.of(39.43, 2019, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2019, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 37.5',
  }),
  NLD: listIlostatAgeCitizenship.of(39.28, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 41.6',
  }),
  NOR: listIlostatAgeCitizenship.of(40.57, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.2',
  }),
  NPL: listIlostatAge.of(37.82, 2022),
  NZL: listIlostatAge.of(42.78, 2025),
  PAK: listIlostatAge.of(37.01, 2025),
  PAN: listIlostatAgeCitizenship.of(41.29, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 43.8',
  }),
  PER: listIlostatAge.of(41.77, 2025),
  PHL: listIlostatAge.of(40.84, 2025),
  PNG: listIlostatAge.of(38.19, 2022),
  POL: listIlostatAgeCitizenship.of(40.03, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.3',
  }),
  PRI: listIlostatAge.of(42.27, 2020),
  PRT: listIlostatAgeCitizenship.of(41.25, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 44.9',
  }),
  PRY: listIlostatAgeCitizenship.of(39.36, 2017, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2017, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 39.9',
  }),
  PSE: listIlostatAgeCitizenship.of(39.86, 2021, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2021, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 37.4',
  }),
  QAT: listIlostatAgeCitizenship.of(37.55, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 37.6',
  }),
  ROU: listIlostatAgeCitizenship.of(40.67, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 44.0',
  }),
  RUS: listIlostatAgeCitizenship.of(39.38, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.2',
  }),
  RWA: listIlostatAgeCitizenship.of(38.83, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 37.9',
  }),
  SDN: listIlostatAgeCitizenship.of(39.45, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 39.3',
  }),
  SEN: listIlostatAgeCitizenship.of(36.11, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 37.1',
  }),
  SGP: listIlostatAge.of(46.03, 2025),
  SLE: listIlostatAge.of(37.6, 2018),
  SLV: listIlostatAge.of(41.22, 2025),
  SOM: listIlostatAge.of(36.36, 2022),
  SRB: listIlostatAgeCitizenship.of(41.72, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 45.8',
  }),
  STP: listIlostatAge.of(37.32, 2017),
  SUR: listIlostatAge.of(40.13, 2022),
  SVK: listIlostatAgeCitizenship.of(41.84, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 44.1',
  }),
  SVN: listIlostatAgeCitizenship.of(42.01, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.8',
  }),
  SWE: listIlostatAgeCitizenship.of(40.63, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 43.5',
  }),
  SWZ: listIlostatAgeCitizenship.of(38.58, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
  }),
  TCD: listIlostatAge.of(39.91, 2022),
  TGO: listIlostatAgeCitizenship.of(37.03, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 40.4',
  }),
  THA: listIlostatAgeCitizenship.of(37.28, 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2024, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 43.7',
  }),
  TJK: listIlostatAge.of(38.46, 2016),
  TLS: listIlostatAgeCitizenship.of(41.13, 2022),
  TON: listIlostatAgeCitizenship.of(39.87, 2023, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2023, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 40.4',
  }),
  TTO: listIlostatAgeCitizenship.of(41.5, 2022, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2022, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2024',
    note: 'Mean age of the workers without citizenship. All workers: 41.7',
  }),
  TUN: listIlostatAgeCitizenship.of(41.02, 2020, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2023',
    note: 'Mean age of the workers without citizenship. All workers: 41.7',
  }),
  TUR: listIlostatAge.of(39.8, 2025),
  TWN: listIlostatAge.of(42.2, 2020),
  TZA: listIlostatAgeCitizenship.of(33.58, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 36.1',
  }),
  UGA: listIlostatAge.of(35.95, 2024),
  UKR: listIlostatAge.of(41.09, 2017),
  URY: listIlostatAge.of(42.03, 2025),
  UZB: listIlostatAge.of(37.95, 2020),
  VEN: listIlostatAge.of(40.22, 2020),
  VNM: listIlostatAge.of(43.26, 2024),
  VUT: listIlostatAgeCitizenship.of(42.46, 2020, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2025',
    note: 'Mean age of the workers without citizenship. All workers: 39.5',
  }),
  WSM: listIlostatAgeCitizenship.of(41.88, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 39.4',
  }),
  ZAF: listIlostatAge.of(40.88, 2025),
  ZMB: listIlostatAgeCitizenship.of(38.32, 2024, {
    note: 'Mean age of the workers without citizenship. All workers: 36.8',
  }),
  ZWE: listIlostatAgeCitizenship.of(47.33, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 39.6',
  }),
  ATG: listIlostatAgeCitizenship.of(40.14, 2023, {
    note: 'Mean age of the workers without citizenship. All workers: 41.7',
  }),
  COK: listIlostatAgeCitizenship.of(40.08, 2023, {
    note: 'Mean age of the workers without citizenship. All workers: 42.9',
  }),
  CUW: listIlostatAge.of(44.11, 2018),
  CYM: listIlostatAge.of(42.02, 2015),
  FLK: listIlostatAge.of(43.58, 2016),
  GNQ: listIlostatAgeCitizenship.of(39.91, 2023, {
    note: 'Mean age of the workers without citizenship. All workers: 44.5',
  }),
  GRD: listIlostatAge.of(42.45, 2023),
  IMN: listIlostatAge.of(43.63, 2016),
  KIR: listIlostatAgeCitizenship.of(40.52, 2020, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2023',
    note: 'Mean age of the workers without citizenship. All workers: 38.3',
  }),
  MCO: listIlostatAge.of(45.48, 2016),
  MHL: listIlostatAgeCitizenship.of(42.97, 2021, {
    note: 'Mean age of the workers without citizenship. All workers: 40.7',
  }),
  MSR: listIlostatAge.of(43.3, 2020),
  NIU: listIlostatAgeCitizenship.of(38.37, 2022, {
    note: 'Mean age of the workers without citizenship. All workers: 42.6',
  }),
  NRU: listIlostatAgeCitizenship.of(39.84, 2021, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2021, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2024',
    note: 'Mean age of the workers without citizenship. All workers: 35.5',
  }),
  PLW: listIlostatAgeCitizenship.of(42.77, 2020, {
    at: 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, 2020, CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, 2023',
    note: 'Mean age of the workers without citizenship. All workers: 43.8',
  }),
  SYC: listIlostatAgeCitizenship.of(41.3, 2025, {
    note: 'Mean age of the workers without citizenship. All workers: 42.8',
  }),
  TUV: listIlostatAge.of(37.49, 2022),
  WLF: listIlostatAge.of(46.11, 2023),
} satisfies ByCountry;
