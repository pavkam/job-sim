/** How far pay spreads within one occupation: the standard deviation of its logarithm. */
import { estimated, noneKnown, ratio } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloPaySpread = guesses(
  'ratio',
  from.iloPaySpread,
  'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:15715',
  {
    error: noneKnown,
    note: 'Gini index of pay to be met: 0.344 (published). Differences between occupations alone give 0.110.',
    method: method.paySpreadWithin,
  },
);
const listIloLabourIncomeTenths = guesses(
  'ratio',
  from.iloLabourIncomeTenths,
  'LAP_2LID_QTL_RT_A; all ten tenths; status I',
  {
    error: noneKnown,
    note: 'Gini index of pay to be met: 0.291 (from the median). Differences between occupations alone give 0.193.',
    method: method.paySpreadWithin,
  },
);
const listIloLabourIncomeTenthsPaySpreadFill = guesses(
  'ratio',
  from.iloLabourIncomeTenths,
  'median of 44 countries: High income',
  {
    error: noneKnown,
    note: 'The differences between occupations alone give a Gini index of 0.210, against 0.210 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
    method: method.paySpreadFill,
  },
);
const listIloPaySpreadPaySpreadFill = guesses(
  'ratio',
  from.iloPaySpread,
  'median of 44 countries: High income',
  {
    error: noneKnown,
    note: 'The differences between occupations alone give a Gini index of 0.340, against 0.364 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
    method: method.paySpreadFill,
  },
);
const listOecdPayDeciles = guesses(
  'ratio',
  from.oecdPayDeciles,
  'median of 44 countries: High income',
  {
    error: noneKnown,
    note: 'The differences between occupations alone give a Gini index of 0.322, against 0.249 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
    method: method.paySpreadFill,
  },
);

export const paySpreadWithin = {
  AFG: listIloPaySpread.of(0.5953, 2020),
  AGO: listIloPaySpread.of(0.8573, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13951',
    note: 'Gini index of pay to be met: 0.515 (published). Differences between occupations alone give 0.255.',
  }),
  ALB: listIloLabourIncomeTenths.of(0.3817, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
  }),
  ARE: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025),
  ARG: listIloPaySpread.of(0.623, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:150',
    note: 'Gini index of pay to be met: 0.394 (published). Differences between occupations alone give 0.201.',
  }),
  ARM: listIloPaySpread.of(0.4936, 2023, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:173',
    note: 'Gini index of pay to be met: 0.308 (published). Differences between occupations alone give 0.139.',
  }),
  AUS: listIloPaySpreadPaySpreadFill.of(0.4706, 2021),
  AUT: listIloPaySpread.of(0.4462, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:275',
    note: 'Gini index of pay to be met: 0.314 (published). Differences between occupations alone give 0.199.',
  }),
  AZE: listIloLabourIncomeTenths.of(0.8141, 2025, {
    note: 'Gini index of pay to be met: 0.463 (from the median). Differences between occupations alone give 0.171.',
  }),
  BDI: listIloPaySpread.of(0.9283, 2020, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:7040',
    note: 'Gini index of pay to be met: 0.566 (published). Differences between occupations alone give 0.273.',
  }),
  BEL: listIloPaySpread.of(0.3541, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:276',
    note: 'Gini index of pay to be met: 0.266 (published). Differences between occupations alone give 0.181.',
  }),
  BEN: listIloPaySpread.of(0.7965, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:426',
    note: 'Gini index of pay to be met: 0.481 (published). Differences between occupations alone give 0.223.',
  }),
  BFA: listIloPaySpread.of(1.288, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:904',
    note: 'Gini index of pay to be met: 0.679 (published). Differences between occupations alone give 0.298.',
  }),
  BGD: listIloPaySpread.of(0.4918, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:673',
    note: 'Gini index of pay to be met: 0.302 (published). Differences between occupations alone give 0.114.',
  }),
  BGR: listIloPaySpread.of(0.6322, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3058',
    note: 'Gini index of pay to be met: 0.398 (published). Differences between occupations alone give 0.213.',
  }),
  BHR: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.211, against 0.223 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  BHS: listIloPaySpread.of(1.016, 2024, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BA:17',
    note: 'Gini index of pay to be met: 0.541 (from the median). Differences between occupations alone give 0.136.',
  }),
  BIH: listIloPaySpread.of(0.3248, 2023, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:493',
    note: 'Gini index of pay to be met: 0.215 (published). Differences between occupations alone give 0.111.',
  }),
  BLR: listIloLabourIncomeTenths.of(0.5235, 2025, {
    note: 'Gini index of pay to be met: 0.339 (from the median). Differences between occupations alone give 0.185.',
  }),
  BLZ: listIloPaySpread.of(0.2971, 2019, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:934',
    note: 'Gini index of pay to be met: 0.320 (published). Differences between occupations alone give 0.272.',
  }),
  BOL: listIloPaySpread.of(0.4556, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:74',
    note: 'Gini index of pay to be met: 0.299 (published). Differences between occupations alone give 0.158.',
  }),
  BRA: listIloPaySpread.of(0.659, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:6355',
    note: 'Gini index of pay to be met: 0.442 (published). Differences between occupations alone give 0.271.',
  }),
  BRB: listIloPaySpread.of(0.4848, 2016, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:15690',
    note: 'Gini index of pay to be met: 0.364 (published). Differences between occupations alone give 0.256.',
  }),
  BRN: listIloPaySpread.of(0.6143, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:8230',
    note: 'Gini index of pay to be met: 0.495 (published). Differences between occupations alone give 0.386.',
  }),
  BTN: listIloPaySpread.of(0.3587, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:625',
    note: 'Gini index of pay to be met: 0.301 (published). Differences between occupations alone give 0.227.',
  }),
  BWA: listIloPaySpread.of(0.8307, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:15710',
    note: 'Gini index of pay to be met: 0.621 (published). Differences between occupations alone give 0.484.',
  }),
  CAN: listIloPaySpread.of(0.4488, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:147',
    note: 'Gini index of pay to be met: 0.334 (published). Differences between occupations alone give 0.231.',
  }),
  CHE: listIloPaySpread.of(0.4982, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:253',
    note: 'Gini index of pay to be met: 0.344 (published). Differences between occupations alone give 0.215.',
  }),
  CHL: listIloPaySpread.of(0.5234, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16207',
    note: 'Gini index of pay to be met: 0.382 (published). Differences between occupations alone give 0.258.',
  }),
  CHN: listIloLabourIncomeTenths.of(0.5249, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
    note: 'Gini index of pay to be met: 0.332 (from the median). Differences between occupations alone give 0.159.',
  }),
  CIV: listIloPaySpread.of(0.7609, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16197',
    note: 'Gini index of pay to be met: 0.448 (published). Differences between occupations alone give 0.171.',
  }),
  CMR: listIloPaySpread.of(1.154, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:7419',
    note: 'Gini index of pay to be met: 0.610 (published). Differences between occupations alone give 0.214.',
  }),
  COD: listIloPaySpread.of(0.9571, 2016, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:16939',
    note: 'Gini index of pay to be met: 0.601 (published). Differences between occupations alone give 0.378.',
  }),
  COG: listIloPaySpread.of(0.5508, 2009, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:2624',
    note: 'Gini index of pay to be met: 0.364 (published). Differences between occupations alone give 0.203.',
  }),
  COL: listIloPaySpread.of(0.446, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:358',
    note: 'Gini index of pay to be met: 0.334 (published). Differences between occupations alone give 0.225.',
  }),
  COM: listIloPaySpread.of(0.7143, 2021, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:14125',
    note: 'Gini index of pay to be met: 0.413 (published). Differences between occupations alone give 0.159.',
  }),
  CPV: listIloPaySpread.of(0.6558, 2015, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:7395',
    note: 'Gini index of pay to be met: 0.444 (published). Differences between occupations alone give 0.276.',
  }),
  CRI: listIloPaySpread.of(0.4298, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:12883',
    note: 'Gini index of pay to be met: 0.346 (published). Differences between occupations alone give 0.253.',
  }),
  CUB: listIloLabourIncomeTenths.of(0.6366, 2025, {
    note: 'Gini index of pay to be met: 0.420 (from the median). Differences between occupations alone give 0.252.',
  }),
  CYP: listIloPaySpread.of(0.5109, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:459',
    note: 'Gini index of pay to be met: 0.366 (published). Differences between occupations alone give 0.243.',
  }),
  CZE: listIloPaySpread.of(0.3139, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:301',
    note: 'Gini index of pay to be met: 0.246 (published). Differences between occupations alone give 0.173.',
  }),
  DEU: listIloPaySpread.of(0.5328, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:5863',
    note: 'Gini index of pay to be met: 0.357 (published). Differences between occupations alone give 0.210.',
  }),
  DJI: listIloPaySpread.of(0.5469, 2017, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:15732',
    note: 'Gini index of pay to be met: 0.366 (published). Differences between occupations alone give 0.216.',
  }),
  DNK: listIloPaySpread.of(0.3693, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3070',
    note: 'Gini index of pay to be met: 0.286 (published). Differences between occupations alone give 0.202.',
  }),
  DOM: listIloPaySpread.of(0.5613, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13413',
    note: 'Gini index of pay to be met: 0.367 (published). Differences between occupations alone give 0.195.',
  }),
  DZA: listIloLabourIncomeTenths.of(0.8902, 2025, {
    note: 'Gini index of pay to be met: 0.529 (from the median). Differences between occupations alone give 0.269.',
  }),
  ECU: listIloPaySpread.of(0.5101, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:19',
    note: 'Gini index of pay to be met: 0.349 (published). Differences between occupations alone give 0.208.',
  }),
  EGY: listIloPaySpread.of(0.3764, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:582',
    note: 'Gini index of pay to be met: 0.231 (published). Differences between occupations alone give 0.093.',
  }),
  ESP: listIloPaySpread.of(0.4715, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3071',
    note: 'Gini index of pay to be met: 0.334 (published). Differences between occupations alone give 0.213.',
  }),
  EST: listIloPaySpread.of(0.4833, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:44',
    note: 'Gini index of pay to be met: 0.350 (published). Differences between occupations alone give 0.237.',
  }),
  ETH: listIloPaySpread.of(0.774, 2021, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1126',
    note: 'Gini index of pay to be met: 0.448 (published). Differences between occupations alone give 0.166.',
  }),
  FIN: listIloPaySpread.of(0.3079, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:6210',
    note: 'Gini index of pay to be met: 0.257 (published). Differences between occupations alone give 0.192.',
  }),
  FJI: listIloPaySpread.of(0.5483, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1135',
    note: 'Gini index of pay to be met: 0.344 (published). Differences between occupations alone give 0.169.',
  }),
  FRA: listIloPaySpread.of(0.3623, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:148',
    note: 'Gini index of pay to be met: 0.281 (published). Differences between occupations alone give 0.200.',
  }),
  GAB: listIloLabourIncomeTenths.of(0.8713, 2025, {
    note: 'Gini index of pay to be met: 0.521 (from the median). Differences between occupations alone give 0.258.',
  }),
  GBR: listIloPaySpread.of(0.4706, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:666',
    note: 'Gini index of pay to be met: 0.336 (published). Differences between occupations alone give 0.222.',
  }),
  GEO: listIloPaySpread.of(0.4976, 2023, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16121',
    note: 'Gini index of pay to be met: 0.332 (published). Differences between occupations alone give 0.187.',
  }),
  GHA: listIloPaySpread.of(0.9354, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1163',
    note: 'Gini index of pay to be met: 0.520 (published). Differences between occupations alone give 0.182.',
  }),
  GIN: listIloPaySpread.of(0.7153, 2019, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:15631',
    note: 'Gini index of pay to be met: 0.415 (published). Differences between occupations alone give 0.160.',
  }),
  GMB: listIloPaySpread.of(0.4246, 2018, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:7014',
    note: 'Gini index of pay to be met: 0.268 (published). Differences between occupations alone give 0.120.',
  }),
  GNB: listIloPaySpread.of(0.7531, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:15952',
    note: 'Gini index of pay to be met: 0.419 (published). Differences between occupations alone give 0.105.',
  }),
  GRC: listIloPaySpreadPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.158, against 0.213 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  GTM: listIloPaySpread.of(0.6288, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:660',
    note: 'Gini index of pay to be met: 0.392 (published). Differences between occupations alone give 0.191.',
  }),
  GUM: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.348, against 0.317 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  GUY: listIloPaySpread.of(0.4827, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1214',
    note: 'Gini index of pay to be met: 0.304 (published). Differences between occupations alone give 0.147.',
  }),
  HKG: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.308, against 0.309 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  HND: listIloPaySpread.of(0.6958, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:504',
    note: 'Gini index of pay to be met: 0.424 (published). Differences between occupations alone give 0.199.',
  }),
  HRV: listIloPaySpread.of(0.5002, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:5862',
    note: 'Gini index of pay to be met: 0.346 (published). Differences between occupations alone give 0.217.',
  }),
  HTI: listIloLabourIncomeTenths.of(1.213, 2025, {
    note: 'Gini index of pay to be met: 0.622 (from the median). Differences between occupations alone give 0.146.',
  }),
  HUN: listIloPaySpread.of(0.4354, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3062',
    note: 'Gini index of pay to be met: 0.310 (published). Differences between occupations alone give 0.197.',
  }),
  IDN: listIloPaySpread.of(0.6777, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:510',
    note: 'Gini index of pay to be met: 0.408 (published). Differences between occupations alone give 0.173.',
  }),
  IND: listIloPaySpread.of(0.6838, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:14121',
    note: 'Gini index of pay to be met: 0.432 (published). Differences between occupations alone give 0.218.',
  }),
  IRL: listIloPaySpread.of(0.5622, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3073',
    note: 'Gini index of pay to be met: 0.387 (published). Differences between occupations alone give 0.246.',
  }),
  IRN: listIloLabourIncomeTenths.of(0.7877, 2025, {
    note: 'Gini index of pay to be met: 0.454 (from the median). Differences between occupations alone give 0.175.',
  }),
  IRQ: listIloLabourIncomeTenths.of(0.6215, 2025, {
    note: 'Gini index of pay to be met: 0.383 (from the median). Differences between occupations alone give 0.185.',
  }),
  ISL: listIloPaySpread.of(0.4481, 2020, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3061',
    note: 'Gini index of pay to be met: 0.312 (published). Differences between occupations alone give 0.195.',
  }),
  ISR: estimated(
    ratio(0.563),
    method.paySpreadWithin,
    from.oecdPayDeciles.at(
      'DEC_I; D9_5; both sexes',
      2023,
      'Gini index of pay to be met: 0.388 (from the median). Differences between occupations alone give 0.248.',
    ),
  ),
  ITA: listIloPaySpread.of(0.4252, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3069',
    note: 'Gini index of pay to be met: 0.322 (published). Differences between occupations alone give 0.215.',
  }),
  JAM: listIloPaySpread.of(0.8215, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:65',
    note: 'Gini index of pay to be met: 0.516 (published). Differences between occupations alone give 0.294.',
  }),
  JOR: listIloPaySpread.of(0.2872, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:682',
    note: 'Gini index of pay to be met: 0.212 (published). Differences between occupations alone give 0.132.',
  }),
  JPN: listOecdPayDeciles.of(0.4706, 2025),
  KAZ: listIloLabourIncomeTenths.of(0.5096, 2025, {
    note: 'Gini index of pay to be met: 0.351 (from the median). Differences between occupations alone give 0.216.',
  }),
  KEN: listIloPaySpread.of(1.003, 2019, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:3465',
    note: 'Gini index of pay to be met: 0.682 (published). Differences between occupations alone give 0.511.',
  }),
  KGZ: listIloLabourIncomeTenths.of(0.8181, 2025, {
    note: 'Gini index of pay to be met: 0.465 (from the median). Differences between occupations alone give 0.170.',
  }),
  KHM: listIloPaySpread.of(0.5071, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1321',
    note: 'Gini index of pay to be met: 0.303 (published). Differences between occupations alone give 0.117.',
  }),
  KOR: listOecdPayDeciles.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.333, against 0.340 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  KWT: listIloLabourIncomeTenths.of(0.2709, 2025, {
    note: 'Gini index of pay to be met: 0.246 (from the median). Differences between occupations alone give 0.193.',
  }),
  LAO: listIloPaySpread.of(0.5968, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:6651',
    note: 'Gini index of pay to be met: 0.345 (published). Differences between occupations alone give 0.115.',
  }),
  LBN: listIloPaySpread.of(0.4645, 2019, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:14074',
    note: 'Gini index of pay to be met: 0.346 (published). Differences between occupations alone give 0.234.',
  }),
  LBR: listIloPaySpread.of(0.7914, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:7322',
    note: 'Gini index of pay to be met: 0.507 (published). Differences between occupations alone give 0.279.',
  }),
  LBY: listIloLabourIncomeTenths.of(0.8328, 2025, {
    note: 'Gini index of pay to be met: 0.520 (from the median). Differences between occupations alone give 0.298.',
  }),
  LCA: listIloPaySpread.of(0.5663, 2016, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16927',
    note: 'Gini index of pay to be met: 0.391 (published). Differences between occupations alone give 0.242.',
  }),
  LKA: listIloPaySpread.of(0.5047, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1359',
    note: 'Gini index of pay to be met: 0.340 (published). Differences between occupations alone give 0.194.',
  }),
  LSO: listIloPaySpread.of(1.207, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13',
    note: 'Gini index of pay to be met: 0.643 (published). Differences between occupations alone give 0.249.',
  }),
  LTU: listIloPaySpread.of(0.5242, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3065',
    note: 'Gini index of pay to be met: 0.355 (published). Differences between occupations alone give 0.218.',
  }),
  LUX: listIloPaySpread.of(0.5564, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:6341',
    note: 'Gini index of pay to be met: 0.374 (published). Differences between occupations alone give 0.219.',
  }),
  LVA: listIloPaySpread.of(0.5069, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3074',
    note: 'Gini index of pay to be met: 0.348 (published). Differences between occupations alone give 0.217.',
  }),
  MAC: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.339, against 0.276 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  MAR: listIloLabourIncomeTenths.of(1.046, 2025, {
    note: 'Gini index of pay to be met: 0.565 (from the median). Differences between occupations alone give 0.185.',
  }),
  MDA: listIloPaySpread.of(0.4177, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:571',
    note: 'Gini index of pay to be met: 0.298 (published). Differences between occupations alone give 0.187.',
  }),
  MDG: listIloPaySpread.of(1.572, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:220',
    note: 'Gini index of pay to be met: 0.745 (published). Differences between occupations alone give 0.169.',
  }),
  MDV: listIloPaySpread.of(0.5068, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:17293',
    note: 'Gini index of pay to be met: 0.362 (published). Differences between occupations alone give 0.241.',
  }),
  MEX: listIloPaySpread.of(0.4947, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:463',
    note: 'Gini index of pay to be met: 0.333 (published). Differences between occupations alone give 0.193.',
  }),
  MKD: listIloLabourIncomeTenths.of(0.5482, 2025, {
    note: 'Gini index of pay to be met: 0.364 (from the median). Differences between occupations alone give 0.211.',
  }),
  MLI: listIloPaySpread.of(0.872, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:219',
    note: 'Gini index of pay to be met: 0.500 (published). Differences between occupations alone give 0.213.',
  }),
  MLT: listIloPaySpread.of(0.39, 2021, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:342',
    note: 'Gini index of pay to be met: 0.306 (published). Differences between occupations alone give 0.222.',
  }),
  MMR: listIloPaySpread.of(0.4267, 2020, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:7009',
    note: 'Gini index of pay to be met: 0.271 (published). Differences between occupations alone give 0.131.',
  }),
  MNE: listIloLabourIncomeTenths.of(0.5172, 2025, {
    note: 'Gini index of pay to be met: 0.359 (from the median). Differences between occupations alone give 0.226.',
  }),
  MNG: listIloPaySpread.of(0.3337, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:702',
    note: 'Gini index of pay to be met: 0.250 (published). Differences between occupations alone give 0.171.',
  }),
  MOZ: listIloPaySpread.of(0.9706, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:8363',
    note: 'Gini index of pay to be met: 0.548 (published). Differences between occupations alone give 0.205.',
  }),
  MRT: listIloPaySpread.of(0.6649, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:17292',
    note: 'Gini index of pay to be met: 0.410 (published). Differences between occupations alone give 0.200.',
  }),
  MUS: listIloPaySpread.of(0.4593, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:82',
    note: 'Gini index of pay to be met: 0.344 (published). Differences between occupations alone give 0.233.',
  }),
  MWI: listIloPaySpread.of(0.9447, 2013, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1448',
    note: 'Gini index of pay to be met: 0.598 (published). Differences between occupations alone give 0.381.',
  }),
  MYS: listIloLabourIncomeTenths.of(0.522, 2025, {
    note: 'Gini index of pay to be met: 0.383 (from the median). Differences between occupations alone give 0.258.',
  }),
  NAM: listIloPaySpread.of(1.221, 2018, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1468',
    note: 'Gini index of pay to be met: 0.641 (published). Differences between occupations alone give 0.243.',
  }),
  NCL: listIloPaySpreadPaySpreadFill.of(0.4706, 2017, {
    note: 'The differences between occupations alone give a Gini index of 0.335, against 0.361 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  NER: listIloPaySpread.of(0.8046, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:13367',
    note: 'Gini index of pay to be met: 0.504 (published). Differences between occupations alone give 0.283.',
  }),
  NGA: listIloPaySpread.of(0.8116, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:7338',
    note: 'Gini index of pay to be met: 0.447 (published). Differences between occupations alone give 0.109.',
  }),
  NIC: listIloPaySpread.of(0.8385, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:5868',
    note: 'Gini index of pay to be met: 0.471 (published). Differences between occupations alone give 0.156.',
  }),
  NLD: listIloPaySpread.of(0.4219, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3060',
    note: 'Gini index of pay to be met: 0.316 (published). Differences between occupations alone give 0.219.',
  }),
  NOR: listIloPaySpread.of(0.3928, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3054',
    note: 'Gini index of pay to be met: 0.301 (published). Differences between occupations alone give 0.213.',
  }),
  NPL: listIloPaySpread.of(0.4248, 2017, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1510',
    note: 'Gini index of pay to be met: 0.288 (published). Differences between occupations alone give 0.167.',
  }),
  NZL: listOecdPayDeciles.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.345, against 0.256 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  OMN: listIloLabourIncomeTenths.of(0.2643, 2025, {
    note: 'Gini index of pay to be met: 0.264 (from the median). Differences between occupations alone give 0.218.',
  }),
  PAK: listIloPaySpread.of(0.3648, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:538',
    note: 'Gini index of pay to be met: 0.230 (published). Differences between occupations alone give 0.101.',
  }),
  PAN: listIloPaySpread.of(0.5851, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:511',
    note: 'Gini index of pay to be met: 0.395 (published). Differences between occupations alone give 0.242.',
  }),
  PER: listIloPaySpread.of(0.5961, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:16208',
    note: 'Gini index of pay to be met: 0.384 (published). Differences between occupations alone give 0.209.',
  }),
  PHL: listIloPaySpread.of(0.4145, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:629',
    note: 'Gini index of pay to be met: 0.303 (published). Differences between occupations alone give 0.194.',
  }),
  PNG: listIloLabourIncomeTenths.of(1.169, 2025, {
    note: 'Gini index of pay to be met: 0.602 (from the median). Differences between occupations alone give 0.136.',
  }),
  POL: listIloPaySpread.of(0.3356, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:13355',
    note: 'Gini index of pay to be met: 0.258 (published). Differences between occupations alone give 0.180.',
  }),
  PRI: listIloPaySpread.of(0.7483, 2020, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey AA:1553',
    note: 'Gini index of pay to be met: 0.456 (published). Differences between occupations alone give 0.230.',
  }),
  PRT: listIloPaySpreadPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.195, against 0.237 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  PRY: listIloPaySpread.of(0.4651, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:14043',
    note: 'Gini index of pay to be met: 0.317 (published). Differences between occupations alone give 0.182.',
  }),
  PSE: listIloPaySpread.of(0.4809, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:592',
    note: 'Gini index of pay to be met: 0.300 (published). Differences between occupations alone give 0.143.',
  }),
  PYF: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.350, against 0.358 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  QAT: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.456, against 0.154 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  ROU: listIloPaySpread.of(0.2469, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:439',
    note: 'Gini index of pay to be met: 0.206 (published). Differences between occupations alone give 0.150.',
  }),
  RUS: listIloLabourIncomeTenths.of(0.4608, 2025, {
    note: 'Gini index of pay to be met: 0.316 (from the median). Differences between occupations alone give 0.189.',
  }),
  RWA: listIloPaySpread.of(0.8194, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1590',
    note: 'Gini index of pay to be met: 0.528 (published). Differences between occupations alone give 0.317.',
  }),
  SAU: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.375, against 0.233 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  SDN: listIloPaySpread.of(1.107, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1603',
    note: 'Gini index of pay to be met: 0.592 (published). Differences between occupations alone give 0.209.',
  }),
  SEN: listIloPaySpread.of(1.025, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13368',
    note: 'Gini index of pay to be met: 0.564 (published). Differences between occupations alone give 0.220.',
  }),
  SGP: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.292, against 0.265 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  SLB: listIloPaySpread.of(1.061, 2005, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:14050',
    note: 'Gini index of pay to be met: 0.559 (published). Differences between occupations alone give 0.129.',
  }),
  SLE: listIloPaySpread.of(1.351, 2018, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:15953',
    note: 'Gini index of pay to be met: 0.670 (published). Differences between occupations alone give 0.139.',
  }),
  SLV: listIloPaySpread.of(0.494, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BX:461',
    note: 'Gini index of pay to be met: 0.320 (published). Differences between occupations alone give 0.162.',
  }),
  SOM: listIloPaySpread.of(0.6896, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16925',
    note: 'Gini index of pay to be met: 0.439 (published). Differences between occupations alone give 0.245.',
  }),
  SRB: listIloPaySpread.of(0.3739, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:6644',
    note: 'Gini index of pay to be met: 0.283 (published). Differences between occupations alone give 0.193.',
  }),
  STP: listIloPaySpread.of(0.8717, 2017, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16233',
    note: 'Gini index of pay to be met: 0.502 (published). Differences between occupations alone give 0.215.',
  }),
  SUR: listIloPaySpread.of(0.616, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:15691',
    note: 'Gini index of pay to be met: 0.384 (published). Differences between occupations alone give 0.194.',
  }),
  SVK: listIloPaySpread.of(0.3409, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:560',
    note: 'Gini index of pay to be met: 0.254 (published). Differences between occupations alone give 0.168.',
  }),
  SVN: listIloPaySpread.of(0.3853, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:445',
    note: 'Gini index of pay to be met: 0.277 (published). Differences between occupations alone give 0.177.',
  }),
  SWE: listIloPaySpread.of(0.3153, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:3063',
    note: 'Gini index of pay to be met: 0.262 (published). Differences between occupations alone give 0.196.',
  }),
  SWZ: listIloPaySpread.of(1.233, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1672',
    note: 'Gini index of pay to be met: 0.639 (published). Differences between occupations alone give 0.211.',
  }),
  TCD: listIloPaySpread.of(0.6904, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:15712',
    note: 'Gini index of pay to be met: 0.501 (published). Differences between occupations alone give 0.351.',
  }),
  TGO: listIloPaySpread.of(0.7951, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:16196',
    note: 'Gini index of pay to be met: 0.487 (published). Differences between occupations alone give 0.253.',
  }),
  THA: listIloPaySpread.of(0.4169, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:741',
    note: 'Gini index of pay to be met: 0.315 (published). Differences between occupations alone give 0.213.',
  }),
  TJK: listIloPaySpread.of(0.9424, 2009, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:2229',
    note: 'Gini index of pay to be met: 0.520 (published). Differences between occupations alone give 0.179.',
  }),
  TKM: listIloLabourIncomeTenths.of(0.6856, 2025, {
    note: 'Gini index of pay to be met: 0.411 (from the median). Differences between occupations alone give 0.184.',
  }),
  TLS: listIloPaySpread.of(0.6857, 2021, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:3050',
    note: 'Gini index of pay to be met: 0.392 (published). Differences between occupations alone give 0.129.',
  }),
  TON: listIloPaySpread.of(0.6154, 2023, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1712',
    note: 'Gini index of pay to be met: 0.358 (published). Differences between occupations alone give 0.130.',
  }),
  TTO: listIloPaySpreadPaySpreadFill.of(0.4706, 2016, {
    note: 'The differences between occupations alone give a Gini index of 0.246, against 0.253 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  TUN: listIloPaySpread.of(0.4515, 2019, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:743',
    note: 'Gini index of pay to be met: 0.308 (published). Differences between occupations alone give 0.182.',
  }),
  TUR: listIloPaySpread.of(0.482, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:622',
    note: 'Gini index of pay to be met: 0.336 (published). Differences between occupations alone give 0.206.',
  }),
  TWN: listIloLabourIncomeTenthsPaySpreadFill.of(0.4706, 2025, {
    note: 'The differences between occupations alone give a Gini index of 0.340, against 0.322 for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.',
  }),
  TZA: listIloPaySpread.of(0.8548, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1743',
    note: 'Gini index of pay to be met: 0.474 (published). Differences between occupations alone give 0.106.',
  }),
  UGA: listIloPaySpread.of(1.166, 2021, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13047',
    note: 'Gini index of pay to be met: 0.660 (published). Differences between occupations alone give 0.345.',
  }),
  URY: listIloPaySpread.of(0.5284, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:16753',
    note: 'Gini index of pay to be met: 0.368 (published). Differences between occupations alone give 0.230.',
  }),
  USA: listIloPaySpread.of(0.6683, 2025, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:453',
    note: 'Gini index of pay to be met: 0.437 (published). Differences between occupations alone give 0.264.',
  }),
  UZB: listIloLabourIncomeTenths.of(0.7856, 2025, {
    note: 'Gini index of pay to be met: 0.460 (from the median). Differences between occupations alone give 0.202.',
  }),
  VCT: listIloLabourIncomeTenths.of(0.648, 2025, {
    note: 'Gini index of pay to be met: 0.420 (from the median). Differences between occupations alone give 0.237.',
  }),
  VEN: listIloPaySpread.of(0.5949, 2017, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:382',
    note: 'Gini index of pay to be met: 0.363 (published). Differences between occupations alone give 0.158.',
  }),
  VNM: listIloPaySpread.of(0.324, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1788',
    note: 'Gini index of pay to be met: 0.227 (published). Differences between occupations alone give 0.136.',
  }),
  VUT: listIloPaySpread.of(0.7128, 2010, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BB:15632',
    note: 'Gini index of pay to be met: 0.407 (published). Differences between occupations alone give 0.134.',
  }),
  WSM: listIloPaySpread.of(0.6443, 2022, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1794',
    note: 'Gini index of pay to be met: 0.397 (published). Differences between occupations alone give 0.195.',
  }),
  YEM: listIloPaySpread.of(0.7698, 2014, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:13360',
    note: 'Gini index of pay to be met: 0.445 (published). Differences between occupations alone give 0.175.',
  }),
  ZAF: listIloPaySpread.of(1.022, 2020, {
    at: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey BB:16198',
    note: 'Gini index of pay to be met: 0.577 (from the median). Differences between occupations alone give 0.269.',
  }),
  ZMB: listIloPaySpread.of(0.8334, 2024, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:2212',
    note: 'Gini index of pay to be met: 0.529 (published). Differences between occupations alone give 0.315.',
  }),
  ZWE: listIloPaySpread.of(0.8695, 2023, {
    at: 'EAR_EMTG_SEX_NB_A; SEX_T; survey BA:1823',
    note: 'Gini index of pay to be met: 0.576 (published). Differences between occupations alone give 0.385.',
  }),
} satisfies ByCountry;
