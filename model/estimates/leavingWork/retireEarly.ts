/** Of those who lose a job, the share who retire, from the age of the workers. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listCpsDws2026 = guesses(
  'share',
  from.cpsDws2026,
  'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15715, {year}',
  { error: noneKnown, note: note.earlyExitRetireShare5, method: method.earlyExitAgeMix },
);
const listOurFill = guesses('share', from.ourFill, 'Median of 66 countries: High income', {
  error: noneKnown,
  note: 'Estimated, not measured; donors have values from different years, reference year {year}',
  method: method.fillMedian,
});

const asiaAndThePacificUpperMiddleIncome = listOurFill.of(0.0365, 2025, {
  at: 'Median of 14 countries: Asia and the Pacific, Upper-middle income',
});
const africaLowerMiddleIncome = listOurFill.of(0.0314, 2025, {
  at: 'Median of 22 countries: Africa, Lower-middle income',
});
const americasUpperMiddleIncome = listOurFill.of(0.04425, 2025, {
  at: 'Median of 16 countries: Americas, Upper-middle income',
});
const asiaAndThePacificHighIncome = listOurFill.of(0.0467, 2025, {
  at: 'Median of 14 countries: Asia and the Pacific, High income',
});

export const retireEarly = {
  AFG: listCpsDws2026.of(0.021, 2021, {
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  AGO: listCpsDws2026.of(0.0293, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13951, 2025',
    note: note.earlyExitRetireShare2,
  }),
  ALB: listCpsDws2026.of(0.0736, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:480, 2024',
    note: '33% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ARE: listCpsDws2026.of(0.0098, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:716, 2025',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ARG: listCpsDws2026.of(0.0376, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:150, 2025',
    note: note.earlyExitRetireShare8,
  }),
  ARM: listCpsDws2026.of(0.0763, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:173, 2023',
    note: '32% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  AUS: listCpsDws2026.of(0.0416, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:518, 2025',
    note: note.earlyExitRetireShare9,
  }),
  AUT: listCpsDws2026.of(0.0324, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:103, 2025',
    note: note.earlyExitRetireShare11,
  }),
  AZE: listCpsDws2026.of(0.0177, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:125, 2022',
    note: note.earlyExitRetireShare2,
  }),
  BDI: listCpsDws2026.of(0.0358, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7040, 2020',
  }),
  BEL: listCpsDws2026.of(0.0333, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2257, 2025',
    note: note.earlyExitRetireShare11,
  }),
  BEN: listCpsDws2026.of(0.0304, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:426, 2022',
    note: note.earlyExitRetireShare3,
  }),
  BFA: listCpsDws2026.of(0.0337, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:904, 2025',
  }),
  BGD: listCpsDws2026.of(0.0312, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:673, 2024',
    note: note.earlyExitRetireShare4,
  }),
  BGR: listCpsDws2026.of(0.0477, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2258, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  BHR: listOurFill.of(0.04145, 2025),
  BHS: listCpsDws2026.of(0.0419, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17, 2024',
    note: note.earlyExitRetireShare10,
  }),
  BIH: listCpsDws2026.of(0.0388, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:493, 2025',
    note: note.earlyExitRetireShare11,
  }),
  BLR: listCpsDws2026.of(0.03, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13362, 2024',
    note: note.earlyExitRetireShare8,
  }),
  BLZ: listCpsDws2026.of(0.0374, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:934, 2025',
    note: note.earlyExitRetireShare7,
  }),
  BOL: listCpsDws2026.of(0.0543, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:74, 2025',
    note: note.earlyExitRetireShare11,
  }),
  BRA: listCpsDws2026.of(0.0322, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:6355, 2025',
    note: note.earlyExitRetireShare6,
  }),
  BRB: listCpsDws2026.of(0.0515, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:338, 2024',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  BRN: listCpsDws2026.of(0.0184, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8230, 2025',
    note: note.earlyExitRetireShare,
  }),
  BTN: listCpsDws2026.of(0.0379, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:625, 2025',
    note: note.earlyExitRetireShare6,
  }),
  BWA: listCpsDws2026.of(0.0382, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15710, 2024',
    note: note.earlyExitRetireShare6,
  }),
  CAN: listCpsDws2026.of(0.044, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:147, 2025',
    note: note.earlyExitRetireShare11,
  }),
  CHE: listCpsDws2026.of(0.0449, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:253, 2025',
    note: note.earlyExitRetireShare14,
  }),
  CHL: listCpsDws2026.of(0.0487, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:460, 2025',
    note: note.earlyExitRetireShare12,
  }),
  CHN: asiaAndThePacificUpperMiddleIncome,
  CIV: listCpsDws2026.of(0.0296, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16197, 2022',
    note: note.earlyExitRetireShare4,
  }),
  CMR: listCpsDws2026.of(0.0335, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:7419, 2021',
    note: note.earlyExitRetireShare4,
  }),
  COD: listCpsDws2026.of(0.0305, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7091, 2020',
    note: note.earlyExitRetireShare3,
  }),
  COG: africaLowerMiddleIncome,
  COL: listCpsDws2026.of(0.0422, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:358, 2025',
    note: note.earlyExitRetireShare8,
  }),
  COM: listCpsDws2026.of(0.0426, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14125, 2021',
    note: note.earlyExitRetireShare7,
  }),
  CPV: listCpsDws2026.of(0.0189, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7395, 2017',
    note: note.earlyExitRetireShare,
  }),
  CRI: listCpsDws2026.of(0.0411, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12883, 2025',
    note: note.earlyExitRetireShare10,
  }),
  CUB: americasUpperMiddleIncome,
  CYP: listCpsDws2026.of(0.0407, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:36, 2025',
    note: note.earlyExitRetireShare11,
  }),
  CZE: listCpsDws2026.of(0.0419, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:149, 2025',
    note: note.earlyExitRetireShare13,
  }),
  DEU: listCpsDws2026.of(0.0512, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2242, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  DJI: listCpsDws2026.of(0.0207, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16955, 2025',
    note: note.earlyExitRetireShare,
  }),
  DNK: listCpsDws2026.of(0.0498, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2487, 2025',
    note: note.earlyExitRetireShare15,
  }),
  DOM: listCpsDws2026.of(0.0469, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13413, 2025',
    note: note.earlyExitRetireShare10,
  }),
  DZA: listCpsDws2026.of(0.0149, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:269, 2017',
    note: '8% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ECU: listCpsDws2026.of(0.0537, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:19, 2025',
    note: note.earlyExitRetireShare12,
  }),
  EGY: listCpsDws2026.of(0.0256, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:582, 2025',
  }),
  ESP: listCpsDws2026.of(0.0355, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2244, 2025',
    note: note.earlyExitRetireShare12,
  }),
  EST: listCpsDws2026.of(0.0565, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:42, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ETH: listCpsDws2026.of(0.0304, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1126, 2021',
    note: note.earlyExitRetireShare2,
  }),
  FIN: listCpsDws2026.of(0.0471, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2486, 2025',
    note: note.earlyExitRetireShare14,
  }),
  FJI: listCpsDws2026.of(0.0331, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1135, 2024',
    note: note.earlyExitRetireShare6,
  }),
  FRA: listCpsDws2026.of(0.035, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:148, 2025',
    note: note.earlyExitRetireShare11,
  }),
  GAB: listCpsDws2026.of(0.0306, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:583, 2024',
    note: note.earlyExitRetireShare4,
  }),
  GBR: listCpsDws2026.of(0.0442, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:666, 2025',
    note: note.earlyExitRetireShare12,
  }),
  GEO: listCpsDws2026.of(0.1101, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13950, 2025',
    note: '40% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  GHA: listCpsDws2026.of(0.0467, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1163, 2025',
    note: note.earlyExitRetireShare9,
  }),
  GIN: listCpsDws2026.of(0.0407, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15631, 2019',
    note: note.earlyExitRetireShare7,
  }),
  GMB: listCpsDws2026.of(0.0213, 2026, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7014, 2026',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  GNB: listCpsDws2026.of(0.0311, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15952, 2022',
    note: note.earlyExitRetireShare3,
  }),
  GRC: listCpsDws2026.of(0.0395, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:317, 2025',
    note: note.earlyExitRetireShare13,
  }),
  GTM: listCpsDws2026.of(0.0327, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:660, 2025',
    note: note.earlyExitRetireShare3,
  }),
  GUM: asiaAndThePacificHighIncome,
  GUY: listCpsDws2026.of(0.0253, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1214, 2024',
    note: note.earlyExitRetireShare2,
  }),
  HKG: listCpsDws2026.of(0.0518, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:231, 2025',
    note: note.earlyExitRetireShare15,
  }),
  HND: listCpsDws2026.of(0.0481, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:504, 2025',
    note: note.earlyExitRetireShare9,
  }),
  HRV: listCpsDws2026.of(0.0317, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2251, 2025',
    note: note.earlyExitRetireShare9,
  }),
  HTI: listOurFill.of(0.03085, 2025, { at: 'Median of 42 countries: Lower-middle income' }),
  HUN: listCpsDws2026.of(0.037, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:656, 2025',
    note: note.earlyExitRetireShare11,
  }),
  IDN: listCpsDws2026.of(0.0468, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:510, 2024',
    note: note.earlyExitRetireShare10,
  }),
  IND: listCpsDws2026.of(0.0378, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14121, 2025',
    note: note.earlyExitRetireShare8,
  }),
  IRL: listCpsDws2026.of(0.0408, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:772, 2025',
    note: note.earlyExitRetireShare10,
  }),
  IRN: listCpsDws2026.of(0.0218, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:675, 2024',
    note: note.earlyExitRetireShare,
  }),
  IRQ: listCpsDws2026.of(0.0165, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16073, 2021',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ISL: listCpsDws2026.of(0.0473, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2255, 2025',
    note: note.earlyExitRetireShare11,
  }),
  ISR: listOurFill.of(0.04195, 2025, {
    at: 'Median of 34 countries: Europe and Central Asia, High income',
  }),
  ITA: listCpsDws2026.of(0.0461, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2238, 2025',
    note: '27% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  JAM: listCpsDws2026.of(0.0462, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:65, 2024',
    note: note.earlyExitRetireShare10,
  }),
  JOR: listCpsDws2026.of(0.0104, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:682, 2025',
    note: '5% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  JPN: listCpsDws2026.of(0.0829, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:259, 2025',
    note: '33% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  KAZ: listCpsDws2026.of(0.0181, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:632, 2022',
    note: note.earlyExitRetireShare2,
  }),
  KEN: listCpsDws2026.of(0.0459, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:3465, 2021',
    note: note.earlyExitRetireShare8,
  }),
  KGZ: listCpsDws2026.of(0.0275, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:496, 2023',
  }),
  KHM: listCpsDws2026.of(0.0403, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1321, 2025',
    note: note.earlyExitRetireShare7,
  }),
  KOR: listCpsDws2026.of(0.0923, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:222, 2025',
    note: '36% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  KWT: listOurFill.of(0.04145, 2025),
  LAO: listCpsDws2026.of(0.0308, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:6651, 2022',
    note: note.earlyExitRetireShare4,
  }),
  LBN: listCpsDws2026.of(0.0368, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14074, 2019',
    note: note.earlyExitRetireShare7,
  }),
  LBR: listCpsDws2026.of(0.0308, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16, 2017',
    note: note.earlyExitRetireShare2,
  }),
  LBY: listOurFill.of(0.0282, 2025, { at: 'Median of 7 countries: Africa, Upper-middle income' }),
  LCA: listCpsDws2026.of(0.0601, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1352, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  LKA: listCpsDws2026.of(0.0554, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1359, 2025',
    note: note.earlyExitRetireShare14,
  }),
  LSO: listCpsDws2026.of(0.0509, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13, 2024',
    note: note.earlyExitRetireShare10,
  }),
  LTU: listCpsDws2026.of(0.0496, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2245, 2025',
    note: note.earlyExitRetireShare15,
  }),
  LUX: listCpsDws2026.of(0.0218, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2261, 2025',
    note: note.earlyExitRetireShare4,
  }),
  LVA: listCpsDws2026.of(0.059, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2246, 2025',
    note: '28% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MAC: listCpsDws2026.of(0.0263, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:241, 2016',
  }),
  MAR: africaLowerMiddleIncome,
  MDA: listCpsDws2026.of(0.1089, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:571, 2025',
    note: '39% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MDG: listCpsDws2026.of(0.0257, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:220, 2022',
    note: note.earlyExitRetireShare,
  }),
  MDV: listCpsDws2026.of(0.0122, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17293, 2025',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  MEX: listCpsDws2026.of(0.0423, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:463, 2025',
    note: note.earlyExitRetireShare9,
  }),
  MKD: listCpsDws2026.of(0.0303, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:501, 2025',
    note: note.earlyExitRetireShare9,
  }),
  MLI: listCpsDws2026.of(0.0277, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:219, 2024',
    note: note.earlyExitRetireShare3,
  }),
  MLT: listCpsDws2026.of(0.0242, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:341, 2025',
    note: note.earlyExitRetireShare3,
  }),
  MMR: listCpsDws2026.of(0.0236, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:7009, 2020',
    note: note.earlyExitRetireShare3,
  }),
  MNE: listCpsDws2026.of(0.0383, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:14129, 2025',
    note: note.earlyExitRetireShare10,
  }),
  MNG: listCpsDws2026.of(0.02, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:702, 2025',
    note: note.earlyExitRetireShare,
  }),
  MOZ: listCpsDws2026.of(0.0363, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:8363, 2022',
    note: note.earlyExitRetireShare4,
  }),
  MRT: listCpsDws2026.of(0.0319, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:17292, 2025',
  }),
  MUS: listCpsDws2026.of(0.0282, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:82, 2024',
    note: note.earlyExitRetireShare7,
  }),
  MWI: listCpsDws2026.of(0.0349, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7392, 2020',
    note: note.earlyExitRetireShare3,
  }),
  MYS: asiaAndThePacificUpperMiddleIncome,
  NAM: listCpsDws2026.of(0.0168, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1467, 2023',
    note: '9% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  NCL: listCpsDws2026.of(0.025, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15961, 2024',
  }),
  NER: listCpsDws2026.of(0.0368, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:13367, 2022',
  }),
  NGA: listCpsDws2026.of(0.032, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:8313, 2025',
    note: note.earlyExitRetireShare4,
  }),
  NIC: listOurFill.of(0.03085, 2025, { at: 'Median of 42 countries: Lower-middle income' }),
  NLD: listCpsDws2026.of(0.0466, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2236, 2025',
    note: note.earlyExitRetireShare14,
  }),
  NOR: listCpsDws2026.of(0.0463, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2250, 2025',
    note: note.earlyExitRetireShare13,
  }),
  NPL: listCpsDws2026.of(0.0219, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:7344, 2022',
    note: note.earlyExitRetireShare,
  }),
  NZL: listCpsDws2026.of(0.0554, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:117, 2025',
    note: note.earlyExitRetireShare14,
  }),
  OMN: listOurFill.of(0.04145, 2025),
  PAK: listCpsDws2026.of(0.0246, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:538, 2025',
    note: note.earlyExitRetireShare2,
  }),
  PAN: listCpsDws2026.of(0.0607, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:511, 2025',
    note: '26% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  PER: listCpsDws2026.of(0.0544, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16208, 2025',
    note: note.earlyExitRetireShare12,
  }),
  PHL: listCpsDws2026.of(0.0399, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:629, 2025',
    note: note.earlyExitRetireShare8,
  }),
  PNG: listCpsDws2026.of(0.0292, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:16221, 2022',
    note: note.earlyExitRetireShare3,
  }),
  POL: listCpsDws2026.of(0.0324, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:432, 2025',
    note: note.earlyExitRetireShare8,
  }),
  PRI: listCpsDws2026.of(0.0369, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1553, 2020',
    note: note.earlyExitRetireShare8,
  }),
  PRT: listCpsDws2026.of(0.0473, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2252, 2025',
    note: note.earlyExitRetireShare15,
  }),
  PRY: listCpsDws2026.of(0.0406, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:14043, 2025',
    note: note.earlyExitRetireShare7,
  }),
  PSE: listCpsDws2026.of(0.0193, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:592, 2025',
    note: '10% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  PYF: asiaAndThePacificHighIncome,
  QAT: listCpsDws2026.of(0.0112, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:696, 2024',
    note: '6% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  ROU: listCpsDws2026.of(0.0266, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:436, 2025',
    note: note.earlyExitRetireShare9,
  }),
  RUS: listCpsDws2026.of(0.0322, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:120, 2025',
    note: note.earlyExitRetireShare8,
  }),
  RWA: listCpsDws2026.of(0.038, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1590, 2025',
  }),
  SAU: listOurFill.of(0.04145, 2025),
  SDN: listCpsDws2026.of(0.0468, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1603, 2022',
    note: note.earlyExitRetireShare8,
  }),
  SEN: listCpsDws2026.of(0.0256, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:13368, 2025',
    note: note.earlyExitRetireShare2,
  }),
  SGP: listCpsDws2026.of(0.0708, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:5873, 2025',
    note: '29% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  SLB: listOurFill.of(0.031, 2025, {
    at: 'Median of 12 countries: Asia and the Pacific, Lower-middle income',
  }),
  SLE: listCpsDws2026.of(0.0309, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:15953, 2018',
    note: note.earlyExitRetireShare3,
  }),
  SLV: listCpsDws2026.of(0.0468, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BX:461, 2025',
    note: note.earlyExitRetireShare10,
  }),
  SOM: listCpsDws2026.of(0.0239, 2019, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15656, 2019',
    note: note.earlyExitRetireShare,
  }),
  SRB: listCpsDws2026.of(0.0609, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:467, 2025',
    note: '27% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  STP: listCpsDws2026.of(0.0244, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16233, 2017',
    note: note.earlyExitRetireShare,
  }),
  SUR: listCpsDws2026.of(0.0234, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15691, 2022',
  }),
  SVK: listCpsDws2026.of(0.0341, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:398, 2025',
    note: note.earlyExitRetireShare10,
  }),
  SVN: listCpsDws2026.of(0.0311, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:446, 2025',
    note: note.earlyExitRetireShare10,
  }),
  SWE: listCpsDws2026.of(0.0494, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2519, 2025',
    note: note.earlyExitRetireShare14,
  }),
  SWZ: listCpsDws2026.of(0.0309, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1672, 2025',
  }),
  TCD: listCpsDws2026.of(0.0416, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15712, 2022',
    note: note.earlyExitRetireShare6,
  }),
  TGO: listCpsDws2026.of(0.0407, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16196, 2022',
    note: note.earlyExitRetireShare7,
  }),
  THA: listCpsDws2026.of(0.0504, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:741, 2025',
    note: note.earlyExitRetireShare14,
  }),
  TJK: listCpsDws2026.of(0.0185, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:498, 2016',
    note: note.earlyExitRetireShare2,
  }),
  TKM: listOurFill.of(0.0383, 2025, {
    at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
  }),
  TLS: listCpsDws2026.of(0.0522, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:7002, 2022',
    note: note.earlyExitRetireShare10,
  }),
  TON: listCpsDws2026.of(0.041, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16119, 2025',
    note: note.earlyExitRetireShare8,
  }),
  TTO: listCpsDws2026.of(0.0283, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:549, 2024',
    note: note.earlyExitRetireShare6,
  }),
  TUN: listCpsDws2026.of(0.0237, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:743, 2023',
    note: note.earlyExitRetireShare4,
  }),
  TUR: listCpsDws2026.of(0.0297, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:622, 2025',
    note: note.earlyExitRetireShare4,
  }),
  TWN: listCpsDws2026.of(0.0308, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1733, 2020',
    note: note.earlyExitRetireShare7,
  }),
  TZA: listCpsDws2026.of(0.0325, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1743, 2025',
    note: note.earlyExitRetireShare3,
  }),
  UGA: listCpsDws2026.of(0.0303, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1745, 2024',
    note: note.earlyExitRetireShare2,
  }),
  UKR: listCpsDws2026.of(0.0199, 2017, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:475, 2017',
    note: note.earlyExitRetireShare4,
  }),
  URY: listCpsDws2026.of(0.0399, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:348, 2025',
    note: note.earlyExitRetireShare9,
  }),
  USA: listCpsDws2026.of(0.0517, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:453, 2025',
    note: note.earlyExitRetireShare13,
  }),
  UZB: listCpsDws2026.of(0.0095, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15965, 2020',
    note: '7% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
  VCT: americasUpperMiddleIncome,
  VEN: listCpsDws2026.of(0.0305, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:382, 2020',
  }),
  VNM: listCpsDws2026.of(0.047, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1788, 2024',
    note: note.earlyExitRetireShare11,
  }),
  VUT: listCpsDws2026.of(0.0413, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16938, 2025',
    note: note.earlyExitRetireShare7,
  }),
  WSM: listCpsDws2026.of(0.0274, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1794, 2022',
    note: note.earlyExitRetireShare4,
  }),
  YEM: listOurFill.of(0.0309, 2025, { at: 'Median of 19 countries: Low income' }),
  ZAF: listCpsDws2026.of(0.0227, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:595, 2025',
    note: note.earlyExitRetireShare3,
  }),
  ZMB: listCpsDws2026.of(0.0271, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2212, 2024',
    note: note.earlyExitRetireShare,
  }),
  ZWE: listCpsDws2026.of(0.0473, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1823, 2025',
    note: note.earlyExitRetireShare8,
  }),
  ATG: listCpsDws2026.of(0.0353, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:16714, 2023',
    note: note.earlyExitRetireShare9,
  }),
  COK: listCpsDws2026.of(0.0494, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15665, 2023',
    note: note.earlyExitRetireShare15,
  }),
  CUW: listCpsDws2026.of(0.0355, 2018, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:12900, 2018',
    note: note.earlyExitRetireShare12,
  }),
  CYM: listCpsDws2026.of(0.0275, 2015, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:30, 2015',
    note: note.earlyExitRetireShare4,
  }),
  FLK: listCpsDws2026.of(0.0477, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1140, 2016',
    note: note.earlyExitRetireShare12,
  }),
  GNQ: listCpsDws2026.of(0.0617, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:16937, 2023',
    note: note.earlyExitRetireShare14,
  }),
  GRD: listCpsDws2026.of(0.0516, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:1193, 2023',
    note: note.earlyExitRetireShare12,
  }),
  IMN: listCpsDws2026.of(0.042, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1248, 2016',
    note: note.earlyExitRetireShare12,
  }),
  KIR: listCpsDws2026.of(0.0257, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:15723, 2023',
    note: note.earlyExitRetireShare3,
  }),
  MCO: listCpsDws2026.of(0.0511, 2016, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1389, 2016',
    note: note.earlyExitRetireShare15,
  }),
  MHL: listCpsDws2026.of(0.0327, 2021, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1406, 2021',
  }),
  MSR: listCpsDws2026.of(0.0465, 2020, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:15746, 2020',
    note: note.earlyExitRetireShare12,
  }),
  NIU: listCpsDws2026.of(0.0544, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1497, 2022',
    note: note.earlyExitRetireShare13,
  }),
  NRU: listCpsDws2026.of(0.0247, 2024, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14049, 2024',
    note: note.earlyExitRetireShare,
  }),
  PLW: listCpsDws2026.of(0.0413, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BB:14046, 2023',
    note: note.earlyExitRetireShare11,
  }),
  SYC: listCpsDws2026.of(0.0359, 2025, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey BA:2524, 2025',
    note: note.earlyExitRetireShare10,
  }),
  TUV: listCpsDws2026.of(0.0193, 2022, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:1732, 2022',
    note: note.earlyExitRetireShare,
  }),
  WLF: listCpsDws2026.of(0.0785, 2023, {
    at: 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR 5) weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey AA:12841, 2023',
    note: '30% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).',
  }),
} satisfies ByCountry;
