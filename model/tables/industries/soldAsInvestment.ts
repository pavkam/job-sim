/** Share of its sales that are bought as investment. */
import { joined, noneKnown, words } from '../../kit/number';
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
  'FIGARO naio_10_fcp_ii4, {year}, US: gross fixed capital formation (P51G) of US products in US over the output of the industries',
  {
    error: noneKnown,
    note: words(
      'Without changes in inventories, ',
      {
        agri: '-0.4%',
        'mining arts_sport': '-0.0%',
        mfg_food: '0.2%',
        mfg_light: '1.2%',
        'mfg_process mfg_metal': '-0.2%',
        mfg_elec_veh: '-0.3%',
        retail: '-0.1%',
        transport: '0.1%',
        info_comms: '0.4%',
        rest: '0.0%',
      },
      ' of output here.',
    ),
    method: method.sectorFinalUseFigaro,
  },
);
const listFigaroSectorFinalUseFigaro = models(
  'share',
  from.figaro,
  'FIGARO naio_10_fcp_ii4, {year}, US: gross fixed capital formation (P51G) of US products in US over the output of the industries',
  { error: noneKnown, note: note.sectorInvestmentShare2, method: method.sectorFinalUseFigaro },
);

export const soldAsInvestment = {
  USA: joined(
    listFigaro.of(
      row(columns)([
        0.0003524, 0.1719, 0.003335, 0.09509, 0.03884, 0.1867, 0.3328, 0.004029, 0.8449, 0.0431,
        0.07557, 0.04727, 0.006156, 0.2743, 0.003198, 0.006819, 0.05748, 0.00342, 0.0238, 0.06287,
        0.004305, 0.0004848, 0.01506, 0.001711,
      ]),
      2024,
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.002065, food_service: 0.002065, legal_account: 0.03854, prof_other: 0.1733 },
      2024,
      {
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { 'legal_account prof_other': '0.0%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  ALB: joined(
    listFigaro.of(
      row(columns)([
        0.00311, 0.009795, 0.00252, 0.01649, 0.09493, 0.02728, 0.001156, 0.004414, 0.8086, 0.04501,
        0.03403, 0.05016, 0.0006501, 0.2368, 0.000002814, 0.000006477, 0.01839, 0.0161, 0.0002845,
        0.0007179, 0.0007347, 0.00007843, 0.0002627, 0.003962,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AL: gross fixed capital formation (P51G) of AL products in AL over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.1%',
            mining: '2.9%',
            'mfg_food retail': '0.5%',
            mfg_light: '0.7%',
            mfg_process: '1.0%',
            mfg_metal: '-0.1%',
            mfg_elec_veh: '-0.3%',
            utilities: '-0.0%',
            wholesale: '0.2%',
            transport: '0.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0216, food_service: 0.0216, legal_account: 0.01019, prof_other: 0.01844 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AL: gross fixed capital formation (P51G) of AL products in AL over the output of the industries',
      },
    ),
  ),
  ARG: joined(
    listFigaro.of(
      row(columns)([
        0.04008, 0.09859, 0.001858, 0.0168, 0.006156, 0.2716, 0.2962, 0.001134, 0.9123, 0.06585,
        0.06851, 0.03784, 0, 0.002074, 0, 0, 0, 0, 0, 0, 0, 0, 0.00000193, 0,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AR: gross fixed capital formation (P51G) of AR products in AR over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.9%',
            'mining utilities transport': '-0.0%',
            'mfg_food mfg_elec_veh wholesale retail': '-0.1%',
            mfg_light: '0.3%',
            mfg_process: '0.2%',
            mfg_metal: '0.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0007961, food_service: 0.0007961, legal_account: 0, prof_other: 0.06075 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AR: gross fixed capital formation (P51G) of AR products in AR over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { 'legal_account prof_other': '0.0%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  AUS: joined(
    listFigaro.of(
      row(columns)([
        0.04664, 0.02539, 0.003683, 0.0615, 0.0233, 0.07001, 0.174, 0.05066, 0.5172, 0.09911,
        0.02035, 0.02617, 0.01161, 0.1464, 0.002239, 0.00309, 0.03844, 0.000937, 0.007743, 0.001482,
        0.0005173, 0.0005499, 0.009531, 0.001526,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AU: gross fixed capital formation (P51G) of AU products in AU over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.8%',
            'mining wholesale transport': '0.1%',
            mfg_food: '0.6%',
            mfg_light: '0.4%',
            mfg_process: '0.3%',
            'mfg_metal mfg_elec_veh': '0.5%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0007188, food_service: 0.0007188, legal_account: 0.05126, prof_other: 0.1518 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AU: gross fixed capital formation (P51G) of AU products in AU over the output of the industries',
      },
    ),
  ),
  AUT: joined(
    listFigaro.of(
      row(columns)([
        0.006269, 0.08959, 0.00328, 0.07453, 0.04396, 0.1028, 0.09763, 0.004346, 0.5231, 0.09918,
        0.07465, 0.008871, 0.01876, 0.2422, 0.00718, 0.00381, 0.02151, 0.01413, 0.01376, 0.09177,
        0.00759, 0.001012, 0.02965, 0.01076,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AT: gross fixed capital formation (P51G) of AT products in AT over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-3.9%',
            mining: '1.5%',
            'mfg_food wholesale retail': '0.1%',
            mfg_light: '0.5%',
            mfg_process: '-1.1%',
            mfg_metal: '0.3%',
            mfg_elec_veh: '0.2%',
            construction: '-1.3%',
            'logistics banking real_estate admin_support public_admin education personal_household':
              '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0008334, food_service: 0.0008334, legal_account: 0.04079, prof_other: 0.1745 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, AT: gross fixed capital formation (P51G) of AT products in AT over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '-0.3%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  BEL: joined(
    listFigaro.of(
      row(columns)([
        0.003937, 0.01011, 0.007087, 0.04343, 0.03653, 0.133, 0.1415, 0.005037, 0.4619, 0.05865,
        0.03573, 0.002624, 0.002549, 0.1669, 0.00743, 0.006849, 0.001706, 0.02795, 0.02149, 0.07298,
        0.003161, 0.0007608, 0.01952, 0.004215,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BE: gross fixed capital formation (P51G) of BE products in BE over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'agri mfg_metal': '0.3%',
            'mining mfg_food': '0.2%',
            mfg_light: '0.6%',
            mfg_process: '0.4%',
            mfg_elec_veh: '-2.9%',
            utilities: '-0.2%',
            wholesale: '0.5%',
            retail: '0.1%',
            transport: '-0.1%',
            public_admin: '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000524, food_service: 0.000524, legal_account: 0.02836, prof_other: 0.09268 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BE: gross fixed capital formation (P51G) of BE products in BE over the output of the industries',
      },
    ),
  ),
  BGR: joined(
    listFigaro.of(
      row(columns)([
        0.01321, 0.001821, 0.00146, 0.00931, 0.003166, 0.05363, 0.05903, 0.001663, 0.5934, 0.02383,
        0.02195, 0.004093, 0.000246, 0.07886, 0.0001155, 0.00002921, 0.0192, 0.0009348, 0.0001312,
        0.001671, 0.0009247, 0.00002392, 0.001462, 0.001101,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BG: gross fixed capital formation (P51G) of BG products in BG over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.2%',
            mining: '4.1%',
            mfg_light: '1.9%',
            mfg_process: '1.0%',
            mfg_metal: '1.8%',
            mfg_elec_veh: '0.6%',
            construction: '0.5%',
            wholesale: '0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.006204, food_service: 0.006204, legal_account: 0.0008691, prof_other: 0.03493 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BG: gross fixed capital formation (P51G) of BG products in BG over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.2%', prof_other: '0.7%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  BRA: joined(
    listFigaro.of(
      row(columns)([
        0.03076, 0.08556, 0.001781, 0.02722, 0.003927, 0.155, 0.2474, 0.0007511, 0.8343, 0.06235,
        0.04646, 0.009846, 0.0001739, 0.2292, 0.0009333, 0.0009333, 0.000001108, 0.001758, 0.01017,
        0.02466, 0.002712, 0.002716, 0.00009042, 0.0004322,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: gross fixed capital formation (P51G) of BR products in BR over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.3%',
            mining: '2.9%',
            'mfg_food mfg_process mfg_metal mfg_elec_veh': '-0.2%',
            mfg_light: '-1.0%',
            utilities: '0.2%',
            'construction retail transport logistics admin_support': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.00001566, prof_other: 0.0229 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: gross fixed capital formation (P51G) of BR products in BR over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  CAN: joined(
    listFigaro.of(
      row(columns)([
        0.0008866, 0.01896, 0.002621, 0.02547, 0.004279, 0.05554, 0.0504, 0.009436, 0.8422, 0.08693,
        0.0176, 0.01404, 0.01357, 0.1497, 0.004422, 0.004095, 0.06728, 0.001285, 0.008725, 0.07408,
        0.002231, 0.001385, 0.003764, 0.0019,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CA: gross fixed capital formation (P51G) of CA products in CA over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.4%',
            mining: '-0.3%',
            mfg_food: '0.1%',
            'mfg_light mfg_process': '0.3%',
            mfg_metal: '-3.4%',
            mfg_elec_veh: '0.4%',
            'public_admin education': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001354, food_service: 0.001354, legal_account: 0.05402, prof_other: 0.08169 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CA: gross fixed capital formation (P51G) of CA products in CA over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  CHE: joined(
    listFigaro.of(
      row(columns)([
        0.02426, 0.0002743, 0.01168, 0.001606, 0.001553, 0.1059, 0.1764, 0.002984, 0.7587, 0.08216,
        0.1069, 0.007841, 0.004042, 0.1873, 0.004955, 0.0155, 0.001604, 0.05494, 0.01773, 0.0004985,
        0.0004684, 0.00144, 0.0001036, 0.0003436,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: gross fixed capital formation (P51G) of CH products in CH over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.0%',
            'mining logistics': '0.2%',
            'mfg_food retail': '-0.3%',
            mfg_light: '2.9%',
            mfg_process: '-1.4%',
            mfg_metal: '-3.3%',
            'mfg_elec_veh transport': '-0.2%',
            utilities: '0.7%',
            wholesale: '3.9%',
            info_comms: '-0.6%',
            'real_estate admin_support': '-0.1%',
            public_admin: '0.5%',
            arts_sport: '-0.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001578, food_service: 0.001578, legal_account: 0.05311, prof_other: 0.06844 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: gross fixed capital formation (P51G) of CH products in CH over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.5%', prof_other: '0.2%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  CHN: joined(
    listFigaro.of(
      row(columns)([
        0.03519, 0.004117, 3.513e-9, 0.0214, 0.00429, 0.158, 0.1781, 0.002357, 0.9537, 0.04185,
        0.1491, 0.04408, 0.01838, 0.2386, 0.002287, 0.001156, 0.1125, 0.006673, 0, 0, 0.006044,
        0.01795, 0.03125, 0.003957,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: gross fixed capital formation (P51G) of CN products in CN over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.4%',
            'mfg_light retail': '0.3%',
            'mfg_process utilities': '0.1%',
            mfg_metal: '0.7%',
            mfg_elec_veh: '1.0%',
            'wholesale transport': '0.2%',
            logistics: '-0.7%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.1034, prof_other: 0.04633 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: gross fixed capital formation (P51G) of CN products in CN over the output of the industries',
      },
    ),
  ),
  CYP: joined(
    listFigaro.of(
      row(columns)([
        0.002052, 0.465, 0.0001702, 0.1172, 0.01996, 0.08067, 0.1962, 0.0001542, 0.5543, 0.05333,
        0.02237, 0, 0, 0.02504, 0.0001324, 0.0001067, 0, 0.002369, 0.007997, 0.05276, 0.008131, 0,
        0.0009887, 0,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CY: gross fixed capital formation (P51G) of CY products in CY over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-3.0%',
            mining: '-0.5%',
            mfg_food: '0.7%',
            mfg_light: '-0.1%',
            mfg_process: '0.3%',
            mfg_metal: '-0.2%',
            mfg_elec_veh: '0.2%',
            'utilities retail admin_support personal_household': '-0.0%',
            construction: '-3.9%',
            wholesale: '1.1%',
            arts_sport: '1.7%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.005224, food_service: 0.005224, legal_account: 0.00003095, prof_other: 0.06287 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CY: gross fixed capital formation (P51G) of CY products in CY over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.1%', prof_other: '0.0%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  CZE: joined(
    listFigaro.of(
      row(columns)([
        0.009857, 0.00711, 0.005425, 0.01289, 0.01029, 0.08834, 0.05413, 0.009617, 0.5332, 0.07103,
        0.09061, 0.01295, 0.00189, 0.2667, 0.01245, 0.0005357, 0.1261, 0.008764, 0.003618, 0.03885,
        0.004632, 0.0002934, 0.01199, 0.006429,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CZ: gross fixed capital formation (P51G) of CZ products in CZ over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.9%',
            mining: '-1.6%',
            mfg_light: '0.1%',
            'mfg_metal mfg_elec_veh construction': '-0.2%',
            'utilities info_comms real_estate': '-0.1%',
            'transport admin_support health personal_household': '-0.0%',
            banking: '0.5%',
            arts_sport: '1.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.004658, food_service: 0.004658, legal_account: 0.00637, prof_other: 0.04964 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CZ: gross fixed capital formation (P51G) of CZ products in CZ over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.0%', prof_other: '0.2%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  DEU: joined(
    listFigaro.of(
      row(columns)([
        0.009172, 0.01619, 0.002732, 0.08585, 0.03777, 0.1353, 0.1023, 0.03844, 0.5826, 0.04112,
        0.03046, 0.003257, 0.00608, 0.09039, 0.001492, 0.001372, 0.01234, 0.0349, 0.01137, 0.04419,
        0.01032, 0.0007271, 0.02628, 0.002229,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DE: gross fixed capital formation (P51G) of DE products in DE over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.4%',
            mining: '-3.9%',
            mfg_food: '4.9%',
            mfg_light: '-7.1%',
            mfg_process: '-12.5%',
            mfg_metal: '1.0%',
            mfg_elec_veh: '3.6%',
            utilities: '0.4%',
            'construction arts_sport': '1.6%',
            wholesale: '-0.1%',
            transport: '-2.7%',
            'logistics education': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000279, food_service: 0.000279, legal_account: 0.00995, prof_other: 0.1546 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DE: gross fixed capital formation (P51G) of DE products in DE over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '-0.0%', prof_other: '0.0%', rest: '-0.5%' },
          ' of output here.',
        ),
      },
    ),
  ),
  DNK: joined(
    listFigaro.of(
      row(columns)([
        0.001623, 0.002582, 0.005605, 0.0593, 0.07239, 0.09384, 0.09687, 0.002658, 0.6632, 0.07507,
        0.06396, 0.0004628, 0.002109, 0.1708, 0.006263, 0.0102, 0.04427, 0.008029, 0.007017,
        0.07416, 0.01025, 0.0009276, 0.06166, 0.007156,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DK: gross fixed capital formation (P51G) of DK products in DK over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'agri mfg_food utilities wholesale': '0.1%',
            mining: '0.4%',
            mfg_light: '-0.5%',
            mfg_process: '0.0%',
            mfg_metal: '0.3%',
            mfg_elec_veh: '0.5%',
            'retail arts_sport': '0.2%',
            'transport logistics info_comms health': '-0.1%',
            education: '-0.9%',
            rest: '-0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0007647, food_service: 0.0007647, legal_account: 0.03948, prof_other: 0.1704 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, DK: gross fixed capital formation (P51G) of DK products in DK over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '-0.0%', prof_other: '0.0%', rest: '-0.1%' },
          ' of output here.',
        ),
      },
    ),
  ),
  ESP: joined(
    listFigaro.of(
      row(columns)([
        0.02557, 0.04795, 0.002694, 0.02223, 0.01071, 0.1209, 0.1484, 0.003357, 0.6055, 0.05753,
        0.04175, 0.008456, 0.00787, 0.1855, 0.00167, 0.002371, 0.0292, 0.01071, 0.03894, 0.06057,
        0.00734, 0.001486, 0.01038, 0.01863,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ES: gross fixed capital formation (P51G) of ES products in ES over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.2%',
            mining: '0.9%',
            mfg_food: '1.7%',
            mfg_light: '2.0%',
            mfg_process: '0.7%',
            mfg_metal: '-1.0%',
            mfg_elec_veh: '1.8%',
            utilities: '0.8%',
            'wholesale retail': '0.3%',
            'transport health': '-0.0%',
            'info_comms personal_household': '0.1%',
            arts_sport: '0.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001674, food_service: 0.001674, legal_account: 0.03322, prof_other: 0.175 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ES: gross fixed capital formation (P51G) of ES products in ES over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.2%', prof_other: '0.1%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  EST: joined(
    listFigaro.of(
      row(columns)([
        0.005387, 0.01552, 0.002418, 0.027, 0.01177, 0.02899, 0.05879, 0.007134, 0.6876, 0.04998,
        0.06169, 0.008309, 0.003772, 0.1241, 0.008282, 0.002479, 0.06644, 0.01423, 0.009242,
        0.01724, 0.002026, 0.0001579, 0.01084, 0.004629,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EE: gross fixed capital formation (P51G) of EE products in EE over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.7%',
            mining: '-23.4%',
            mfg_food: '-1.1%',
            mfg_light: '5.9%',
            mfg_process: '-2.8%',
            mfg_metal: '2.2%',
            mfg_elec_veh: '-18.2%',
            utilities: '1.1%',
            'construction info_comms': '-0.2%',
            wholesale: '0.9%',
            retail: '-2.3%',
            'banking insurance real_estate admin_support education': '0.0%',
            'arts_sport personal_household': '0.1%',
            rest: '-0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001275, food_service: 0.001275, legal_account: 0.08598, prof_other: 0.1249 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EE: gross fixed capital formation (P51G) of EE products in EE over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.0%', prof_other: '3.6%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  FIN: joined(
    listFigaro.of(
      row(columns)([
        0.01513, 0.005697, 0.006056, 0.01546, 0.01467, 0.07414, 0.08557, 0.02482, 0.7358, 0.07129,
        0.03013, 0.0009444, 0.001992, 0.1292, 0.007133, 0.001309, 0.01155, 0.002536, 0.005232,
        0.06542, 0.004092, 0.000578, 0.0353, 0.009983,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FI: gross fixed capital formation (P51G) of FI products in FI over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '8.1%',
            mining: '1.7%',
            'mfg_food mfg_process transport': '-0.2%',
            mfg_light: '-0.4%',
            mfg_metal: '-0.5%',
            mfg_elec_veh: '0.5%',
            'utilities construction': '0.1%',
            wholesale: '0.6%',
            retail: '0.3%',
            logistics: '-0.1%',
            info_comms: '0.2%',
            'admin_support social_care': '-0.0%',
            arts_sport: '1.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.00005963, food_service: 0.00005963, legal_account: 0.01296, prof_other: 0.136 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FI: gross fixed capital formation (P51G) of FI products in FI over the output of the industries',
      },
    ),
  ),
  FRA: joined(
    listFigaro.of(
      row(columns)([
        0.007461, 0, 0, 0.01917, 0, 0.1913, 0.06583, 0, 0.665, 0.05515, 0.037, 0.00744, 0.001066,
        0.2487, 0, 0, 0.02042, 0, 0.005443, 0.0006414, 0.0007208, 0.0007005, 0.00205, 0.03476,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FR: gross fixed capital formation (P51G) of FR products in FR over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.7%',
            mining: '-9.8%',
            mfg_food: '-0.1%',
            'mfg_light mfg_process': '-1.0%',
            mfg_metal: '0.2%',
            mfg_elec_veh: '-2.4%',
            construction: '-0.6%',
            'retail info_comms': '0.1%',
            'logistics personal_household': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.08052, prof_other: 0.2123 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, FR: gross fixed capital formation (P51G) of FR products in FR over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  GBR: joined(
    listFigaro.of(
      row(columns)([
        0.04185, 0.008609, 0.003512, 0.06655, 0.01715, 0.04909, 0.05848, 0.004934, 0.5157, 0.0541,
        0.0354, 0.001476, 0.006277, 0.1984, 0.01015, 0.008233, 0.02541, 0.009642, 0.01894, 0.05311,
        0.006942, 0.002206, 0.02372, 0.01087,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, UK: gross fixed capital formation (P51G) of UK products in UK over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.5%',
            mining: '2.8%',
            mfg_food: '-0.9%',
            mfg_light: '-1.8%',
            mfg_process: '-0.2%',
            mfg_metal: '-7.2%',
            mfg_elec_veh: '4.3%',
            'utilities insurance public_admin health': '-0.0%',
            construction: '1.9%',
            info_comms: '0.1%',
            arts_sport: '4.2%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0008044, food_service: 0.0008044, legal_account: 0.04098, prof_other: 0.1411 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, UK: gross fixed capital formation (P51G) of UK products in UK over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '1.3%', prof_other: '1.6%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  GRC: joined(
    listFigaro.of(
      row(columns)([
        0.004912, 0.08596, 0.007118, 0.0704, 0.01108, 0.06422, 0.1864, 0.01698, 0.7085, 0.1018,
        0.09267, 0.002794, 0.003032, 0.1938, 0.01016, 0.005237, 0.00134, 0.00179, 0.00955, 0.0614,
        0.02299, 0.0002741, 0.0007031, 0.002222,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EL: gross fixed capital formation (P51G) of EL products in EL over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.9%',
            mining: '-16.4%',
            mfg_food: '0.3%',
            mfg_light: '1.8%',
            mfg_process: '3.8%',
            'mfg_metal wholesale retail': '0.2%',
            mfg_elec_veh: '-0.8%',
            construction: '2.9%',
            'transport logistics insurance admin_support education': '-0.0%',
            'info_comms arts_sport': '0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.002323, food_service: 0.002323, legal_account: 0.03138, prof_other: 0.1238 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, EL: gross fixed capital formation (P51G) of EL products in EL over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  HRV: joined(
    listFigaro.of(
      row(columns)([
        0.01492, 0.08652, 0.01194, 0.0518, 0.06982, 0.2634, 0.271, 0.02268, 0.5953, 0.09338,
        0.07156, 0.01863, 0.01579, 0.1198, 0.0009337, 0.01296, 0.01493, 0.0559, 0.00836, 0.0004509,
        0.0006657, 0.001794, 0.02459, 0.04533,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HR: gross fixed capital formation (P51G) of HR products in HR over the output of the industries',
        note: note.sectorInvestmentShare16,
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.05083, food_service: 0.05083, legal_account: 0.02782, prof_other: 0.02447 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HR: gross fixed capital formation (P51G) of HR products in HR over the output of the industries',
      },
    ),
  ),
  HUN: joined(
    listFigaro.of(
      row(columns)([
        0.02691, 0.03823, 0.003982, 0.02073, 0.01422, 0.07574, 0.02007, 0.02356, 0.6764, 0.09797,
        0.04542, 0.006533, 0.005907, 0.1318, 0.004006, 0.001871, 0.04411, 0.0209, 0.003266, 0.01632,
        0.00123, 0.00002308, 0.005396, 0.004647,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HU: gross fixed capital formation (P51G) of HU products in HU over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.7%',
            mining: '-3.8%',
            mfg_food: '0.9%',
            'mfg_light arts_sport': '2.6%',
            mfg_process: '-0.7%',
            'mfg_metal utilities wholesale': '0.1%',
            mfg_elec_veh: '-0.0%',
            construction: '2.1%',
            info_comms: '-0.2%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0009611, food_service: 0.0009611, legal_account: 0.01299, prof_other: 0.131 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, HU: gross fixed capital formation (P51G) of HU products in HU over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  IDN: joined(
    listFigaro.of(
      row(columns)([
        0.002443, 0.001782, 0, 0.01012, 0.00007418, 0.1077, 0.1519, 0, 0.9382, 0.02529, 0.1529,
        0.004572, 0.00829, 0.132, 0.0002273, 0, 0.06194, 0.002917, 0, 0, 0.0003455, 0.0000244,
        0.001538, 0.1854,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: gross fixed capital formation (P51G) of ID products in ID over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            mining: '9.1%',
            'mfg_food mfg_metal': '2.3%',
            mfg_light: '3.6%',
            mfg_process: '2.5%',
            'mfg_elec_veh wholesale retail arts_sport': '-0.0%',
            utilities: '2.9%',
            transport: '2.0%',
            logistics: '1.2%',
            info_comms: '0.9%',
            'banking real_estate': '0.3%',
            insurance: '0.1%',
            admin_support: '15.5%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.05819, prof_other: 0.0822 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: gross fixed capital formation (P51G) of ID products in ID over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '9.9%', prof_other: '11.8%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  IND: joined(
    listFigaro.of(
      row(columns)([
        0.003518, 0, 0.01359, 0.04893, 0.02703, 0.1124, 0.3615, 0.000003247, 0.8463, 0.02002,
        0.04656, 0.01659, 0.007324, 0.0789, 0, 0, 0.009385, 0.01145, 0, 0, 0.01057, 0.002208,
        0.0574, 0.005405,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: gross fixed capital formation (P51G) of IN products in IN over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.5%',
            mfg_food: '0.4%',
            mfg_light: '1.7%',
            'mfg_process transport': '0.8%',
            mfg_metal: '1.5%',
            mfg_elec_veh: '8.4%',
            utilities: '0.2%',
            wholesale: '0.6%',
            retail: '1.6%',
            logistics: '-0.4%',
            info_comms: '0.3%',
            'banking insurance admin_support': '0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.0008433, prof_other: 0.08287 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: gross fixed capital formation (P51G) of IN products in IN over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '1.3%', prof_other: '1.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  IRL: joined(
    listFigaro.of(
      row(columns)([
        0.004662, 0.00902, 0.001493, 0.008159, 0.002231, 0.02132, 0.006386, 0.0001327, 0.6137,
        0.004095, 0.007876, 0.003886, 0.0005463, 0.00823, 0.01124, 0.00005202, 0.02579, 0.0003297,
        0.006754, 0.006348, 0.0007444, 0.00002915, 0.04497, 0.0001124,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: gross fixed capital formation (P51G) of IE products in IE over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'agri mfg_light mfg_elec_veh': '0.1%',
            mining: '-0.8%',
            mfg_food: '1.1%',
            'mfg_process wholesale': '0.2%',
            mfg_metal: '-0.7%',
            utilities: '1.5%',
            retail: '0.5%',
            real_estate: '-0.0%',
            public_admin: '-0.1%',
            arts_sport: '-3.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      {
        hotels: 0.000006219,
        food_service: 0.000006219,
        legal_account: 0.001335,
        prof_other: 0.01511,
      },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: gross fixed capital formation (P51G) of IE products in IE over the output of the industries',
      },
    ),
  ),
  ITA: joined(
    listFigaro.of(
      row(columns)([
        0.005212, 0.02304, 0.003038, 0.03928, 0.01767, 0.1201, 0.1201, 0.0124, 0.6093, 0.09578,
        0.08563, 0.01198, 0.01075, 0.2125, 0.009706, 0.003259, 0.04847, 0.01016, 0.00485, 0.00161,
        0.005475, 0.001101, 0.008777, 0.007994,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IT: gross fixed capital formation (P51G) of IT products in IT over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-1.7%',
            mining: '0.8%',
            'mfg_food mfg_light': '0.5%',
            mfg_process: '0.4%',
            mfg_metal: '0.6%',
            mfg_elec_veh: '1.0%',
            'wholesale retail admin_support': '0.1%',
            arts_sport: '-0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0008715, food_service: 0.0008715, legal_account: 0.04136, prof_other: 0.119 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IT: gross fixed capital formation (P51G) of IT products in IT over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '0.1%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  JPN: joined(
    listFigaro.of(
      row(columns)([
        0.01591, 0.02644, 0.002087, 0.02342, 0.01553, 0.1745, 0.12, 0.001084, 0.8315, 0.08374,
        0.04917, 0.03328, 0.01685, 0.326, 0.005759, 0.00171, 0.03881, 0.03322, 0.001695, 0.2063,
        0.03325, 0.03888, 0.00817, 0.01359,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: gross fixed capital formation (P51G) of JP products in JP over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'mfg_light mfg_process mfg_elec_veh': '-0.1%',
            mfg_metal: '0.1%',
            'transport real_estate': '-0.0%',
            logistics: '-3.7%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.003032, food_service: 0.003032, legal_account: 0.1404, prof_other: 0.2453 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: gross fixed capital formation (P51G) of JP products in JP over the output of the industries',
      },
    ),
  ),
  KOR: joined(
    listFigaro.of(
      row(columns)([
        0.007367, 0.0003703, 0.0001716, 0.02493, 0.0007031, 0.1049, 0.07274, 0.0004738, 0.9319,
        0.04819, 0.00008433, 0.002426, 0.004066, 0.2257, 0.0001609, 0.000196, 0.07337, 0.0004265, 0,
        0.0002817, 0.00006227, 0.00001867, 0.0139, 0.0004187,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: gross fixed capital formation (P51G) of KR products in KR over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-7.0%',
            mining: '-11.8%',
            'mfg_food wholesale info_comms': '0.2%',
            mfg_light: '0.6%',
            mfg_process: '0.3%',
            mfg_metal: '-0.5%',
            mfg_elec_veh: '0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0001021, food_service: 0.0001021, legal_account: 0.0007425, prof_other: 0.4443 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: gross fixed capital formation (P51G) of KR products in KR over the output of the industries',
      },
    ),
  ),
  LTU: joined(
    listFigaro.of(
      row(columns)([
        0.01623, 0.01496, 0.002796, 0.007031, 0.002656, 0.01631, 0.06348, 0.01351, 0.7536, 0.06936,
        0.01349, 0.00434, 0.003641, 0.1537, 0.00607, 0.003539, 0.0581, 0.01106, 0.001557, 0.03112,
        0.001617, 0.00007551, 0.003902, 0.002544,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LT: gross fixed capital formation (P51G) of LT products in LT over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.5%',
            mining: '-49.1%',
            mfg_food: '-2.6%',
            mfg_light: '-5.3%',
            mfg_process: '-5.1%',
            mfg_metal: '0.9%',
            mfg_elec_veh: '-6.0%',
            info_comms: '-0.1%',
            'education health': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.003063, food_service: 0.003063, legal_account: 0.03976, prof_other: 0.1115 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LT: gross fixed capital formation (P51G) of LT products in LT over the output of the industries',
        note: note.sectorInvestmentShare,
      },
    ),
  ),
  LUX: joined(
    listFigaro.of(
      row(columns)([
        0.001209, 0.00004311, 0.0001555, 0.01164, 0.003043, 0.03483, 0.1631, 0.03138, 0.7329,
        0.008505, 0.04288, 0.035, 0.004207, 0.00619, 0.00002163, 0.0003019, 0.01119, 0.006628,
        0.004197, 0.0499, 0.00001908, 0.0001738, 0.001725, 0.0006529,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LU: gross fixed capital formation (P51G) of LU products in LU over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.1%',
            mining: '6.5%',
            'mfg_food mfg_elec_veh': '1.4%',
            mfg_light: '0.9%',
            mfg_process: '3.5%',
            mfg_metal: '-1.5%',
            utilities: '-0.4%',
            construction: '-0.6%',
            wholesale: '0.1%',
            retail: '0.4%',
            'logistics banking insurance education': '0.0%',
            rest: '-0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      {
        hotels: 0.00007915,
        food_service: 0.00007915,
        legal_account: 0.0006059,
        prof_other: 0.02129,
      },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LU: gross fixed capital formation (P51G) of LU products in LU over the output of the industries',
        note: note.sectorInvestmentShare,
      },
    ),
  ),
  LVA: joined(
    listFigaro.of(
      row(columns)([
        0.008794, 0.009152, 0.004406, 0.0505, 0.01693, 0.04817, 0.1098, 0.003387, 0.569, 0.055,
        0.0459, 0.01269, 0.001157, 0.124, 0.02081, 0.007097, 0.05311, 0.01102, 0.006484, 0.04611,
        0.0004702, 0.0001026, 0.002459, 0.0009398,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LV: gross fixed capital formation (P51G) of LV products in LV over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.9%',
            mining: '-3.9%',
            mfg_food: '0.3%',
            'mfg_light transport': '-0.3%',
            mfg_process: '-2.1%',
            mfg_metal: '-0.6%',
            'utilities info_comms': '0.1%',
            construction: '-1.7%',
            'wholesale retail logistics admin_support public_admin arts_sport personal_household':
              '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.000642, food_service: 0.000642, legal_account: 0.02269, prof_other: 0.1123 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, LV: gross fixed capital formation (P51G) of LV products in LV over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.2%', prof_other: '0.1%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  MEX: joined(
    listFigaro.of(
      row(columns)([
        0.05484, 0.1156, 0.0006497, 0.02483, 0.003154, 0.1031, 0.09077, 0.000614, 0.8804, 0.09395,
        0.08725, 0.06935, 0.0003007, 0.05313, 2.503e-7, 0, 0.00002771, 0.02076, 0, 0.0001923,
        0.0002657, 0.0006442, 0.0007479, 0.0003602,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: gross fixed capital formation (P51G) of MX products in MX over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'mfg_food construction wholesale retail logistics info_comms': '-0.0%',
            mfg_light: '-0.9%',
            mfg_process: '-0.2%',
            mfg_metal: '-0.1%',
            mfg_elec_veh: '-4.3%',
            utilities: '-7.7%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0004361, food_service: 0.0004361, legal_account: 0.0003355, prof_other: 0.02128 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: gross fixed capital formation (P51G) of MX products in MX over the output of the industries',
      },
    ),
  ),
  MKD: joined(
    listFigaro.of(
      row(columns)([
        0.008368, 0.01618, 0.0007967, 0.004307, 0.01936, 0.03825, 0.06108, 0.03439, 0.7588, 0.03498,
        0.0304, 0.003402, 0.009429, 0.09983, 0.0006322, 0, 0.0008096, 0.002052, 0.000002766,
        0.02756, 0.03193, 0, 0.006012, 0.0003033,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MK: gross fixed capital formation (P51G) of MK products in MK over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '2.8%',
            mining: '10.7%',
            mfg_food: '13.1%',
            mfg_light: '12.4%',
            mfg_process: '22.0%',
            mfg_metal: '-7.6%',
            mfg_elec_veh: '-10.5%',
            utilities: '-5.3%',
            construction: '0.4%',
            wholesale: '0.3%',
            'transport health': '-0.0%',
            'logistics admin_support': '0.1%',
            info_comms: '-0.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.008324, food_service: 0.008324, legal_account: 0.006342, prof_other: 0.05573 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MK: gross fixed capital formation (P51G) of MK products in MK over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '-0.0%', prof_other: '0.0%', rest: '0.1%' },
          ' of output here.',
        ),
      },
    ),
  ),
  MLT: joined(
    listFigaro.of(
      row(columns)([
        0.01387, 0.006049, 0.001143, 0.101, 0.0354, 0.007128, 0.02194, 0.002037, 0.5464, 0.03486,
        0.02863, 0.0003116, 0.002014, 0.1919, 0.002987, 0.006044, 0.08371, 0.002637, 0.004364,
        0.01994, 0.0005661, 0.0008447, 0.001206, 0.002124,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MT: gross fixed capital formation (P51G) of MT products in MT over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-5.5%',
            mining: '0.5%',
            mfg_food: '0.6%',
            mfg_light: '2.0%',
            mfg_process: '1.1%',
            mfg_metal: '1.0%',
            mfg_elec_veh: '0.3%',
            construction: '-0.1%',
            wholesale: '0.8%',
            info_comms: '0.1%',
            arts_sport: '0.2%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.005447, food_service: 0.005447, legal_account: 0.02699, prof_other: 0.03626 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MT: gross fixed capital formation (P51G) of MT products in MT over the output of the industries',
      },
    ),
  ),
  MNE: joined(
    listFigaro.of(
      row(columns)([
        0.001695, 0.02325, 0.002233, 0.0157, 0.005118, 0.02419, 0.04245, 0.008079, 0.5032, 0.03678,
        0.04792, 0.007753, 0.003725, 0.1449, 0.006158, 0.002737, 0.01889, 0.0016, 0.0101, 0.007765,
        0.00111, 0.006916, 0.005661, 0.02158,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ME: gross fixed capital formation (P51G) of ME products in ME over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.5%',
            mining: '13.0%',
            'mfg_light retail': '0.7%',
            mfg_process: '1.7%',
            mfg_metal: '1.2%',
            mfg_elec_veh: '-2.2%',
            'utilities logistics': '0.1%',
            construction: '16.2%',
            'wholesale transport': '0.2%',
            real_estate: '0.6%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.007012, food_service: 0.007012, legal_account: 0.005876, prof_other: 0.05292 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ME: gross fixed capital formation (P51G) of ME products in ME over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.0%', prof_other: '1.4%', rest: '0.1%' },
          ' of output here.',
        ),
      },
    ),
  ),
  NLD: joined(
    listFigaro.of(
      row(columns)([
        0.01571, 0.001098, 0.003265, 0.08009, 0.008614, 0.08008, 0.06688, 0.036, 0.4853, 0.04833,
        0.01036, 0.01182, 0.01198, 0.1215, 0.02478, 0.00384, 0.02112, 0.01105, 0.01519, 0.05561,
        0.001231, 0.0006992, 0.003247, 0.01544,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NL: gross fixed capital formation (P51G) of NL products in NL over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.7%',
            mining: '-2.3%',
            mfg_food: '-0.8%',
            mfg_light: '-1.2%',
            mfg_process: '-1.0%',
            mfg_metal: '1.2%',
            mfg_elec_veh: '2.2%',
            'utilities retail transport logistics': '-0.0%',
            wholesale: '-0.1%',
            info_comms: '0.1%',
            arts_sport: '0.6%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0009057, food_service: 0.0009057, legal_account: 0.03483, prof_other: 0.1428 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NL: gross fixed capital formation (P51G) of NL products in NL over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '-0.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  NOR: joined(
    listFigaro.of(
      row(columns)([
        0.008549, 0.08319, 0.005113, 0.05927, 0.01739, 0.0955, 0.3178, 0.02358, 0.5414, 0.05577,
        0.04938, 0.02561, 0.02749, 0.17, 0.006267, 0.01944, 0.04402, 0.009551, 0.008515, 0.08053,
        0.01612, 0.0015, 0.04864, 0.0009098,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: gross fixed capital formation (P51G) of NO products in NO over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-6.5%',
            mining: '1.8%',
            mfg_food: '5.9%',
            mfg_light: '-15.0%',
            mfg_process: '1.2%',
            mfg_metal: '-2.2%',
            utilities: '1.7%',
            construction: '8.7%',
            retail: '-0.5%',
            transport: '-1.6%',
            logistics: '3.1%',
            info_comms: '0.8%',
            'banking real_estate': '1.5%',
            insurance: '-22.6%',
            admin_support: '1.9%',
            public_admin: '0.1%',
            education: '1.1%',
            health: '0.3%',
            social_care: '-0.0%',
            arts_sport: '-1.5%',
            personal_household: '-0.9%',
            rest: '-3.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.003974, food_service: 0.003974, legal_account: 0.0126, prof_other: 0.3173 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: gross fixed capital formation (P51G) of NO products in NO over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '6.1%', rest: '0.1%' },
          ' of output here.',
        ),
      },
    ),
  ),
  POL: joined(
    listFigaro.of(
      row(columns)([
        0.002854, 0.01715, 0.002422, 0.01886, 0.006543, 0.117, 0.0667, 0.006981, 0.3821, 0.04788,
        0.0251, 0.007206, 0.001564, 0.06562, 0.002274, 0.0007426, 0.002825, 0.003943, 0.004393,
        0.03432, 0.001013, 0.00007255, 0.02318, 0.006556,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PL: gross fixed capital formation (P51G) of PL products in PL over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '2.1%',
            mining: '-0.4%',
            'mfg_food insurance social_care': '-0.0%',
            mfg_light: '-0.2%',
            mfg_process: '0.7%',
            'mfg_metal real_estate education': '-0.1%',
            mfg_elec_veh: '-0.3%',
            'utilities retail personal_household': '0.1%',
            'construction info_comms': '0.3%',
            wholesale: '1.2%',
            arts_sport: '1.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.001215, food_service: 0.001215, legal_account: 0.00474, prof_other: 0.1103 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PL: gross fixed capital formation (P51G) of PL products in PL over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.6%', prof_other: '0.1%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  PRT: joined(
    listFigaro.of(
      row(columns)([
        0.06786, 0.02014, 0.003894, 0.02054, 0.01208, 0.0672, 0.0219, 0.006866, 0.6169, 0.07136,
        0.02848, 0.003043, 0.004664, 0.1895, 0.01418, 0.00786, 0.1371, 0.003941, 0.01145, 0.05988,
        0.005515, 0.002533, 0.01583, 0.01431,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PT: gross fixed capital formation (P51G) of PT products in PT over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.7%',
            'mining utilities': '0.1%',
            mfg_food: '-0.1%',
            'mfg_light mfg_process': '-0.4%',
            mfg_elec_veh: '-0.8%',
            construction: '0.3%',
            arts_sport: '0.6%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0006469, food_service: 0.0006469, legal_account: 0.03286, prof_other: 0.08061 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, PT: gross fixed capital formation (P51G) of PT products in PT over the output of the industries',
      },
    ),
  ),
  ROU: joined(
    listFigaro.of(
      row(columns)([
        0.004698, 0.0002447, 0.00002136, 0.01918, 0.001727, 0.02916, 0.04786, 0.007684, 0.7385,
        0.05608, 0.03529, 0.02218, 0.0144, 0.03989, 0.003646, 0.03396, 0.000001874, 0.02934, 0, 0,
        0, 0, 0, 0,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: gross fixed capital formation (P51G) of RO products in RO over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-7.5%',
            'mining transport': '0.2%',
            mfg_food: '0.3%',
            mfg_light: '0.5%',
            mfg_process: '-0.3%',
            mfg_metal: '-0.2%',
            mfg_elec_veh: '1.8%',
            'utilities wholesale logistics': '0.1%',
            construction: '-1.0%',
            retail: '0.4%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0, prof_other: 0.07679 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: gross fixed capital formation (P51G) of RO products in RO over the output of the industries',
      },
    ),
  ),
  RUS: joined(
    listFigaro.of(
      row(columns)([
        0.004874, 0.03975, 0.001566, 0.0177, 0.006222, 0.1271, 0.2576, 0.006496, 0.7827, 0.06357,
        0.02651, 0.01422, 0.00465, 0.08698, 0.0003005, 0, 0.06065, 0.003093, 0, 0.0001039,
        0.00009191, 0.000001444, 0.01247, 0.009251,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: gross fixed capital formation (P51G) of RU products in RU over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '2.1%',
            mining: '1.1%',
            mfg_food: '5.0%',
            mfg_light: '7.0%',
            mfg_process: '3.1%',
            mfg_metal: '4.3%',
            mfg_elec_veh: '11.9%',
            utilities: '0.3%',
            construction: '0.8%',
            wholesale: '3.7%',
            retail: '0.9%',
            'transport personal_household': '0.1%',
            info_comms: '0.7%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0007108, food_service: 0.0007108, legal_account: 0.00287, prof_other: 0.3701 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: gross fixed capital formation (P51G) of RU products in RU over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { prof_other: '4.1%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  SAU: joined(
    listFigaro.of(
      row(columns)([
        0, 0.0002886, 0.000773, 0.2438, 0.04336, 0.4655, 0.6168, 0.0004922, 0.9378, 0.4045, 0.2496,
        0.1842, 0.1081, 0.02511, 0.0000463, 0, 0.2107, 0.07625, 0.00007838, 0.000005932, 0.04063,
        0.0508, 0.0276, 0.03054,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SA: gross fixed capital formation (P51G) of SA products in SA over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            mining: '-0.2%',
            mfg_light: '2.4%',
            mfg_process: '0.7%',
            mfg_metal: '2.5%',
            mfg_elec_veh: '4.6%',
            'utilities info_comms admin_support arts_sport': '0.1%',
            wholesale: '2.8%',
            retail: '1.9%',
            transport: '1.6%',
            logistics: '-3.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.007015, food_service: 0.007015, legal_account: 0.6741, prof_other: 0.4025 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SA: gross fixed capital formation (P51G) of SA products in SA over the output of the industries',
      },
    ),
  ),
  SRB: joined(
    listFigaro.of(
      row(columns)([
        0.03129, 0.02489, 0.001989, 0.02811, 0.001443, 0.1014, 0.3052, 0.0002512, 0.3512, 0.04289,
        0.03997, 0.0008977, 0.001172, 0.1346, 0, 0, 0.000004961, 0.00196, 0.00161, 0.04231,
        0.000245, 0.001071, 0.006513, 0.001948,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RS: gross fixed capital formation (P51G) of RS products in RS over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '0.7%',
            mining: '1.7%',
            mfg_food: '0.1%',
            mfg_light: '1.6%',
            mfg_process: '0.3%',
            'mfg_metal wholesale': '0.2%',
            mfg_elec_veh: '0.4%',
            utilities: '0.6%',
            construction: '2.1%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      {
        hotels: 0.00008316,
        food_service: 0.00008316,
        legal_account: 0.006286,
        prof_other: 0.07832,
      },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RS: gross fixed capital formation (P51G) of RS products in RS over the output of the industries',
      },
    ),
  ),
  SVK: joined(
    listFigaro.of(
      row(columns)([
        0.05701, 0.01333, 0.006702, 0.01803, 0.00824, 0.02487, 0.01134, 0.005593, 0.4953, 0.08416,
        0.06237, 0.02672, 0.005039, 0.1439, 0.001095, 5.849e-7, 0.004096, 0.0258, 0.0008067,
        0.04019, 0.000853, 0.004047, 0.007087, 0.01741,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SK: gross fixed capital formation (P51G) of SK products in SK over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            'agri utilities': '-0.8%',
            mining: '-1.6%',
            'mfg_food mfg_elec_veh transport logistics': '-0.0%',
            mfg_light: '-0.6%',
            mfg_process: '-1.3%',
            mfg_metal: '0.3%',
            construction: '0.5%',
            'info_comms admin_support personal_household': '0.1%',
            arts_sport: '0.2%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.008975, food_service: 0.008975, legal_account: 0.02814, prof_other: 0.06288 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SK: gross fixed capital formation (P51G) of SK products in SK over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.4%', prof_other: '0.7%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  SVN: joined(
    listFigaro.of(
      row(columns)([
        0.02086, 0.01954, 0.006159, 0.02576, 0.04126, 0.05044, 0.03413, 0.02076, 0.3812, 0.05338,
        0.03913, 0.005034, 0.009571, 0.1501, 0.006105, 0.004021, 0.01957, 0.007189, 0.001677,
        0.03595, 0.005224, 0.0003102, 0.001914, 0.006232,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SI: gross fixed capital formation (P51G) of SI products in SI over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.6%',
            mining: '-10.0%',
            mfg_food: '2.1%',
            mfg_light: '1.3%',
            mfg_process: '-0.8%',
            mfg_metal: '-1.5%',
            mfg_elec_veh: '0.3%',
            'utilities info_comms': '-0.2%',
            construction: '3.4%',
            wholesale: '0.1%',
            'health social_care personal_household': '-0.0%',
            arts_sport: '0.2%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.002138, food_service: 0.002138, legal_account: 0.07399, prof_other: 0.1847 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SI: gross fixed capital formation (P51G) of SI products in SI over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.5%', prof_other: '1.0%', rest: '0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  SWE: joined(
    listFigaro.of(
      row(columns)([
        0.03735, 0.03615, 0.006821, 0.03108, 0.02897, 0.09515, 0.1086, 0.04241, 0.5946, 0.1055,
        0.04901, 0.005856, 0.02432, 0.191, 0.01459, 0.01025, 0.008265, 0.01106, 0.01015, 0.005697,
        0.003782, 0.0007334, 0.02135, 0.003868,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SE: gross fixed capital formation (P51G) of SE products in SE over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '2.1%',
            mining: '-0.3%',
            mfg_food: '-1.2%',
            mfg_light: '-0.6%',
            mfg_process: '-0.7%',
            'mfg_metal admin_support': '0.0%',
            mfg_elec_veh: '1.8%',
            'utilities info_comms': '0.1%',
            'construction health': '-0.1%',
            arts_sport: '0.3%',
            rest: '-0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.0005557, food_service: 0.0005557, legal_account: 0.01734, prof_other: 0.1429 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, SE: gross fixed capital formation (P51G) of SE products in SE over the output of the industries',
        note: words(
          'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, ',
          { legal_account: '0.0%', prof_other: '0.1%', rest: '-0.0%' },
          ' of output here.',
        ),
      },
    ),
  ),
  TUR: joined(
    listFigaro.of(
      row(columns)([
        0.0226, 0.02402, 0.00404, 0.06121, 0.02269, 0.2258, 0.2263, 0.009086, 0.7408, 0.148,
        0.08874, 0.02871, 0.003996, 0.2645, 3.383e-8, 6.244e-8, 0.003708, 0.01072, 0.01407, 0.09854,
        0.001986, 0.002826, 0.001724, 0.004187,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, TR: gross fixed capital formation (P51G) of TR products in TR over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '-0.5%',
            mining: '-2.1%',
            mfg_food: '-2.2%',
            mfg_light: '-1.8%',
            mfg_process: '5.9%',
            'mfg_metal retail': '-1.1%',
            mfg_elec_veh: '-2.0%',
            utilities: '-2.5%',
            construction: '1.0%',
            wholesale: '0.8%',
            info_comms: '0.1%',
            'real_estate arts_sport personal_household': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0.004592, food_service: 0.004592, legal_account: 0.0195, prof_other: 0.1336 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, TR: gross fixed capital formation (P51G) of TR products in TR over the output of the industries',
        note: note.sectorInvestmentShare,
      },
    ),
  ),
  ZAF: joined(
    listFigaro.of(
      row(columns)([
        0.01945, 0, 0.0001921, 0.0355, 0.0008835, 0.1161, 0.1773, 0.00008082, 0.7598, 0.07822,
        0.07551, 0.01555, 0.00001973, 0.1316, 0.0001003, 0.0004394, 0.02145, 0.0005039, 0.01026,
        0.02233, 0.00003899, 0.0009707, 0.000264, 0.00008533,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ZA: gross fixed capital formation (P51G) of ZA products in ZA over the output of the industries',
        note: words(
          'Without changes in inventories, ',
          {
            agri: '1.0%',
            mining: '-1.3%',
            mfg_food: '1.5%',
            mfg_light: '-3.5%',
            mfg_process: '-1.5%',
            'mfg_metal info_comms': '-0.3%',
            mfg_elec_veh: '1.9%',
            utilities: '0.1%',
            'wholesale retail': '-0.1%',
            'transport admin_support': '-0.0%',
            rest: '0.0%',
          },
          ' of output here.',
        ),
      },
    ),
    listFigaroSectorFinalUseFigaro.of(
      { hotels: 0, food_service: 0, legal_account: 0.02922, prof_other: 0.06092 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ZA: gross fixed capital formation (P51G) of ZA products in ZA over the output of the industries',
      },
    ),
  ),
} satisfies ByCountry;
