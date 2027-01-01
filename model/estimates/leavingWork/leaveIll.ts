/** Of those who lose a job, the share who become too ill or disabled to work, from the age of the workers. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.cpsDws2026,
  'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15715, {year}',
  { error: noneKnown, note: note.earlyExitDisabledShare5, method: method.earlyExitAgeMix },
);

const highIncome = asEstimated(
  middle('early_exit_disabled_share', 'share', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ourFill.at(where, 2025, note.earlyExitDisabledShare16),
    ),
  ),
);

export const leaveIll = {
  AFG: list.of(0.0164, 2021, {
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  AGO: list.of(0.017, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13951, 2025',
    note: note.earlyExitDisabledShare2,
  }),
  ALB: list.of(0.0212, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:480, 2024',
    note: '33% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ARE: list.of(0.0167, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:716, 2025',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ARG: list.of(0.0196, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:150, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  ARM: list.of(0.0203, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:173, 2023',
    note: '32% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  AUS: list.of(0.0191, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:518, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  AUT: list.of(0.0207, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:103, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  AZE: list.of(0.0192, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:125, 2022',
    note: note.earlyExitDisabledShare2,
  }),
  BDI: list.of(0.017, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7040, 2020',
  }),
  BEL: list.of(0.0208, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2257, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  BEN: list.of(0.0174, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:426, 2022',
    note: note.earlyExitDisabledShare3,
  }),
  BFA: list.of(0.0179, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:904, 2025',
  }),
  BGD: list.of(0.0179, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:673, 2024',
    note: note.earlyExitDisabledShare4,
  }),
  BGR: list.of(0.0226, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2258, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  BHR: highIncome,
  BHS: list.of(0.02, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17, 2024',
    note: note.earlyExitDisabledShare10,
  }),
  BIH: list.of(0.0208, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:493, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  BLR: list.of(0.0205, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13362, 2024',
    note: note.earlyExitDisabledShare8,
  }),
  BLZ: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:934, 2025',
    note: note.earlyExitDisabledShare7,
  }),
  BOL: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:74, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  BRA: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025',
    note: note.earlyExitDisabledShare6,
  }),
  BRB: list.of(0.0211, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:338, 2024',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  BRN: list.of(0.0184, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8230, 2025',
    note: note.earlyExitDisabledShare,
  }),
  BTN: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:625, 2025',
    note: note.earlyExitDisabledShare6,
  }),
  BWA: list.of(0.0184, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15710, 2024',
    note: note.earlyExitDisabledShare6,
  }),
  CAN: list.of(0.0195, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:147, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  CHE: list.of(0.0206, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:253, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  CHL: list.of(0.0198, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:460, 2025',
    note: note.earlyExitDisabledShare12,
  }),
  CHN: highIncome,
  CIV: list.of(0.0181, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16197, 2022',
    note: note.earlyExitDisabledShare4,
  }),
  CMR: list.of(0.0175, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:7419, 2021',
    note: note.earlyExitDisabledShare4,
  }),
  COD: list.of(0.0171, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7091, 2020',
    note: note.earlyExitDisabledShare3,
  }),
  COG: highIncome,
  COL: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:358, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  COM: list.of(0.0188, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14125, 2021',
    note: note.earlyExitDisabledShare7,
  }),
  CPV: list.of(0.0179, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7395, 2017',
    note: note.earlyExitDisabledShare,
  }),
  CRI: list.of(0.0194, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12883, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  CUB: highIncome,
  CYP: list.of(0.0202, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:36, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  CZE: list.of(0.0222, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:149, 2025',
    note: note.earlyExitDisabledShare13,
  }),
  DEU: list.of(0.0211, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  DJI: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16955, 2025',
    note: note.earlyExitDisabledShare,
  }),
  DNK: list.of(0.0204, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2487, 2025',
    note: note.earlyExitDisabledShare15,
  }),
  DOM: list.of(0.0188, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13413, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  DZA: list.of(0.0178, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:269, 2017',
    note: '8% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ECU: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025',
    note: note.earlyExitDisabledShare12,
  }),
  EGY: list.of(0.0195, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:582, 2025',
  }),
  ESP: list.of(0.0221, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2244, 2025',
    note: note.earlyExitDisabledShare12,
  }),
  EST: list.of(0.0208, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:42, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ETH: list.of(0.0164, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1126, 2021',
    note: note.earlyExitDisabledShare2,
  }),
  FIN: list.of(0.0207, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2486, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  FJI: list.of(0.0192, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1135, 2024',
    note: note.earlyExitDisabledShare6,
  }),
  FRA: list.of(0.0211, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:148, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  GAB: list.of(0.0195, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:583, 2024',
    note: note.earlyExitDisabledShare4,
  }),
  GBR: list.of(0.0201, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:666, 2025',
    note: note.earlyExitDisabledShare12,
  }),
  GEO: list.of(0.0209, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13950, 2025',
    note: '40% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  GHA: list.of(0.0191, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1163, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  GIN: list.of(0.0182, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15631, 2019',
    note: note.earlyExitDisabledShare7,
  }),
  GMB: list.of(0.0167, 2026, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7014, 2026',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  GNB: list.of(0.0169, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15952, 2022',
    note: note.earlyExitDisabledShare3,
  }),
  GRC: list.of(0.0223, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:317, 2025',
    note: note.earlyExitDisabledShare13,
  }),
  GTM: list.of(0.017, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:660, 2025',
    note: note.earlyExitDisabledShare3,
  }),
  GUM: highIncome,
  GUY: list.of(0.0179, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1214, 2024',
    note: note.earlyExitDisabledShare2,
  }),
  HKG: list.of(0.0211, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:231, 2025',
    note: note.earlyExitDisabledShare15,
  }),
  HND: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:504, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  HRV: list.of(0.021, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2251, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  HTI: highIncome,
  HUN: list.of(0.022, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:656, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  IDN: list.of(0.0193, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:510, 2024',
    note: note.earlyExitDisabledShare10,
  }),
  IND: list.of(0.0192, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  IRL: list.of(0.0203, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:772, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  IRN: list.of(0.019, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:675, 2024',
    note: note.earlyExitDisabledShare,
  }),
  IRQ: list.of(0.0179, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16073, 2021',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ISL: list.of(0.0193, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2255, 2025',
    note: note.earlyExitDisabledShare11,
  }),
  ISR: highIncome,
  ITA: list.of(0.0228, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2238, 2025',
    note: '27% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  JAM: list.of(0.0191, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:65, 2024',
    note: note.earlyExitDisabledShare10,
  }),
  JOR: list.of(0.0171, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:682, 2025',
    note: '5% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  JPN: list.of(0.0212, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:259, 2025',
    note: '33% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  KAZ: list.of(0.0188, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:632, 2022',
    note: note.earlyExitDisabledShare2,
  }),
  KEN: list.of(0.0179, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:3465, 2021',
    note: note.earlyExitDisabledShare8,
  }),
  KGZ: list.of(0.0187, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:496, 2023',
  }),
  KHM: list.of(0.0181, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1321, 2025',
    note: note.earlyExitDisabledShare7,
  }),
  KOR: list.of(0.0214, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:222, 2025',
    note: '36% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  KWT: highIncome,
  LAO: list.of(0.0181, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:6651, 2022',
    note: note.earlyExitDisabledShare4,
  }),
  LBN: list.of(0.0187, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14074, 2019',
    note: note.earlyExitDisabledShare7,
  }),
  LBR: list.of(0.0173, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16, 2017',
    note: note.earlyExitDisabledShare2,
  }),
  LBY: highIncome,
  LCA: list.of(0.021, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1352, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  LKA: list.of(0.0208, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1359, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  LSO: list.of(0.0183, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13, 2024',
    note: note.earlyExitDisabledShare10,
  }),
  LTU: list.of(0.0209, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2245, 2025',
    note: note.earlyExitDisabledShare15,
  }),
  LUX: list.of(0.0199, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2261, 2025',
    note: note.earlyExitDisabledShare4,
  }),
  LVA: list.of(0.0211, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2246, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MAC: list.of(0.0196, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:241, 2016',
  }),
  MAR: highIncome,
  MDA: list.of(0.0204, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:571, 2025',
    note: '39% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MDG: list.of(0.0168, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:220, 2022',
    note: note.earlyExitDisabledShare,
  }),
  MDV: list.of(0.0162, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17293, 2025',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MEX: list.of(0.0193, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:463, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  MKD: list.of(0.021, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:501, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  MLI: list.of(0.0175, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:219, 2024',
    note: note.earlyExitDisabledShare3,
  }),
  MLT: list.of(0.0187, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:341, 2025',
    note: note.earlyExitDisabledShare3,
  }),
  MMR: list.of(0.0183, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7009, 2020',
    note: note.earlyExitDisabledShare3,
  }),
  MNE: list.of(0.0202, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14129, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  MNG: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:702, 2025',
    note: note.earlyExitDisabledShare,
  }),
  MOZ: list.of(0.0168, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:8363, 2022',
    note: note.earlyExitDisabledShare4,
  }),
  MRT: list.of(0.0183, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17292, 2025',
  }),
  MUS: list.of(0.0199, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:82, 2024',
    note: note.earlyExitDisabledShare7,
  }),
  MWI: list.of(0.0163, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7392, 2020',
    note: note.earlyExitDisabledShare3,
  }),
  MYS: highIncome,
  NAM: list.of(0.0175, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1467, 2023',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  NCL: list.of(0.0203, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15961, 2024',
  }),
  NER: list.of(0.0173, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:13367, 2022',
  }),
  NGA: list.of(0.0178, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8313, 2025',
    note: note.earlyExitDisabledShare4,
  }),
  NIC: highIncome,
  NLD: list.of(0.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2236, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  NOR: list.of(0.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2250, 2025',
    note: note.earlyExitDisabledShare13,
  }),
  NPL: list.of(0.0177, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7344, 2022',
    note: note.earlyExitDisabledShare,
  }),
  NZL: list.of(0.0197, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:117, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  OMN: highIncome,
  PAK: list.of(0.0176, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:538, 2025',
    note: note.earlyExitDisabledShare2,
  }),
  PAN: list.of(0.0204, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:511, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  PER: list.of(0.0186, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16208, 2025',
    note: note.earlyExitDisabledShare12,
  }),
  PHL: list.of(0.0188, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:629, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  PNG: list.of(0.0178, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:16221, 2022',
    note: note.earlyExitDisabledShare3,
  }),
  POL: list.of(0.0208, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:432, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  PRI: list.of(0.0201, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1553, 2020',
    note: note.earlyExitDisabledShare8,
  }),
  PRT: list.of(0.0218, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2252, 2025',
    note: note.earlyExitDisabledShare15,
  }),
  PRY: list.of(0.0182, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:14043, 2025',
    note: note.earlyExitDisabledShare7,
  }),
  PSE: list.of(0.0176, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:592, 2025',
    note: '10% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  PYF: highIncome,
  QAT: list.of(0.0164, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:696, 2024',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ROU: list.of(0.0221, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:436, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  RUS: list.of(0.0206, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:120, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  RWA: list.of(0.0172, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1590, 2025',
  }),
  SAU: highIncome,
  SDN: list.of(0.0181, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1603, 2022',
    note: note.earlyExitDisabledShare8,
  }),
  SEN: list.of(0.0172, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13368, 2025',
    note: note.earlyExitDisabledShare2,
  }),
  SGP: list.of(0.0207, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:5873, 2025',
    note: '29% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  SLB: highIncome,
  SLE: list.of(0.0175, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15953, 2018',
    note: note.earlyExitDisabledShare3,
  }),
  SLV: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:461, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  SOM: list.of(0.0176, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15656, 2019',
    note: note.earlyExitDisabledShare,
  }),
  SRB: list.of(0.0213, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:467, 2025',
    note: '27% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  STP: list.of(0.0171, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16233, 2017',
    note: note.earlyExitDisabledShare,
  }),
  SUR: list.of(0.0198, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15691, 2022',
  }),
  SVK: list.of(0.0215, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:398, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  SVN: list.of(0.0217, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:446, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  SWE: list.of(0.0205, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2519, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  SWZ: list.of(0.0189, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1672, 2025',
  }),
  TCD: list.of(0.018, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15712, 2022',
    note: note.earlyExitDisabledShare6,
  }),
  TGO: list.of(0.0185, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16196, 2022',
    note: note.earlyExitDisabledShare7,
  }),
  THA: list.of(0.0206, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:741, 2025',
    note: note.earlyExitDisabledShare14,
  }),
  TJK: list.of(0.0188, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:498, 2016',
    note: note.earlyExitDisabledShare2,
  }),
  TKM: highIncome,
  TLS: list.of(0.0183, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:7002, 2022',
    note: note.earlyExitDisabledShare10,
  }),
  TON: list.of(0.019, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16119, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  TTO: list.of(0.0198, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:549, 2024',
    note: note.earlyExitDisabledShare6,
  }),
  TUN: list.of(0.0199, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:743, 2023',
    note: note.earlyExitDisabledShare4,
  }),
  TUR: list.of(0.0188, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:622, 2025',
    note: note.earlyExitDisabledShare4,
  }),
  TWN: list.of(0.0201, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1733, 2020',
    note: note.earlyExitDisabledShare7,
  }),
  TZA: list.of(0.0168, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1743, 2025',
    note: note.earlyExitDisabledShare3,
  }),
  UGA: list.of(0.0165, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1745, 2024',
    note: note.earlyExitDisabledShare2,
  }),
  UKR: list.of(0.0197, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:475, 2017',
    note: note.earlyExitDisabledShare4,
  }),
  URY: list.of(0.0198, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:348, 2025',
    note: note.earlyExitDisabledShare9,
  }),
  USA: list.of(0.0197, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025',
    note: note.earlyExitDisabledShare13,
  }),
  UZB: list.of(0.018, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15965, 2020',
    note: '7% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  VCT: highIncome,
  VEN: list.of(0.0184, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:382, 2020',
  }),
  VNM: list.of(0.02, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1788, 2024',
    note: note.earlyExitDisabledShare11,
  }),
  VUT: list.of(0.0182, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16938, 2025',
    note: note.earlyExitDisabledShare7,
  }),
  WSM: list.of(0.019, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1794, 2022',
    note: note.earlyExitDisabledShare4,
  }),
  YEM: highIncome,
  ZAF: list.of(0.0193, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:595, 2025',
    note: note.earlyExitDisabledShare3,
  }),
  ZMB: list.of(0.0169, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2212, 2024',
    note: note.earlyExitDisabledShare,
  }),
  ZWE: list.of(0.0179, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1823, 2025',
    note: note.earlyExitDisabledShare8,
  }),
  ATG: list.of(0.02, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16714, 2023',
    note: note.earlyExitDisabledShare9,
  }),
  COK: list.of(0.0204, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15665, 2023',
    note: note.earlyExitDisabledShare15,
  }),
  CUW: list.of(0.022, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12900, 2018',
    note: note.earlyExitDisabledShare12,
  }),
  CYM: list.of(0.0198, 2015, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:30, 2015',
    note: note.earlyExitDisabledShare4,
  }),
  FLK: list.of(0.0204, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1140, 2016',
    note: note.earlyExitDisabledShare12,
  }),
  GNQ: list.of(0.0195, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16937, 2023',
    note: note.earlyExitDisabledShare14,
  }),
  GRD: list.of(0.0188, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1193, 2023',
    note: note.earlyExitDisabledShare12,
  }),
  IMN: list.of(0.0214, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1248, 2016',
    note: note.earlyExitDisabledShare12,
  }),
  KIR: list.of(0.0175, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15723, 2023',
    note: note.earlyExitDisabledShare3,
  }),
  MCO: list.of(0.022, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1389, 2016',
    note: note.earlyExitDisabledShare15,
  }),
  MHL: list.of(0.0189, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1406, 2021',
  }),
  MSR: list.of(0.0205, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15746, 2020',
    note: note.earlyExitDisabledShare12,
  }),
  NIU: list.of(0.0194, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1497, 2022',
    note: note.earlyExitDisabledShare13,
  }),
  NRU: list.of(0.0166, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14049, 2024',
    note: note.earlyExitDisabledShare,
  }),
  PLW: list.of(0.0213, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14046, 2023',
    note: note.earlyExitDisabledShare11,
  }),
  SYC: list.of(0.0206, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2524, 2025',
    note: note.earlyExitDisabledShare10,
  }),
  TUV: list.of(0.0171, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1732, 2022',
    note: note.earlyExitDisabledShare,
  }),
  WLF: list.of(0.0207, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 6) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:12841, 2023',
    note: '30% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
} satisfies ByCountry;
