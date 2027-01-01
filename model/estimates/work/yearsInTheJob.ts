/** Years that employees have been in their job so far, on average. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'years',
  from.oecdTenureBands,
  'DSD_TENURE@DF_TENURE_DIS, {code}, TENURE_EMP_DEP, all ages, both sexes, {year}: M_LT12 18%, Y_1T2 23%, Y_3T4 18%, Y_5T9 18%, Y_GE10 24%',
  { error: noneKnown, note: note.jobTenureYears, method: method.tenureBands },
);

const shared = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 5.3, high: 12.5 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const lowerMiddleIncome = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 3.8, high: 9 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const highIncome = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 5.4, high: 12.8 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const americasHighIncome = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 4.1, high: 9.6 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const asiaAndThePacificHighIncome = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 4, high: 9.5 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const lowerMiddleIncome2 = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(
        where,
        2025,
        'The World Bank has an average for towns only, see the check',
      ),
    ).between(
      { low: 3.8, high: 9 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);
const europeAndCentralAsiaHighIncome = asEstimated(
  middle('job_tenure_years', 'years', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.oecdJobTenure.at(where, 2025, note.jobTenureYears2),
    ).between(
      { low: 5.7, high: 13.3 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  ),
);

export const yearsInTheJob = {
  AFG: shared,
  AGO: lowerMiddleIncome,
  ALB: lowerMiddleIncome,
  ARE: highIncome,
  ARG: lowerMiddleIncome,
  ARM: lowerMiddleIncome,
  AUS: list
    .of(7.04, 2025)
    .between(
      { low: 6.4, high: 7.7 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  AZE: lowerMiddleIncome,
  BDI: shared,
  BEN: lowerMiddleIncome,
  BFA: shared,
  BGD: lowerMiddleIncome,
  BHR: highIncome,
  BHS: americasHighIncome,
  BIH: lowerMiddleIncome,
  BLR: lowerMiddleIncome,
  BLZ: lowerMiddleIncome,
  BOL: lowerMiddleIncome,
  BRB: americasHighIncome,
  BRN: asiaAndThePacificHighIncome,
  BTN: lowerMiddleIncome,
  BWA: lowerMiddleIncome,
  CAN: list
    .of(7.74, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CAN, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 17%, Y_1T2 23%, Y_3T4 14%, Y_5T9 18%, Y_GE10 28%',
    })
    .between(
      { low: 7, high: 8.5 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CHL: list
    .of(6.41, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CHL, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 27%, Y_1T2 21%, Y_3T4 14%, Y_5T9 17%, Y_GE10 22%',
    })
    .between(
      { low: 5.8, high: 7 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CHN: lowerMiddleIncome,
  CIV: lowerMiddleIncome,
  CMR: lowerMiddleIncome,
  COD: shared,
  COG: lowerMiddleIncome,
  COL: list
    .of(4.52, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, COL, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 38%, Y_1T2 25%, Y_3T4 11%, Y_5T9 12%, Y_GE10 14%',
    })
    .between(
      { low: 4.1, high: 4.9 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  COM: lowerMiddleIncome,
  CPV: lowerMiddleIncome,
  CRI: list
    .of(6.81, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CRI, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 24%, Y_1T2 23%, Y_3T4 14%, Y_5T9 16%, Y_GE10 24%',
    })
    .between(
      { low: 6.2, high: 7.4 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CUB: lowerMiddleIncome,
  DJI: lowerMiddleIncome,
  DOM: lowerMiddleIncome,
  DZA: lowerMiddleIncome,
  ECU: lowerMiddleIncome,
  EGY: lowerMiddleIncome,
  ETH: shared,
  FJI: lowerMiddleIncome,
  GAB: lowerMiddleIncome,
  GEO: lowerMiddleIncome,
  GHA: lowerMiddleIncome2,
  GIN: lowerMiddleIncome,
  GMB: shared,
  GNB: shared,
  GTM: lowerMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  GUY: americasHighIncome,
  HKG: asiaAndThePacificHighIncome,
  HND: lowerMiddleIncome,
  HTI: lowerMiddleIncome,
  IDN: lowerMiddleIncome,
  IND: lowerMiddleIncome,
  IRN: lowerMiddleIncome,
  IRQ: lowerMiddleIncome,
  ISR: europeAndCentralAsiaHighIncome,
  JAM: lowerMiddleIncome,
  JOR: lowerMiddleIncome,
  JPN: list
    .of(11.11, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, JPN, TENURE_EMP, all ages, both sexes, 2025: M_LT12 11%, Y_1T2 14%, Y_3T4 11%, Y_5T9 18%, Y_GE10 46%',
      note: 'For Japan the OECD has only everybody at work, people with a business of their own among them. They tend to stay longer than employees',
    })
    .between(
      { low: 10.1, high: 12.1 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  KAZ: lowerMiddleIncome,
  KEN: lowerMiddleIncome2,
  KGZ: lowerMiddleIncome,
  KHM: lowerMiddleIncome,
  KWT: highIncome,
  LAO: lowerMiddleIncome,
  LBN: lowerMiddleIncome,
  LBR: shared,
  LBY: lowerMiddleIncome,
  LCA: lowerMiddleIncome,
  LKA: lowerMiddleIncome2,
  LSO: lowerMiddleIncome,
  MAC: asiaAndThePacificHighIncome,
  MAR: lowerMiddleIncome,
  MDA: lowerMiddleIncome,
  MDG: shared,
  MDV: lowerMiddleIncome,
  MEX: list
    .of(7.5, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, MEX, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 21%, Y_1T2 15%, Y_3T4 18%, Y_5T9 20%, Y_GE10 26%',
    })
    .between(
      { low: 6.8, high: 8.2 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  MKD: lowerMiddleIncome,
  MLI: shared,
  MMR: lowerMiddleIncome,
  MNE: lowerMiddleIncome,
  MNG: lowerMiddleIncome,
  MOZ: shared,
  MRT: lowerMiddleIncome,
  MUS: lowerMiddleIncome,
  MWI: shared,
  MYS: lowerMiddleIncome,
  NAM: lowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NER: shared,
  NGA: lowerMiddleIncome,
  NIC: lowerMiddleIncome,
  NPL: lowerMiddleIncome,
  NZL: list
    .of(6.22, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, NZL, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 20%, Y_1T2 28%, Y_3T4 14%, Y_5T9 18%, Y_GE10 20%',
    })
    .between(
      { low: 5.6, high: 6.8 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  OMN: highIncome,
  PAK: lowerMiddleIncome,
  PAN: americasHighIncome,
  PER: lowerMiddleIncome,
  PHL: lowerMiddleIncome,
  PNG: lowerMiddleIncome,
  PRI: americasHighIncome,
  PRY: lowerMiddleIncome,
  PSE: lowerMiddleIncome,
  PYF: asiaAndThePacificHighIncome,
  QAT: highIncome,
  RUS: europeAndCentralAsiaHighIncome,
  RWA: shared,
  SAU: highIncome,
  SDN: shared,
  SEN: lowerMiddleIncome,
  SGP: asiaAndThePacificHighIncome,
  SLB: lowerMiddleIncome,
  SLE: shared,
  SLV: lowerMiddleIncome,
  SOM: shared,
  SRB: lowerMiddleIncome,
  STP: lowerMiddleIncome,
  SUR: lowerMiddleIncome,
  SWZ: lowerMiddleIncome,
  TCD: shared,
  TGO: lowerMiddleIncome,
  THA: lowerMiddleIncome,
  TJK: lowerMiddleIncome,
  TKM: lowerMiddleIncome,
  TLS: lowerMiddleIncome,
  TON: lowerMiddleIncome,
  TTO: americasHighIncome,
  TUN: lowerMiddleIncome,
  TWN: asiaAndThePacificHighIncome,
  TZA: lowerMiddleIncome,
  UGA: shared,
  UKR: lowerMiddleIncome,
  URY: americasHighIncome,
  UZB: lowerMiddleIncome,
  VCT: lowerMiddleIncome,
  VEN: lowerMiddleIncome,
  VNM: lowerMiddleIncome2,
  VUT: lowerMiddleIncome,
  WSM: lowerMiddleIncome,
  YEM: shared,
  ZAF: lowerMiddleIncome,
  ZMB: lowerMiddleIncome,
  ZWE: lowerMiddleIncome,
} satisfies ByCountry;
