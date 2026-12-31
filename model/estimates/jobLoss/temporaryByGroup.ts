/** Share of all workers of this group whose job has an end date. */
import { GROUPS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatContracts = guesses(
  'share',
  from.ilostatContracts,
  'Branches in EES_TEES_SEX_IND_JBC_NB_A, {year}; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A {year}',
  { error: noneKnown, note: note.temporaryShareByGroup, method: method.temporaryByBranch },
);
const listOecdTemporary = guesses(
  'share',
  from.oecdTemporary,
  'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
  { error: noneKnown, note: note.temporaryShareByGroup, method: method.temporaryFill },
);
const listEurostatTemporary = guesses(
  'share',
  from.eurostatTemporary,
  'lfsa_etgais / lfsa_egais, {year}, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A {year}',
  { error: noneKnown, note: note.temporaryShareByGroup, method: method.temporaryByGroup },
);
const listIlostatTemporary = guesses(
  'share',
  from.ilostatTemporary,
  'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A {year}',
  { error: noneKnown, note: note.temporaryShareByGroup, method: method.temporaryFill },
);

export const temporaryByGroup = {
  AGO: listIlostatContracts.of(
    row(GROUPS)([0.0145, 0.2288, 0.2955, 0.1933, 0.112, 0.3675, 0.323, 0.1056]),
    2025,
  ),
  ALB: listIlostatContracts.of(
    row(GROUPS)([0.008, 0.0247, 0.0529, 0.0322, 0.0165, 0.034, 0.0237, 0.0077]),
    2024,
  ),
  ARE: listIlostatContracts.of(
    row(GROUPS)([0.0032, 0.0021, 0.005, 0.0087, 0.0137, 0.0068, 0.0055, 0.0017]),
    2025,
  ),
  ARG: listIlostatContracts.of(
    row(GROUPS)([0.1194, 0.0864, 0.1608, 0.0877, 0.052, 0.0806, 0.0667, 0.0133]),
    2023,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2025; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  ARM: listIlostatContracts.of(
    row(GROUPS)([0.0779, 0.0214, 0.1225, 0.0217, 0.0058, 0.0247, 0.0345, 0.0131]),
    2023,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2023; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2017',
    },
  ),
  AUS: listOecdTemporary.of(
    row(GROUPS)([0.0676, 0.0606, 0.0798, 0.0709, 0.0271, 0.0365, 0.0373, 0.0148]),
    2017,
  ),
  AUT: listEurostatTemporary.of(
    row(GROUPS)([0.0504, 0.0936, 0.0745, 0.0808, 0.0812, 0.0555, 0.0736, 0.0358]),
    2025,
  ),
  BDI: listIlostatContracts.of(
    row(GROUPS)([0.0682, 0.4505, 0.6144, 0.4183, 0.2083, 0.3218, 0.4506, 0.2106]),
    2020,
  ),
  BEL: listEurostatTemporary.of(
    row(GROUPS)([0.0852, 0.0773, 0.1032, 0.1998, 0.1086, 0.0701, 0.0692, 0.0195]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BFA: listIlostatContracts.of(
    row(GROUPS)([0.0099, 0.2021, 0.2553, 0.1059, 0.0855, 0.449, 0.253, 0.1953]),
    2023,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2023; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  BGD: listIlostatContracts.of(
    row(GROUPS)([0.014, 0.0776, 0.158, 0.0513, 0.0801, 0.1107, 0.0686, 0.0353]),
    2024,
  ),
  BGR: listEurostatTemporary.of(
    row(GROUPS)([0.0651, 0.0114, 0.0467, 0.0521, 0.0204, 0.0084, 0.0064, 0.0102]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC3, OC4 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  BHS: listIlostatContracts.of(
    row(GROUPS)([0.1498, 0.1602, 0.2265, 0.2309, 0.1795, 0.2146, 0.1911, 0.0899]),
    2024,
  ),
  BIH: listEurostatTemporary.of(
    row(GROUPS)([0.0408, 0.0911, 0.0942, 0.1219, 0.0862, 0.0883, 0.0718, 0.05]),
    2025,
  ),
  BLR: listIlostatTemporary.of(
    row(GROUPS)([0.9233, 0.9235, 0.941, 0.9205, 0.8532, 0.8961, 0.8911, 0.7715]),
    2022,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  BOL: listIlostatContracts.of(
    row(GROUPS)([0.051, 0.2487, 0.2733, 0.2942, 0.1895, 0.5486, 0.4398, 0.1479]),
    2025,
  ),
  BRN: listIlostatContracts.of(
    row(GROUPS)([0.3846, 0.6493, 0.604, 0.5262, 0.1057, 0.2288, 0.3075, 0.1578]),
    2025,
  ),
  BWA: listIlostatContracts.of(
    row(GROUPS)([0.4203, 0.3244, 0.4447, 0.4679, 0.3253, 0.4254, 0.3596, 0.0744]),
    2024,
  ),
  CAN: listOecdTemporary.of(
    row(GROUPS)([0.1779, 0.1045, 0.1315, 0.1045, 0.0387, 0.0545, 0.0515, 0.0234]),
    2025,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2014',
    },
  ),
  CHE: listEurostatTemporary.of(
    row(GROUPS)([0.0991, 0.1441, 0.1214, 0.1196, 0.1161, 0.1108, 0.1089, 0.0286]),
    2025,
  ),
  CHL: listOecdTemporary.of(
    row(GROUPS)([0.2897, 0.1774, 0.2473, 0.213, 0.1098, 0.1711, 0.162, 0.0709]),
    2025,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  CIV: listIlostatContracts.of(
    row(GROUPS)([0.0722, 0.4573, 0.5581, 0.2238, 0.2435, 0.245, 0.465, 0.3701]),
    2019,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2019; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  CMR: listIlostatTemporary.of(
    row(GROUPS)([0.0505, 0.1076, 0.1419, 0.0772, 0.0567, 0.1035, 0.102, 0.0037]),
    2014,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2021',
    },
  ),
  COD: listIlostatContracts.of(
    row(GROUPS)([0.0153, 0.0656, 0.087, 0.0499, 0.0491, 0.0829, 0.0511, 0.0147]),
    2012,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2012; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2020',
    },
  ),
  COL: listIlostatContracts.of(
    row(GROUPS)([0.0907, 0.1235, 0.1228, 0.138, 0.1456, 0.1818, 0.1292, 0.0537]),
    2025,
  ),
  COM: listIlostatContracts.of(
    row(GROUPS)([0.0971, 0.4533, 0.484, 0.1604, 0.4854, 0.8437, 0.6662, 0.9289]),
    2021,
  ),
  CPV: listIlostatTemporary.of(
    row(GROUPS)([0.0685, 0.103, 0.1467, 0.1147, 0.0636, 0.1006, 0.1016, 0.0272]),
    2015,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2019',
    },
  ),
  CRI: listIlostatContracts.of(
    row(GROUPS)([0.0977, 0.0133, 0.0536, 0.0238, 0.0147, 0.0196, 0.0148, 0.0042]),
    2025,
  ),
  CYP: listEurostatTemporary.of(
    row(GROUPS)([0.1711, 0.021, 0.1125, 0.2346, 0.1191, 0.0713, 0.0885, 0.0688]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC6, OC7 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  CZE: listEurostatTemporary.of(
    row(GROUPS)([0.0639, 0.0486, 0.0744, 0.1183, 0.0703, 0.0747, 0.0499, 0.0275]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DEU: listEurostatTemporary.of(
    row(GROUPS)([0.0744, 0.1041, 0.1037, 0.123, 0.1096, 0.0986, 0.1044, 0.0303]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DJI: listIlostatTemporary.of(
    row(GROUPS)([0.1032, 0.1217, 0.1558, 0.0842, 0.0716, 0.098, 0.1278, 0.0554]),
    2025,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2017',
    },
  ),
  DNK: listEurostatTemporary.of(
    row(GROUPS)([0.1151, 0.1094, 0.1241, 0.1844, 0.1325, 0.1266, 0.0808, 0.0196]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  DOM: listIlostatContracts.of(
    row(GROUPS)([0.0094, 0.005, 0.0094, 0.0042, 0.0038, 0.0069, 0.0064, 0.0016]),
    2025,
  ),
  DZA: listIlostatTemporary.of(
    row(GROUPS)([0.2616, 0.255, 0.4127, 0.2782, 0.2256, 0.3146, 0.3729, 0.0767]),
    2013,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2017',
    },
  ),
  ECU: listIlostatContracts.of(
    row(GROUPS)([0.1142, 0.1494, 0.1855, 0.1333, 0.3037, 0.2892, 0.2396, 0.1554]),
    2014,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2014; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  EGY: listIlostatContracts.of(
    row(GROUPS)([0.163, 0.1613, 0.1315, 0.1402, 0.0402, 0.1013, 0.1074, 0.0315]),
    2024,
  ),
  ESP: listEurostatTemporary.of(
    row(GROUPS)([0.1477, 0.0906, 0.1354, 0.1752, 0.1419, 0.0988, 0.1185, 0.0342]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  EST: listEurostatTemporary.of(
    row(GROUPS)([0.0292, 0.027, 0.0423, 0.0542, 0.026, 0.0226, 0.0203, 0.017]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC3, OC4, OC6, OC8 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  ETH: listIlostatContracts.of(
    row(GROUPS)([0.0287, 0.1414, 0.0958, 0.0995, 0.0554, 0.1077, 0.1116, 0.0545]),
    2021,
  ),
  FIN: listEurostatTemporary.of(
    row(GROUPS)([0.1078, 0.0822, 0.1138, 0.1842, 0.1431, 0.1201, 0.1196, 0.0439]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  FJI: listIlostatContracts.of(
    row(GROUPS)([0.0295, 0.1811, 0.1736, 0.1809, 0.174, 0.1655, 0.1597, 0.0663]),
    2024,
  ),
  FRA: listEurostatTemporary.of(
    row(GROUPS)([0.1475, 0.1389, 0.1656, 0.1959, 0.131, 0.1353, 0.1116, 0.0424]),
    2025,
  ),
  GAB: listIlostatContracts.of(
    row(GROUPS)([0.1125, 0.3505, 0.3754, 0.2855, 0.1314, 0.2845, 0.3439, 0.1385]),
    2024,
  ),
  GBR: listIlostatContracts.of(
    row(GROUPS)([0.0416, 0.0335, 0.0432, 0.0747, 0.0545, 0.0454, 0.0408, 0.0174]),
    2025,
  ),
  GEO: listIlostatTemporary.of(
    row(GROUPS)([0.0076, 0.0488, 0.0798, 0.0747, 0.032, 0.0479, 0.0468, 0.0195]),
    2024,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  GHA: listIlostatContracts.of(
    row(GROUPS)([0.0054, 0.0264, 0.0443, 0.0259, 0.0359, 0.0617, 0.0611, 0.0187]),
    2025,
  ),
  GMB: listIlostatContracts.of(
    row(GROUPS)([0.0475, 0.0797, 0.1765, 0.0255, 0.0392, 0.0813, 0.0901, 0.0269]),
    2026,
  ),
  GNB: listIlostatContracts.of(
    row(GROUPS)([0.0352, 0.137, 0.1483, 0.0589, 0.1106, 0.1153, 0.1111, 0.0398]),
    2018,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2018; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  GRC: listEurostatTemporary.of(
    row(GROUPS)([0.0332, 0.047, 0.0867, 0.1011, 0.0662, 0.0686, 0.058, 0.0178]),
    2025,
  ),
  GTM: listIlostatContracts.of(
    row(GROUPS)([0.1696, 0.1057, 0.2131, 0.1041, 0.2012, 0.2025, 0.1526, 0.1077]),
    2025,
  ),
  GUY: listIlostatContracts.of(
    row(GROUPS)([0.09, 0.1331, 0.2023, 0.1278, 0.122, 0.1382, 0.1417, 0.0422]),
    2024,
  ),
  HRV: listEurostatTemporary.of(
    row(GROUPS)([0.0677, 0.05, 0.0765, 0.1485, 0.0799, 0.0759, 0.0558, 0.0319]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  HUN: listEurostatTemporary.of(
    row(GROUPS)([0.1395, 0.0238, 0.0693, 0.0768, 0.0214, 0.0339, 0.0172, 0.0187]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IDN: listIlostatTemporary.of(
    row(GROUPS)([0.2126, 0.4433, 0.5692, 0.2995, 0.4826, 0.6884, 0.5968, 0.2103]),
    2019,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2024',
    },
  ),
  IND: listIlostatContracts.of(
    row(GROUPS)([0.0033, 0.1302, 0.0997, 0.1683, 0.1169, 0.2618, 0.2479, 0.0732]),
    2025,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2025; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  IRL: listEurostatTemporary.of(
    row(GROUPS)([0.0308, 0.0334, 0.0576, 0.1062, 0.0794, 0.0613, 0.0593, 0.0303]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  IRQ: listIlostatContracts.of(
    row(GROUPS)([0.1337, 0.5183, 0.4938, 0.5027, 0.0432, 0.125, 0.2105, 0.0461]),
    2021,
  ),
  ISL: listEurostatTemporary.of(
    row(GROUPS)([0.0888, 0.0641, 0.0928, 0.1528, 0.1147, 0.0845, 0.0989, 0.0378]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2023',
    },
  ),
  ISR: listIlostatContracts.of(
    row(GROUPS)([0.1987, 0.2155, 0.2747, 0.2582, 0.2564, 0.252, 0.1734, 0.1552]),
    2025,
  ),
  ITA: listEurostatTemporary.of(
    row(GROUPS)([0.1543, 0.0869, 0.1296, 0.1674, 0.1037, 0.092, 0.0719, 0.0158]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  JAM: listIlostatTemporary.of(
    row(GROUPS)([0.0384, 0.0935, 0.1409, 0.1193, 0.0531, 0.0924, 0.0827, 0.0162]),
    2023,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2024',
    },
  ),
  JOR: listIlostatContracts.of(
    row(GROUPS)([0.5812, 0.3638, 0.4124, 0.6329, 0.1263, 0.2262, 0.3148, 0.0853]),
    2025,
  ),
  JPN: listIlostatContracts.of(
    row(GROUPS)([0.07, 0.0938, 0.1066, 0.1619, 0.1099, 0.1106, 0.0938, 0.0481]),
    2025,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2023; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2023',
    },
  ),
  KEN: listIlostatContracts.of(
    row(GROUPS)([0.1121, 0.3011, 0.3396, 0.3521, 0.24, 0.3878, 0.3289, 0.092]),
    2019,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2019; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2021',
    },
  ),
  KGZ: listIlostatContracts.of(
    row(GROUPS)([0.011, 0.1672, 0.1825, 0.2239, 0.0558, 0.1686, 0.1389, 0.0627]),
    2023,
  ),
  KHM: listIlostatContracts.of(
    row(GROUPS)([0.0683, 0.383, 0.3251, 0.1358, 0.1079, 0.2732, 0.2696, 0.0812]),
    2025,
  ),
  KOR: listOecdTemporary.of(
    row(GROUPS)([0.0945, 0.2349, 0.3011, 0.2133, 0.1156, 0.137, 0.1821, 0.0901]),
    2025,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  LAO: listIlostatContracts.of(
    row(GROUPS)([0.0052, 0.0393, 0.2367, 0.0577, 0.0742, 0.1926, 0.1819, 0.0581]),
    2022,
  ),
  LBR: listIlostatContracts.of(
    row(GROUPS)([0.0235, 0.1872, 0.1824, 0.0853, 0.1656, 0.1802, 0.1187, 0.0237]),
    2017,
  ),
  LKA: listIlostatContracts.of(
    row(GROUPS)([0.3373, 0.2703, 0.4233, 0.4377, 0.0901, 0.3049, 0.2783, 0.1337]),
    2025,
  ),
  LSO: listIlostatContracts.of(
    row(GROUPS)([0.0751, 0.0443, 0.1751, 0.0764, 0.1017, 0.1041, 0.0803, 0.0392]),
    2024,
  ),
  LTU: listEurostatTemporary.of(
    row(GROUPS)([0.0128, 0.0146, 0.0177, 0.0186, 0.014, 0.0241, 0.0148, 0.016]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC4, OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  LUX: listEurostatTemporary.of(
    row(GROUPS)([0.0644, 0.0784, 0.0988, 0.1404, 0.0852, 0.0828, 0.0747, 0.0633]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC4, OC6, OC7, OC8 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  LVA: listEurostatTemporary.of(
    row(GROUPS)([0.017, 0.0227, 0.0304, 0.0266, 0.0217, 0.0248, 0.0207, 0.0151]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC4, OC6, OC7, OC8 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MDA: listIlostatTemporary.of(
    row(GROUPS)([0.0322, 0.0888, 0.1241, 0.1096, 0.046, 0.0621, 0.0652, 0.0295]),
    2025,
  ),
  MDG: listIlostatContracts.of(
    row(GROUPS)([0.1851, 0.1871, 0.1682, 0.1149, 0.1527, 0.2173, 0.1837, 0.0635]),
    2022,
  ),
  MDV: listIlostatContracts.of(
    row(GROUPS)([0.4354, 0.6662, 0.4262, 0.5378, 0.1972, 0.2375, 0.2493, 0.1541]),
    2025,
  ),
  MEX: listIlostatContracts.of(
    row(GROUPS)([0.0933, 0.0649, 0.1158, 0.0858, 0.086, 0.1048, 0.0811, 0.036]),
    2025,
  ),
  MKD: listEurostatTemporary.of(
    row(GROUPS)([0.1072, 0.2058, 0.2148, 0.1797, 0.126, 0.1686, 0.1122, 0.0357]),
    2025,
  ),
  MLI: listIlostatContracts.of(
    row(GROUPS)([0.0064, 0.1843, 0.2833, 0.1222, 0.1554, 0.3311, 0.2018, 0.079]),
    2024,
  ),
  MLT: listEurostatTemporary.of(
    row(GROUPS)([0.0847, 0.0652, 0.0938, 0.1244, 0.0851, 0.0846, 0.0742, 0.0311]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC6 hidden as too small, taken from what is left of the total), weighted by the employment of all countries pooled',
    },
  ),
  MMR: listIlostatContracts.of(
    row(GROUPS)([0.1312, 0.2074, 0.2291, 0.0612, 0.0406, 0.1614, 0.1169, 0.0641]),
    2020,
  ),
  MNE: listEurostatTemporary.of(
    row(GROUPS)([0.0519, 0.2006, 0.2326, 0.2621, 0.169, 0.2698, 0.1287, 0.044]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  MNG: listIlostatContracts.of(
    row(GROUPS)([0.0118, 0.0727, 0.1129, 0.1222, 0.0172, 0.0644, 0.0699, 0.0292]),
    2025,
  ),
  MOZ: listIlostatContracts.of(
    row(GROUPS)([0.0044, 0.0781, 0.1464, 0.0399, 0.0152, 0.0302, 0.0319, 0.0164]),
    2022,
  ),
  MUS: listIlostatContracts.of(
    row(GROUPS)([0.0525, 0.0188, 0.0721, 0.0318, 0.0161, 0.0272, 0.0256, 0.0076]),
    2024,
  ),
  MWI: listIlostatContracts.of(
    row(GROUPS)([0.2988, 0.3359, 0.4319, 0.2328, 0.0995, 0.2052, 0.2903, 0.0418]),
    2024,
  ),
  NAM: listIlostatContracts.of(
    row(GROUPS)([0.4223, 0.3859, 0.5111, 0.4788, 0.1494, 0.2385, 0.2627, 0.1163]),
    2018,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2018; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2023',
    },
  ),
  NER: listIlostatContracts.of(
    row(GROUPS)([0.0451, 0.0818, 0.2541, 0.0869, 0.105, 0.1239, 0.2115, 0.0825]),
    2017,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2017; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  NGA: listIlostatContracts.of(
    row(GROUPS)([0.0028, 0.0331, 0.009, 0.0043, 0.01, 0.0111, 0.0234, 0.0047]),
    2025,
  ),
  NIC: listIlostatTemporary.of(
    row(GROUPS)([0.2063, 0.1294, 0.1845, 0.1479, 0.1045, 0.0764, 0.1725, 0.0856]),
    2012,
    {
      at: 'The share of all employees, spread like the median of 82 countries with branches; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2014',
    },
  ),
  NLD: listEurostatTemporary.of(
    row(GROUPS)([0.1651, 0.1867, 0.2799, 0.3376, 0.2188, 0.2179, 0.174, 0.0822]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NOR: listEurostatTemporary.of(
    row(GROUPS)([0.0166, 0.048, 0.0548, 0.1281, 0.0955, 0.0722, 0.0601, 0.0247]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  NPL: listIlostatContracts.of(
    row(GROUPS)([0.785, 0.6429, 0.7599, 0.3588, 0.5312, 0.5752, 0.6305, 0.2043]),
    2017,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2017; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  PAK: listIlostatContracts.of(
    row(GROUPS)([0.108, 0.1352, 0.2352, 0.2101, 0.0204, 0.0754, 0.1518, 0.0404]),
    2025,
  ),
  PAN: listIlostatContracts.of(
    row(GROUPS)([0.0736, 0.1025, 0.1515, 0.1683, 0.098, 0.1314, 0.1262, 0.0633]),
    2025,
  ),
  PER: listIlostatContracts.of(
    row(GROUPS)([0.237, 0.3353, 0.373, 0.3802, 0.4638, 0.7344, 0.5631, 0.4522]),
    2024,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2022; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  PHL: listIlostatContracts.of(
    row(GROUPS)([0.1622, 0.1609, 0.2092, 0.1392, 0.1171, 0.1475, 0.1536, 0.0507]),
    2025,
  ),
  POL: listEurostatTemporary.of(
    row(GROUPS)([0.0294, 0.1269, 0.1559, 0.2435, 0.1176, 0.1748, 0.1023, 0.045]),
    2025,
  ),
  PRT: listEurostatTemporary.of(
    row(GROUPS)([0.1146, 0.1133, 0.1382, 0.1651, 0.1319, 0.1323, 0.1208, 0.0402]),
    2025,
  ),
  PRY: listIlostatTemporary.of(
    row(GROUPS)([0.1743, 0.4249, 0.5136, 0.3775, 0.3284, 0.5602, 0.4517, 0.2787]),
    2025,
  ),
  PSE: listIlostatContracts.of(
    row(GROUPS)([0.2441, 0.3278, 0.4247, 0.2965, 0.0728, 0.1955, 0.1847, 0.0663]),
    2025,
  ),
  ROU: listEurostatTemporary.of(
    row(GROUPS)([0.0333, 0.0197, 0.0263, 0.0141, 0.0066, 0.0064, 0.0057, 0.0044]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC3, OC4 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  RUS: listOecdTemporary.of(
    row(GROUPS)([0.0681, 0.0894, 0.1152, 0.088, 0.0372, 0.0506, 0.053, 0.0186]),
    2020,
  ),
  RWA: listIlostatContracts.of(
    row(GROUPS)([0.3624, 0.3698, 0.562, 0.1438, 0.1496, 0.2908, 0.2397, 0.1146]),
    2025,
  ),
  SDN: listIlostatContracts.of(
    row(GROUPS)([0.125, 0.125, 0.1517, 0.0336, 0.1256, 0.1728, 0.1194, 0.0371]),
    2022,
  ),
  SEN: listIlostatContracts.of(
    row(GROUPS)([0.2287, 0.4186, 0.5219, 0.3348, 0.185, 0.2563, 0.2944, 0.1136]),
    2025,
  ),
  SGP: listIlostatContracts.of(
    row(GROUPS)([0.0752, 0.0701, 0.0666, 0.1484, 0.1047, 0.0951, 0.0778, 0.0291]),
    2025,
  ),
  SLE: listIlostatContracts.of(
    row(GROUPS)([0.0051, 0.0928, 0.1389, 0.0255, 0.0485, 0.0636, 0.1151, 0.0331]),
    2014,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2014; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2018',
    },
  ),
  SLV: listIlostatContracts.of(
    row(GROUPS)([0.3777, 0.565, 0.4635, 0.5532, 0.1123, 0.5525, 0.4953, 0.2063]),
    2025,
  ),
  SOM: listIlostatContracts.of(
    row(GROUPS)([0.2314, 0.5338, 0.2841, 0.2865, 0.2582, 0.3058, 0.3112, 0.081]),
    2019,
  ),
  SRB: listEurostatTemporary.of(
    row(GROUPS)([0.0249, 0.1506, 0.1955, 0.2354, 0.143, 0.163, 0.1238, 0.0368]),
    2025,
  ),
  SUR: listIlostatContracts.of(
    row(GROUPS)([0.4639, 0.3537, 0.3044, 0.3542, 0.2683, 0.3149, 0.2747, 0.1347]),
    2016,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2016; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  SVK: listEurostatTemporary.of(
    row(GROUPS)([0.0522, 0.018, 0.053, 0.0737, 0.0297, 0.0335, 0.0201, 0.0183]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC1, OC6, OC7 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SVN: listEurostatTemporary.of(
    row(GROUPS)([0.0382, 0.0569, 0.0826, 0.1472, 0.0934, 0.0911, 0.0668, 0.0418]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups (OC6 hidden as too small, taken from what is left of the total), weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWE: listEurostatTemporary.of(
    row(GROUPS)([0.1599, 0.0882, 0.1216, 0.2719, 0.1524, 0.1422, 0.0797, 0.018]),
    2025,
    {
      at: 'lfsa_etgais / lfsa_egais, 2025, nine large occupation groups, weighted by EMP_TEMP_SEX_OC2_NB_A 2024',
    },
  ),
  SWZ: listIlostatContracts.of(
    row(GROUPS)([0.158, 0.1322, 0.2402, 0.1614, 0.1075, 0.1514, 0.1256, 0.0637]),
    2025,
  ),
  TGO: listIlostatContracts.of(
    row(GROUPS)([0.0255, 0.2965, 0.4255, 0.1376, 0.2476, 0.3712, 0.3737, 0.2334]),
    2017,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2017; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  TLS: listIlostatContracts.of(
    row(GROUPS)([0.0118, 0.1267, 0.167, 0.0638, 0.116, 0.0848, 0.125, 0.0542]),
    2021,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2021; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  TON: listIlostatContracts.of(
    row(GROUPS)([0.0984, 0.1148, 0.0531, 0.0291, 0.0222, 0.0283, 0.0288, 0.0117]),
    2023,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2023; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  TUN: listIlostatContracts.of(
    row(GROUPS)([0.2704, 0.3774, 0.3197, 0.3222, 0.103, 0.2189, 0.2509, 0.0724]),
    2021,
  ),
  TUR: listEurostatTemporary.of(
    row(GROUPS)([0.0677, 0.1461, 0.1518, 0.1092, 0.0493, 0.0453, 0.0388, 0.0154]),
    2025,
  ),
  TZA: listIlostatContracts.of(
    row(GROUPS)([0.0251, 0.2499, 0.2592, 0.1978, 0.2095, 0.4151, 0.3258, 0.1762]),
    2025,
  ),
  UGA: listIlostatContracts.of(
    row(GROUPS)([0.0328, 0.1145, 0.1664, 0.0588, 0.1202, 0.1906, 0.19, 0.073]),
    2021,
  ),
  URY: listIlostatContracts.of(
    row(GROUPS)([0.0686, 0.0414, 0.0917, 0.072, 0.0597, 0.0727, 0.0567, 0.019]),
    2024,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2024; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2025',
    },
  ),
  USA: listOecdTemporary.of(
    row(GROUPS)([0.099, 0.057, 0.0729, 0.0576, 0.0227, 0.0308, 0.032, 0.0137]),
    2023,
  ),
  VNM: listIlostatContracts.of(
    row(GROUPS)([0.2245, 0.6046, 0.5161, 0.2386, 0.1552, 0.4765, 0.4905, 0.1593]),
    2024,
  ),
  VUT: listIlostatContracts.of(
    row(GROUPS)([0.0546, 0.152, 0.1999, 0.095, 0.1424, 0.1199, 0.1075, 0.0433]),
    2025,
  ),
  WSM: listIlostatContracts.of(
    row(GROUPS)([0.0406, 0.0483, 0.1369, 0.0371, 0.0592, 0.0413, 0.0462, 0.0124]),
    2017,
    {
      at: 'Branches in EES_TEES_SEX_IND_JBC_NB_A, 2017; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A 2022',
    },
  ),
  YEM: listIlostatTemporary.of(
    row(GROUPS)([0.265, 0.1629, 0.2582, 0.2045, 0.1442, 0.1004, 0.2363, 0.1214]),
    2014,
  ),
  ZAF: listIlostatTemporary.of(
    row(GROUPS)([0.2128, 0.1291, 0.159, 0.128, 0.0494, 0.0686, 0.0657, 0.0303]),
    2025,
  ),
  ZMB: listIlostatContracts.of(
    row(GROUPS)([0.0423, 0.1603, 0.2511, 0.1122, 0.1331, 0.2121, 0.1982, 0.0845]),
    2024,
  ),
  ZWE: listIlostatContracts.of(
    row(GROUPS)([0.0126, 0.1027, 0.112, 0.0947, 0.0553, 0.1124, 0.1078, 0.0328]),
    2025,
  ),
  COK: listIlostatTemporary.of(
    row(GROUPS)([0.1149, 0.1653, 0.2083, 0.1633, 0.074, 0.1043, 0.1085, 0.0399]),
    2023,
  ),
  GNQ: listIlostatTemporary.of(
    row(GROUPS)([0.0285, 0.1427, 0.192, 0.1094, 0.0725, 0.1187, 0.119, 0.0588]),
    2023,
  ),
  GRD: listIlostatTemporary.of(
    row(GROUPS)([0.1327, 0.1195, 0.1475, 0.1294, 0.0578, 0.0875, 0.0863, 0.0286]),
    2023,
  ),
  KIR: listIlostatTemporary.of(
    row(GROUPS)([0.1459, 0.1259, 0.2137, 0.2802, 0.1923, 0.2667, 0.2837, 0.096]),
    2023,
  ),
  NRU: listIlostatTemporary.of(
    row(GROUPS)([0.1077, 0.0689, 0.0865, 0.0676, 0.0268, 0.0375, 0.0398, 0.0151]),
    2024,
  ),
  SYC: listIlostatTemporary.of(
    row(GROUPS)([0.1748, 0.121, 0.1744, 0.1752, 0.0748, 0.1036, 0.1026, 0.033]),
    2025,
  ),
} satisfies ByCountry;
