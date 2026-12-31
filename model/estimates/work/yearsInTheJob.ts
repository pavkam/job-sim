/** Years that employees have been in their job so far, on average. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listOecdJobTenure = guesses(
  'years',
  from.oecdJobTenure,
  'Median of 4 countries: Upper-middle income',
  { error: noneKnown, note: note.jobTenureYears2, method: method.fillMedian },
);
const listOecdTenureBands = guesses(
  'years',
  from.oecdTenureBands,
  'DSD_TENURE@DF_TENURE_DIS, {code}, TENURE_EMP_DEP, all ages, both sexes, {year}: M_LT12 18%, Y_1T2 23%, Y_3T4 18%, Y_5T9 18%, Y_GE10 24%',
  { error: noneKnown, note: note.jobTenureYears, method: method.tenureBands },
);

const shared = listOecdJobTenure
  .of(8.88, 2025, { at: 'Median of 43 countries: all countries' })
  .between(
    { low: 5.3, high: 12.5 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const lowerMiddleIncome = listOecdJobTenure
  .of(6.39, 2025, {
    at: 'Median of 4 countries: Low income or Lower-middle income or Upper-middle income',
  })
  .between(
    { low: 3.8, high: 9 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const upperMiddleIncome = listOecdJobTenure
  .of(6.39, 2025)
  .between(
    { low: 3.8, high: 9 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const highIncome = listOecdJobTenure
  .of(9.1, 2025, { at: 'Median of 39 countries: High income' })
  .between(
    { low: 5.4, high: 12.8 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const americasHighIncome = listOecdJobTenure
  .of(6.86, 2025, { at: 'Median of 4 countries: Americas, High income' })
  .between(
    { low: 4.1, high: 9.6 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const asiaAndThePacificHighIncome = listOecdJobTenure
  .of(6.8, 2025, { at: 'Median of 4 countries: Asia and the Pacific, High income' })
  .between(
    { low: 4, high: 9.5 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const lowerMiddleIncome2 = listOecdJobTenure
  .of(6.39, 2025, {
    at: 'Median of 4 countries: Low income or Lower-middle income or Upper-middle income',
    note: 'The World Bank has an average for towns only, see the check',
  })
  .between(
    { low: 3.8, high: 9 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const europeAndCentralAsiaHighIncome = listOecdJobTenure
  .of(9.5, 2025, { at: 'Median of 31 countries: Europe and Central Asia, High income' })
  .between(
    { low: 5.7, high: 13.3 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );
const upperMiddleIncome2 = listOecdJobTenure
  .of(6.39, 2025, { note: 'The World Bank has an average for towns only, see the check' })
  .between(
    { low: 3.8, high: 9 },
    'In nine of ten countries whose average is known, this way comes that close to it',
  );

export const yearsInTheJob = {
  AFG: shared,
  AGO: lowerMiddleIncome,
  ALB: upperMiddleIncome,
  ARE: highIncome,
  ARG: upperMiddleIncome,
  ARM: upperMiddleIncome,
  AUS: listOecdTenureBands
    .of(7.04, 2025)
    .between(
      { low: 6.4, high: 7.7 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  AZE: upperMiddleIncome,
  BDI: shared,
  BEN: lowerMiddleIncome,
  BFA: shared,
  BGD: lowerMiddleIncome,
  BHR: highIncome,
  BHS: americasHighIncome,
  BIH: upperMiddleIncome,
  BLR: upperMiddleIncome,
  BLZ: upperMiddleIncome,
  BOL: lowerMiddleIncome,
  BRB: americasHighIncome,
  BRN: asiaAndThePacificHighIncome,
  BTN: lowerMiddleIncome,
  BWA: upperMiddleIncome,
  CAN: listOecdTenureBands
    .of(7.74, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CAN, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 17%, Y_1T2 23%, Y_3T4 14%, Y_5T9 18%, Y_GE10 28%',
    })
    .between(
      { low: 7, high: 8.5 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CHL: listOecdTenureBands
    .of(6.41, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CHL, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 27%, Y_1T2 21%, Y_3T4 14%, Y_5T9 17%, Y_GE10 22%',
    })
    .between(
      { low: 5.8, high: 7 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CHN: upperMiddleIncome,
  CIV: lowerMiddleIncome,
  CMR: lowerMiddleIncome,
  COD: shared,
  COG: lowerMiddleIncome,
  COL: listOecdTenureBands
    .of(4.52, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, COL, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 38%, Y_1T2 25%, Y_3T4 11%, Y_5T9 12%, Y_GE10 14%',
    })
    .between(
      { low: 4.1, high: 4.9 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  COM: lowerMiddleIncome,
  CPV: upperMiddleIncome,
  CRI: listOecdTenureBands
    .of(6.81, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, CRI, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 24%, Y_1T2 23%, Y_3T4 14%, Y_5T9 16%, Y_GE10 24%',
    })
    .between(
      { low: 6.2, high: 7.4 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  CUB: upperMiddleIncome,
  DJI: lowerMiddleIncome,
  DOM: upperMiddleIncome,
  DZA: upperMiddleIncome,
  ECU: upperMiddleIncome,
  EGY: lowerMiddleIncome,
  ETH: shared,
  FJI: upperMiddleIncome,
  GAB: upperMiddleIncome,
  GEO: upperMiddleIncome,
  GHA: lowerMiddleIncome2,
  GIN: lowerMiddleIncome,
  GMB: shared,
  GNB: shared,
  GTM: upperMiddleIncome,
  GUM: asiaAndThePacificHighIncome,
  GUY: americasHighIncome,
  HKG: asiaAndThePacificHighIncome,
  HND: lowerMiddleIncome,
  HTI: lowerMiddleIncome,
  IDN: upperMiddleIncome,
  IND: lowerMiddleIncome,
  IRN: upperMiddleIncome,
  IRQ: upperMiddleIncome,
  ISR: europeAndCentralAsiaHighIncome,
  JAM: upperMiddleIncome,
  JOR: upperMiddleIncome,
  JPN: listOecdTenureBands
    .of(11.11, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, JPN, TENURE_EMP, all ages, both sexes, 2025: M_LT12 11%, Y_1T2 14%, Y_3T4 11%, Y_5T9 18%, Y_GE10 46%',
      note: 'For Japan the OECD has only everybody at work, people with a business of their own among them. They tend to stay longer than employees',
    })
    .between(
      { low: 10.1, high: 12.1 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  KAZ: upperMiddleIncome,
  KEN: lowerMiddleIncome2,
  KGZ: lowerMiddleIncome,
  KHM: lowerMiddleIncome,
  KWT: highIncome,
  LAO: lowerMiddleIncome,
  LBN: lowerMiddleIncome,
  LBR: shared,
  LBY: upperMiddleIncome,
  LCA: upperMiddleIncome,
  LKA: upperMiddleIncome2,
  LSO: lowerMiddleIncome,
  MAC: asiaAndThePacificHighIncome,
  MAR: lowerMiddleIncome,
  MDA: upperMiddleIncome,
  MDG: shared,
  MDV: upperMiddleIncome,
  MEX: listOecdTenureBands
    .of(7.5, 2025, {
      at: 'DSD_TENURE@DF_TENURE_DIS, MEX, TENURE_EMP_DEP, all ages, both sexes, 2025: M_LT12 21%, Y_1T2 15%, Y_3T4 18%, Y_5T9 20%, Y_GE10 26%',
    })
    .between(
      { low: 6.8, high: 8.2 },
      'In nine of ten countries whose average is known, this way comes that close to it',
    ),
  MKD: upperMiddleIncome,
  MLI: shared,
  MMR: lowerMiddleIncome,
  MNE: upperMiddleIncome,
  MNG: upperMiddleIncome,
  MOZ: shared,
  MRT: lowerMiddleIncome,
  MUS: upperMiddleIncome,
  MWI: shared,
  MYS: upperMiddleIncome,
  NAM: lowerMiddleIncome,
  NCL: asiaAndThePacificHighIncome,
  NER: shared,
  NGA: lowerMiddleIncome,
  NIC: lowerMiddleIncome,
  NPL: lowerMiddleIncome,
  NZL: listOecdTenureBands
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
  PER: upperMiddleIncome,
  PHL: upperMiddleIncome,
  PNG: lowerMiddleIncome,
  PRI: americasHighIncome,
  PRY: upperMiddleIncome,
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
  SLV: upperMiddleIncome,
  SOM: shared,
  SRB: upperMiddleIncome,
  STP: lowerMiddleIncome,
  SUR: upperMiddleIncome,
  SWZ: lowerMiddleIncome,
  TCD: shared,
  TGO: lowerMiddleIncome,
  THA: upperMiddleIncome,
  TJK: lowerMiddleIncome,
  TKM: upperMiddleIncome,
  TLS: lowerMiddleIncome,
  TON: upperMiddleIncome,
  TTO: americasHighIncome,
  TUN: lowerMiddleIncome,
  TWN: asiaAndThePacificHighIncome,
  TZA: lowerMiddleIncome,
  UGA: shared,
  UKR: upperMiddleIncome,
  URY: americasHighIncome,
  UZB: lowerMiddleIncome,
  VCT: upperMiddleIncome,
  VEN: lowerMiddleIncome,
  VNM: upperMiddleIncome2,
  VUT: lowerMiddleIncome,
  WSM: upperMiddleIncome,
  YEM: shared,
  ZAF: upperMiddleIncome,
  ZMB: lowerMiddleIncome,
  ZWE: lowerMiddleIncome,
} satisfies ByCountry;
