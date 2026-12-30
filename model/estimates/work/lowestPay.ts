/** Legal minimum wage over the pay of the employee in the middle; 0 where no law sets one. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.ilostatMinimumWage,
  'EAR_INEE_NOC_NB_A (FX:3283) 75000 / EAR_EMTM_SEX_NB_A (BB:173) 140000, {year}, local money',
  { error: noneKnown, note: note.minimumWageToMiddlePay, method: method.minimumToMiddle },
);

export const lowestPay = {
  ARM: list.of(0.536, 2023),
  BEN: list.of(0.667, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3240) 40000 / EAR_EMTM_SEX_NB_A (BB:426) 60000, 2022, local money',
  }),
  BFA: list.of(0.75, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:908) 45000 / EAR_EMTM_SEX_NB_A (BA:904) 60000, 2024, local money',
  }),
  BGD: list.of(0.893, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3340) 12500 / EAR_EMTM_SEX_NB_A (BA:673) 14000, 2024, local money',
  }),
  BHS: list.of(0.662, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3284) 1125.8 / EAR_EMTM_SEX_NB_A (BA:17) 1700, 2024, local money',
  }),
  BLZ: list.of(0.595, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:3362) 643.5 / EAR_EMTM_SEX_NB_A (BA:934) 1080.901, 2019, local money',
  }),
  BOL: list.of(0.926, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:947) 2500 / EAR_EMTM_SEX_NB_A (BA:74) 2700, 2024, local money',
  }),
  BRA: list.of(0.706, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3119) 1412 / EAR_EMTM_SEX_NB_A (BX:6355) 2000, 2024, local money',
  }),
  BRB: list.of(0.54, 2016, {
    at: 'EAR_INEE_NOC_NB_A (FX:16095) 1083.333 / EAR_EMTM_SEX_NB_A (BB:15690) 2005.874, 2016, local money',
  }),
  CIV: list.of(0.741, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3325) 60000 / EAR_EMTM_SEX_NB_A (BB:16197) 81000, 2022, local money',
  }),
  CMR: list.of(0.605, 2014, {
    at: 'EAR_INEE_NOC_NB_A (FX:3321) 36270 / EAR_EMTM_SEX_NB_A (BX:7419) 60000, 2014, local money',
  }),
  COD: list.of(0.485, 2016, {
    at: 'EAR_INEE_NOC_NB_A (FX:3318) 43680 / EAR_EMTM_SEX_NB_A (BX:16939) 90000, 2016, local money',
  }),
  COM: list.of(0.733, 2021, {
    at: 'EAR_INEE_NOC_NB_A (FX:3298) 55000 / EAR_EMTM_SEX_NB_A (BA:14125) 75000, 2021, local money',
  }),
  CPV: list.of(0.504, 2015, {
    at: 'EAR_INEE_NOC_NB_A (FX:16097) 11000 / EAR_EMTM_SEX_NB_A (BA:7395) 21822.921, 2015, local money',
  }),
  CYP: list.of(0.438, 2025, {
    at: 'EAR_INEE_NOC_NB_A (FX:3280) 1000 / EAR_EMTM_SEX_NB_A (BB:459) 2281.048, 2025, local money',
  }),
  DOM: list.of(0.898, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FF:8) 19450 / EAR_EMTM_SEX_NB_A (BA:13413) 21666.666, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The mean of the minimums by size of company',
  }),
  ECU: list.of(1.022, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:16226) 470 / EAR_EMTM_SEX_NB_A (BA:19) 460, 2024, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  EGY: list.of(1.315, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3244) 6000 / EAR_EMTM_SEX_NB_A (BA:582) 4562.5, 2024, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  FJI: list.of(0.864, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3350) 935.28 / EAR_EMTM_SEX_NB_A (BA:1135) 1082.5, 2024, local money',
  }),
  GEO: list.of(0.025, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:3332) 20 / EAR_EMTM_SEX_NB_A (BB:16121) 800, 2023, local money',
  }),
  GHA: list.of(0.258, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3329) 471.53 / EAR_EMTM_SEX_NB_A (BB:16203) 1825, 2024, local money',
  }),
  GIN: list.of(0.275, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:16100) 440000 / EAR_EMTM_SEX_NB_A (BA:15631) 1600000, 2019, local money',
  }),
  GMB: list.of(0.473, 2018, {
    at: 'EAR_INEE_NOC_NB_A (FX:3324) 1300 / EAR_EMTM_SEX_NB_A (BA:7014) 2750, 2018, local money',
  }),
  GNB: list.of(0.317, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3352) 19030 / EAR_EMTM_SEX_NB_A (BB:15952) 60000, 2022, local money',
  }),
  GTM: list.of(1.114, 2024, {
    at: 'EAR_INEE_NOC_NB_A (EA:1202) 3343.01 / EAR_EMTM_SEX_NB_A (BA:660) 3000, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them',
  }),
  GUY: list.of(0.501, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3313) 60147 / EAR_EMTM_SEX_NB_A (BA:1214) 120000, 2024, local money',
  }),
  HND: list.of(1.438, 2024, {
    at: 'EAR_INEE_NOC_NB_A (XA:3149) 11507.77 / EAR_EMTM_SEX_NB_A (BX:504) 8000, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them',
  }),
  IND: list.of(0.309, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3291) 4628 / EAR_EMTM_SEX_NB_A (BA:14121) 15000, 2024, local money',
  }),
  JAM: list.of(1.4, 2014, {
    at: 'EAR_INEE_NOC_NB_A (FX:3260) 24266.667 / EAR_EMTM_SEX_NB_A (BA:65) 17329, 2014, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  JOR: list.of(0.867, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3274) 260 / EAR_EMTM_SEX_NB_A (BA:682) 300, 2024, local money',
  }),
  LAO: list.of(0.6, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3245) 1200000 / EAR_EMTM_SEX_NB_A (BA:6651) 2000000, 2022, local money',
  }),
  LBN: list.of(0.675, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:3243) 675000 / EAR_EMTM_SEX_NB_A (BA:14074) 1000000, 2019, local money',
  }),
  LBR: list.of(0.728, 2017, {
    at: 'EAR_INEE_NOC_NB_A (FX:16096) 91 / EAR_EMTM_SEX_NB_A (BA:16) 125, 2017, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of unskilled workers',
  }),
  LKA: list.of(0.425, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3286) 17500 / EAR_EMTM_SEX_NB_A (BA:1359) 41152.081, 2024, local money',
  }),
  LSO: list.of(1.344, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3239) 1881 / EAR_EMTM_SEX_NB_A (BA:13) 1400, 2024, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  MDA: list.of(0.764, 2025, {
    at: 'EAR_INEE_NOC_NB_A (FX:3349) 5500 / EAR_EMTM_SEX_NB_A (BA:571) 7200, 2025, local money',
  }),
  MLI: list.of(0.571, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3343) 40000 / EAR_EMTM_SEX_NB_A (BA:219) 70000, 2024, local money',
  }),
  MLT: list.of(0.329, 2021, {
    at: 'EAR_INEE_NOC_NB_A (FX:3338) 785 / EAR_EMTM_SEX_NB_A (BB:342) 2385.817, 2021, local money',
  }),
  MMR: list.of(0.693, 2020, {
    at: 'EAR_INEE_NOC_NB_A (FX:16098) 124800 / EAR_EMTM_SEX_NB_A (BA:7009) 180000, 2020, local money',
  }),
  MNG: list.of(0.44, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3336) 660000 / EAR_EMTM_SEX_NB_A (BA:702) 1500000, 2024, local money',
  }),
  MOZ: list.of(1.059, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3334) 7945 / EAR_EMTM_SEX_NB_A (BB:8363) 7500, 2022, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them',
  }),
  MRT: list.of(0.067, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:3333) 3000 / EAR_EMTM_SEX_NB_A (BB:16077) 45000, 2019, local money',
  }),
  MUS: list.of(0.6, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3330) 15000 / EAR_EMTM_SEX_NB_A (BA:82) 25000, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of unskilled workers',
  }),
  MWI: list.of(0.824, 2013, {
    at: 'EAR_INEE_NOC_NB_A (FX:3328) 8242 / EAR_EMTM_SEX_NB_A (BA:1448) 10000, 2013, local money',
  }),
  NCL: list.of(0.811, 2017, {
    at: 'EAR_INEE_NOC_NB_A (FX:6360) 155696 / EAR_EMTM_SEX_NB_A (BA:15961) 192000, 2017, local money',
  }),
  NER: list.of(0.601, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3326) 30047 / EAR_EMTM_SEX_NB_A (BB:13367) 50000, 2022, local money',
  }),
  NGA: list.of(1.3, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3323) 65000 / EAR_EMTM_SEX_NB_A (BX:7338) 50000, 2024, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  NPL: list.of(0.638, 2017, {
    at: 'EAR_INEE_NOC_NB_A (FX:3315) 9700 / EAR_EMTM_SEX_NB_A (BA:1510) 15208.333, 2017, local money',
  }),
  PAK: list.of(1.044, 2021, {
    at: 'EAR_INEE_NOC_NB_A (FX:3310) 19000 / EAR_EMTM_SEX_NB_A (BA:538) 18200, 2021, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of unskilled workers. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them',
  }),
  PAN: list.of(0.715, 2024, {
    at: 'EAR_INEE_NOC_NB_A (XA:3132) 482.18 / EAR_EMTM_SEX_NB_A (BA:511) 674.246, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories',
  }),
  PER: list.of(0.688, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:1536) 1025 / EAR_EMTM_SEX_NB_A (BA:16208) 1490, 2024, local money',
  }),
  PHL: list.of(0.546, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3304) 8302 / EAR_EMTM_SEX_NB_A (BA:629) 15208.333, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The lowest rate outside farming in any region',
  }),
  PRY: list.of(1.052, 2024, {
    at: 'EAR_INEE_NOC_NB_A (XA:3160) 2798309 / EAR_EMTM_SEX_NB_A (BX:14043) 2660000, 2024, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  SEN: list.of(0.802, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3264) 64175 / EAR_EMTM_SEX_NB_A (BA:13368) 80000, 2024, local money',
  }),
  SLE: list.of(0.641, 2018, {
    at: 'EAR_INEE_NOC_NB_A (FX:3285) 500000 / EAR_EMTM_SEX_NB_A (BX:15953) 779558.104, 2018, local money',
  }),
  SLV: list.of(0.901, 2024, {
    at: 'EAR_INEE_NOC_NB_A (XA:3142) 365 / EAR_EMTM_SEX_NB_A (BX:461) 405, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories',
  }),
  SUR: list.of(0.832, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:16092) 4160 / EAR_EMTM_SEX_NB_A (BB:15691) 5000, 2022, local money',
  }),
  SWZ: list.of(0.14, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:3276) 420 / EAR_EMTM_SEX_NB_A (BA:1672) 3000, 2023, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of unskilled workers',
  }),
  TCD: list.of(0.8, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3273) 60000 / EAR_EMTM_SEX_NB_A (BB:15712) 75000, 2022, local money',
  }),
  TGO: list.of(0.673, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:3272) 35000 / EAR_EMTM_SEX_NB_A (BB:16196) 52000, 2022, local money',
  }),
  THA: list.of(0.689, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3271) 8963 / EAR_EMTM_SEX_NB_A (BA:741) 13000, 2024, local money',
  }),
  TLS: list.of(0.575, 2021, {
    at: 'EAR_INEE_NOC_NB_A (FX:7388) 115 / EAR_EMTM_SEX_NB_A (BA:3050) 200, 2021, local money',
  }),
  TTO: list.of(0.594, 2016, {
    at: 'EAR_INEE_NOC_NB_A (FX:3267) 3120 / EAR_EMTM_SEX_NB_A (BA:549) 5250, 2016, local money',
  }),
  TUN: list.of(0.539, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:3265) 323.44 / EAR_EMTM_SEX_NB_A (BA:743) 600, 2019, local money',
  }),
  TZA: list.of(0.5, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3259) 150000 / EAR_EMTM_SEX_NB_A (BA:1743) 300000, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum of factories',
  }),
  UGA: list.of(0.542, 2021, {
    at: 'EAR_INEE_NOC_NB_A (FX:3258) 130000 / EAR_EMTM_SEX_NB_A (BA:13047) 240000, 2021, local money',
  }),
  URY: list.of(0.563, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:1762) 22268 / EAR_EMTM_SEX_NB_A (BA:16753) 39527.16, 2024, local money',
  }),
  VEN: list.of(0.819, 2012, {
    at: 'EAR_INEE_NOC_NB_A (EA:1778) 2048 / EAR_EMTM_SEX_NB_A (BA:382) 2500, 2012, local money',
  }),
  VNM: list.of(0.62, 2024, {
    at: 'EAR_INEE_NOC_NB_A (FX:3262) 4960000 / EAR_EMTM_SEX_NB_A (BA:1788) 8000000, 2024, local money',
    note: 'Minimum wage over the pay of the middle employee, part-time ones among them. The minimum differs by region; the ILO gives one of them',
  }),
  VUT: list.of(0.897, 2010, {
    at: 'EAR_INEE_NOC_NB_A (FX:16094) 26000 / EAR_EMTM_SEX_NB_A (BB:15632) 29000, 2010, local money',
  }),
  WSM: list.of(0.554, 2022, {
    at: 'EAR_INEE_NOC_NB_A (FX:16105) 624 / EAR_EMTM_SEX_NB_A (BA:1794) 1125.8, 2022, local money',
  }),
  ATG: list.of(0.624, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:16106) 1558.8 / EAR_EMTM_SEX_NB_A (BA:16714) 2500, 2023, local money',
  }),
  COK: list.of(0.905, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:16090) 1870 / EAR_EMTM_SEX_NB_A (BA:15665) 2066.933, 2023, local money',
  }),
  GNQ: list.of(0.69, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:3322) 117304 / EAR_EMTM_SEX_NB_A (BB:16937) 170000, 2023, local money',
  }),
  KIR: list.of(0.629, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:16104) 270.4 / EAR_EMTM_SEX_NB_A (BB:15723) 430, 2023, local money',
  }),
  MHL: list.of(1.04, 2019, {
    at: 'EAR_INEE_NOC_NB_A (FX:16091) 624 / EAR_EMTM_SEX_NB_A (BB:14101) 600, 2019, local money',
    note: note.minimumWageToMiddlePay2,
  }),
  PLW: list.of(0.876, 2023, {
    at: 'EAR_INEE_NOC_NB_A (FX:16110) 728 / EAR_EMTM_SEX_NB_A (BB:14046) 831.092, 2023, local money',
  }),
} satisfies ByCountry;
