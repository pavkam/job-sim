/** Share of people who have just lost a job who have a right to unemployment benefits. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloSiq = guesses(
  'share',
  from.iloSiq,
  'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE: 0',
  {
    error: noneKnown,
    note: note.benefitRightAfterJobLoss,
    method: method.benefitRightAfterJobLoss,
  },
);
const listIlostatUne = guesses(
  'share',
  from.ilostatUne,
  'Benefit share of all unemployed 0.026000000000000002 / (worked before 0.227 ({year}, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.188 ({year}, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  {
    error: noneKnown,
    note: note.benefitRightAfterJobLoss3,
    method: method.benefitRightAfterJobLoss,
  },
);

export const haveARight = {
  AGO: listIloSiq.of(0, 2022),
  ALB: listIlostatUne.of(0.6085, 2024),
  ARE: listIlostatUne.of(0.0221, 2025, {
    at: 'Benefit share of all unemployed 0.004 / (worked before 0.372 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.487 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  ARG: listIlostatUne.of(0.2291, 2025, {
    at: 'Benefit share of all unemployed 0.10800000000000001 / (worked before 0.749 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.629 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  ARM: listIloSiq.of(0, 2022),
  AUS: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.826 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 60 months 1.000 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.21, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  AUT: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.897 (2020, UNE_TUNE_SEX_CAT_NB_A) x out of work under 60 months 1.000 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.12, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  BDI: listIloSiq.of(0, 2022),
  BEL: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.775 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 12 months 0.681 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.90, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  BEN: listIloSiq.of(0, 2022),
  BFA: listIloSiq.of(0, 2022),
  BGD: listIloSiq.of(0, 2022),
  BGR: listIlostatUne.of(0.8058, 2025, {
    at: 'Benefit share of all unemployed 0.39399999999999996 / (worked before 0.847 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 12 months 0.577 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  BIH: listIlostatUne.of(0.6269, 2025, {
    at: 'Benefit share of all unemployed 0.053 / (worked before 0.462 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.183 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  BLR: listIlostatUne.of(0.9093, 2025, {
    at: 'Benefit share of all unemployed 0.446 / (worked before 0.811 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.605 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  BLZ: listIloSiq.of(0, 2022),
  BOL: listIloSiq.of(0, 2022),
  BRB: listIlostatUne.of(0.94, 2021, {
    at: 'Benefit share of all unemployed 0.94 / (worked before 0.904 (2019, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.794 (2021, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.31, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  BRN: listIloSiq.of(0, 2022),
  BTN: listIloSiq.of(0, 2022),
  BWA: listIloSiq.of(0, 2022),
  CAN: listIlostatUne.of(0.6779, 2025, {
    at: 'Benefit share of all unemployed 0.474 / (worked before 0.828 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.844 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  CHE: listIlostatUne.of(0.9632, 2025, {
    at: 'Benefit share of all unemployed 0.62 / (worked before 0.852 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 18 months 0.755 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  CHL: listIlostatUne.of(0.3796, 2025, {
    at: 'Benefit share of all unemployed 0.24600000000000002 / (worked before 0.901 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.719 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  CIV: listIloSiq.of(0, 2022),
  CMR: listIloSiq.of(0, 2022),
  COD: listIloSiq.of(0, 2022),
  COG: listIloSiq.of(0, 2019),
  COL: listIlostatUne.of(0.0895, 2025, {
    at: 'Benefit share of all unemployed 0.05 / (worked before 0.873 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.640 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  COM: listIloSiq.of(0, 2022),
  CPV: listIlostatUne.of(0.1531, 2019, {
    at: 'Benefit share of all unemployed 0.06 / (worked before 0.675 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.580 (2019, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  CUB: listIloSiq.of(0, 2022),
  CYP: listIlostatUne.of(0.4204, 2025, {
    at: 'Benefit share of all unemployed 0.21600000000000003 / (worked before 0.831 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 6 months 0.618 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  CZE: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.457 / (worked before 0.825 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 2 months 0.204 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 2.72, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  DJI: listIloSiq.of(0, 2019),
  DNK: listIlostatUne.of(0.956, 2025, {
    at: 'Benefit share of all unemployed 0.956 / (worked before 0.907 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.514 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 2.05, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  DOM: listIloSiq.of(0, 2022),
  ECU: listIlostatUne.of(0.0504, 2025, {
    at: 'Benefit share of all unemployed 0.027999999999999997 / (worked before 0.682 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.814 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  EGY: listIloSiq.of(0, 2022),
  ESP: listIlostatUne.of(0.784, 2025, {
    at: 'Benefit share of all unemployed 0.5720000000000001 / (worked before 0.897 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 24 months 0.814 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  EST: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.44 / (worked before 0.888 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.341 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.45, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  ETH: listIloSiq.of(0, 2024),
  FIN: listIlostatUne.of(0.7987, 2025, {
    at: 'Benefit share of all unemployed 0.5598 / (worked before 0.869 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 18 months 0.807 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  FJI: listIloSiq.of(0, 2022),
  FRA: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.885 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 24 months 0.905 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.25, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  GAB: listIloSiq.of(0, 2019),
  GBR: listIlostatUne.of(0.941, 2025, {
    at: 'Benefit share of all unemployed 0.941 / (worked before 0.697 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 60 months 1.000 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.35, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  GEO: listIloSiq.of(0, 2022),
  GHA: listIloSiq.of(0, 2023),
  GIN: listIloSiq.of(0, 2019),
  GMB: listIloSiq.of(0, 2022),
  GNB: listIloSiq.of(0, 2022),
  GRC: listIlostatUne.of(0.6497, 2025, {
    at: 'Benefit share of all unemployed 0.223 / (worked before 0.798 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 12 months 0.430 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  GTM: listIloSiq.of(0, 2022),
  GUY: listIloSiq.of(0, 2019),
  HKG: listIlostatUne.of(0.1271, 2025, {
    at: 'Benefit share of all unemployed 0.096 / (worked before 0.891 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 34.5 months 0.848 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  HND: listIloSiq.of(0, 2022),
  HRV: listIlostatUne.of(0.9915, 2025, {
    at: 'Benefit share of all unemployed 0.193 / (worked before 0.769 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.253 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  HTI: listIloSiq.of(0, 2022),
  HUN: listIlostatUne.of(0.7166, 2025, {
    at: 'Benefit share of all unemployed 0.214 / (worked before 0.832 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.359 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  IDN: listIloSiq.of(0, 2022),
  IND: listIloSiq.of(0, 2022),
  IRL: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.727 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 60 months 1.000 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.38, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  IRN: listIlostatUne.of(0.2224, 2024, {
    at: 'Benefit share of all unemployed 0.053 / (worked before 0.633 (2024, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.376 (2017, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  IRQ: listIloSiq.of(0, 2022),
  ISR: listIlostatUne.of(0.6871, 2025, {
    at: 'Benefit share of all unemployed 0.428 / (worked before 0.922 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 6 months 0.675 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  ITA: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.515 / (worked before 0.720 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.396 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.81, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  JAM: listIloSiq.of(0, 2022),
  JOR: listIlostatUne.of(0.2058, 2025, {
    at: 'Benefit share of all unemployed 0.055 / (worked before 0.605 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.442 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  JPN: listIlostatUne.of(0.4289, 2017, {
    at: 'Benefit share of all unemployed 0.22399999999999998 / (worked before 0.923 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.566 (2017, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  KEN: listIloSiq.of(0, 2022),
  KGZ: listIlostatUne.of(0.1063, 2023, {
    at: 'Benefit share of all unemployed 0.027000000000000003 / (worked before 0.384 (2023, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.662 (2023, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  KHM: listIloSiq.of(0, 2022),
  KOR: listIlostatUne.of(0.5025, 2025, {
    at: 'Benefit share of all unemployed 0.45399999999999996 / (worked before 0.948 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 8 months 0.953 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  LAO: listIlostatUne.of(0.3217, 2022, {
    at: 'Benefit share of all unemployed 0.076 / (worked before 0.428 (2022, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.552 (2022, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  LBN: listIloSiq.of(0, 2022),
  LBR: listIloSiq.of(0, 2019),
  LBY: listIloSiq.of(0, 2022),
  LCA: listIloSiq.of(0, 2022),
  LKA: listIloSiq.of(0, 2022),
  LSO: listIloSiq.of(0, 2019),
  LTU: listIlostatUne.of(0.882, 2025, {
    at: 'Benefit share of all unemployed 0.882 / (worked before 0.927 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.265 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 3.59, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  LUX: listIlostatUne.of(0.9172, 2024, {
    at: 'Benefit share of all unemployed 0.574 / (worked before 0.842 (2024, UNE_TUNE_SEX_CAT_NB_A) x out of work under 12 months 0.743 (2024, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  LVA: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.461 / (worked before 0.936 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 2 months 0.183 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 2.70, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  MDA: listIlostatUne.of(0.4138, 2025, {
    at: 'Benefit share of all unemployed 0.256 / (worked before 0.767 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.807 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  MDG: listIloSiq.of(0, 2022),
  MDV: listIloSiq.of(0, 2022),
  MEX: listIlostatUne.of(0.0981, 2025, {
    at: 'Benefit share of all unemployed 0.083 / (worked before 0.884 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.956 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  MKD: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.04 / (worked before 0.048 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.201 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 4.18, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  MLI: listIloSiq.of(0, 2022),
  MLT: listIlostatUne.of(0.9802, 2025, {
    at: 'Benefit share of all unemployed 0.49700000000000005 / (worked before 0.756 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 6 months 0.671 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  MMR: listIloSiq.of(0, 2019),
  MNE: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.233 / (worked before 0.550 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.268 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.58, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  MNG: listIlostatUne.of(0.4719, 2025, {
    at: 'Benefit share of all unemployed 0.28800000000000003 / (worked before 0.781 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.782 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  MOZ: listIloSiq.of(0, 2022),
  MRT: listIloSiq.of(0, 2024),
  MUS: listIlostatUne.of(0.0228, 2024, {
    at: 'Benefit share of all unemployed 0.012 / (worked before 0.720 (2024, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.731 (2024, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  MWI: listIloSiq.of(0, 2022),
  MYS: listIlostatUne.of(0.1734, 2022, {
    at: 'Benefit share of all unemployed 0.10400000000000001 / (worked before 0.697 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.861 (2022, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  NAM: listIloSiq.of(0, 2022),
  NER: listIloSiq.of(0, 2019),
  NGA: listIloSiq.of(0, 2022),
  NIC: listIloSiq.of(0, 2022),
  NLD: listIlostatUne.of(0.7328, 2025, {
    at: 'Benefit share of all unemployed 0.5670000000000001 / (worked before 0.878 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 16 months 0.881 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  NOR: listIlostatUne.of(0.5474, 2025, {
    at: 'Benefit share of all unemployed 0.433 / (worked before 0.843 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 24 months 0.938 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  NPL: listIloSiq.of(0, 2022),
  NZL: listIlostatUne.of(1, 2025, {
    at: 'Benefit share of all unemployed 1 / (worked before 0.800 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 60 months 1.000 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.25, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  PAK: listIloSiq.of(0, 2022),
  PAN: listIloSiq.of(0, 2022),
  PER: listIloSiq.of(0, 2024),
  PHL: listIlostatUne.of(0.0669, 2025, {
    at: 'Benefit share of all unemployed 0.055999999999999994 / (worked before 0.843 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.993 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  PNG: listIloSiq.of(0, 2019),
  POL: listIlostatUne.of(0.777, 2025, {
    at: 'Benefit share of all unemployed 0.165 / (worked before 0.843 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 3 months 0.252 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  PRT: listIlostatUne.of(0.9028, 2025, {
    at: 'Benefit share of all unemployed 0.623 / (worked before 0.863 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 24 months 0.800 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  PRY: listIloSiq.of(0, 2022),
  PSE: listIloSiq.of(0, 2022),
  QAT: listIlostatUne.of(0.018, 2022, {
    at: 'Benefit share of all unemployed 0.01 / (worked before 0.940 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.589 (2022, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  ROU: listIlostatUne.of(0.3256, 2025, {
    at: 'Benefit share of all unemployed 0.099 / (worked before 0.469 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 12 months 0.649 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  RUS: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.8270000000000001 / (worked before 0.702 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 10.5 months 0.765 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.54, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  RWA: listIloSiq.of(0, 2023),
  SDN: listIloSiq.of(0, 2022),
  SEN: listIloSiq.of(0, 2022),
  SGP: listIloSiq.of(0, 2019),
  SLB: listIloSiq.of(0, 2022),
  SLE: listIloSiq.of(0, 2019),
  SLV: listIloSiq.of(0, 2022),
  SOM: listIloSiq.of(0, 2023),
  SRB: listIlostatUne.of(0.1808, 2025, {
    at: 'Benefit share of all unemployed 0.066 / (worked before 0.794 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.460 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  STP: listIloSiq.of(0, 2022),
  SUR: listIloSiq.of(0, 2019),
  SVK: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.198 / (worked before 0.688 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 6 months 0.183 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.57, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  SVN: listIlostatUne.of(0.5521, 2025, {
    at: 'Benefit share of all unemployed 0.297 / (worked before 0.841 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.640 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  SWE: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.596 / (worked before 0.874 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 5 months 0.588 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.16, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  SWZ: listIloSiq.of(0, 2022),
  TCD: listIloSiq.of(0, 2022),
  TGO: listIloSiq.of(0, 2022),
  THA: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.628 / (worked before 0.417 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.816 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.85, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  TLS: listIloSiq.of(0, 2019),
  TON: listIloSiq.of(0, 2022),
  TTO: listIloSiq.of(0, 2022),
  TUN: listIlostatUne.of(0.2214, 2021, {
    at: 'Benefit share of all unemployed 0.03 / (worked before 0.485 (2019, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.279 (2021, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  TUR: listIlostatUne.of(0.0377, 2025, {
    at: 'Benefit share of all unemployed 0.025 / (worked before 0.943 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 10 months 0.704 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: note.benefitRightAfterJobLoss2,
  }),
  TZA: listIlostatUne.of(0.3054, 2025, {
    at: 'Benefit share of all unemployed 0.086 / (worked before 0.402 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.701 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  UGA: listIloSiq.of(0, 2022),
  UKR: listIlostatUne.of(0.3302, 2021, {
    at: 'Benefit share of all unemployed 0.17 / (worked before 0.778 (2015, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.661 (2021, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  URY: listIlostatUne.of(0.3911, 2025, {
    at: 'Benefit share of all unemployed 0.31 / (worked before 0.810 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.979 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  VCT: listIloSiq.of(0, 2019),
  VEN: listIlostatUne.of(0.1017, 2017, {
    at: 'Benefit share of all unemployed 0.051 / (worked before 0.702 (2017, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.714 (2017, UNE_TUNE_SEX_AGE_DUR_NB_A))',
  }),
  VNM: listIlostatUne.of(0.8287, 2024, {
    at: 'Benefit share of all unemployed 0.6659999999999999 / (worked before 0.567 (2018, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.719 (2024, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.63, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  VUT: listIloSiq.of(0, 2022),
  WSM: listIloSiq.of(0, 2023),
  YEM: listIloSiq.of(0, 2022),
  ZAF: listIlostatUne.of(0.8287, 2025, {
    at: 'Benefit share of all unemployed 0.11900000000000001 / (worked before 0.577 (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 9 months 0.177 (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
    note: 'The formula gives 1.17, more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, 0.83. The duration of benefits is itself estimated. Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high',
  }),
  ZMB: listIloSiq.of(0, 2022),
  ZWE: listIloSiq.of(0, 2022),
  ATG: listIloSiq.of(0, 2020),
  BMU: listIloSiq.of(0, 2019),
  CUW: listIloSiq.of(0, 2022),
  CYM: listIloSiq.of(0, 2019),
  DMA: listIloSiq.of(0, 2019),
  FSM: listIloSiq.of(0, 2019),
  GNQ: listIloSiq.of(0, 2022),
  GRD: listIloSiq.of(0, 2022),
  KIR: listIloSiq.of(0, 2019),
  KNA: listIloSiq.of(0, 2019),
  MHL: listIloSiq.of(0, 2022),
  NRU: listIloSiq.of(0, 2022),
  PLW: listIloSiq.of(0, 2019),
  SSD: listIloSiq.of(0, 2023),
  TCA: listIloSiq.of(0, 2019),
  TUV: listIloSiq.of(0, 2019),
  VGB: listIloSiq.of(0, 2019),
} satisfies ByCountry;
