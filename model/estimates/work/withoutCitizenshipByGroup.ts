/** Share of the workers of this group who are not citizens of the country. */
import { GROUPS } from '../../kit/names';
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatNoncitizen = guesses(
  'share',
  from.ilostatNoncitizen,
  'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, {year}, survey BA:453, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A {year}',
  { error: noneKnown, note: note.noncitizenShareByGroup2, method: method.migrantsByGroup },
);
const listOurFill = guesses(
  'share',
  from.ourFill,
  'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
  { error: noneKnown, note: note.noncitizenShareByGroup, method: method.migrantsFill },
);
const listEurostatPermits = guesses(
  'share',
  from.eurostatPermits,
  '29359 valid permits for work at the end of {year} (Eurostat migr_resvalid), but only 9858 workers without citizenship in the survey of {year}; groups from the survey of {year}, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
  { error: noneKnown, note: note.noncitizenShareByGroup, method: method.migrantsPermits },
);

const asiaAndThePacificLowerMiddleIncome = listOurFill.of(
  row(GROUPS)([0.0013, 0.0014, 0.0015, 0.0014, 0.0017, 0.0013, 0.0017, 0.0019]),
  2025,
);

export const withoutCitizenshipByGroup = {
  USA: listIlostatNoncitizen.of(
    row(GROUPS)([0.2366, 0.1591, 0.1786, 0.1144, 0.0696, 0.0493, 0.0644, 0.0557]),
    2025,
  ),
  AFG: listOurFill.of(
    row(GROUPS)([0.0003, 0.0008, 0.0006, 0.0008, 0.0007, 0.0005, 0.0007, 0.0006]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
    },
  ),
  AGO: listIlostatNoncitizen.of(
    row(GROUPS)([0.0046, 0.0316, 0.0248, 0.0208, 0.015, 0.0789, 0.0157, 0.0818]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BB:16199, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ALB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0013, 0.0044, 0.0047, 0.0067, 0.0046, 0.0144, 0.0034, 0.0034]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:480, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ARG: listOurFill.of(
    row(GROUPS)([0.0167, 0.0247, 0.025, 0.0279, 0.0228, 0.0169, 0.0196, 0.023]),
    2025,
    {
      at: 'UN migrant stock 4.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  ARM: listIlostatNoncitizen.of(
    row(GROUPS)([0.0023, 0.0103, 0.0078, 0.0103, 0.0081, 0.0057, 0.0067, 0.0062]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BA:867, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  AUS: listIlostatNoncitizen.of(
    row(GROUPS)([0.1418, 0.1249, 0.1415, 0.1391, 0.1269, 0.1249, 0.128, 0.128]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:876, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  AUT: listIlostatNoncitizen.of(
    row(GROUPS)([0.0986, 0.2423, 0.3198, 0.3205, 0.1901, 0.1562, 0.1495, 0.1575]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:103, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  AZE: listOurFill.of(
    row(GROUPS)([0.008, 0.0134, 0.0124, 0.0133, 0.0124, 0.0092, 0.0127, 0.0128]),
    2025,
    {
      at: 'UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  BDI: listIlostatNoncitizen.of(
    row(GROUPS)([0.0004, 0.0263, 0.0092, 0.01, 0.0068, 0.0017, 0.0134, 0.0083]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey BB:7040, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  BEL: listIlostatNoncitizen.of(
    row(GROUPS)([0.0987, 0.1406, 0.1649, 0.1642, 0.1112, 0.0866, 0.1017, 0.1338]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2257, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BEN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0075, 0.0074, 0.0126, 0.0247, 0.0175, 0.0129, 0.0149, 0.0133]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:426, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  BFA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0018, 0.007, 0.0046, 0.008, 0.012, 0.0056, 0.0132, 0.0145]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:15678, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BGD: listOurFill.of(
    row(GROUPS)([0.0008, 0.0009, 0.001, 0.0009, 0.0011, 0.0008, 0.0011, 0.0012]),
    2025,
    {
      at: 'UN migrant stock 1.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income; at most the share born abroad',
    },
  ),
  BGR: listEurostatPermits.of(
    row(GROUPS)([0.0091, 0.0105, 0.0127, 0.0114, 0.009, 0.0067, 0.0085, 0.0081]),
    2025,
  ),
  BHR: listOurFill.of(
    row(GROUPS)([0.7935, 0.8279, 0.8569, 0.8317, 0.7633, 0.7138, 0.7143, 0.7204]),
    2023,
    {
      at: 'Share of all workers from lmra_total_employment; groups in the pattern of 38 countries: High income',
    },
  ),
  BHS: listIlostatNoncitizen.of(
    row(GROUPS)([0.1936, 0.2113, 0.1922, 0.1276, 0.0892, 0.0295, 0.0596, 0.059]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:17, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BIH: listIlostatNoncitizen.of(
    row(GROUPS)([0.0002, 0.0002, 0.0002, 0.0002, 0.0002, 0.0002, 0.0002, 0.0002]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:493, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BLR: listIlostatNoncitizen.of(
    row(GROUPS)([0.0128, 0.0091, 0.0079, 0.0106, 0.0084, 0.0054, 0.0072, 0.0082]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:13362, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BLZ: listOurFill.of(
    row(GROUPS)([0.0677, 0.0977, 0.0986, 0.1092, 0.0907, 0.0685, 0.0787, 0.0913]),
    2025,
    {
      at: 'UN migrant stock 16.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  BOL: listIlostatNoncitizen.of(
    row(GROUPS)([0.0018, 0.0016, 0.0013, 0.0022, 0.0023, 0.0029, 0.0025, 0.0108]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:74, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BRA: listOurFill.of(
    row(GROUPS)([0.0028, 0.0041, 0.0042, 0.0046, 0.0038, 0.0028, 0.0032, 0.0038]),
    2025,
    {
      at: 'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  BRB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0646, 0.0792, 0.0671, 0.075, 0.0778, 0.0424, 0.0771, 0.0837]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:338, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BRN: listIlostatNoncitizen.of(
    row(GROUPS)([0.5705, 0.6918, 0.6581, 0.4183, 0.2122, 0.0901, 0.1749, 0.3259]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:8230, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BTN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0069, 0.0069, 0.0069, 0.0069, 0.0069, 0.0069, 0.0069, 0.0069]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:625, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BWA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0565, 0.1182, 0.1308, 0.0815, 0.0392, 0.0365, 0.0425, 0.1438]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BX:15710, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  CAN: listIlostatNoncitizen.of(
    row(GROUPS)([0.082, 0.0773, 0.0873, 0.0843, 0.0675, 0.0773, 0.0615, 0.0615]),
    2016,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2016, survey AA:976, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  CHE: listIlostatNoncitizen.of(
    row(GROUPS)([0.1766, 0.3545, 0.4194, 0.393, 0.2664, 0.2064, 0.2428, 0.2634]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:253, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  CHL: listIlostatNoncitizen.of(
    row(GROUPS)([0.1009, 0.1098, 0.1219, 0.1471, 0.0908, 0.1238, 0.0669, 0.0886]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:460, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  CHN: listOurFill.of(
    row(GROUPS)([0.0004, 0.0005, 0.0006, 0.0006, 0.0008, 0.0004, 0.0006, 0.0006]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  CIV: listIlostatNoncitizen.of(
    row(GROUPS)([0.2151, 0.1961, 0.1888, 0.2107, 0.0712, 0.1045, 0.0418, 0.0388]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:16197, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  CMR: listIlostatNoncitizen.of(
    row(GROUPS)([0.0174, 0.0137, 0.0164, 0.0254, 0.0155, 0.0165, 0.0097, 0.0113]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BX:7419, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  COD: listIlostatNoncitizen.of(
    row(GROUPS)([0.0009, 0.0012, 0.0012, 0.0034, 0.0019, 0.0012, 0.0026, 0.0011]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey BB:7091, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  COG: listOurFill.of(
    row(GROUPS)([0.0247, 0.0266, 0.0266, 0.0367, 0.0302, 0.0266, 0.0283, 0.0274]),
    2025,
    {
      at: 'UN migrant stock 6.1% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  COL: listIlostatNoncitizen.of(
    row(GROUPS)([0.035, 0.0488, 0.0448, 0.0535, 0.0345, 0.0182, 0.0153, 0.0219]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:358, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  COM: listIlostatNoncitizen.of(
    row(GROUPS)([0.0041, 0.0062, 0.0062, 0.0118, 0.0086, 0.0062, 0.0062, 0.0062]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:14125, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  CPV: listIlostatNoncitizen.of(
    row(GROUPS)([0.0317, 0.0215, 0.0244, 0.0326, 0.0299, 0.0333, 0.0277, 0.0277]),
    2015,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2015, survey BA:7395, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  CRI: listOurFill.of(
    row(GROUPS)([0.0832, 0.0952, 0.0982, 0.0964, 0.0807, 0.0738, 0.076, 0.076]),
    2025,
    {
      at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  CUB: listOurFill.of(
    row(GROUPS)([0.0218, 0.0322, 0.0325, 0.0363, 0.0297, 0.0221, 0.0255, 0.0299]),
    2025,
    { at: 'Median of 29 countries: Upper-middle income' },
  ),
  CYP: listIlostatNoncitizen.of(
    row(GROUPS)([0.3854, 0.321, 0.381, 0.4183, 0.2174, 0.1805, 0.1646, 0.2643]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:36, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  CZE: listIlostatNoncitizen.of(
    row(GROUPS)([0.0586, 0.0685, 0.0774, 0.0655, 0.0486, 0.037, 0.0347, 0.0299]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:149, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DEU: listIlostatNoncitizen.of(
    row(GROUPS)([0.1545, 0.2046, 0.2733, 0.2453, 0.1125, 0.0855, 0.0944, 0.1091]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2242, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DJI: listIlostatNoncitizen.of(
    row(GROUPS)([0.0832, 0.0667, 0.0848, 0.1052, 0.0474, 0.0463, 0.0229, 0.0434]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BX:15732, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  DNK: listIlostatNoncitizen.of(
    row(GROUPS)([0.0941, 0.0682, 0.1084, 0.1017, 0.0795, 0.0542, 0.0688, 0.025]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2487, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DOM: listOurFill.of(
    row(GROUPS)([0.0255, 0.0375, 0.0378, 0.0422, 0.0346, 0.0257, 0.0298, 0.0348]),
    2025,
    {
      at: 'UN migrant stock 6.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  DZA: listOurFill.of(
    row(GROUPS)([0.0024, 0.0048, 0.0038, 0.0046, 0.0029, 0.004, 0.0015, 0.0039]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
    },
  ),
  ECU: listOurFill.of(
    row(GROUPS)([0.0151, 0.0223, 0.0225, 0.0252, 0.0206, 0.0152, 0.0177, 0.0207]),
    2025,
    {
      at: 'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
    },
  ),
  EGY: listOurFill.of(
    row(GROUPS)([0.0041, 0.0044, 0.0044, 0.0061, 0.005, 0.0044, 0.0047, 0.0045]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  ESP: listIlostatNoncitizen.of(
    row(GROUPS)([0.2288, 0.1905, 0.2318, 0.2387, 0.1197, 0.0855, 0.0784, 0.1175]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2244, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  EST: listIlostatNoncitizen.of(
    row(GROUPS)([0.2556, 0.2857, 0.2989, 0.2127, 0.1109, 0.1976, 0.0923, 0.0813]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:42, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ETH: listOurFill.of(
    row(GROUPS)([0.0002, 0.0007, 0.0005, 0.0008, 0.0007, 0.0004, 0.0007, 0.0006]),
    2025,
    {
      at: 'UN migrant stock 0.9% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income; at most the share born abroad',
    },
  ),
  FIN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0808, 0.0823, 0.112, 0.1104, 0.0613, 0.0312, 0.0483, 0.039]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2486, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  FJI: listIlostatNoncitizen.of(
    row(GROUPS)([0.0033, 0.0094, 0.0089, 0.0035, 0.0114, 0.003, 0.0106, 0.0211]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:1135, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  FRA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0644, 0.1014, 0.1201, 0.1285, 0.0699, 0.0497, 0.0493, 0.0451]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:148, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GAB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0885, 0.1945, 0.1769, 0.2631, 0.1134, 0.0358, 0.0514, 0.197]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:583, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  GBR: listIlostatNoncitizen.of(
    row(GROUPS)([0.1581, 0.1533, 0.1883, 0.2128, 0.1807, 0.1418, 0.1563, 0.1319]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:666, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GEO: listIlostatNoncitizen.of(
    row(GROUPS)([0.2067, 0.0929, 0.1014, 0.107, 0.0617, 0.0381, 0.043, 0.0241]),
    2018,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2018, survey BA:13950, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GHA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0027, 0.0065, 0.0062, 0.0053, 0.0031, 0.0043, 0.0025, 0.0024]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1163, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GIN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0028, 0.0028, 0.0019, 0.0026, 0.0053, 0.0028, 0.006, 0.006]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:15631, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  GMB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0303, 0.0863, 0.0731, 0.0807, 0.0626, 0.0271, 0.0623, 0.0673]),
    2026,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2026, survey BA:7014, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2026',
    },
  ),
  GNB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0074, 0.0219, 0.0159, 0.0352, 0.0154, 0.0176, 0.0196, 0.0109]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:15952, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  GRC: listEurostatPermits.of(
    row(GROUPS)([0.037, 0.0604, 0.0751, 0.0576, 0.0169, 0.0184, 0.0101, 0.0204]),
    2025,
    {
      at: '164066 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 123639 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  GTM: listOurFill.of(
    row(GROUPS)([0.002, 0.003, 0.003, 0.0034, 0.0027, 0.002, 0.0023, 0.0028]),
    2025,
    {
      at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  GUM: listOurFill.of(
    row(GROUPS)([0.358, 0.4137, 0.4339, 0.3758, 0.3266, 0.2912, 0.3017, 0.3459]),
    2025,
    {
      at: 'UN migrant stock 50.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  GUY: listOurFill.of(
    row(GROUPS)([0.013, 0.015, 0.0156, 0.0153, 0.0126, 0.0114, 0.0118, 0.0118]),
    2025,
    {
      at: 'UN migrant stock 6.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income; at most the share born abroad',
    },
  ),
  HKG: listOurFill.of(
    row(GROUPS)([0.2938, 0.3448, 0.3637, 0.3099, 0.2657, 0.2346, 0.2437, 0.2829]),
    2025,
    {
      at: 'UN migrant stock 41.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  HND: listOurFill.of(
    row(GROUPS)([0.0016, 0.0018, 0.0018, 0.0022, 0.002, 0.0018, 0.0018, 0.0018]),
    2025,
    {
      at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  HRV: listEurostatPermits.of(
    row(GROUPS)([0.0651, 0.0726, 0.0915, 0.0854, 0.051, 0.0414, 0.0384, 0.045]),
    2025,
    {
      at: '106749 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 13374 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  HTI: listOurFill.of(
    row(GROUPS)([0.0008, 0.0009, 0.0009, 0.0011, 0.001, 0.0009, 0.0009, 0.0009]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  HUN: listEurostatPermits.of(
    row(GROUPS)([0.018, 0.0184, 0.0224, 0.0239, 0.0212, 0.014, 0.0182, 0.0179]),
    2025,
    {
      at: '92660 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 44963 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  IDN: listIlostatNoncitizen.of(row(GROUPS)([0, 0, 0, 0, 0.0001, 0, 0.0001, 0.0001]), 2024, {
    at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:510, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
  }),
  IND: asiaAndThePacificLowerMiddleIncome,
  IRL: listIlostatNoncitizen.of(
    row(GROUPS)([0.2211, 0.2332, 0.2563, 0.2384, 0.2185, 0.1743, 0.2163, 0.1532]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:772, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IRN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0252, 0.0582, 0.0637, 0.0341, 0.0072, 0.0069, 0.0035, 0.0042]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:675, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IRQ: listIlostatNoncitizen.of(
    row(GROUPS)([0.0036, 0.0052, 0.0048, 0.0042, 0.0031, 0.0035, 0.0023, 0.0023]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:16073, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  ISL: listIlostatNoncitizen.of(
    row(GROUPS)([0.2259, 0.2164, 0.2548, 0.2319, 0.1393, 0.2105, 0.1065, 0.0722]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2255, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  ISR: listOurFill.of(
    row(GROUPS)([0.1795, 0.2171, 0.2579, 0.2329, 0.153, 0.1226, 0.1198, 0.1151]),
    2025,
    {
      at: 'UN migrant stock 22.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  ITA: listIlostatNoncitizen.of(
    row(GROUPS)([0.1915, 0.1574, 0.2056, 0.1951, 0.0658, 0.028, 0.0272, 0.0643]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2238, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  JAM: listOurFill.of(
    row(GROUPS)([0.0033, 0.0049, 0.0049, 0.0055, 0.0045, 0.0033, 0.0038, 0.0045]),
    2025,
    {
      at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  JOR: listIlostatNoncitizen.of(
    row(GROUPS)([0.7229, 0.4163, 0.4235, 0.6453, 0.382, 0.1527, 0.0501, 0.0469]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:682, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  JPN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0194, 0.0194, 0.0189, 0.0194, 0.017, 0.0194, 0.0151, 0.0151]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:267, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  KAZ: listOurFill.of(
    row(GROUPS)([0.0389, 0.0641, 0.0597, 0.0639, 0.0597, 0.0445, 0.061, 0.0613]),
    2025,
    {
      at: 'UN migrant stock 10.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  KEN: listOurFill.of(
    row(GROUPS)([0.0077, 0.0082, 0.0082, 0.0115, 0.0094, 0.0083, 0.0088, 0.0085]),
    2025,
    {
      at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  KGZ: listOurFill.of(
    row(GROUPS)([0.0111, 0.0124, 0.0125, 0.0147, 0.0133, 0.0121, 0.0125, 0.0125]),
    2025,
    {
      at: 'UN migrant stock 2.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  KHM: listIlostatNoncitizen.of(
    row(GROUPS)([0.0045, 0.0025, 0.0038, 0.0027, 0.0026, 0.0025, 0.0027, 0.0027]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1321, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  KOR: listOurFill.of(
    row(GROUPS)([0.0245, 0.0308, 0.0334, 0.0264, 0.0214, 0.0182, 0.0191, 0.0233]),
    2025,
    {
      at: 'UN migrant stock 3.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  KWT: listOurFill.of(
    row(GROUPS)([0.8607, 0.8855, 0.9059, 0.8882, 0.8383, 0.8003, 0.8007, 0.8055]),
    2026,
    {
      at: 'Share of all workers from csb_kwt_labour_market; groups in the pattern of 38 countries: High income',
    },
  ),
  LAO: listIlostatNoncitizen.of(
    row(GROUPS)([0.005, 0.0055, 0.0067, 0.0094, 0.0063, 0.0055, 0.0056, 0.0056]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:6651, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  LBN: listIlostatNoncitizen.of(
    row(GROUPS)([0.2887, 0.2875, 0.325, 0.3849, 0.1131, 0.0308, 0.0334, 0.036]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:14074, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  LBR: listIlostatNoncitizen.of(
    row(GROUPS)([0.0157, 0.0769, 0.052, 0.0376, 0.0248, 0.0303, 0.0258, 0.0757]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BA:16, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2017',
    },
  ),
  LBY: listOurFill.of(
    row(GROUPS)([0.05, 0.0947, 0.0774, 0.0921, 0.0604, 0.0799, 0.0321, 0.079]),
    2025,
    {
      at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
    },
  ),
  LCA: listOurFill.of(
    row(GROUPS)([0.0132, 0.0195, 0.0197, 0.022, 0.018, 0.0133, 0.0155, 0.0181]),
    2025,
    {
      at: 'UN migrant stock 4.5% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
    },
  ),
  LKA: listOurFill.of(
    row(GROUPS)([0.0008, 0.0009, 0.0013, 0.0012, 0.0016, 0.0007, 0.0012, 0.0012]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  LSO: listOurFill.of(
    row(GROUPS)([0.0025, 0.0027, 0.0027, 0.0037, 0.003, 0.0027, 0.0028, 0.0027]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  LTU: listEurostatPermits.of(
    row(GROUPS)([0.0639, 0.0776, 0.0851, 0.0795, 0.0738, 0.0499, 0.0669, 0.0484]),
    2025,
    {
      at: '107733 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 49842 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  LUX: listIlostatNoncitizen.of(
    row(GROUPS)([0.4998, 0.6436, 0.665, 0.5763, 0.5446, 0.3385, 0.5526, 0.6568]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2261, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  LVA: listIlostatNoncitizen.of(
    row(GROUPS)([0.1643, 0.1666, 0.1802, 0.1565, 0.0889, 0.1199, 0.0645, 0.0714]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2246, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MAC: listOurFill.of(
    row(GROUPS)([0.424, 0.4821, 0.5028, 0.4428, 0.3903, 0.3516, 0.3632, 0.411]),
    2025,
    {
      at: 'UN migrant stock 59.3% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  MAR: listOurFill.of(
    row(GROUPS)([0.0012, 0.0013, 0.0013, 0.0018, 0.0015, 0.0013, 0.0014, 0.0013]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  MDA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0026, 0.0044, 0.0044, 0.0055, 0.0102, 0.0036, 0.0129, 0.0102]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:571, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  MDG: listIlostatNoncitizen.of(
    row(GROUPS)([0.0016, 0.0021, 0.002, 0.0018, 0.0038, 0.0018, 0.0039, 0.0228]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BX:220, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  MDV: listIlostatNoncitizen.of(
    row(GROUPS)([0.0187, 0.1216, 0.1808, 0.1475, 0.0985, 0.0212, 0.0635, 0.0383]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BB:704, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  MEX: listOurFill.of(
    row(GROUPS)([0.0043, 0.0064, 0.0065, 0.0073, 0.0059, 0.0044, 0.0051, 0.006]),
    2025,
    {
      at: 'UN migrant stock 1.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
    },
  ),
  MKD: listIlostatNoncitizen.of(
    row(GROUPS)([0.0193, 0.0188, 0.017, 0.0139, 0.0155, 0.0165, 0.0161, 0.016]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:501, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  MLI: listIlostatNoncitizen.of(
    row(GROUPS)([0.0019, 0.0088, 0.0085, 0.0105, 0.0111, 0.0065, 0.0099, 0.0072]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:219, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  MLT: listIlostatNoncitizen.of(
    row(GROUPS)([0.4402, 0.4783, 0.5288, 0.4568, 0.3678, 0.2869, 0.3535, 0.3609]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:341, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  MMR: listOurFill.of(
    row(GROUPS)([0.0004, 0.0005, 0.0005, 0.0005, 0.0006, 0.0004, 0.0006, 0.0006]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  MNE: listIlostatNoncitizen.of(
    row(GROUPS)([0.0192, 0.0604, 0.0441, 0.039, 0.0239, 0.0143, 0.0163, 0.0363]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:14129, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MNG: listOurFill.of(
    row(GROUPS)([0.001, 0.0012, 0.0016, 0.0015, 0.0019, 0.0009, 0.0015, 0.0015]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income; at most the share born abroad',
    },
  ),
  MOZ: listOurFill.of(
    row(GROUPS)([0.0016, 0.0048, 0.0035, 0.005, 0.0044, 0.0029, 0.0043, 0.0037]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
    },
  ),
  MRT: listOurFill.of(
    row(GROUPS)([0.0154, 0.0165, 0.0165, 0.023, 0.0188, 0.0166, 0.0176, 0.017]),
    2025,
    {
      at: 'UN migrant stock 3.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  MUS: listIlostatNoncitizen.of(
    row(GROUPS)([0.0757, 0.0911, 0.0743, 0.0703, 0.058, 0.0911, 0.0285, 0.0285]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey AA:1441, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MWI: listIlostatNoncitizen.of(
    row(GROUPS)([0.0011, 0.0009, 0.0013, 0.0012, 0.0046, 0.0009, 0.0053, 0.0019]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:1448, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MYS: listIlostatNoncitizen.of(
    row(GROUPS)([0.18, 0.1129, 0.2547, 0.2122, 0.0723, 0.1129, 0.0379, 0.0379]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:544, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  NAM: listIlostatNoncitizen.of(
    row(GROUPS)([0.1487, 0.0476, 0.0818, 0.0918, 0.0585, 0.0158, 0.0541, 0.0655]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey AA:1467, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  NCL: listOurFill.of(
    row(GROUPS)([0.1854, 0.2235, 0.2382, 0.1972, 0.1652, 0.1436, 0.1499, 0.1775]),
    2025,
    {
      at: 'UN migrant stock 26.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  NER: listIlostatNoncitizen.of(
    row(GROUPS)([0.0052, 0.0138, 0.0106, 0.0105, 0.0064, 0.0062, 0.005, 0.0041]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:13367, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2017',
    },
  ),
  NGA: listOurFill.of(
    row(GROUPS)([0.0024, 0.0025, 0.0025, 0.0035, 0.0029, 0.0025, 0.0027, 0.0026]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  NIC: listOurFill.of(
    row(GROUPS)([0.0025, 0.0028, 0.0028, 0.0033, 0.003, 0.0027, 0.0028, 0.0028]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  NLD: listIlostatNoncitizen.of(
    row(GROUPS)([0.0434, 0.0812, 0.095, 0.0657, 0.0584, 0.0541, 0.0584, 0.0523]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2236, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NOR: listIlostatNoncitizen.of(
    row(GROUPS)([0.1012, 0.1669, 0.1801, 0.1585, 0.0957, 0.0938, 0.0793, 0.0509]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2250, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NPL: listOurFill.of(
    row(GROUPS)([0.0067, 0.0071, 0.0078, 0.0071, 0.0084, 0.0067, 0.0085, 0.0096]),
    2025,
    {
      at: 'UN migrant stock 1.6% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  NZL: listOurFill.of(
    row(GROUPS)([0.1997, 0.2399, 0.2553, 0.2122, 0.1783, 0.1553, 0.162, 0.1913]),
    2025,
    {
      at: 'UN migrant stock 28.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  OMN: estimated(
    share(row(GROUPS)([0.7342, 0.8961, 0.8907, 0.9028, 0.5589, 0.0049, 0.2973, 0.4946])),
    method.migrantsByGroup,
    from.ncsiOmnBulletin.at(
      'Share of all workers from ncsi_omn_bulletin. Occupations of Omanis and others (tables 17 and 19, without foreigners in the state), moved together until they give back the share of all workers',
      2026,
      note.noncitizenShareByGroup,
    ),
  ),
  PAK: listOurFill.of(
    row(GROUPS)([0.0035, 0.0037, 0.004, 0.0037, 0.0044, 0.0035, 0.0044, 0.005]),
    2025,
    {
      at: 'UN migrant stock 1.7% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 6 countries: Asia and the Pacific, Lower-middle income; at most the share born abroad',
    },
  ),
  PAN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0648, 0.0583, 0.0643, 0.0697, 0.0654, 0.0583, 0.0791, 0.0791]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey AA:1527, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PER: listOurFill.of(
    row(GROUPS)([0.0045, 0.0067, 0.0067, 0.0075, 0.0061, 0.0045, 0.0053, 0.0062]),
    2025,
    {
      at: 'UN migrant stock 5.4% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
    },
  ),
  PHL: listOurFill.of(
    row(GROUPS)([0.0004, 0.0005, 0.0007, 0.0006, 0.0008, 0.0004, 0.0006, 0.0006]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  PNG: asiaAndThePacificLowerMiddleIncome,
  POL: listEurostatPermits.of(
    row(GROUPS)([0.0108, 0.0479, 0.0539, 0.0459, 0.0305, 0.0393, 0.0267, 0.0161]),
    2025,
    {
      at: '601428 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 493753 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  PRI: listOurFill.of(
    row(GROUPS)([0.0475, 0.0547, 0.0564, 0.0554, 0.046, 0.042, 0.0432, 0.0432]),
    2025,
    {
      at: 'UN migrant stock 6.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  PRT: listEurostatPermits.of(
    row(GROUPS)([0.0804, 0.1053, 0.1265, 0.137, 0.0804, 0.0724, 0.055, 0.057]),
    2025,
    {
      at: '483213 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 380429 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  PRY: listIlostatNoncitizen.of(
    row(GROUPS)([0.0104, 0.0077, 0.0091, 0.0115, 0.0076, 0.0069, 0.0066, 0.0088]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey BX:534, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  PSE: listIlostatNoncitizen.of(
    row(GROUPS)([0.0024, 0.003, 0.0023, 0.0027, 0.0024, 0.003, 0.0023, 0.0023]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:592, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PYF: listOurFill.of(
    row(GROUPS)([0.0752, 0.0933, 0.1005, 0.0807, 0.0661, 0.0566, 0.0593, 0.0716]),
    2025,
    {
      at: 'UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  QAT: listIlostatNoncitizen.of(
    row(GROUPS)([0.9684, 0.9631, 0.9742, 0.9709, 0.9102, 0.9631, 0.8754, 0.8754]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:696, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  ROU: listEurostatPermits.of(
    row(GROUPS)([0.0166, 0.0203, 0.025, 0.0221, 0.015, 0.0112, 0.0127, 0.0123]),
    2025,
    {
      at: '146568 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 19313 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  RUS: listIlostatNoncitizen.of(
    row(GROUPS)([0.0023, 0.0042, 0.0055, 0.0038, 0.0008, 0.001, 0.0004, 0.0008]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:120, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  RWA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0017, 0.0061, 0.0041, 0.0032, 0.0102, 0.0027, 0.0121, 0.057]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1590, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  SAU: estimated(
    share(row(GROUPS)([0.9557, 0.9729, 0.9814, 0.8272, 0.6651, 0.1438, 0.5797, 0.4776])),
    method.migrantsByGroup,
    from.gastatRegisters.at(
      'Share of all workers from gastat_registers. Occupations in social insurance and in homes (tables 3-5 and 7-2), moved together until they give back the share of all workers',
      2026,
      note.noncitizenShareByGroup,
    ),
  ),
  SDN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0095, 0.0727, 0.0598, 0.044, 0.0162, 0.028, 0.0042, 0.0065]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:1603, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  SEN: listIlostatNoncitizen.of(
    row(GROUPS)([0.0113, 0.0051, 0.0074, 0.0231, 0.0177, 0.0116, 0.0069, 0.0069]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:13368, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  SGP: listOurFill.of(
    row(GROUPS)([0.426, 0.4842, 0.5049, 0.4449, 0.3923, 0.3535, 0.3651, 0.4131]),
    2025,
    {
      at: 'Share of all workers from mom_foreign_workforce; groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  SLB: listOurFill.of(
    row(GROUPS)([0.0013, 0.0013, 0.0015, 0.0013, 0.0016, 0.0013, 0.0016, 0.0018]),
    2025,
  ),
  SLE: listOurFill.of(
    row(GROUPS)([0.0008, 0.0023, 0.0017, 0.0024, 0.0022, 0.0014, 0.0021, 0.0018]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
    },
  ),
  SLV: listOurFill.of(
    row(GROUPS)([0.0027, 0.0041, 0.0041, 0.0046, 0.0037, 0.0028, 0.0032, 0.0038]),
    2025,
    {
      at: 'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  SOM: listIlostatNoncitizen.of(
    row(GROUPS)([0.0103, 0.0098, 0.0106, 0.0104, 0.0093, 0.0098, 0.0086, 0.0056]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2019, survey BA:15656, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  SRB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0017, 0.0011, 0.0014, 0.0027, 0.0082, 0.0032, 0.0092, 0.0083]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:467, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  STP: listOurFill.of(
    row(GROUPS)([0.0032, 0.0034, 0.0034, 0.0048, 0.0039, 0.0034, 0.0036, 0.0035]),
    2025,
    {
      at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  SUR: listOurFill.of(
    row(GROUPS)([0.0255, 0.0375, 0.0379, 0.0422, 0.0346, 0.0258, 0.0298, 0.0348]),
    2025,
    {
      at: 'UN migrant stock 8.2% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income; at most the share born abroad',
    },
  ),
  SVK: listEurostatPermits.of(
    row(GROUPS)([0.0354, 0.0428, 0.0514, 0.046, 0.0305, 0.0253, 0.0247, 0.0239]),
    2025,
    {
      at: '95444 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 17973 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  SVN: listIlostatNoncitizen.of(
    row(GROUPS)([0.1755, 0.2337, 0.2482, 0.1463, 0.0501, 0.0468, 0.0317, 0.0673]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:446, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWE: listIlostatNoncitizen.of(
    row(GROUPS)([0.0572, 0.098, 0.1162, 0.1229, 0.0763, 0.0532, 0.0604, 0.0349]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2519, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWZ: listIlostatNoncitizen.of(
    row(GROUPS)([0.0134, 0.012, 0.0128, 0.015, 0.0205, 0.0134, 0.0224, 0.0214]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1672, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TCD: listIlostatNoncitizen.of(
    row(GROUPS)([0.0017, 0.0025, 0.0028, 0.0063, 0.0046, 0.0025, 0.0033, 0.0033]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:15712, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  TGO: listIlostatNoncitizen.of(
    row(GROUPS)([0.0159, 0.0352, 0.0388, 0.0857, 0.0418, 0.0433, 0.0438, 0.0366]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BB:16196, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  THA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0238, 0.0798, 0.1032, 0.0505, 0.0185, 0.0064, 0.0057, 0.0099]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:741, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TJK: listIlostatNoncitizen.of(
    row(GROUPS)([0.0029, 0.0026, 0.0028, 0.0027, 0.0024, 0.0026, 0.0024, 0.0024]),
    2016,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2016, survey BA:498, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2016',
    },
  ),
  TKM: listOurFill.of(
    row(GROUPS)([0.0099, 0.0166, 0.0154, 0.0165, 0.0154, 0.0113, 0.0157, 0.0158]),
    2025,
    {
      at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  TLS: listIlostatNoncitizen.of(
    row(GROUPS)([0.0035, 0.021, 0.0133, 0.0167, 0.0131, 0.0088, 0.0149, 0.0192]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey AA:7002, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  TON: listIlostatNoncitizen.of(
    row(GROUPS)([0.0216, 0.009, 0.0152, 0.0626, 0.0381, 0.0198, 0.0208, 0.0419]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:1712, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TTO: listIlostatNoncitizen.of(
    row(GROUPS)([0.0345, 0.0306, 0.0389, 0.0364, 0.0336, 0.0306, 0.0348, 0.0348]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:549, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  TUN: listOurFill.of(
    row(GROUPS)([0.002, 0.0022, 0.0022, 0.0031, 0.0025, 0.0022, 0.0023, 0.0023]),
    2025,
    {
      at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 15 countries: Africa, Lower-middle income',
    },
  ),
  TUR: listOurFill.of(
    row(GROUPS)([0.0169, 0.0283, 0.0263, 0.0282, 0.0263, 0.0194, 0.0269, 0.027]),
    2025,
    {
      at: 'UN migrant stock 8.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income; at most the share born abroad',
    },
  ),
  TWN: listOurFill.of(
    row(GROUPS)([0.1294, 0.1582, 0.1695, 0.1382, 0.1144, 0.0987, 0.1032, 0.1235]),
    2025,
    { at: 'Median of 5 countries: Asia and the Pacific, High income' },
  ),
  TZA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0016, 0.0016, 0.0015, 0.0013, 0.0031, 0.0016, 0.0088, 0.0078]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1743, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  UGA: listIlostatNoncitizen.of(
    row(GROUPS)([0.0031, 0.009, 0.0065, 0.0097, 0.0075, 0.0049, 0.0073, 0.0436]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey BA:13047, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  UKR: listOurFill.of(
    row(GROUPS)([0.0067, 0.0113, 0.0105, 0.0112, 0.0105, 0.0077, 0.0107, 0.0107]),
    2025,
    {
      at: 'UN migrant stock 13.4% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 9 countries: Europe and Central Asia, Upper-middle income; at most the share born abroad',
    },
  ),
  URY: listOurFill.of(
    row(GROUPS)([0.0321, 0.0371, 0.0383, 0.0376, 0.0311, 0.0283, 0.0292, 0.0292]),
    2025,
    {
      at: 'UN migrant stock 4.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  UZB: listOurFill.of(
    row(GROUPS)([0.0133, 0.0148, 0.0149, 0.0176, 0.0159, 0.0144, 0.0149, 0.0149]),
    2025,
    {
      at: 'UN migrant stock 3.2% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  VCT: listOurFill.of(
    row(GROUPS)([0.02, 0.0296, 0.0298, 0.0333, 0.0273, 0.0202, 0.0234, 0.0274]),
    2025,
    {
      at: 'UN migrant stock 4.8% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  VEN: listOurFill.of(
    row(GROUPS)([0.0183, 0.0204, 0.0204, 0.0241, 0.0218, 0.0198, 0.0204, 0.0204]),
    2025,
    {
      at: 'UN migrant stock 4.4% of the population (SM.POP.TOTL.ZS 2024) x 0.47, the median ratio of workers to population in 25 countries (Lower-middle income); groups in the pattern of 25 countries: Lower-middle income',
    },
  ),
  VNM: listOurFill.of(
    row(GROUPS)([0.0012, 0.0015, 0.0021, 0.0019, 0.0025, 0.0011, 0.0019, 0.0019]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  VUT: listIlostatNoncitizen.of(
    row(GROUPS)([0.0025, 0.0025, 0.0025, 0.0025, 0.0121, 0.0025, 0.0165, 0.0404]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:16938, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  WSM: listIlostatNoncitizen.of(
    row(GROUPS)([0.0117, 0.0072, 0.0145, 0.0268, 0.0372, 0.0565, 0.0476, 0.1495]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2022, survey BA:1794, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  YEM: listOurFill.of(
    row(GROUPS)([0.001, 0.0031, 0.0022, 0.0032, 0.0028, 0.0018, 0.0027, 0.0024]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
    },
  ),
  ZAF: listOurFill.of(
    row(GROUPS)([0.0165, 0.0323, 0.0261, 0.0314, 0.0201, 0.027, 0.0105, 0.0266]),
    2025,
    {
      at: 'UN migrant stock 4.1% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 5 countries: Africa, Upper-middle income',
    },
  ),
  ZMB: listIlostatNoncitizen.of(
    row(GROUPS)([0.0033, 0.0051, 0.0044, 0.0059, 0.0114, 0.0043, 0.0148, 0.1143]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2024, survey BA:2212, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ZWE: listIlostatNoncitizen.of(
    row(GROUPS)([0.005, 0.0055, 0.0073, 0.0074, 0.0061, 0.0055, 0.0057, 0.0057]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:1823, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ABW: listOurFill.of(
    row(GROUPS)([0.4793, 0.5163, 0.5248, 0.5198, 0.4712, 0.447, 0.4548, 0.4548]),
    2025,
    {
      at: 'UN migrant stock 68.0% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  AND: listOurFill.of(
    row(GROUPS)([0.4199, 0.4784, 0.5348, 0.5011, 0.3741, 0.3162, 0.3105, 0.3008]),
    2025,
    {
      at: 'UN migrant stock 59.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  ASM: listOurFill.of(
    row(GROUPS)([0.3609, 0.4167, 0.4369, 0.3788, 0.3294, 0.2938, 0.3044, 0.3488]),
    2025,
    {
      at: 'UN migrant stock 50.6% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  ATG: listOurFill.of(
    row(GROUPS)([0.2261, 0.2531, 0.2595, 0.2557, 0.2204, 0.2041, 0.2093, 0.2093]),
    2025,
    {
      at: 'UN migrant stock 32.5% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  BMU: listOurFill.of(
    row(GROUPS)([0.2169, 0.2431, 0.2494, 0.2457, 0.2114, 0.1957, 0.2007, 0.2007]),
    2025,
    {
      at: 'UN migrant stock 31.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  CAF: listOurFill.of(
    row(GROUPS)([0.0019, 0.0055, 0.004, 0.0057, 0.005, 0.0033, 0.0049, 0.0043]),
    2025,
    {
      at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
    },
  ),
  COK: listIlostatNoncitizen.of(
    row(GROUPS)([0.2456, 0.1409, 0.2221, 0.2721, 0.2341, 0.1914, 0.1837, 0.1934]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BA:15665, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  CUW: listOurFill.of(
    row(GROUPS)([0.301, 0.3331, 0.3407, 0.3362, 0.2942, 0.2744, 0.2808, 0.2808]),
    2025,
    {
      at: 'UN migrant stock 43.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  CYM: listOurFill.of(
    row(GROUPS)([0.2996, 0.3316, 0.3392, 0.3347, 0.2928, 0.2731, 0.2794, 0.2794]),
    2025,
    {
      at: 'UN migrant stock 42.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  DMA: listOurFill.of(
    row(GROUPS)([0.0536, 0.0779, 0.0786, 0.0873, 0.0722, 0.0542, 0.0625, 0.0726]),
    2025,
    {
      at: 'UN migrant stock 12.7% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  ERI: listOurFill.of(
    row(GROUPS)([0.0004, 0.0012, 0.0009, 0.0013, 0.0011, 0.0007, 0.0011, 0.001]),
    2025,
    {
      at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
    },
  ),
  FRO: listOurFill.of(
    row(GROUPS)([0.0997, 0.1231, 0.1496, 0.1332, 0.0838, 0.0661, 0.0644, 0.0618]),
    2025,
    {
      at: 'UN migrant stock 14.6% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  FSM: listOurFill.of(
    row(GROUPS)([0.0099, 0.0119, 0.0167, 0.0154, 0.0198, 0.0093, 0.0154, 0.0154]),
    2025,
    {
      at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 11 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  GNQ: listIlostatNoncitizen.of(
    row(GROUPS)([0.0221, 0.2465, 0.1466, 0.1612, 0.0861, 0.1033, 0.0421, 0.0754]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2023, survey BB:16937, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  GRD: listOurFill.of(
    row(GROUPS)([0.0255, 0.0376, 0.038, 0.0424, 0.0347, 0.0258, 0.0299, 0.035]),
    2025,
    {
      at: 'UN migrant stock 6.3% of the population (SM.POP.TOTL.ZS 2024) x 0.56, the median ratio of workers to population in 28 countries (Upper-middle income); groups in the pattern of 29 countries: Upper-middle income',
    },
  ),
  GRL: listOurFill.of(
    row(GROUPS)([0.0717, 0.0822, 0.0848, 0.0833, 0.0695, 0.0635, 0.0654, 0.0654]),
    2025,
    {
      at: 'UN migrant stock 10.4% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  IMN: listOurFill.of(
    row(GROUPS)([0.3669, 0.4235, 0.4793, 0.4458, 0.3236, 0.2702, 0.265, 0.2562]),
    2025,
    {
      at: 'UN migrant stock 51.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  KIR: listIlostatNoncitizen.of(
    row(GROUPS)([0.0015, 0.0026, 0.002, 0.0015, 0.0033, 0.002, 0.0042, 0.0046]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1326, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  KNA: listOurFill.of(
    row(GROUPS)([0.1175, 0.1338, 0.1378, 0.1354, 0.1142, 0.1047, 0.1077, 0.1077]),
    2025,
    {
      at: 'UN migrant stock 17.0% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  LIE: listIlostatNoncitizen.of(
    row(GROUPS)([0.3944, 0.3491, 0.4447, 0.4161, 0.3565, 0.3491, 0.3571, 0.3571]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1354, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  MCO: listOurFill.of(
    row(GROUPS)([0.5021, 0.5609, 0.6156, 0.5832, 0.4543, 0.3917, 0.3854, 0.3747]),
    2025,
    {
      at: 'UN migrant stock 70.2% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  MHL: listIlostatNoncitizen.of(
    row(GROUPS)([0.0148, 0.0635, 0.0521, 0.0545, 0.1251, 0.0405, 0.1449, 0.1264]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:1406, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  MNP: listOurFill.of(
    row(GROUPS)([0.3544, 0.4098, 0.43, 0.3721, 0.3231, 0.288, 0.2984, 0.3424]),
    2025,
    {
      at: 'UN migrant stock 49.7% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 5 countries: Asia and the Pacific, High income',
    },
  ),
  NRU: listIlostatNoncitizen.of(
    row(GROUPS)([0.0465, 0.0773, 0.0834, 0.0667, 0.0633, 0.0465, 0.0926, 0.0644]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2021, survey AA:1513, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  PLW: listIlostatNoncitizen.of(
    row(GROUPS)([0.402, 0.7382, 0.6455, 0.5205, 0.4007, 0.2859, 0.2787, 0.2775]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2020, survey AA:1541, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  PRK: listOurFill.of(
    row(GROUPS)([0.0002, 0.0006, 0.0004, 0.0006, 0.0006, 0.0004, 0.0005, 0.0005]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
    },
  ),
  SMR: listOurFill.of(
    row(GROUPS)([0.1192, 0.1464, 0.1769, 0.1581, 0.1005, 0.0796, 0.0776, 0.0744]),
    2025,
    {
      at: 'UN migrant stock 17.4% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 24 countries: Europe and Central Asia, High income',
    },
  ),
  SSD: listOurFill.of(
    row(GROUPS)([0.008, 0.0235, 0.0171, 0.0243, 0.0216, 0.0143, 0.021, 0.0183]),
    2025,
    {
      at: 'UN migrant stock 7.7% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Africa, Low income',
    },
  ),
  SXM: listOurFill.of(
    row(GROUPS)([0.3792, 0.4418, 0.4547, 0.4616, 0.3967, 0.359, 0.378, 0.3861]),
    2025,
    {
      at: 'UN migrant stock 69.5% of the population (SM.POP.TOTL.ZS 2024) x 0.59, the median ratio of workers to population in 106 countries (all incomes); groups in the pattern of 107 countries: all countries with a table',
    },
  ),
  SYC: listIlostatNoncitizen.of(
    row(GROUPS)([0.0998, 0.1552, 0.0859, 0.0651, 0.1045, 0.0327, 0.1081, 0.1419]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2025, survey BA:2524, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  SYR: listOurFill.of(
    row(GROUPS)([0.0037, 0.011, 0.008, 0.0114, 0.0101, 0.0067, 0.0098, 0.0086]),
    2025,
    {
      at: 'UN migrant stock 3.6% of the population (SM.POP.TOTL.ZS 2024) x 0.24, the median ratio of workers to population in 15 countries (Low income); groups in the pattern of 15 countries: Low income',
    },
  ),
  TCA: listOurFill.of(
    row(GROUPS)([0.4296, 0.4663, 0.4747, 0.4697, 0.4216, 0.3981, 0.4057, 0.4057]),
    2025,
    {
      at: 'UN migrant stock 61.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  TUV: listIlostatNoncitizen.of(
    row(GROUPS)([0.0077, 0.0055, 0.0089, 0.0069, 0.0167, 0.0055, 0.0196, 0.0147]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CCT_NB_A, 2017, survey AA:1732, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  VGB: listOurFill.of(
    row(GROUPS)([0.4368, 0.4735, 0.482, 0.477, 0.4288, 0.4051, 0.4128, 0.4128]),
    2025,
    {
      at: 'UN migrant stock 62.1% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
  VIR: listOurFill.of(
    row(GROUPS)([0.4714, 0.5084, 0.5169, 0.5119, 0.4632, 0.4392, 0.4469, 0.4469]),
    2025,
    {
      at: 'UN migrant stock 66.9% of the population (SM.POP.TOTL.ZS 2024) x 0.72, the median ratio of workers to population in 38 countries (High income); groups in the pattern of 7 countries: Americas, High income',
    },
  ),
} satisfies ByCountry;
