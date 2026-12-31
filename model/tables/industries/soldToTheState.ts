/** Share of its sales that the state buys. */
import { joined, noneKnown } from '../../kit/number';
import { measures, models } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const listFigaro = measures(
  'share',
  from.figaro,
  'FIGARO naio_10_fcp_ii4, {year}, AL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AL products in AL over the output of the industries',
  { error: noneKnown, note: note.sectorStateShare2, method: method.sectorFinalUseFigaro },
);
const listFigaroSectorFinalUseFigaro = models(
  'share',
  from.figaro,
  'FIGARO naio_10_fcp_ii4, {year}, AL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AL products in AL over the output of the industries',
  { error: noneKnown, note: note.sectorStateShare, method: method.sectorFinalUseFigaro },
);

export const soldToTheState = {
  ALB: joined(
    listFigaro.of(
      row(columns)([
        0.0006336, 0.001022, 0.000623, 0.002541, 0.04054, 0.001927, 0.0003229, 0.03208, 0.01146,
        0.001714, 0.01209, 0.01769, 0.02881, 0.01614, 0.002029, 0.000006477, 0.0007777, 0.00788,
        0.8631, 0.4859, 0.4348, 0.5989, 0.1838, 0.2049,
      ]),
      2024,
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.009898, food_service: 0.009898, legal_account: 0.001868, prof_other: 0.02566 },
      2024,
    ),
  ),
  ARG: joined(
    listFigaro.of(
      row(columns)([
        4.524e-7, 7.963e-7, 0.001228, 0.003609, 0.01832, 0.0004366, 0.002027, 0.004735, 0, 0.00712,
        0.007367, 0.004157, 0.000002541, 0.0007686, 0.01089, 0.05622, 0.00000617, 0.000004271,
        0.887, 0.6813, 0.4406, 0.01053, 0.00404, 0.1022,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AR products in AR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0001807, food_service: 0.0001807, legal_account: 0.0001859, prof_other: 0.04681 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AR products in AR over the output of the industries',
      },
    ),
  ),
  AUS: joined(
    listFigaro.of(
      row(columns)([
        0.008844, 0.002882, 0.0004195, 0.002981, 0.04289, 0.001886, 0.004313, 0.03334, 0.002218,
        0.004168, 0.02362, 0.02323, 0.1996, 0.0151, 0.001321, 0.000232, 0.001593, 0.04903, 0.8212,
        0.5959, 0.5947, 0.8011, 0.1695, 0.04079,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AU products in AU over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0001581, food_service: 0.0001581, legal_account: 0.007146, prof_other: 0.05396 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AU products in AU over the output of the industries',
      },
    ),
  ),
  AUT: joined(
    listFigaro.of(
      row(columns)([
        0.0003594, 0.008975, 0.0008287, 0.008826, 0.004258, 0.001379, 0.002797, 0.001981, 0.0005988,
        0.01677, 0.0252, 0.1086, 0.1402, 0.02311, 0.002017, 0.0006272, 0.00106, 0.02831, 0.8939,
        0.7287, 0.762, 0.7188, 0.2345, 0.3989,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AT products in AT over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001576, food_service: 0.001576, legal_account: 0.002103, prof_other: 0.00899 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of AT products in AT over the output of the industries',
      },
    ),
  ),
  BEL: joined(
    listFigaro.of(
      row(columns)([
        0.0006993, 0.001415, 0.001361, 0.001892, 0.007834, 0.003709, 0.004264, 0.06431, 0.0001729,
        0.005861, 0.02151, 0.08389, 0.1593, 0.01974, 0.0008105, 0.0008572, 0.001253, 0.003213,
        0.7617, 0.7958, 0.6314, 0.579, 0.2003, 0.1954,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BE products in BE over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0002136, food_service: 0.0002136, legal_account: 0.002689, prof_other: 0.01016 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BE products in BE over the output of the industries',
      },
    ),
  ),
  BGR: joined(
    listFigaro.of(
      row(columns)([
        0.0003292, 0.001027, 0.0004996, 0.004217, 0.005198, 0.005105, 0.008821, 0.006769, 0.0235,
        0.003114, 0.001899, 0.01703, 0.1228, 0.01705, 0.0008715, 0.00002637, 0.01273, 0.1454,
        0.9091, 0.6779, 0.5829, 0.6903, 0.1039, 0.2706,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BG: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BG products in BG over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.02064, food_service: 0.02064, legal_account: 0.0007403, prof_other: 0.08053 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BG: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BG products in BG over the output of the industries',
      },
    ),
  ),
  BRA: joined(
    listFigaro.of(
      row(columns)([
        0.00007449, 1.653e-7, 0.0003569, 0.0001039, 0.003222, 0.00001085, 0.00002046, 0.00000167, 0,
        0.003304, 0.003039, 0.0001428, 0.000001235, 0.00002235, 0.004502, 0.0007581, 0, 0.12,
        0.9439, 0.676, 0.5146, 0.5421, 0.2617, 0.2586,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BR products in BR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 8.405e-7, prof_other: 0.00000196 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BR products in BR over the output of the industries',
      },
    ),
  ),
  CAN: joined(
    listFigaro.of(
      row(columns)([
        1.815e-7, 4.503e-7, 0.000001586, 0.000002049, 7.45e-7, 0.000001692, 7.476e-7, 0.00002479,
        0.00002293, 0.00002361, 0.001971, 0.00003321, 0.0001318, 0.000848, 0.00003599, 0.0002193,
        0.01116, 0.000002195, 0.8547, 0.6975, 0.6403, 0.5211, 0.0483, 0.367,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CA products in CA over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0001173, food_service: 0.0001173, legal_account: 0.001742, prof_other: 0.001353 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CA products in CA over the output of the industries',
      },
    ),
  ),
  CHE: joined(
    listFigaro.of(
      row(columns)([
        0.000005005, 0.00001436, 0.0001089, 0.0000339, 0.00002224, 0.00005306, 0.0002219, 0.03084,
        0.00005671, 0.003068, 0.007415, 0.0003805, 0.0001258, 0.000185, 0.00004614, 0.00004649,
        0.0001404, 0.0004537, 0.5545, 0.919, 0.006235, 0.3109, 0.4237, 0.1877,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CH products in CH over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001618, food_service: 0.001618, legal_account: 0.0002896, prof_other: 0.0001791 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CH products in CH over the output of the industries',
      },
    ),
  ),
  CHN: joined(
    listFigaro.of(
      row(columns)([
        0.01982, 0.003076, 0.00002327, 0.006837, 0.05697, 0.0005214, 0.004172, 0.03097, 0, 0.007318,
        0.007775, 0.0512, 0.1183, 0.02411, 0.01745, 0.00672, 0.0202, 0.05716, 0.9735, 0.7762,
        0.03092, 0.5127, 0.7749, 0.2917,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CN products in CN over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.1328, food_service: 0.1328, legal_account: 0.01197, prof_other: 0.1234 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CN products in CN over the output of the industries',
      },
    ),
  ),
  CYP: joined(
    listFigaro.of(
      row(columns)([
        0.03962, 0, 0.00007797, 0.001643, 0.02283, 0.07297, 0.1028, 0.002159, 0.00002083,
        0.00001243, 0.000009936, 0, 0, 0.005314, 0.01433, 0.000004387, 0.0002616, 0.0008513, 0.826,
        0.5147, 0.8109, 0.7523, 0.1608, 0.1346,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CY: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CY products in CY over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000996, food_service: 0.000996, legal_account: 0.000001696, prof_other: 0.0211 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CY: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CY products in CY over the output of the industries',
      },
    ),
  ),
  CZE: joined(
    listFigaro.of(
      row(columns)([
        0.006148, 0.002644, 0.001812, 0.003351, 0.01373, 0.002026, 0.002635, 0.006827, 0.0005658,
        0.01057, 0.01184, 0.02288, 0.2366, 0.01275, 0.001518, 0.0001395, 0.01471, 0.004011, 0.869,
        0.7524, 0.8229, 0.6924, 0.2519, 0.2308,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CZ: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CZ products in CZ over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.009115, food_service: 0.009115, legal_account: 0.004396, prof_other: 0.01136 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CZ: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of CZ products in CZ over the output of the industries',
      },
    ),
  ),
  DEU: joined(
    listFigaro.of(
      row(columns)([
        0.0003151, 0.0008467, 0.003333, 0.008025, 0.02796, 0.001831, 0.006918, 0.005983, 0.0001598,
        0.01351, 0.02359, 0.002856, 0.01455, 0.02429, 0.0001024, 0.00007936, 0.001035, 0.0003992,
        0.7639, 0.7308, 0.7091, 0.7036, 0.3322, 0.2636,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DE products in DE over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0008775, food_service: 0.0008775, legal_account: 0.0001298, prof_other: 0.03565 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DE products in DE over the output of the industries',
      },
    ),
  ),
  DNK: joined(
    listFigaro.of(
      row(columns)([
        0.0000897, 0.00005528, 0.000364, 0.006287, 0.00351, 0.0009961, 0.002033, 0.00001647, 0.021,
        0.003206, 0.009531, 0.0008174, 0.04653, 0.01439, 0.00003376, 0.00004791, 0.009922, 0.07611,
        0.8138, 0.8015, 0.8265, 0.8764, 0.3355, 0.4187,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DK products in DK over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.00005653, food_service: 0.00005653, legal_account: 0.000688, prof_other: 0.0108 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DK products in DK over the output of the industries',
      },
    ),
  ),
  ESP: joined(
    listFigaro.of(
      row(columns)([
        0.004364, 0.0004275, 0.0007797, 0.003476, 0.01903, 0.001245, 0.00892, 0.05563, 0.01679,
        0.01405, 0.01064, 0.04342, 0.09334, 0.03235, 0.005971, 0.004857, 0.001649, 0.007835, 0.7545,
        0.7402, 0.6737, 0.6735, 0.2029, 0.1817,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ES: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ES products in ES over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.008487, food_service: 0.008487, legal_account: 0.01518, prof_other: 0.02199 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ES: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ES products in ES over the output of the industries',
      },
    ),
  ),
  EST: joined(
    listFigaro.of(
      row(columns)([
        0.00086, 0.001078, 0.001684, 0.001249, 0.00674, 0.000934, 0.0037, 0.002827, 0.00056,
        0.01171, 0.01522, 0.05364, 0.00618, 0.02679, 0.001371, 0.001191, 0.02966, 0.001681, 0.8814,
        0.8308, 0.7499, 0.6347, 0.4391, 0.3466,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of EE products in EE over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01162, food_service: 0.01162, legal_account: 0.01094, prof_other: 0.04679 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of EE products in EE over the output of the industries',
      },
    ),
  ),
  FIN: joined(
    listFigaro.of(
      row(columns)([
        0.0005733, 0.0006629, 0.001245, 0.001697, 0.007299, 0.004127, 0.007501, 0.002018, 0.01642,
        0.006893, 0.02087, 0.01627, 0.01203, 0.02191, 0.001063, 0.0002421, 0.02351, 0.0197, 0.7645,
        0.7668, 0.6873, 0.8314, 0.3734, 0.4417,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FI: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of FI products in FI over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.00733, food_service: 0.00733, legal_account: 0.003456, prof_other: 0.03413 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FI: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of FI products in FI over the output of the industries',
      },
    ),
  ),
  FRA: joined(
    listFigaro.of(
      row(columns)([
        0.0001225, 0, 0.0009417, 0.01346, 0.01347, 0, 0.000665, 0.005511, 0, 0.007851, 0.07312,
        0.02463, 0.05368, 0.01304, 0, 0, 0.03455, 0.002139, 0.8803, 0.7549, 0.7573, 0.7531, 0.4749,
        0.323,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of FR products in FR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.00204, food_service: 0.00204, legal_account: 0, prof_other: 0.05557 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of FR products in FR over the output of the industries',
      },
    ),
  ),
  GBR: joined(
    listFigaro.of(
      row(columns)([
        0.001217, 0.0001254, 0.0002226, 0.001297, 0.06583, 0.0003808, 0.000869, 0.02673, 0.0001256,
        0.0002345, 0.0008115, 0.00004928, 0.05638, 0.01403, 0.0002675, 0.0002717, 0.002762,
        0.003095, 0.8672, 0.5307, 0.8908, 0.6345, 0.1375, 0.08383,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, UK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of UK products in UK over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0000402, food_service: 0.0000402, legal_account: 0.003445, prof_other: 0.01083 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, UK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of UK products in UK over the output of the industries',
      },
    ),
  ),
  GRC: joined(
    listFigaro.of(
      row(columns)([
        0.0001596, 0.004966, 0.001565, 0.01472, 0.03453, 0.005446, 0.002598, 0.07755, 0.00007187,
        0.0007194, 0.0006519, 0.04698, 0.00907, 0.01153, 0.0002826, 0.08988, 0.009633, 0.0002981,
        0.8901, 0.6357, 0.5652, 0.6029, 0.1978, 0.2958,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of EL products in EL over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.002194, food_service: 0.002194, legal_account: 0.0003678, prof_other: 0.00777 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of EL products in EL over the output of the industries',
      },
    ),
  ),
  HRV: joined(
    listFigaro.of(
      row(columns)([
        0.02763, 0.0104, 0.001383, 0.01751, 0.03491, 0.004767, 0.005555, 0.04976, 0.004695, 0.01262,
        0.01254, 0.2546, 0.06749, 0.02478, 0.00009936, 0.04983, 0.05306, 0.005509, 0.7017, 0.7269,
        0.6968, 0.5375, 0.2512, 0.2052,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of HR products in HR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.06389, food_service: 0.06389, legal_account: 0.005418, prof_other: 0.1739 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of HR products in HR over the output of the industries',
      },
    ),
  ),
  HUN: joined(
    listFigaro.of(
      row(columns)([
        0.003465, 0.00207, 0.001383, 0.001592, 0.003674, 0.001626, 0.001564, 0.02088, 0.01536,
        0.01672, 0.01092, 0.1383, 0.03048, 0.02684, 0.005214, 0.00001678, 0.01219, 0.03805, 0.915,
        0.7788, 0.7197, 0.8528, 0.4144, 0.3956,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of HU products in HU over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.05463, food_service: 0.05463, legal_account: 0.02808, prof_other: 0.03315 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of HU products in HU over the output of the industries',
      },
    ),
  ),
  IDN: joined(
    listFigaro.of(
      row(columns)([
        0, 0.004369, 0, 0, 0, 0.0002837, 0, 0.01099, 0, 0.001215, 0.001331, 0.00003748, 0.1942,
        0.02217, 0.001055, 0, 0.0469, 0.04653, 0.9696, 0.5344, 0.7672, 0.3323, 0.8939, 0,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ID products in ID over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.02659, prof_other: 0.09912 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ID products in ID over the output of the industries',
      },
    ),
  ),
  IND: joined(
    listFigaro.of(
      row(columns)([
        0.0008187, 0.005398, 0.0000329, 0.0000382, 0.000005961, 0.000006657, 0.000007002, 0.008497,
        0, 0.0001088, 0.00009893, 0.00002311, 0.04624, 0.003022, 0, 0, 0.0008987, 0.01817, 0.9696,
        0.5194, 0.04201, 0.043, 0.4283, 0.1564,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IN products in IN over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.03582, food_service: 0.03582, legal_account: 0.00001889, prof_other: 0.0001529 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IN products in IN over the output of the industries',
      },
    ),
  ),
  IRL: joined(
    listFigaro.of(
      row(columns)([
        0.04475, 0.0005674, 0.005703, 0.01876, 0.004031, 0.0003912, 0.0003195, 0.1015, 0.001126,
        0.000662, 0.0001343, 0.0419, 0.0001694, 0.002829, 0.000709, 0.02291, 0.03685, 0.00006296,
        0.7371, 0.6432, 0.6974, 0.7338, 0.2769, 0.05205,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IE products in IE over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      {
        hotels: 0.0002083,
        food_service: 0.0002083,
        legal_account: 0.0006439,
        prof_other: 0.0004838,
      },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IE products in IE over the output of the industries',
      },
    ),
  ),
  ITA: joined(
    listFigaro.of(
      row(columns)([
        0.01664, 0.002652, 0.0004731, 0.002248, 0.004084, 0.001778, 0.006162, 0.02834, 0.001476,
        0.005801, 0.01269, 0.01239, 0.07145, 0.02778, 0.00294, 0.0004176, 0.002077, 0.02707, 0.8134,
        0.7407, 0.7301, 0.4564, 0.1289, 0.07556,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IT products in IT over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0121, food_service: 0.0121, legal_account: 0.007955, prof_other: 0.0298 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IT products in IT over the output of the industries',
      },
    ),
  ),
  JPN: joined(
    listFigaro.of(
      row(columns)([
        0.06794, 0.05842, 0.03287, 0.01912, 0.08708, 0.007198, 0.0207, 0.1396, 0.04039, 0.04958,
        0.05567, 0.083, 0.2337, 0.05064, 0.02218, 0.001181, 0.0266, 0.08539, 0.9739, 0.4558, 0.0504,
        0.312, 0.5105, 0.07805,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of JP products in JP over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.09275, food_service: 0.09275, legal_account: 0.01773, prof_other: 0.1071 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of JP products in JP over the output of the industries',
      },
    ),
  ),
  KOR: joined(
    listFigaro.of(
      row(columns)([
        0.0004322, 0.00004572, 0.00134, 0.0003521, 0.000005889, 0.00001472, 0.00004626, 0.008152,
        0.00002021, 0.001454, 0.000006764, 0.00005593, 0.000169, 0.001895, 0.0005983, 0.000001405,
        0.00004784, 0.009154, 0.9486, 0.5385, 0.7169, 0.5905, 0.1381, 0.1178,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of KR products in KR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      {
        hotels: 0.0008628,
        food_service: 0.0008628,
        legal_account: 0.00009945,
        prof_other: 0.0005244,
      },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of KR products in KR over the output of the industries',
      },
    ),
  ),
  LTU: joined(
    listFigaro.of(
      row(columns)([
        0.000428, 0.003853, 0.01006, 0.0003545, 0.05428, 0.00006353, 0.001921, 0.03988, 0.0001817,
        0.007356, 0.001614, 0.00888, 0.001297, 0.01115, 0.02303, 0.0004246, 0.00008082, 0.004076,
        0.9263, 0.7396, 0.7363, 0.5857, 0.3418, 0.06218,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LT products in LT over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01528, food_service: 0.01528, legal_account: 0.004058, prof_other: 0.003296 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LT products in LT over the output of the industries',
      },
    ),
  ),
  LUX: joined(
    listFigaro.of(
      row(columns)([
        0.0004035, 0.006111, 0.0002204, 0.002173, 0.0009953, 0.0005508, 0.006709, 0.00146, 0.001137,
        0.004573, 0.01871, 0.1769, 0.03922, 0.008349, 0.00004839, 0.00007588, 0.0008952, 0.00256,
        0.929, 0.8522, 0.733, 0.7371, 0.4027, 0.2834,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LU products in LU over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01065, food_service: 0.01065, legal_account: 0.00055, prof_other: 0.003271 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LU products in LU over the output of the industries',
      },
    ),
  ),
  LVA: joined(
    listFigaro.of(
      row(columns)([
        0.007971, 0.0008573, 0.00185, 0.001309, 0.006827, 0.00106, 0.005271, 0.01162, 0.0007738,
        0.01135, 0.01644, 0.0775, 0.002367, 0.02463, 0.0003068, 0.0005758, 0.02207, 0.01073, 0.8356,
        0.7295, 0.6555, 0.8835, 0.4285, 0.372,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LV: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LV products in LV over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0003955, food_service: 0.0003955, legal_account: 0.003264, prof_other: 0.0345 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LV: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of LV products in LV over the output of the industries',
      },
    ),
  ),
  MEX: joined(
    listFigaro.of(
      row(columns)([
        0.0004328, 0.000005688, 0.0008121, 0.001898, 0.0002093, 0.0004724, 0.000232, 0.00005382,
        0.002641, 0.0005509, 0.0004108, 0.0001755, 0.000356, 0.006379, 0.005986, 0.00003684,
        0.00008763, 0.002484, 0.9936, 0.7475, 0.7301, 0.4541, 0.1203, 0.03184,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MX products in MX over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000439, food_service: 0.000439, legal_account: 0.0005109, prof_other: 0.06548 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MX products in MX over the output of the industries',
      },
    ),
  ),
  MKD: joined(
    listFigaro.of(
      row(columns)([
        0.0009554, 0.002083, 0.003204, 0.0001274, 0.003253, 0.00001199, 0.0002256, 0.006097,
        0.00009721, 0.00981, 0.009634, 0.008498, 0.02519, 0.03161, 0.0000491, 0.001989, 0.00001629,
        0.01772, 0.8767, 0.7236, 0.7665, 0.6932, 0.1111, 0.3735,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MK products in MK over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01086, food_service: 0.01086, legal_account: 0.01095, prof_other: 0.01891 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MK products in MK over the output of the industries',
      },
    ),
  ),
  MLT: joined(
    listFigaro.of(
      row(columns)([
        0.02521, 0.0002086, 0.00008589, 0.005597, 0.02775, 0.000007052, 0.00002132, 0.06649,
        0.01598, 0.00055, 0.0005618, 0.006532, 0.0002099, 0.0002938, 0.0004989, 0, 4.101e-7,
        0.01424, 0.8121, 0.6671, 0.667, 0.6416, 0.01309, 0.1923,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MT products in MT over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.00164, food_service: 0.00164, legal_account: 0.0001144, prof_other: 0.003007 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of MT products in MT over the output of the industries',
      },
    ),
  ),
  MNE: joined(
    listFigaro.of(
      row(columns)([
        0.00000331, 0.00006614, 0.0004802, 0.0006115, 0.002697, 0.0003384, 0.001454, 0.0007309,
        0.0001227, 0.008356, 0.008776, 0.0114, 0.0008922, 0.0005599, 0.000002007, 0, 0.00001912,
        0.0009561, 0.9462, 0.816, 0.8136, 0.6844, 0.1474, 0.2496,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ME: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ME products in ME over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.03325, food_service: 0.03325, legal_account: 0.00002164, prof_other: 0.0002548 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ME: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ME products in ME over the output of the industries',
      },
    ),
  ),
  NLD: joined(
    listFigaro.of(
      row(columns)([
        0.005508, 0.0001101, 0.0004258, 0.001522, 0.001441, 0.0009446, 0.009526, 0.04615, 0.0036,
        0.01619, 0.02622, 0.0254, 0.07298, 0.01299, 0.004229, 0.0009955, 0.03749, 0.004476, 0.8434,
        0.6926, 0.7448, 0.8571, 0.1872, 0.3683,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of NL products in NL over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.008132, food_service: 0.008132, legal_account: 0.006139, prof_other: 0.01109 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of NL products in NL over the output of the industries',
      },
    ),
  ),
  NOR: joined(
    listFigaro.of(
      row(columns)([
        0.00000891, 0.0003462, 0.0003972, 0.004861, 0.002279, 0.0006717, 0.001904, 0.01204,
        0.0003743, 0.0164, 0.0127, 0.01196, 0.00427, 0.0003763, 0.0002704, 0.000004297, 0.0005984,
        0.0004811, 0.8007, 0.8067, 0.8455, 0.8711, 0.4257, 0.5057,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of NO products in NO over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000187, food_service: 0.000187, legal_account: 0.004638, prof_other: 0.00311 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of NO products in NO over the output of the industries',
      },
    ),
  ),
  POL: joined(
    listFigaro.of(
      row(columns)([
        0.006188, 0.0148, 0.001231, 0.001281, 0.004262, 0.001531, 0.001816, 0.02133, 0.0008438,
        0.01194, 0.007694, 0.0736, 0.2232, 0.02121, 0.004831, 0.0004487, 0.03302, 0.0299, 0.9225,
        0.7598, 0.6339, 0.8007, 0.4539, 0.1805,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of PL products in PL over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.07725, food_service: 0.07725, legal_account: 0.009546, prof_other: 0.05342 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PL: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of PL products in PL over the output of the industries',
      },
    ),
  ),
  PRT: joined(
    listFigaro.of(
      row(columns)([
        0.000542, 0.0009135, 0.0007314, 0.003536, 0.00672, 0.001279, 0.000951, 0.005588, 0.004288,
        0.01307, 0.01574, 0.04063, 0.1717, 0.01425, 0.007869, 0.001544, 0.001738, 0.002265, 0.8411,
        0.6946, 0.5645, 0.4882, 0.1712, 0.1575,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of PT products in PT over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001232, food_service: 0.001232, legal_account: 0.01444, prof_other: 0.01696 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PT: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of PT products in PT over the output of the industries',
      },
    ),
  ),
  ROU: joined(
    listFigaro.of(
      row(columns)([
        0.03816, 0.0007868, 0.005057, 0.0001756, 0.02661, 0.001354, 0.002162, 0.05694, 0.02864,
        0.012, 0.000001206, 0.1279, 0.1116, 0.01091, 0.0005801, 0.005997, 0.005506, 0.002186,
        0.9035, 0.6131, 0.6706, 0.00002011, 0.2585, 0.2963,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RO products in RO over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01038, food_service: 0.01038, legal_account: 0.0002133, prof_other: 0.002797 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RO products in RO over the output of the industries',
      },
    ),
  ),
  RUS: joined(
    listFigaro.of(
      row(columns)([
        0.003221, 0.0002401, 0.0002766, 0.001058, 0.00131, 0.0002373, 0.0004421, 0.008984,
        0.0001103, 0.002308, 0.001812, 0.01066, 0.004977, 0.005108, 0.002027, 0.0007709, 0.01133,
        0.0001403, 0.9376, 0.6779, 0.5238, 0.6068, 0.3323, 0.2262,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RU products in RU over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.009593, food_service: 0.009593, legal_account: 0.00008871, prof_other: 0.006057 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RU products in RU over the output of the industries',
      },
    ),
  ),
  SAU: joined(
    listFigaro.of(
      row(columns)([
        0.0003614, 0.004118, 0.02844, 0.01433, 0.01282, 0.01271, 0.006531, 0.249, 0.006277, 0.01525,
        0.01883, 0.1784, 0.31, 0.06354, 0.0001698, 0, 0.09244, 0.3641, 0.9722, 0.8117, 0.1251,
        0.2367, 0.7331, 0.09957,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SA products in SA over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.2497, food_service: 0.2497, legal_account: 0.07228, prof_other: 0.2196 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SA products in SA over the output of the industries',
      },
    ),
  ),
  SRB: joined(
    listFigaro.of(
      row(columns)([
        0.0007075, 0.05154, 0.0002294, 0.0003781, 0.01694, 0.001266, 0.0007823, 0.01781, 0.03105,
        0.0001539, 0.0001236, 0.01406, 0.03323, 0.01558, 0.006881, 0.0000313, 0.0006968, 0.003915,
        0.8744, 0.6875, 0.7981, 0.6385, 0.3133, 0.2859,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RS: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RS products in RS over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.1042, food_service: 0.1042, legal_account: 0.004913, prof_other: 0.05216 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RS: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of RS products in RS over the output of the industries',
      },
    ),
  ),
  SVK: joined(
    listFigaro.of(
      row(columns)([
        0.004439, 0.01032, 0.002373, 0.003583, 0.004244, 0.001539, 0.0006927, 0.01885, 0.001996,
        0.02078, 0.0124, 0.08708, 0.1411, 0.03222, 0.006804, 0, 0.008425, 0.01331, 0.8921, 0.8006,
        0.8116, 0.6645, 0.1553, 0.2835,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SK products in SK over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.01138, food_service: 0.01138, legal_account: 0.009226, prof_other: 0.02445 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SK: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SK products in SK over the output of the industries',
      },
    ),
  ),
  SVN: joined(
    listFigaro.of(
      row(columns)([
        0.004348, 0.005232, 0.002744, 0.00549, 0.009948, 0.003603, 0.004481, 0.002865, 0.00179,
        0.02759, 0.01399, 0.03719, 0.06252, 0.03831, 0.001766, 0.0001243, 0.01991, 0.02094, 0.8486,
        0.7683, 0.768, 0.6487, 0.351, 0.2779,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SI: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SI products in SI over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.05117, food_service: 0.05117, legal_account: 0.01606, prof_other: 0.01926 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SI: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SI products in SI over the output of the industries',
      },
    ),
  ),
  SWE: joined(
    listFigaro.of(
      row(columns)([
        0.001246, 0.001564, 0.00152, 0.005098, 0.01876, 0.006321, 0.01507, 0.0011, 0.0003538,
        0.01254, 0.007487, 0.01904, 0.2295, 0.01142, 0.005237, 0.0008305, 0.006308, 0.009374,
        0.8391, 0.8717, 0.8204, 0.8337, 0.2788, 0.3769,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SE products in SE over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.003235, food_service: 0.003235, legal_account: 0.01928, prof_other: 0.04439 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SE products in SE over the output of the industries',
      },
    ),
  ),
  TUR: joined(
    listFigaro.of(
      row(columns)([
        0.00001432, 0.00008584, 0.0004859, 0.001461, 0.01764, 0.0004015, 0.002766, 0.04041,
        0.0006774, 0.01894, 0.02106, 0.002961, 0.000464, 0.03121, 1.691e-8, 0, 0.0007734, 0.003253,
        0.8114, 0.6869, 0.8521, 0.3542, 0.2641, 0.2773,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, TR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of TR products in TR over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0006911, food_service: 0.0006911, legal_account: 0.00101, prof_other: 0.005465 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, TR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of TR products in TR over the output of the industries',
      },
    ),
  ),
  USA: joined(
    listFigaro.of(
      row(columns)([
        0, 0, 0, 0, 0, 0, 0, 0.007282, 0, 0, 0.0003595, 0.0001207, 0, 0.003786, 0, 0, 0, 0.00009794,
        0.6959, 0.601, 0.1966, 0.0008704, 0.003064, 0.00004303,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, US: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of US products in US over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0, prof_other: 0 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, US: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of US products in US over the output of the industries',
      },
    ),
  ),
  ZAF: joined(
    listFigaro.of(
      row(columns)([
        0.000646, 0.000001078, 0, 0, 0, 0, 0, 0.09024, 1.859e-7, 2.471e-7, 5.02e-7, 4.982e-7,
        0.000004436, 0.00003182, 0, 0, 0.0000247, 0.002243, 0.9017, 0.6805, 0.03315, 0.8737,
        0.02876, 0.01295,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ZA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ZA products in ZA over the output of the industries',
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.003732, food_service: 0.003732, legal_account: 0.0378, prof_other: 0.01403 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ZA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of ZA products in ZA over the output of the industries',
      },
    ),
  ),
} satisfies ByCountry;
