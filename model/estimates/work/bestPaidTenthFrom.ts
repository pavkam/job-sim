/** Pay at which the best paid tenth begins, against average pay. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloPaySpread = guesses(
  'ratio',
  from.iloPaySpread,
  'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15715',
  { error: noneKnown, note: note.payTopTenthFrom, method: method.payTopTenth },
);
const listIloLabourIncomeTenths = guesses(
  'ratio',
  from.iloLabourIncomeTenths,
  'LAP_2LID_QTL_RT_A; all ten tenths; status I',
  { error: noneKnown, note: note.payTopTenthFrom2, method: method.payFromTenths },
);
const listOecdPayDeciles = guesses('ratio', from.oecdPayDeciles, 'DEC_I; D9_5; both sexes', {
  error: noneKnown,
  note: 'Worked out from full-time employees, as the OECD publishes the ninth decile over the median.',
  method: method.payMedianDecile,
});

export const bestPaidTenthFrom = {
  AFG: listIloPaySpread.of(1.938, 2020),
  AGO: listIloPaySpread.of(2.242, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13951',
  }),
  ALB: listIloLabourIncomeTenths.of(1.95, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
  }),
  ARE: listIloLabourIncomeTenths.of(1.825, 2025),
  ARG: listIloPaySpread.of(1.895, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:150',
  }),
  ARM: listIloPaySpread.of(1.682, 2023, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:173',
  }),
  AUS: listIloPaySpread.of(1.774, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15747',
  }),
  AUT: listIloPaySpread.of(1.659, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:275',
  }),
  AZE: listIloLabourIncomeTenths.of(1.845, 2025),
  BDI: listIloPaySpread.of(2.273, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:7040',
  }),
  BEL: listIloPaySpread.of(1.526, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:276',
  }),
  BEN: listIloPaySpread.of(2.051, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:426',
  }),
  BFA: listIloPaySpread.of(2.269, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:904',
  }),
  BGD: listIloPaySpread.of(1.613, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:673',
  }),
  BGR: listIloPaySpread.of(1.953, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3058',
  }),
  BHR: listIloLabourIncomeTenths.of(1.843, 2025),
  BHS: listIloPaySpread.of(2.212, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17',
  }),
  BIH: listIloPaySpread.of(1.881, 2023, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:493',
  }),
  BLR: listIloLabourIncomeTenths.of(1.845, 2025),
  BLZ: listIloPaySpread.of(1.761, 2019, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:934',
  }),
  BOL: listIloPaySpread.of(1.706, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:74',
  }),
  BRA: listIloPaySpread.of(2.138, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:6355',
  }),
  BRB: listIloPaySpread.of(1.986, 2016, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15690',
  }),
  BRN: listIloPaySpread.of(2.171, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:8230',
  }),
  BTN: listIloPaySpread.of(1.651, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:625',
  }),
  BWA: listIloPaySpread.of(2.26, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15710',
  }),
  CAN: listIloPaySpread.of(1.704, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:147',
  }),
  CHE: listIloPaySpread.of(1.531, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:253',
  }),
  CHL: listIloPaySpread.of(2.027, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16207',
  }),
  CHN: listIloLabourIncomeTenths.of(1.94, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
  }),
  CIV: listIloPaySpread.of(2.162, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16197',
  }),
  CMR: listIloPaySpread.of(2.273, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:7419',
  }),
  COD: listIloPaySpread.of(2.175, 2016, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:16939',
  }),
  COG: listIloPaySpread.of(1.902, 2009, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:2624',
  }),
  COL: listIloPaySpread.of(1.998, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:358',
  }),
  COM: listIloPaySpread.of(2.048, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14125',
  }),
  CPV: listIloPaySpread.of(2.099, 2015, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7395',
  }),
  CRI: listIloPaySpread.of(1.997, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:12883',
  }),
  CUB: listIloLabourIncomeTenths.of(2.042, 2025),
  CYP: listIloPaySpread.of(1.917, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:459',
  }),
  CZE: listIloPaySpread.of(1.606, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:301',
  }),
  DEU: listIloPaySpread.of(1.751, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5863',
  }),
  DJI: listIloPaySpread.of(1.796, 2017, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15732',
  }),
  DNK: listIloPaySpread.of(1.528, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3070',
  }),
  DOM: listIloPaySpread.of(1.888, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13413',
  }),
  DZA: listIloLabourIncomeTenths.of(2.125, 2025),
  ECU: listIloPaySpread.of(1.703, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:19',
  }),
  EGY: listIloPaySpread.of(1.356, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:582',
  }),
  ESP: listIloPaySpread.of(1.797, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3071',
  }),
  EST: listIloPaySpread.of(1.755, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:44',
  }),
  ETH: listIloPaySpread.of(1.959, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1126',
  }),
  FIN: listIloPaySpread.of(1.703, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6210',
  }),
  FJI: listIloPaySpread.of(1.93, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1135',
  }),
  FRA: listIloPaySpread.of(1.666, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:148',
  }),
  GAB: listIloLabourIncomeTenths.of(2.103, 2025),
  GBR: listIloPaySpread.of(1.744, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:666',
  }),
  GEO: listIloPaySpread.of(1.543, 2023, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16121',
  }),
  GHA: listIloPaySpread.of(2.154, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1163',
  }),
  GIN: listIloPaySpread.of(1.601, 2019, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15631',
  }),
  GMB: listIloPaySpread.of(2.082, 2018, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7014',
  }),
  GNB: listIloPaySpread.of(2.092, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15952',
  }),
  GRC: listIloPaySpread.of(1.622, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:319',
  }),
  GTM: listIloPaySpread.of(1.746, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:660',
  }),
  GUM: listIloLabourIncomeTenths.of(1.974, 2025),
  GUY: listIloPaySpread.of(1.686, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1214',
  }),
  HKG: listIloLabourIncomeTenths.of(1.965, 2025),
  HND: listIloPaySpread.of(1.883, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:504',
  }),
  HRV: listIloPaySpread.of(1.81, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5862',
  }),
  HTI: listIloLabourIncomeTenths.of(2.18, 2025),
  HUN: listIloPaySpread.of(1.668, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3062',
  }),
  IDN: listIloPaySpread.of(1.873, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:510',
  }),
  IND: listIloPaySpread.of(2.103, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14121',
  }),
  IRL: listIloPaySpread.of(1.898, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3073',
  }),
  IRN: listIloLabourIncomeTenths.of(2.157, 2025),
  IRQ: listIloLabourIncomeTenths.of(2.027, 2025),
  ISL: listIloPaySpread.of(1.632, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3061',
  }),
  ISR: listOecdPayDeciles.of(1.939, 2023),
  ITA: listIloPaySpread.of(1.671, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3069',
  }),
  JAM: listIloPaySpread.of(2.271, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:65',
  }),
  JOR: listIloPaySpread.of(1.754, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:682',
  }),
  JPN: listOecdPayDeciles.of(1.607, 2025),
  KAZ: listIloLabourIncomeTenths.of(1.826, 2025),
  KEN: listIloPaySpread.of(2.273, 2019, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:3465',
  }),
  KGZ: listIloLabourIncomeTenths.of(2, 2025),
  KHM: listIloPaySpread.of(1.69, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1321',
  }),
  KOR: listOecdPayDeciles.of(1.83, 2025),
  KWT: listIloLabourIncomeTenths.of(1.874, 2025),
  LAO: listIloPaySpread.of(1.886, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:6651',
  }),
  LBN: listIloPaySpread.of(1.764, 2019, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:14074',
  }),
  LBR: listIloPaySpread.of(2.187, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:7322',
  }),
  LBY: listIloLabourIncomeTenths.of(2.157, 2025),
  LCA: listIloPaySpread.of(2.048, 2016, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16927',
  }),
  LKA: listIloPaySpread.of(1.799, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1359',
  }),
  LSO: listIloPaySpread.of(2.225, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13',
  }),
  LTU: listIloPaySpread.of(1.811, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3065',
  }),
  LUX: listIloPaySpread.of(1.84, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6341',
  }),
  LVA: listIloPaySpread.of(1.82, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3074',
  }),
  MAC: listIloLabourIncomeTenths.of(1.914, 2025),
  MAR: listIloLabourIncomeTenths.of(2.166, 2025),
  MDA: listIloPaySpread.of(1.823, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:571',
  }),
  MDG: listIloPaySpread.of(2.201, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:220',
  }),
  MDV: listIloPaySpread.of(1.938, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17293',
  }),
  MEX: listIloPaySpread.of(1.824, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:463',
  }),
  MKD: listIloLabourIncomeTenths.of(1.866, 2025),
  MLI: listIloPaySpread.of(2.128, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:219',
  }),
  MLT: listIloPaySpread.of(2.043, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:342',
    note: 'Employees, before tax. The ILO calls this survey unreliable.',
  }),
  MMR: listIloPaySpread.of(1.394, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:7009',
  }),
  MNE: listIloLabourIncomeTenths.of(1.853, 2025),
  MNG: listIloPaySpread.of(1.603, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:702',
  }),
  MOZ: listIloPaySpread.of(2.231, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:8363',
  }),
  MRT: listIloPaySpread.of(1.98, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17292',
  }),
  MUS: listIloPaySpread.of(1.944, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:82',
  }),
  MWI: listIloPaySpread.of(2.269, 2013, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1448',
  }),
  MYS: listIloLabourIncomeTenths.of(2.062, 2025),
  NAM: listIloPaySpread.of(2.263, 2018, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1468',
  }),
  NCL: listIloPaySpread.of(1.704, 2017, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:15961',
  }),
  NER: listIloPaySpread.of(2.115, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:13367',
  }),
  NGA: listIloPaySpread.of(2.131, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:7338',
  }),
  NIC: listIloPaySpread.of(2.062, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:5868',
  }),
  NLD: listIloPaySpread.of(1.625, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3060',
  }),
  NOR: listIloPaySpread.of(1.569, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3054',
  }),
  NPL: listIloPaySpread.of(1.754, 2017, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1510',
  }),
  NZL: listOecdPayDeciles.of(1.625, 2025),
  OMN: listIloLabourIncomeTenths.of(1.896, 2025),
  PAK: listIloPaySpread.of(1.297, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:538',
  }),
  PAN: listIloPaySpread.of(1.976, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:511',
  }),
  PER: listIloPaySpread.of(1.97, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:16208',
  }),
  PHL: listIloPaySpread.of(1.83, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:629',
  }),
  PNG: listIloLabourIncomeTenths.of(2.249, 2025),
  POL: listIloPaySpread.of(1.707, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:13355',
  }),
  PRI: listIloPaySpread.of(2.058, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey AA:1553',
  }),
  PRT: listIloPaySpread.of(1.81, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:199',
  }),
  PRY: listIloPaySpread.of(1.724, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:14043',
  }),
  PSE: listIloPaySpread.of(1.92, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:592',
  }),
  PYF: listIloLabourIncomeTenths.of(2.037, 2025),
  QAT: listIloLabourIncomeTenths.of(1.774, 2025),
  ROU: listIloPaySpread.of(1.617, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:439',
  }),
  RUS: listIloLabourIncomeTenths.of(1.807, 2025),
  RWA: listIloPaySpread.of(2.26, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1590',
  }),
  SAU: listIloLabourIncomeTenths.of(1.851, 2025),
  SDN: listIloPaySpread.of(2.253, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1603',
  }),
  SEN: listIloPaySpread.of(2.243, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13368',
  }),
  SGP: listIloLabourIncomeTenths.of(1.888, 2025),
  SLB: listIloPaySpread.of(2.187, 2005, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:14050',
  }),
  SLE: listIloPaySpread.of(2.259, 2018, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:15953',
  }),
  SLV: listIloPaySpread.of(1.753, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BX:461',
  }),
  SOM: listIloPaySpread.of(1.931, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16925',
  }),
  SRB: listIloPaySpread.of(1.729, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:6644',
  }),
  STP: listIloPaySpread.of(2.165, 2017, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16233',
  }),
  SUR: listIloPaySpread.of(1.952, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15691',
  }),
  SVK: listIloPaySpread.of(1.59, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:560',
  }),
  SVN: listIloPaySpread.of(1.728, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:445',
  }),
  SWE: listIloPaySpread.of(1.559, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:3063',
  }),
  SWZ: listIloPaySpread.of(2.242, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1672',
  }),
  TCD: listIloPaySpread.of(2.206, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15712',
  }),
  TGO: listIloPaySpread.of(2.186, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16196',
  }),
  THA: listIloPaySpread.of(1.928, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:741',
  }),
  TJK: listIloPaySpread.of(2.24, 2009, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:2229',
  }),
  TKM: listIloLabourIncomeTenths.of(1.905, 2025),
  TLS: listIloPaySpread.of(1.932, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:3050',
  }),
  TON: listIloPaySpread.of(1.823, 2023, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1712',
  }),
  TTO: listIloPaySpread.of(1.582, 2016, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:549',
  }),
  TUN: listIloPaySpread.of(1.859, 2019, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:743',
  }),
  TUR: listIloPaySpread.of(1.965, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:622',
  }),
  TWN: listIloLabourIncomeTenths.of(1.972, 2025),
  TZA: listIloPaySpread.of(2.216, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1743',
  }),
  UGA: listIloPaySpread.of(2.271, 2021, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13047',
  }),
  URY: listIloPaySpread.of(1.828, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:16753',
  }),
  USA: listIloPaySpread.of(2.044, 2025, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:453',
  }),
  UZB: listIloLabourIncomeTenths.of(1.948, 2025),
  VCT: listIloLabourIncomeTenths.of(2.051, 2025),
  VEN: listIloPaySpread.of(1.552, 2017, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:382',
  }),
  VNM: listIloPaySpread.of(1.506, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1788',
  }),
  VUT: listIloPaySpread.of(2.042, 2010, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:15632',
  }),
  WSM: listIloPaySpread.of(2.091, 2022, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1794',
  }),
  YEM: listIloPaySpread.of(2.113, 2014, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:13360',
  }),
  ZAF: listIloPaySpread.of(2.248, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16198',
  }),
  ZMB: listIloPaySpread.of(2.225, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:2212',
  }),
  ZWE: listIloPaySpread.of(2.262, 2023, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:1823',
  }),
} satisfies ByCountry;
