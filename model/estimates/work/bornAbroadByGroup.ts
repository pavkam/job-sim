/** Share of the workers of this group who were born abroad. */
import { GROUPS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatForeignBorn = guesses(
  'share',
  from.ilostatForeignBorn,
  'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, {year}, survey BA:453, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A {year}',
  { error: noneKnown, note: note.foreignBornShareByGroup2, method: method.migrantsByGroup },
);
const listOurFill = guesses(
  'share',
  from.ourFill,
  'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
  { error: noneKnown, note: note.foreignBornShareByGroup, method: method.migrantsFill },
);
const listEurostatPermits = guesses(
  'share',
  from.eurostatPermits,
  '29359 valid permits for work at the end of {year} (Eurostat migr_resvalid), but only 9858 workers without citizenship in the survey of {year}; groups from the survey of {year}, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
  { error: noneKnown, note: note.foreignBornShareByGroup, method: method.migrantsPermits },
);

export const bornAbroadByGroup = {
  USA: listIlostatForeignBorn.of(
    row(GROUPS)([0.3362, 0.2672, 0.2878, 0.2079, 0.1791, 0.1409, 0.1782, 0.1629]),
    2025,
  ),
  AFG: listOurFill.of(
    row(GROUPS)([0.0009, 0.0016, 0.0015, 0.0018, 0.0019, 0.0014, 0.0022, 0.0019]),
    2025,
  ),
  AGO: listIlostatForeignBorn.of(
    row(GROUPS)([0.0034, 0.0347, 0.0265, 0.018, 0.0146, 0.012, 0.0229, 0.0421]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:13951, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ALB: listIlostatForeignBorn.of(
    row(GROUPS)([0.0004, 0.0014, 0.0018, 0.0018, 0.0055, 0.0009, 0.0067, 0.005]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:480, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ARG: listIlostatForeignBorn.of(
    row(GROUPS)([0.039, 0.0686, 0.0684, 0.0578, 0.0517, 0.0371, 0.0549, 0.071]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:150, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ARM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0584, 0.0558, 0.0613, 0.0597, 0.0697, 0.0558, 0.0782, 0.0782]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:867, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  AUS: listIlostatForeignBorn.of(
    row(GROUPS)([0.2026, 0.3208, 0.3424, 0.3548, 0.3751, 0.3085, 0.3748, 0.3589]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:518, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  AUT: listIlostatForeignBorn.of(
    row(GROUPS)([0.1052, 0.2931, 0.3828, 0.3752, 0.2345, 0.1765, 0.1859, 0.2038]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:103, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  AZE: listOurFill.of(
    row(GROUPS)([0.0088, 0.0153, 0.0158, 0.0162, 0.0165, 0.0139, 0.0174, 0.0196]),
    2025,
    {
      at: 'UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  BDI: listIlostatForeignBorn.of(
    row(GROUPS)([0.0078, 0.0224, 0.0127, 0.0118, 0.0081, 0.0084, 0.0125, 0.0089]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BB:7040, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  BEL: listIlostatForeignBorn.of(
    row(GROUPS)([0.169, 0.2473, 0.2913, 0.3029, 0.186, 0.1647, 0.167, 0.2164]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2257, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BEN: listIlostatForeignBorn.of(
    row(GROUPS)([0.0817, 0.1967, 0.2198, 0.2741, 0.376, 0.4261, 0.3491, 0.3195]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:426, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  BFA: listOurFill.of(
    row(GROUPS)([0.0138, 0.0234, 0.022, 0.0268, 0.0272, 0.0202, 0.0313, 0.0276]),
    2025,
    {
      at: 'UN migrant stock 3.1% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  BGD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0013, 0.0003, 0.0005, 0.0008, 0.0014, 0.0009, 0.0011, 0.0016]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:673, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BGR: listEurostatPermits.of(
    row(GROUPS)([0.0109, 0.0121, 0.0145, 0.0145, 0.0118, 0.0083, 0.0112, 0.0112]),
    2025,
  ),
  BHR: listOurFill.of(
    row(GROUPS)([0.7709, 0.8182, 0.8414, 0.8288, 0.7787, 0.7311, 0.7413, 0.7556]),
    2025,
    {
      at: 'At least the counted share without citizenship (2023), which is larger than UN migrant stock 52.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
    },
  ),
  BHS: listIlostatForeignBorn.of(
    row(GROUPS)([0.2284, 0.2035, 0.1996, 0.133, 0.0965, 0.0319, 0.0781, 0.0703]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:17, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BIH: listIlostatForeignBorn.of(
    row(GROUPS)([0.0043, 0.0073, 0.0072, 0.0156, 0.0184, 0.0286, 0.0197, 0.0713]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:493, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BLR: listOurFill.of(
    row(GROUPS)([0.0456, 0.0769, 0.0796, 0.0814, 0.0828, 0.0707, 0.087, 0.097]),
    2025,
    {
      at: 'UN migrant stock 11.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  BLZ: listIlostatForeignBorn.of(
    row(GROUPS)([0.169, 0.1551, 0.1667, 0.161, 0.147, 0.1551, 0.1267, 0.1267]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:934, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2016',
    },
  ),
  BOL: listIlostatForeignBorn.of(
    row(GROUPS)([0.0106, 0.0106, 0.0108, 0.0108, 0.0181, 0.0106, 0.0203, 0.0203]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey AA:942, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BRA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0029, 0.0032, 0.0029, 0.0029, 0.0059, 0.0032, 0.0072, 0.0072]),
    2015,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey BX:356, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BRB: listOurFill.of(
    row(GROUPS)([0.1305, 0.1346, 0.1409, 0.1557, 0.1346, 0.0965, 0.1242, 0.1602]),
    2025,
    {
      at: 'UN migrant stock 12.5% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  BRN: listIlostatForeignBorn.of(
    row(GROUPS)([0.5212, 0.663, 0.6297, 0.3949, 0.1937, 0.0646, 0.1569, 0.2791]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:8230, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  BTN: listOurFill.of(
    row(GROUPS)([0.023, 0.0392, 0.0385, 0.0394, 0.0576, 0.0377, 0.0531, 0.0698]),
    2025,
    {
      at: 'UN migrant stock 7.0% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  BWA: listOurFill.of(
    row(GROUPS)([0.0565, 0.1182, 0.1308, 0.0815, 0.0392, 0.0365, 0.0425, 0.1438]),
    2025,
    {
      at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 4.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
    },
  ),
  CAN: listOurFill.of(
    row(GROUPS)([0.2358, 0.2423, 0.2522, 0.2749, 0.2424, 0.1802, 0.2258, 0.2818]),
    2025,
    {
      at: 'UN migrant stock 22.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  CHE: listIlostatForeignBorn.of(
    row(GROUPS)([0.2123, 0.3959, 0.4758, 0.469, 0.3469, 0.2424, 0.3194, 0.3608]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:253, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  CHL: listIlostatForeignBorn.of(
    row(GROUPS)([0.1066, 0.1152, 0.1272, 0.1552, 0.101, 0.1298, 0.0776, 0.1054]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:460, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  CHN: listOurFill.of(
    row(GROUPS)([0.0005, 0.0006, 0.0006, 0.0007, 0.001, 0.0006, 0.0008, 0.0013]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  CIV: listIlostatForeignBorn.of(
    row(GROUPS)([0.178, 0.0843, 0.0839, 0.1526, 0.0481, 0.1545, 0.0268, 0.0234]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:7345, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  CMR: listOurFill.of(
    row(GROUPS)([0.0136, 0.0189, 0.0191, 0.0218, 0.0194, 0.0168, 0.0166, 0.0203]),
    2025,
    {
      at: 'UN migrant stock 2.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  COD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0015, 0.0015, 0.0015, 0.0015, 0.0014, 0.0015, 0.0014, 0.0014]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BB:7091, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  COG: listOurFill.of(
    row(GROUPS)([0.0381, 0.0525, 0.0529, 0.0601, 0.0537, 0.0467, 0.0461, 0.0561]),
    2025,
    {
      at: 'UN migrant stock 6.1% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  COL: listIlostatForeignBorn.of(
    row(GROUPS)([0.0395, 0.0562, 0.0516, 0.0613, 0.0421, 0.0248, 0.0223, 0.0296]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:358, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  COM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0054, 0.014, 0.0149, 0.0403, 0.0254, 0.014, 0.0146, 0.0146]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:14125, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  CPV: listIlostatForeignBorn.of(
    row(GROUPS)([0.0469, 0.0532, 0.04, 0.0439, 0.0489, 0.0532, 0.0475, 0.0475]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:7395, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  CRI: listIlostatForeignBorn.of(
    row(GROUPS)([0.1649, 0.1005, 0.1393, 0.1522, 0.0648, 0.0511, 0.038, 0.1169]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:12883, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  CUB: listOurFill.of(
    row(GROUPS)([0.024, 0.0321, 0.0292, 0.0324, 0.0386, 0.0243, 0.0386, 0.0489]),
    2025,
    { at: 'Median of 14 countries: Americas, Upper-middle income' },
  ),
  CYP: listIlostatForeignBorn.of(
    row(GROUPS)([0.3977, 0.3706, 0.4259, 0.4712, 0.2668, 0.263, 0.2418, 0.3539]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:36, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  CZE: listIlostatForeignBorn.of(
    row(GROUPS)([0.0725, 0.0825, 0.0929, 0.0804, 0.064, 0.0459, 0.0491, 0.047]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:149, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DEU: listIlostatForeignBorn.of(
    row(GROUPS)([0.1984, 0.2897, 0.3635, 0.3205, 0.1764, 0.1398, 0.1569, 0.1714]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2242, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DJI: listOurFill.of(
    row(GROUPS)([0.0681, 0.0929, 0.0935, 0.1056, 0.095, 0.083, 0.082, 0.099]),
    2025,
    {
      at: 'UN migrant stock 10.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  DNK: listIlostatForeignBorn.of(
    row(GROUPS)([0.1255, 0.1041, 0.1395, 0.1343, 0.1182, 0.0849, 0.1078, 0.0427]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2487, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DOM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0938, 0.1119, 0.0992, 0.0925, 0.0397, 0.022, 0.0271, 0.04]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:13413, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  DZA: listOurFill.of(
    row(GROUPS)([0.0046, 0.0052, 0.0044, 0.0043, 0.0038, 0.0052, 0.0033, 0.0033]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
    },
  ),
  ECU: listIlostatForeignBorn.of(
    row(GROUPS)([0.011, 0.0245, 0.0209, 0.028, 0.0249, 0.0155, 0.0213, 0.0477]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:19, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  EGY: listOurFill.of(
    row(GROUPS)([0.0061, 0.0085, 0.0086, 0.0098, 0.0087, 0.0075, 0.0074, 0.0091]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  ESP: listIlostatForeignBorn.of(
    row(GROUPS)([0.3101, 0.2728, 0.3251, 0.346, 0.1871, 0.1516, 0.1344, 0.18]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2244, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  EST: listIlostatForeignBorn.of(
    row(GROUPS)([0.1911, 0.1857, 0.2107, 0.1733, 0.1148, 0.1695, 0.1008, 0.0794]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:42, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ETH: listIlostatForeignBorn.of(
    row(GROUPS)([0.0002, 0.0008, 0.0004, 0.0005, 0.0014, 0.0004, 0.0019, 0.0017]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:1126, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  FIN: listIlostatForeignBorn.of(
    row(GROUPS)([0.1363, 0.1307, 0.1654, 0.1804, 0.1118, 0.0684, 0.0827, 0.0679]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2486, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  FJI: listIlostatForeignBorn.of(
    row(GROUPS)([0.0057, 0.012, 0.0119, 0.0059, 0.0185, 0.0053, 0.0215, 0.0468]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:1135, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  FRA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0866, 0.1484, 0.1755, 0.1945, 0.1242, 0.0982, 0.1027, 0.1081]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:148, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GAB: listOurFill.of(
    row(GROUPS)([0.0885, 0.1945, 0.1769, 0.2631, 0.1134, 0.0358, 0.0514, 0.197]),
    2025,
    {
      at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 17.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
    },
  ),
  GBR: listIlostatForeignBorn.of(
    row(GROUPS)([0.1604, 0.1839, 0.2256, 0.2498, 0.233, 0.1794, 0.2101, 0.1926]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:666, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GEO: listOurFill.of(
    row(GROUPS)([0.2067, 0.0929, 0.1014, 0.107, 0.0617, 0.0381, 0.043, 0.0241]),
    2025,
    {
      at: 'At least the counted share without citizenship (2018), which is larger than UN migrant stock 2.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  GHA: listIlostatForeignBorn.of(
    row(GROUPS)([0.009, 0.0165, 0.0155, 0.0152, 0.0074, 0.0055, 0.0084, 0.0167]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1163, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GIN: listIlostatForeignBorn.of(
    row(GROUPS)([0.0119, 0.0119, 0.0158, 0.0127, 0.009, 0.0119, 0.0085, 0.0085]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:15631, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  GMB: listIlostatForeignBorn.of(
    row(GROUPS)([0.0452, 0.0943, 0.0835, 0.0953, 0.0709, 0.0245, 0.0663, 0.0788]),
    2026,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2026, survey BA:7014, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2026',
    },
  ),
  GNB: listOurFill.of(
    row(GROUPS)([0.0074, 0.0219, 0.0159, 0.0352, 0.0154, 0.0176, 0.0196, 0.0109]),
    2025,
    {
      at: 'At least the counted share without citizenship (2022), which is larger than UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  GRC: listEurostatPermits.of(
    row(GROUPS)([0.0743, 0.1608, 0.184, 0.1303, 0.0493, 0.0607, 0.0366, 0.0704]),
    2025,
    {
      at: '164066 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 123639 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  GTM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0044, 0.0076, 0.0052, 0.0079, 0.009, 0.0051, 0.0079, 0.0131]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:660, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  GUM: listOurFill.of(
    row(GROUPS)([0.5211, 0.6094, 0.5699, 0.5791, 0.5633, 0.507, 0.5418, 0.5228]),
    2025,
    {
      at: 'UN migrant stock 50.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  GUY: listIlostatForeignBorn.of(
    row(GROUPS)([0.0103, 0.0115, 0.0126, 0.0164, 0.0145, 0.0091, 0.0121, 0.0354]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:1214, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  HKG: listOurFill.of(
    row(GROUPS)([0.4227, 0.5122, 0.4714, 0.4808, 0.4647, 0.4091, 0.4432, 0.4244]),
    2025,
    {
      at: 'UN migrant stock 41.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  HND: listIlostatForeignBorn.of(
    row(GROUPS)([0.0035, 0.0036, 0.0035, 0.0043, 0.0039, 0.0036, 0.0034, 0.0034]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BX:504, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  HRV: listEurostatPermits.of(
    row(GROUPS)([0.1478, 0.1645, 0.1888, 0.1862, 0.135, 0.1261, 0.1183, 0.1819]),
    2025,
    {
      at: '106749 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 13374 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  HTI: listOurFill.of(
    row(GROUPS)([0.0011, 0.0016, 0.0016, 0.0017, 0.0022, 0.0014, 0.0019, 0.0025]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  HUN: listEurostatPermits.of(
    row(GROUPS)([0.0384, 0.04, 0.0445, 0.0503, 0.0512, 0.0274, 0.0481, 0.0338]),
    2025,
    {
      at: '92660 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 44963 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  IDN: listIlostatForeignBorn.of(
    row(GROUPS)([0.0005, 0.0005, 0.0004, 0.0005, 0.0009, 0.0005, 0.0011, 0.0011]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:510, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IND: listOurFill.of(
    row(GROUPS)([0.0016, 0.0028, 0.0027, 0.0028, 0.0042, 0.0027, 0.0038, 0.0051]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  IRL: listIlostatForeignBorn.of(
    row(GROUPS)([0.1326, 0.3248, 0.3448, 0.33, 0.3206, 0.265, 0.3201, 0.2459]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:772, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IRN: listOurFill.of(
    row(GROUPS)([0.0252, 0.0582, 0.0637, 0.0341, 0.0072, 0.0069, 0.0035, 0.0042]),
    2025,
    {
      at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 4.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  IRQ: listIlostatForeignBorn.of(
    row(GROUPS)([0.0044, 0.0052, 0.0044, 0.0068, 0.0049, 0.0054, 0.0017, 0.0015]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:16073, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  ISL: listIlostatForeignBorn.of(
    row(GROUPS)([0.3151, 0.2861, 0.3264, 0.3459, 0.243, 0.2713, 0.1932, 0.1679]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2255, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  ISR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0989, 0.2289, 0.2307, 0.2647, 0.2296, 0.1753, 0.1997, 0.1418]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:706, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ITA: listIlostatForeignBorn.of(
    row(GROUPS)([0.2464, 0.2276, 0.2811, 0.2587, 0.096, 0.0564, 0.058, 0.1048]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2238, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  JAM: listOurFill.of(
    row(GROUPS)([0.0042, 0.0056, 0.0051, 0.0057, 0.0068, 0.0042, 0.0068, 0.0087]),
    2025,
    {
      at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
    },
  ),
  JOR: listOurFill.of(
    row(GROUPS)([0.7229, 0.4163, 0.4235, 0.6453, 0.382, 0.1527, 0.0501, 0.0469]),
    2025,
    {
      at: 'At least the counted share without citizenship (2025), which is larger than UN migrant stock 45.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 35 countries: Upper-middle income',
    },
  ),
  JPN: listOurFill.of(
    row(GROUPS)([0.0266, 0.0377, 0.0322, 0.0334, 0.0314, 0.0252, 0.0288, 0.0268]),
    2025,
    {
      at: 'UN migrant stock 2.8% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  KAZ: listOurFill.of(
    row(GROUPS)([0.0435, 0.0734, 0.076, 0.0777, 0.0791, 0.0674, 0.083, 0.0927]),
    2025,
    {
      at: 'UN migrant stock 10.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  KEN: listOurFill.of(
    row(GROUPS)([0.0122, 0.017, 0.0171, 0.0196, 0.0174, 0.0151, 0.0149, 0.0182]),
    2025,
    {
      at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  KGZ: listOurFill.of(
    row(GROUPS)([0.0149, 0.0214, 0.0213, 0.0224, 0.0297, 0.0195, 0.0253, 0.0333]),
    2025,
    {
      at: 'UN migrant stock 2.7% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  KHM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0034, 0.002, 0.0032, 0.0027, 0.0024, 0.002, 0.0023, 0.0023]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1321, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  KOR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0529, 0.0483, 0.0579, 0.0551, 0.0283, 0.0483, 0.0145, 0.0145]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey AA:1330, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  KWT: listOurFill.of(
    row(GROUPS)([0.8436, 0.8782, 0.8948, 0.8858, 0.8493, 0.8133, 0.8212, 0.8321]),
    2025,
    {
      at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 67.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
    },
  ),
  LAO: listIlostatForeignBorn.of(
    row(GROUPS)([0.0008, 0.0016, 0.0026, 0.0063, 0.0026, 0.0016, 0.0017, 0.0017]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:6651, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  LBN: listOurFill.of(
    row(GROUPS)([0.2887, 0.2875, 0.325, 0.3849, 0.1131, 0.0308, 0.0334, 0.036]),
    2025,
    {
      at: 'At least the counted share without citizenship (2019), which is larger than UN migrant stock 24.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  LBR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0087, 0.0704, 0.044, 0.0306, 0.022, 0.024, 0.0254, 0.051]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:16, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2017',
    },
  ),
  LBY: listOurFill.of(
    row(GROUPS)([0.0927, 0.1044, 0.0895, 0.0871, 0.078, 0.1044, 0.0675, 0.0675]),
    2025,
    {
      at: 'UN migrant stock 12.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
    },
  ),
  LCA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0136, 0.0167, 0.0143, 0.0197, 0.0246, 0.0141, 0.0263, 0.0428]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1352, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  LKA: listOurFill.of(
    row(GROUPS)([0.001, 0.0012, 0.0012, 0.0015, 0.002, 0.0013, 0.0017, 0.0028]),
    2025,
    {
      at: 'UN migrant stock 0.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  LSO: listOurFill.of(
    row(GROUPS)([0.0039, 0.0055, 0.0055, 0.0063, 0.0056, 0.0048, 0.0048, 0.0059]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  LTU: listEurostatPermits.of(
    row(GROUPS)([0.0972, 0.1135, 0.1216, 0.1123, 0.0935, 0.0602, 0.0829, 0.0551]),
    2025,
    {
      at: '107733 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 49842 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  LUX: listIlostatForeignBorn.of(
    row(GROUPS)([0.5556, 0.666, 0.6949, 0.6339, 0.6151, 0.43, 0.6216, 0.7708]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2261, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  LVA: listIlostatForeignBorn.of(
    row(GROUPS)([0.1107, 0.1091, 0.1132, 0.105, 0.0828, 0.1145, 0.0698, 0.089]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2246, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MAC: listOurFill.of(
    row(GROUPS)([0.6244, 0.7044, 0.6693, 0.6776, 0.6634, 0.6111, 0.6437, 0.626]),
    2025,
    {
      at: 'UN migrant stock 59.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  MAR: listOurFill.of(
    row(GROUPS)([0.0018, 0.0026, 0.0026, 0.003, 0.0026, 0.0023, 0.0023, 0.0028]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  MDA: listOurFill.of(
    row(GROUPS)([0.0264, 0.0451, 0.0467, 0.0478, 0.0486, 0.0413, 0.0512, 0.0573]),
    2025,
    {
      at: 'UN migrant stock 6.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  MDG: listOurFill.of(
    row(GROUPS)([0.0016, 0.0021, 0.002, 0.0018, 0.0038, 0.0018, 0.0039, 0.0228]),
    2025,
    {
      at: 'At least the counted share without citizenship (2022), which is larger than UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  MDV: listOurFill.of(
    row(GROUPS)([0.0624, 0.0712, 0.0754, 0.0886, 0.1181, 0.0803, 0.1036, 0.1545]),
    2025,
    {
      at: 'UN migrant stock 14.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  MEX: listIlostatForeignBorn.of(
    row(GROUPS)([0.0028, 0.0045, 0.0043, 0.0062, 0.0088, 0.0066, 0.0078, 0.0167]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:463, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  MKD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0208, 0.0246, 0.0232, 0.0218, 0.022, 0.0161, 0.0223, 0.0216]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:501, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  MLI: listIlostatForeignBorn.of(
    row(GROUPS)([0.0089, 0.0316, 0.0257, 0.0368, 0.0433, 0.0317, 0.0393, 0.0374]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:219, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  MLT: listIlostatForeignBorn.of(
    row(GROUPS)([0.4642, 0.5053, 0.5506, 0.4763, 0.39, 0.323, 0.3787, 0.3794]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:341, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  MMR: listOurFill.of(
    row(GROUPS)([0.0006, 0.001, 0.001, 0.001, 0.0015, 0.0009, 0.0013, 0.0018]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  MNE: listIlostatForeignBorn.of(
    row(GROUPS)([0.0489, 0.0998, 0.0921, 0.0919, 0.0774, 0.0621, 0.0699, 0.1]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:14129, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MNG: listIlostatForeignBorn.of(
    row(GROUPS)([0.0005, 0.0005, 0.0007, 0.0016, 0.0025, 0.0005, 0.003, 0.0064]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:702, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  MOZ: listOurFill.of(
    row(GROUPS)([0.0053, 0.0091, 0.0085, 0.0105, 0.0106, 0.0078, 0.0122, 0.0108]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  MRT: listOurFill.of(
    row(GROUPS)([0.0236, 0.0327, 0.0329, 0.0375, 0.0335, 0.029, 0.0287, 0.035]),
    2025,
    {
      at: 'UN migrant stock 3.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  MUS: listIlostatForeignBorn.of(
    row(GROUPS)([0.0781, 0.0937, 0.0766, 0.0724, 0.0641, 0.0937, 0.0378, 0.0378]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1441, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MWI: listIlostatForeignBorn.of(
    row(GROUPS)([0.0047, 0.0025, 0.0038, 0.0085, 0.0111, 0.006, 0.0105, 0.0073]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:1448, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MYS: listOurFill.of(
    row(GROUPS)([0.18, 0.1129, 0.2547, 0.2122, 0.0723, 0.1129, 0.0379, 0.0379]),
    2025,
    {
      at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  NAM: listIlostatForeignBorn.of(
    row(GROUPS)([0.1064, 0.0978, 0.116, 0.1105, 0.092, 0.0978, 0.0863, 0.0863]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey AA:1467, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  NCL: listOurFill.of(
    row(GROUPS)([0.2618, 0.3371, 0.3016, 0.3096, 0.296, 0.2511, 0.2782, 0.2632]),
    2025,
    {
      at: 'UN migrant stock 26.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  NER: listIlostatForeignBorn.of(
    row(GROUPS)([0.0032, 0.0116, 0.0108, 0.0124, 0.0212, 0.0084, 0.0242, 0.0169]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:14071, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2017',
    },
  ),
  NGA: listOurFill.of(
    row(GROUPS)([0.0037, 0.0052, 0.0052, 0.006, 0.0053, 0.0046, 0.0045, 0.0056]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  NIC: listOurFill.of(
    row(GROUPS)([0.0033, 0.0047, 0.0047, 0.005, 0.0066, 0.0043, 0.0056, 0.0074]),
    2025,
    {
      at: 'UN migrant stock 0.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  NLD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0924, 0.1892, 0.2142, 0.1748, 0.1448, 0.1454, 0.1395, 0.1353]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2236, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NOR: listIlostatForeignBorn.of(
    row(GROUPS)([0.1386, 0.2602, 0.2812, 0.308, 0.206, 0.224, 0.1736, 0.1288]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2250, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NPL: listOurFill.of(
    row(GROUPS)([0.0071, 0.0123, 0.0121, 0.0124, 0.0183, 0.0118, 0.0168, 0.0224]),
    2025,
    {
      at: 'UN migrant stock 1.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  NZL: listIlostatForeignBorn.of(
    row(GROUPS)([0.2932, 0.2931, 0.2934, 0.2933, 0.3265, 0.2931, 0.3458, 0.3458]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:117, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  OMN: listOurFill.of(
    row(GROUPS)([0.7342, 0.8961, 0.8907, 0.9028, 0.5589, 0.0049, 0.2973, 0.4946]),
    2025,
    {
      at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 43.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
    },
  ),
  PAK: listIlostatForeignBorn.of(
    row(GROUPS)([0.0031, 0.0055, 0.0042, 0.0042, 0.0026, 0.0042, 0.0027, 0.0056]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:538, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PAN: listIlostatForeignBorn.of(
    row(GROUPS)([0.0232, 0.0479, 0.0429, 0.0725, 0.0775, 0.0297, 0.0654, 0.1104]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:511, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PER: listIlostatForeignBorn.of(
    row(GROUPS)([0.0045, 0.0051, 0.0045, 0.0046, 0.011, 0.0051, 0.0129, 0.0129]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey AA:1531, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PHL: listOurFill.of(
    row(GROUPS)([0.0005, 0.0006, 0.0006, 0.0007, 0.001, 0.0007, 0.0009, 0.0014]),
    2025,
    {
      at: 'UN migrant stock 0.1% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  PNG: listIlostatForeignBorn.of(
    row(GROUPS)([0.0021, 0.0018, 0.0022, 0.0037, 0.0141, 0.0018, 0.0178, 0.1079]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BX:16221, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  POL: listEurostatPermits.of(
    row(GROUPS)([0.0111, 0.0494, 0.0553, 0.0487, 0.0345, 0.0416, 0.0301, 0.0171]),
    2025,
    {
      at: '601428 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 493753 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  PRI: listOurFill.of(
    row(GROUPS)([0.0725, 0.0749, 0.0787, 0.0876, 0.0749, 0.0527, 0.0688, 0.0904]),
    2025,
    {
      at: 'UN migrant stock 6.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  PRT: listEurostatPermits.of(
    row(GROUPS)([0.135, 0.1746, 0.2009, 0.2197, 0.1644, 0.1525, 0.1396, 0.1538]),
    2025,
    {
      at: '483213 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 380429 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  PRY: listIlostatForeignBorn.of(
    row(GROUPS)([0.0285, 0.0314, 0.0252, 0.027, 0.0363, 0.0314, 0.04, 0.04]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BX:14043, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  PSE: listIlostatForeignBorn.of(
    row(GROUPS)([0.0333, 0.0351, 0.0332, 0.0341, 0.0792, 0.0351, 0.0945, 0.0945]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:592, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  PYF: listOurFill.of(
    row(GROUPS)([0.1043, 0.1431, 0.1242, 0.1284, 0.1213, 0.0992, 0.1123, 0.105]),
    2025,
    {
      at: 'UN migrant stock 10.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  QAT: listOurFill.of(
    row(GROUPS)([0.9684, 0.9631, 0.9742, 0.9709, 0.9102, 0.9631, 0.8754, 0.8754]),
    2025,
    {
      at: 'At least the counted share without citizenship (2024), which is larger than UN migrant stock 76.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
    },
  ),
  ROU: listEurostatPermits.of(
    row(GROUPS)([0.0168, 0.0204, 0.0252, 0.0222, 0.016, 0.0113, 0.0142, 0.0133]),
    2025,
    {
      at: '146568 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 19313 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  RUS: listIlostatForeignBorn.of(
    row(GROUPS)([0.0094, 0.007, 0.0114, 0.0091, 0.0039, 0.007, 0.003, 0.003]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:120, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  RWA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0174, 0.0313, 0.0243, 0.0374, 0.0924, 0.102, 0.1246, 0.2381]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1590, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  SAU: listOurFill.of(
    row(GROUPS)([0.9557, 0.9729, 0.9814, 0.8272, 0.6651, 0.1438, 0.5797, 0.4776]),
    2025,
    {
      at: 'At least the counted share without citizenship (2026), which is larger than UN migrant stock 40.3% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 42 countries: High income',
    },
  ),
  SDN: listIlostatForeignBorn.of(
    row(GROUPS)([0.0072, 0.0226, 0.0273, 0.0294, 0.016, 0.0148, 0.0127, 0.0127]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:1603, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  SEN: listOurFill.of(
    row(GROUPS)([0.0113, 0.0051, 0.0074, 0.0231, 0.0177, 0.0116, 0.0069, 0.0069]),
    2025,
    {
      at: 'At least the counted share without citizenship (2025), which is larger than UN migrant stock 1.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  SGP: listOurFill.of(
    row(GROUPS)([0.5133, 0.6019, 0.5622, 0.5715, 0.5556, 0.4992, 0.5341, 0.5151]),
    2025,
    {
      at: 'UN migrant stock 48.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  SLB: listOurFill.of(
    row(GROUPS)([0.0013, 0.0023, 0.0023, 0.0023, 0.0035, 0.0022, 0.0032, 0.0042]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 8 countries: Asia and the Pacific, Lower-middle income',
    },
  ),
  SLE: listIlostatForeignBorn.of(
    row(GROUPS)([0.0103, 0.0101, 0.0122, 0.0124, 0.0155, 0.0101, 0.018, 0.018]),
    2015,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2015, survey AA:16118, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2018',
    },
  ),
  SLV: listOurFill.of(
    row(GROUPS)([0.0037, 0.005, 0.0046, 0.0051, 0.0061, 0.0038, 0.0061, 0.0078]),
    2025,
    {
      at: 'UN migrant stock 0.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
    },
  ),
  SOM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0087, 0.0083, 0.0089, 0.0087, 0.0083, 0.0083, 0.0079, 0.0062]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BA:15656, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
  SRB: listIlostatForeignBorn.of(
    row(GROUPS)([0.0501, 0.09, 0.091, 0.0957, 0.0988, 0.0895, 0.1014, 0.1097]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:467, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  STP: listOurFill.of(
    row(GROUPS)([0.0049, 0.0069, 0.007, 0.008, 0.0071, 0.0061, 0.006, 0.0074]),
    2025,
    {
      at: 'UN migrant stock 0.8% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  SUR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0517, 0.0611, 0.0574, 0.036, 0.0347, 0.0117, 0.0447, 0.0337]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:15691, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2016',
    },
  ),
  SVK: listEurostatPermits.of(
    row(GROUPS)([0.0417, 0.0502, 0.0588, 0.0512, 0.0377, 0.0315, 0.0328, 0.0484]),
    2025,
    {
      at: '95444 valid permits for work at the end of 2025 (Eurostat migr_resvalid), but only 17973 workers without citizenship in the survey of 2025; groups from the survey of 2025, the missing people in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  SVN: listIlostatForeignBorn.of(
    row(GROUPS)([0.2218, 0.2643, 0.2935, 0.2042, 0.0877, 0.1013, 0.0678, 0.0931]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:446, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWE: listIlostatForeignBorn.of(
    row(GROUPS)([0.1154, 0.266, 0.3038, 0.3821, 0.2606, 0.2128, 0.1951, 0.1444]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2519, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWZ: listIlostatForeignBorn.of(
    row(GROUPS)([0.0203, 0.0212, 0.0204, 0.026, 0.0455, 0.0212, 0.0511, 0.0472]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1672, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TCD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0022, 0.0026, 0.0027, 0.0048, 0.0037, 0.0026, 0.0028, 0.0028]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BB:15712, ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  TGO: listIlostatForeignBorn.of(
    row(GROUPS)([0.034, 0.0719, 0.0861, 0.0958, 0.0695, 0.0652, 0.0601, 0.0493]),
    2017,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2017, survey BA:14123, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  THA: listIlostatForeignBorn.of(
    row(GROUPS)([0.127, 0.1368, 0.0976, 0.1222, 0.0652, 0.1368, 0.0252, 0.0252]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:6649, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TJK: listOurFill.of(
    row(GROUPS)([0.0144, 0.0206, 0.0206, 0.0217, 0.0286, 0.0188, 0.0244, 0.0321]),
    2025,
    {
      at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  TKM: listOurFill.of(
    row(GROUPS)([0.0109, 0.0189, 0.0196, 0.0201, 0.0204, 0.0173, 0.0215, 0.0242]),
    2025,
    {
      at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 8 countries: Europe and Central Asia, Upper-middle income',
    },
  ),
  TLS: listIlostatForeignBorn.of(
    row(GROUPS)([0.0049, 0.0267, 0.0187, 0.0217, 0.0183, 0.0147, 0.0208, 0.026]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:7002, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  TON: listIlostatForeignBorn.of(
    row(GROUPS)([0.0107, 0.0128, 0.0179, 0.0346, 0.0314, 0.0539, 0.027, 0.0473]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BB:16119, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TTO: listIlostatForeignBorn.of(
    row(GROUPS)([0.0234, 0.0239, 0.0229, 0.0232, 0.0276, 0.0239, 0.0302, 0.0302]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:549, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  TUN: listOurFill.of(
    row(GROUPS)([0.003, 0.0042, 0.0042, 0.0048, 0.0043, 0.0037, 0.0037, 0.0045]),
    2025,
    {
      at: 'UN migrant stock 0.5% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 12 countries: Africa, Lower-middle income',
    },
  ),
  TUR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0111, 0.0293, 0.0284, 0.0266, 0.0267, 0.0269, 0.0247, 0.0328]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:622, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  TWN: listOurFill.of(
    row(GROUPS)([0.2864, 0.3652, 0.3283, 0.3366, 0.3224, 0.275, 0.3037, 0.2878]),
    2025,
    { at: 'Median of 8 countries: Asia and the Pacific, High income' },
  ),
  TZA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0023, 0.0021, 0.002, 0.0016, 0.0035, 0.0021, 0.0106, 0.0094]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1743, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  UGA: listIlostatForeignBorn.of(
    row(GROUPS)([0.0026, 0.0062, 0.0047, 0.0087, 0.0083, 0.0042, 0.0082, 0.0436]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:13047, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  UKR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0093, 0.0094, 0.0092, 0.0092, 0.0102, 0.0094, 0.0107, 0.0107]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey BA:475, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  URY: listIlostatForeignBorn.of(
    row(GROUPS)([0.0181, 0.0281, 0.0283, 0.0344, 0.0465, 0.0298, 0.0476, 0.0524]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:16753, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  UZB: listOurFill.of(
    row(GROUPS)([0.0176, 0.0252, 0.0251, 0.0265, 0.0349, 0.023, 0.0298, 0.0391]),
    2025,
    {
      at: 'UN migrant stock 3.2% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  VCT: listOurFill.of(
    row(GROUPS)([0.0252, 0.0338, 0.0307, 0.034, 0.0405, 0.0255, 0.0405, 0.0513]),
    2025,
    {
      at: 'UN migrant stock 4.8% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
    },
  ),
  VEN: listOurFill.of(
    row(GROUPS)([0.0243, 0.0347, 0.0346, 0.0364, 0.0479, 0.0317, 0.041, 0.0536]),
    2025,
    {
      at: 'UN migrant stock 4.4% of the population (SM.POP.TOTL.ZS 2024) x 0.82, the median ratio of workers to population in 23 countries (Lower-middle income); groups in the pattern of 23 countries: Lower-middle income',
    },
  ),
  VNM: listOurFill.of(
    row(GROUPS)([0.0017, 0.0019, 0.002, 0.0024, 0.0033, 0.0022, 0.0029, 0.0045]),
    2025,
    {
      at: 'UN migrant stock 0.3% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  VUT: listIlostatForeignBorn.of(
    row(GROUPS)([0.0023, 0.0064, 0.0051, 0.0043, 0.0235, 0.002, 0.0263, 0.06]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:16938, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  WSM: listIlostatForeignBorn.of(
    row(GROUPS)([0.0104, 0.01, 0.0134, 0.0185, 0.0235, 0.0404, 0.0228, 0.0986]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:1794, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  YEM: listOurFill.of(
    row(GROUPS)([0.0038, 0.0065, 0.0061, 0.0075, 0.0076, 0.0056, 0.0088, 0.0077]),
    2025,
    {
      at: 'UN migrant stock 1.0% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
    },
  ),
  ZAF: listIlostatForeignBorn.of(
    row(GROUPS)([0.0896, 0.0855, 0.0942, 0.0916, 0.0775, 0.0855, 0.0711, 0.0711]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey BA:595, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  ZMB: listIlostatForeignBorn.of(
    row(GROUPS)([0.0043, 0.0076, 0.0067, 0.0087, 0.0135, 0.0061, 0.0163, 0.1143]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:2212, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ZWE: listIlostatForeignBorn.of(
    row(GROUPS)([0.0113, 0.0135, 0.0124, 0.0122, 0.0099, 0.0117, 0.0079, 0.0079]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:1823, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  ABW: listOurFill.of(
    row(GROUPS)([0.7431, 0.7498, 0.7597, 0.7804, 0.7499, 0.6732, 0.7322, 0.7862]),
    2025,
    {
      at: 'UN migrant stock 68.0% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  AND: listIlostatForeignBorn.of(
    row(GROUPS)([0.7613, 0.7254, 0.8013, 0.7785, 0.7134, 0.7254, 0.7037, 0.7037]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:850, by skill level (OCU_SKILL_*), ISCO-08 major groups weighted by the employment by two-digit code of all countries pooled',
    },
  ),
  ASM: listOurFill.of(
    row(GROUPS)([0.5256, 0.6136, 0.5743, 0.5835, 0.5677, 0.5115, 0.5463, 0.5273]),
    2025,
    {
      at: 'UN migrant stock 50.6% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  ATG: listOurFill.of(
    row(GROUPS)([0.3477, 0.3558, 0.3681, 0.3957, 0.3558, 0.2751, 0.335, 0.4039]),
    2025,
    {
      at: 'UN migrant stock 32.5% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  BMU: listOurFill.of(
    row(GROUPS)([0.3335, 0.3414, 0.3535, 0.3807, 0.3415, 0.2627, 0.321, 0.3888]),
    2025,
    {
      at: 'UN migrant stock 31.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  CAF: listOurFill.of(
    row(GROUPS)([0.0069, 0.0118, 0.011, 0.0135, 0.0137, 0.0101, 0.0158, 0.0139]),
    2025,
    {
      at: 'UN migrant stock 1.8% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  COK: listIlostatForeignBorn.of(
    row(GROUPS)([0.2605, 0.2886, 0.3241, 0.3361, 0.3502, 0.3177, 0.3044, 0.442]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:15665, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  CUW: listOurFill.of(
    row(GROUPS)([0.4642, 0.4731, 0.4864, 0.5156, 0.4731, 0.3816, 0.4502, 0.5242]),
    2025,
    {
      at: 'UN migrant stock 43.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  CYM: listOurFill.of(
    row(GROUPS)([0.462, 0.4709, 0.4842, 0.5134, 0.4709, 0.3795, 0.448, 0.522]),
    2025,
    {
      at: 'UN migrant stock 42.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  DMA: listOurFill.of(
    row(GROUPS)([0.0679, 0.0896, 0.0819, 0.0902, 0.1062, 0.0686, 0.1062, 0.1322]),
    2025,
    {
      at: 'UN migrant stock 12.7% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 14 countries: Americas, Upper-middle income',
    },
  ),
  ERI: listOurFill.of(
    row(GROUPS)([0.0015, 0.0026, 0.0024, 0.003, 0.003, 0.0022, 0.0035, 0.0031]),
    2025,
    {
      at: 'UN migrant stock 0.4% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  FRO: listOurFill.of(
    row(GROUPS)([0.1581, 0.1734, 0.204, 0.2006, 0.1372, 0.1125, 0.1141, 0.1142]),
    2025,
    {
      at: 'UN migrant stock 14.6% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  FSM: listOurFill.of(
    row(GROUPS)([0.0126, 0.0144, 0.0154, 0.0183, 0.025, 0.0164, 0.0216, 0.0338]),
    2025,
    {
      at: 'UN migrant stock 2.6% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 9 countries: Asia and the Pacific, Upper-middle income',
    },
  ),
  GNQ: listOurFill.of(
    row(GROUPS)([0.098, 0.1103, 0.0947, 0.0921, 0.0826, 0.1103, 0.0715, 0.0715]),
    2025,
    {
      at: 'UN migrant stock 13.2% of the population (SM.POP.TOTL.ZS 2024) x 0.71, the median ratio of workers to population in 33 countries (Upper-middle income); groups in the pattern of 3 countries: Africa, Upper-middle income',
    },
  ),
  GRD: listIlostatForeignBorn.of(
    row(GROUPS)([0.0426, 0.0475, 0.0469, 0.0511, 0.0617, 0.0396, 0.0805, 0.1946]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BA:1193, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  GRL: listOurFill.of(
    row(GROUPS)([0.1096, 0.1131, 0.1185, 0.1313, 0.1131, 0.0806, 0.1042, 0.1353]),
    2025,
    {
      at: 'UN migrant stock 10.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  IMN: listOurFill.of(
    row(GROUPS)([0.5746, 0.6013, 0.6482, 0.6433, 0.5335, 0.4768, 0.4809, 0.4809]),
    2025,
    {
      at: 'UN migrant stock 51.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  KIR: listIlostatForeignBorn.of(
    row(GROUPS)([0.0118, 0.0194, 0.0153, 0.0142, 0.0269, 0.018, 0.0357, 0.0409]),
    2023,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2023, survey BB:15723, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  KNA: listOurFill.of(
    row(GROUPS)([0.1799, 0.1853, 0.1934, 0.2123, 0.1853, 0.1351, 0.1718, 0.2181]),
    2025,
    {
      at: 'UN migrant stock 17.0% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  LIE: listOurFill.of(
    row(GROUPS)([0.77, 0.789, 0.8204, 0.8173, 0.7393, 0.6932, 0.6967, 0.6967]),
    2025,
    {
      at: 'UN migrant stock 69.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  MCO: listOurFill.of(
    row(GROUPS)([0.7789, 0.7973, 0.8278, 0.8247, 0.7489, 0.7039, 0.7073, 0.7073]),
    2025,
    {
      at: 'UN migrant stock 70.2% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  MHL: listIlostatForeignBorn.of(
    row(GROUPS)([0.2198, 0.1811, 0.1675, 0.1733, 0.1971, 0.1399, 0.2107, 0.1857]),
    2021,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2021, survey AA:1406, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2021',
    },
  ),
  MNP: listOurFill.of(
    row(GROUPS)([0.5155, 0.604, 0.5644, 0.5736, 0.5578, 0.5014, 0.5362, 0.5172]),
    2025,
    {
      at: 'UN migrant stock 49.7% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Asia and the Pacific, High income',
    },
  ),
  MSR: listIlostatForeignBorn.of(
    row(GROUPS)([0.4119, 0.4691, 0.474, 0.6344, 0.5843, 0.4123, 0.3919, 0.2991]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey BA:15746, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  NIU: listIlostatForeignBorn.of(
    row(GROUPS)([0.2634, 0.5581, 0.4614, 0.5363, 0.4877, 0.3784, 0.3725, 0.3077]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1497, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  NRU: listIlostatForeignBorn.of(
    row(GROUPS)([0.0971, 0.0971, 0.0604, 0.0647, 0.1143, 0.0971, 0.083, 0.0716]),
    2024,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BB:14049, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  PLW: listIlostatForeignBorn.of(
    row(GROUPS)([0.4306, 0.7547, 0.665, 0.547, 0.4407, 0.3483, 0.336, 0.3337]),
    2020,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2020, survey AA:1541, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2020',
    },
  ),
  PRK: listOurFill.of(
    row(GROUPS)([0.0008, 0.0013, 0.0012, 0.0015, 0.0015, 0.0011, 0.0018, 0.0015]),
    2025,
  ),
  SMR: listOurFill.of(
    row(GROUPS)([0.1889, 0.2064, 0.2411, 0.2373, 0.1647, 0.1358, 0.1378, 0.1378]),
    2025,
    {
      at: 'UN migrant stock 17.4% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 25 countries: Europe and Central Asia, High income',
    },
  ),
  SSD: listOurFill.of(
    row(GROUPS)([0.0301, 0.0504, 0.0474, 0.0576, 0.0584, 0.0436, 0.0668, 0.0592]),
    2025,
    {
      at: 'UN migrant stock 7.7% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Africa, Low income',
    },
  ),
  SXM: listOurFill.of(
    row(GROUPS)([0.5754, 0.6455, 0.6441, 0.6589, 0.6391, 0.5912, 0.6227, 0.6296]),
    2025,
    {
      at: 'UN migrant stock 69.5% of the population (SM.POP.TOTL.ZS 2024) x 0.90, the median ratio of workers to population in 110 countries (all incomes); groups in the pattern of 114 countries: all countries with a table',
    },
  ),
  SYC: listIlostatForeignBorn.of(
    row(GROUPS)([0.1022, 0.1794, 0.1008, 0.0814, 0.1222, 0.0456, 0.1279, 0.2112]),
    2025,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2025, survey BA:2524, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2025',
    },
  ),
  SYR: listOurFill.of(
    row(GROUPS)([0.0139, 0.0235, 0.0221, 0.027, 0.0274, 0.0203, 0.0315, 0.0278]),
    2025,
    {
      at: 'UN migrant stock 3.6% of the population (SM.POP.TOTL.ZS 2024) x 0.66, the median ratio of workers to population in 14 countries (Low income); groups in the pattern of 14 countries: Low income',
    },
  ),
  TCA: listOurFill.of(
    row(GROUPS)([0.6652, 0.6731, 0.6847, 0.7094, 0.6731, 0.5859, 0.6525, 0.7164]),
    2025,
    {
      at: 'UN migrant stock 61.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  TUV: listIlostatForeignBorn.of(
    row(GROUPS)([0.1847, 0.1583, 0.172, 0.2106, 0.2286, 0.1833, 0.2408, 0.2053]),
    2022,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2022, survey AA:1732, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2022',
    },
  ),
  VGB: listOurFill.of(
    row(GROUPS)([0.6764, 0.6842, 0.6956, 0.7198, 0.6842, 0.5982, 0.664, 0.7266]),
    2025,
    {
      at: 'UN migrant stock 62.1% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  VIR: listOurFill.of(
    row(GROUPS)([0.7306, 0.7376, 0.7478, 0.7692, 0.7376, 0.6589, 0.7194, 0.7752]),
    2025,
    {
      at: 'UN migrant stock 66.9% of the population (SM.POP.TOTL.ZS 2024) x 1.10, the median ratio of workers to population in 40 countries (High income); groups in the pattern of 8 countries: Americas, High income',
    },
  ),
  WLF: listIlostatForeignBorn.of(
    row(GROUPS)([0.1188, 0.1566, 0.0989, 0.0919, 0.2081, 0.0913, 0.2085, 0.2533]),
    2019,
    {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2019, survey BB:16123, ISCO-08 major groups weighted by EMP_TEMP_SEX_OC2_NB_A 2019',
    },
  ),
} satisfies ByCountry;
