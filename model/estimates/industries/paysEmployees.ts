/** Of what this kind of business adds, the part that it pays its employees. */
import { INDUSTRIES } from '../../kit/names';
import { joined, noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns2 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns3 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns4 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
] as const;
const columns5 = [
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns6 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns7 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns8 = [
  'retail',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns9 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'arts_sport',
] as const;
const columns10 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
] as const;
const columns11 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns12 = [
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
] as const;
const columns13 = [
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns14 = [
  'mfg_metal',
  'mfg_elec_veh',
  'retail',
  'transport',
  'health',
  'social_care',
] as const;
const columns15 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns16 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'banking',
  'insurance',
] as const;
const columns17 = [
  'utilities',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns18 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
] as const;
const columns19 = [
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns20 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
] as const;
const columns21 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns22 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns23 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'health',
  'social_care',
] as const;
const columns24 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
] as const;
const columns25 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns26 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
] as const;
const columns27 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns28 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns29 = [
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns30 = [
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'banking',
  'legal_account',
  'prof_other',
] as const;
const columns31 = [
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
] as const;
const columns32 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns33 = [
  'agri',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns34 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'health',
  'social_care',
] as const;
const columns35 = [
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'arts_sport',
  'personal_household',
] as const;
const columns36 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns37 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
] as const;
const columns38 = [
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns39 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const listOurFill = guesses(
  'ratio',
  from.ourFill,
  words(
    'Median of ',
    {
      admin_support: '14',
      'real_estate legal_account prof_other arts_sport personal_household': '15',
      rest: '16',
      'agri public_admin': '17',
      'mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction': '18',
    },
    ' countries: Low income or Lower-middle income',
  ),
  { error: noneKnown, method: method.fillMedian },
);
const listOecdSupplyUse = guesses(
  'ratio',
  from.oecdSupplyUse,
  words(
    'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
    { legal_account: 'M69_70,', prof_other: 'M69_70 M71 M72 M73 M74_75,', rest: 'I,' },
    ' {year}',
  ),
  {
    error: noneKnown,
    note: words('Published only for a wider group: ', {
      legal_account: 'M69_70',
      prof_other: 'M69_70 M71 M72 M73 M74_75',
      rest: 'I',
    }),
    method: method.kindPayGroup,
  },
);
const listUndataPay = guesses(
  'ratio',
  from.undataPay,
  words(
    'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
    {
      utilities: 'B+C+D+E,',
      'wholesale retail': 'G,',
      'transport logistics': 'H,',
      'hotels food_service': 'I,',
      'banking insurance': 'K,',
      'legal_account prof_other': 'M,',
      'health social_care': 'Q,',
      rest: 'C,',
    },
    ' {year}',
  ),
  {
    error: noneKnown,
    note: words('Published only for a wider group: ', {
      utilities: 'B+C+D+E',
      'wholesale retail': 'G',
      'transport logistics': 'H',
      'hotels food_service': 'I',
      'banking insurance': 'K',
      'legal_account prof_other': 'M',
      'health social_care': 'Q',
      rest: 'C',
    }),
    method: method.kindPayGroup,
  },
);
const listEurostatNamaPay = guesses(
  'ratio',
  from.eurostatNamaPay,
  words(
    'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
    { legal_account: 'M69_M70,', prof_other: 'M69_M70 M71 M72 M73 M74_M75,', rest: 'I,' },
    ' {year}',
  ),
  {
    error: noneKnown,
    note: words('Published only for a wider group: ', {
      legal_account: 'M69_M70',
      prof_other: 'M69_M70 M71 M72 M73 M74_M75',
      rest: 'I',
    }),
    method: method.kindPayGroup,
  },
);

const lowIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.05556, 0.18, 0.2095, 0.2379, 0.2379, 0.2379, 0.2379, 0.2453, 0.3531, 0.1842, 0.1842, 0.3166,
    0.3341, 0.2927, 0.2856, 0.367, 0.3767, 0.3539, 0.02453, 0.4417, 0.4417, 0.3735, 0.7935, 0.8722,
    0.698, 0.6915, 0.4072, 0.3945,
  ]),
  2026,
);
const africaLowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.057, 0.1731, 0.2379, 0.2536, 0.252, 0.2455, 0.2536, 0.309, 0.3768, 0.2531, 0.2531, 0.3022,
    0.3634, 0.3078, 0.292, 0.3876, 0.4368, 0.3679, 0.02293, 0.4087, 0.4087, 0.4394, 0.7932, 0.8769,
    0.6407, 0.6407, 0.4072, 0.461,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        'real_estate legal_account prof_other admin_support arts_sport personal_household': '7',
        rest: '8',
        'agri public_admin': '9',
        'mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction': '10',
      },
      ' countries: Africa, Lower-middle income',
    ),
  },
);
const americasUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.2712, 0.1547, 0.3006, 0.3343, 0.3006, 0.3343, 0.3079, 0.2059, 0.3704, 0.3701, 0.3701, 0.3034,
    0.3172, 0.3757, 0.3425, 0.2653, 0.348, 0.348, 0.02463, 0.3789, 0.3913, 0.5162, 0.9098, 0.8354,
    0.7509, 0.7509, 0.5274, 0.4142,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { utilities: '9', rest: '10' },
      ' countries: Americas, Upper-middle income',
    ),
  },
);
const lowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.06814, 0.1731, 0.232, 0.2439, 0.2439, 0.2439, 0.2439, 0.2871, 0.3817, 0.2141, 0.2141, 0.2814,
    0.323, 0.2943, 0.2802, 0.399, 0.3581, 0.3438, 0.0281, 0.441, 0.441, 0.3814, 0.832, 0.8726,
    0.6852, 0.6852, 0.4925, 0.3704,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        admin_support: '11',
        'real_estate legal_account prof_other arts_sport personal_household': '12',
        rest: '13',
        'agri public_admin': '14',
        'mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction': '15',
      },
      ' countries: Lower-middle income',
    ),
  },
);
const americasHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.2964, 0.3046, 0.5391, 0.5686, 0.4595, 0.577, 0.5616, 0.3141, 0.6186, 0.5368, 0.5429, 0.5126,
    0.5654, 0.5266, 0.5707, 0.5013, 0.4091, 0.4144, 0.04562, 0.5805, 0.6123, 0.5887, 0.921, 0.8613,
    0.7804, 0.8142, 0.587, 0.6839,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { 'utilities admin_support': '9', rest: '10', personal_household: '11' },
      ' countries: Americas, High income',
    ),
  },
);
const asiaAndThePacificUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.1454, 0.1237, 0.3219, 0.3219, 0.3219, 0.3219, 0.3219, 0.3456, 0.5402, 0.3571, 0.3742, 0.3201,
    0.3376, 0.3646, 0.3692, 0.3861, 0.3616, 0.3616, 0.04452, 0.5046, 0.4809, 0.6018, 0.8589, 0.8478,
    0.745, 0.7865, 0.4801, 0.5279,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction':
          '4 countries: Asia and the Pacific,',
        utilities: '28 countries:',
        'wholesale retail transport logistics banking insurance public_admin education':
          '32 countries:',
        rest: '31 countries:',
      },
      ' Upper-middle income',
    ),
  },
);
const africaUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.1525, 0.3309, 0.336, 0.3522, 0.3522, 0.3522, 0.3522, 0.3456, 0.4376, 0.2921, 0.2845, 0.2211,
    0.3625, 0.3486, 0.416, 0.3714, 0.3194, 0.3459, 0.06932, 0.5042, 0.5047, 0.4362, 0.8021, 0.8346,
    0.7127, 0.7127, 0.2703, 0.5188,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        utilities: '28 countries:',
        'hotels food_service info_comms real_estate legal_account prof_other admin_support health social_care arts_sport personal_household':
          '4 countries: Africa,',
        rest: '5 countries: Africa,',
      },
      ' Upper-middle income',
    ),
  },
);
const asiaAndThePacificHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.4298, 0.2948, 0.4839, 0.4876, 0.4839, 0.4876, 0.4876, 0.2314, 0.7014, 0.5251, 0.5251, 0.4599,
    0.4454, 0.5254, 0.6746, 0.4666, 0.3822, 0.3287, 0.06652, 0.6372, 0.6726, 0.6906, 0.798, 0.8247,
    0.8086, 0.8791, 0.5004, 0.8028,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { 'utilities personal_household': '5', 'mining admin_support arts_sport': '6', rest: '7' },
      ' countries: Asia and the Pacific, High income',
    ),
  },
);
const arabStatesHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.2649, 0.04969, 0.2178, 0.2178, 0.2178, 0.2178, 0.2178, 0.1175, 0.3897, 0.2984, 0.2984, 0.41,
    0.41, 0.3804, 0.3804, 0.2949, 0.1817, 0.1817, 0.07081, 0.4054, 0.4054, 0.4545, 0.7643, 0.7374,
    0.7677, 0.7677, 0.6144, 0.5778,
  ]),
  2026,
  { at: 'Median of 4 countries: Arab States, High income' },
);

export const paysEmployees = {
  AFG: lowIncome,
  AGO: africaLowerMiddleIncome,
  ALB: listOecdSupplyUse.of(
    { hotels: 0.3331, food_service: 0.3331, legal_account: 0.254, prof_other: 0.3475 },
    2024,
  ),
  ARE: listUndataPay.of(
    row(columns)([
      0.3351, 0.3351, 0.3351, 0.3351, 0.3351, 0.1401, 0.391, 0.391, 0.4475, 0.4475, 0.5133, 0.5133,
      0.2261, 0.2261, 0.6862, 0.6862, 0.6862, 0.7504, 0.7504, 0.8273,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other admin_support': 'M+N,',
          'health social_care': 'Q,',
          personal_household: 'R+S+T,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other admin_support': 'M+N',
        'health social_care': 'Q',
        personal_household: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  ARG: americasUpperMiddleIncome,
  ARM: listUndataPay.of(
    row(columns2)([
      0.3926, 0.3926, 0.3926, 0.3926, 0.3926, 0.4098, 0.3531, 0.3531, 0.3221, 0.3221, 0.2364,
      0.2364, 0.275, 0.275, 0.4153, 0.4153, 0.3265, 0.3265,
    ]),
    2024,
  ),
  AUS: listOecdSupplyUse.of({ legal_account: 0.7161, prof_other: 0.7161 }, 2023, {
    at: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M, 2023',
    note: note.sectorPayShare7,
  }),
  AUT: listEurostatNamaPay.of(
    { hotels: 0.5736, food_service: 0.5736, legal_account: 0.7053, prof_other: 0.6211 },
    2025,
  ),
  AZE: joined(
    listUndataPay.of(
      row(columns3)([
        0.331, 0.331, 0.331, 0.331, 0.331, 0.3013, 0.3013, 0.2181, 0.2181, 0.2504, 0.2504, 0.5306,
        0.5306, 0.6716, 0.6716, 0.797, 0.797,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.487 }, 2026, {
      at: 'Median of 12 countries: Europe and Central Asia, Upper-middle income',
    }),
  ),
  BDI: lowIncome,
  BEL: listEurostatNamaPay.of(
    { hotels: 0.6123, food_service: 0.6123, legal_account: 0.2946, prof_other: 0.3235 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { legal_account: 'M69T71,', prof_other: 'M69T71 M72 M73T75,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        legal_account: 'M69T71',
        prof_other: 'M69T71 M72 M73T75',
        rest: 'I',
      }),
    },
  ),
  BEN: joined(
    listUndataPay.of(row(columns4)([0.09866, 0.09866, 0.09866, 0.09866, 0.09866, 0.1519]), 2016, {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        { utilities: 'B+C+D+E,', rest: 'C,' },
        ' 2016',
      ),
      note: words('Published only for a wider group: ', { utilities: 'B+C+D+E', rest: 'C' }),
    }),
    listOurFill.of(
      row(columns5)([
        0.2531, 0.2531, 0.3022, 0.3634, 0.3078, 0.292, 0.3876, 0.4368, 0.3679, 0.02293, 0.4087,
        0.4087, 0.4394, 0.8769, 0.6407, 0.6407, 0.4072, 0.461,
      ]),
      2026,
      {
        at: words(
          'Median of ',
          {
            'real_estate legal_account prof_other admin_support arts_sport personal_household': '7',
            rest: '8',
          },
          ' countries: Africa, Lower-middle income',
        ),
      },
    ),
  ),
  BFA: listUndataPay.of(
    row(columns2)([
      0.09034, 0.09034, 0.09034, 0.09034, 0.09034, 0.2117, 0.09909, 0.09909, 0.5288, 0.5288,
      0.07087, 0.07087, 0.3497, 0.3497, 0.3603, 0.3603, 0.2642, 0.2642,
    ]),
    2022,
  ),
  BGD: lowerMiddleIncome,
  BHR: listUndataPay.of(
    row(columns2)([
      0.2155, 0.2155, 0.2155, 0.2155, 0.2155, 0.1344, 0.3197, 0.3197, 0.3724, 0.3724, 0.221, 0.221,
      0.1615, 0.1615, 0.3027, 0.3027, 0.7193, 0.7193,
    ]),
    2024,
  ),
  BHS: listUndataPay.of(
    row(columns6)([
      1.093, 1.093, 1.093, 1.093, 1.093, 0.2455, 0.3861, 0.3861, 0.2371, 0.2371, 0.3274, 0.3274,
      0.2278, 0.2278, 0.4589, 0.4589, 0.7792, 0.7792, 0.1979, 0.1979,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          'arts_sport personal_household': 'R+S+T,',
          rest: 'C,',
        },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        'arts_sport personal_household': 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  BIH: listEurostatNamaPay.of(
    { hotels: 0.5798, food_service: 0.5798, legal_account: 0.5171, prof_other: 0.5502 },
    2023,
  ),
  BLR: listUndataPay.of(
    row(columns2)([
      0.5434, 0.5434, 0.5434, 0.5434, 0.5434, 0.5287, 0.6393, 0.6393, 0.5462, 0.5462, 0.6558,
      0.6558, 0.3335, 0.3335, 0.7834, 0.7834, 0.8783, 0.8783,
    ]),
    2024,
  ),
  BLZ: americasUpperMiddleIncome,
  BOL: joined(
    listUndataPay.of(
      row(columns7)([
        0.3375, 0.3375, 0.3375, 0.3375, 0.3375, 0.2871, 0.4552, 0.4552, 0.1887, 0.1887, 0.2943,
        0.2943, 0.3953, 0.3953, 0.3275, 0.3275, 0.8923, 0.8923, 0.3211,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            utilities: 'B+C+D+E,',
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            personal_household: 'R+S+T,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          utilities: 'B+C+D+E',
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          personal_household: 'R+S+T',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ admin_support: 0.3814 }, 2026, {
      at: 'Median of 11 countries: Lower-middle income',
    }),
  ),
  BRA: listOecdSupplyUse.of(
    row(columns8)([0.4885, 0.5207, 0.45, 0.45, 0.4107, 0.424, 0.7142, 0.7142]),
    2021,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        {
          retail: 'G,',
          logistics: 'H,',
          legal_account: 'M69_70,',
          prof_other: 'M,',
          'health social_care': 'Q,',
          rest: 'K,',
        },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', {
        retail: 'G',
        logistics: 'H',
        legal_account: 'M69_70',
        prof_other: 'M',
        'health social_care': 'Q',
        rest: 'K',
      }),
    },
  ),
  BRB: americasHighIncome,
  BRN: joined(
    listUndataPay.of(
      row(columns9)([
        0.08343, 0.08343, 0.08343, 0.08343, 0.08343, 0.08754, 0.3694, 0.3694, 0.4235, 0.4235, 0.516,
        0.516, 0.177, 0.177, 0.5301, 0.5301, 0.3107,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            utilities: 'B+C+D+E,',
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            arts_sport: 'R+S+T,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          utilities: 'B+C+D+E',
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          arts_sport: 'R+S+T',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of({ health: 1.485, social_care: 1.485 }, 2019, {
      at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 Q, 2019',
      note: note.sectorPayShare12,
    }),
  ),
  BTN: lowerMiddleIncome,
  BWA: joined(
    listUndataPay.of(
      row(columns3)([
        0.2825, 0.2825, 0.2825, 0.2825, 0.2825, 0.2795, 0.2795, 0.1841, 0.1841, 0.3182, 0.3182,
        0.3194, 0.3194, 0.4809, 0.4809, 0.6909, 0.6909,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.3456 }, 2026, {
      at: 'Median of 28 countries: Upper-middle income',
    }),
  ),
  CHE: listEurostatNamaPay.of(
    row(columns10)([
      0.4509, 0.4509, 0.4509, 0.4509, 0.4509, 0.714, 0.714, 0.8403, 0.8403, 0.6551, 0.7367,
    ]),
    2024,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        {
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          legal_account: 'M69_M70,',
          prof_other: 'M69_M70 M71 M72 M73 M74_M75,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        'hotels food_service': 'I',
        legal_account: 'M69_M70',
        prof_other: 'M69_M70 M71 M72 M73 M74_M75',
        rest: 'C',
      }),
    },
  ),
  CHL: listOecdSupplyUse.of(
    { legal_account: 0.4365, prof_other: 0.4365, health: 0.7782, social_care: 0.7782 },
    2023,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        { 'health social_care': 'Q,', rest: 'M,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', { 'health social_care': 'Q', rest: 'M' }),
    },
  ),
  CHN: asiaAndThePacificUpperMiddleIncome,
  CIV: africaLowerMiddleIncome,
  CMR: listOecdSupplyUse.of(
    row(columns11)([
      0.2256, 0.2256, 0.2256, 0.2256, 0.2922, 0.2922, 0.09508, 0.09508, 0.1214, 0.1214, 0.4873,
      0.4873, 0.5185, 0.5185, 0.6022, 0.6022,
    ]),
    2023,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        {
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'C,',
        },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  COD: lowIncome,
  COG: africaLowerMiddleIncome,
  COL: listOecdSupplyUse.of(
    row(columns12)([0.3104, 0.4296, 0.4296, 0.2845, 0.2845, 0.4417, 0.4417, 0.337, 0.3991]),
    2023,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        {
          mfg_elec_veh: 'C,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          legal_account: 'M69_70,',
          prof_other: 'M,',
          rest: 'G,',
        },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        mfg_elec_veh: 'C',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        legal_account: 'M69_70',
        prof_other: 'M',
        rest: 'G',
      }),
    },
  ),
  COM: africaLowerMiddleIncome,
  CPV: listOecdSupplyUse.of(
    row(columns13)([0.3981, 0.3981, 0.3981, 0.5284, 0.5284, 0.7865, 0.7865]),
    2023,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        { 'legal_account prof_other': 'M,', 'health social_care': 'Q,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  CRI: listOecdSupplyUse.of(row(columns14)([0.3375, 0.3375, 0.419, 0.3027, 0.7373, 0.7373]), 2021, {
    at: words(
      'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
      { retail: 'G,', transport: 'H,', 'health social_care': 'Q,', rest: 'C,' },
      ' 2021',
    ),
    note: words('Published only for a wider group: ', {
      retail: 'G',
      transport: 'H',
      'health social_care': 'Q',
      rest: 'C',
    }),
  }),
  CUB: americasUpperMiddleIncome,
  CYP: listEurostatNamaPay.of(
    {
      mfg_elec_veh: 0.5892,
      hotels: 0.4639,
      food_service: 0.4639,
      legal_account: 0.4738,
      prof_other: 0.4738,
    },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { mfg_elec_veh: 'C,', 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        mfg_elec_veh: 'C',
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  DEU: listEurostatNamaPay.of(
    { hotels: 0.6828, food_service: 0.6828, legal_account: 0.7536, prof_other: 0.7536 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  DJI: africaLowerMiddleIncome,
  DOM: listUndataPay.of(
    row(columns15)([
      0.1991, 0.1991, 0.1991, 0.1991, 0.1991, 0.1987, 0.2295, 0.2295, 0.08687, 0.08687, 0.4085,
      0.4085, 0.5025, 0.5025, 0.3471, 0.3471, 0.3471, 0.4055, 0.4055, 0.4446,
    ]),
    2020,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other admin_support': 'M+N,',
          'health social_care': 'Q,',
          arts_sport: 'R+S+T,',
          rest: 'C,',
        },
        ' 2020',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other admin_support': 'M+N',
        'health social_care': 'Q',
        arts_sport: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  DZA: joined(
    listUndataPay.of(
      row(columns16)([
        0.1549, 0.1549, 0.1549, 0.1549, 0.1549, 0.1802, 0.1802, 0.1448, 0.1448, 0.1177, 0.1177,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'banking insurance': 'K',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(
      row(columns17)([
        0.3456, 0.3486, 0.416, 0.3714, 0.06932, 0.5042, 0.5047, 0.4362, 0.7127, 0.7127, 0.2703,
        0.5188,
      ]),
      2026,
      {
        at: words(
          'Median of ',
          { utilities: '28 countries:', rest: '4 countries: Africa,' },
          ' Upper-middle income',
        ),
      },
    ),
  ),
  ECU: listUndataPay.of(
    row(columns)([
      0.3632, 0.3632, 0.3632, 0.3632, 0.3632, 0.2887, 0.3917, 0.3917, 0.3121, 0.3121, 0.5156,
      0.5156, 0.354, 0.354, 0.4306, 0.4306, 0.4306, 0.7876, 0.7876, 0.728,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          admin_support: 'M+N,',
          'health social_care': 'Q,',
          personal_household: 'R+S+T,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        admin_support: 'M+N',
        'health social_care': 'Q',
        personal_household: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  EGY: africaLowerMiddleIncome,
  ESP: listEurostatNamaPay.of(
    { hotels: 0.4265, food_service: 0.4265, legal_account: 0.6495, prof_other: 0.6495 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  EST: listEurostatNamaPay.of(
    { hotels: 0.811, food_service: 0.811, legal_account: 0.5729, prof_other: 0.5858 },
    2025,
  ),
  ETH: lowIncome,
  FIN: listEurostatNamaPay.of(
    { hotels: 0.7399, food_service: 0.7399, legal_account: 0.7176, prof_other: 0.7285 },
    2025,
  ),
  FJI: asiaAndThePacificUpperMiddleIncome,
  GAB: africaUpperMiddleIncome,
  GBR: listOecdSupplyUse.of(
    { hotels: 0.7451, food_service: 0.7451, legal_account: 0.6714, prof_other: 0.628 },
    2024,
  ),
  GEO: listOecdSupplyUse.of(
    { hotels: 0.2725, food_service: 0.2725, legal_account: 0.8644, prof_other: 0.6421 },
    2023,
  ),
  GHA: africaLowerMiddleIncome,
  GIN: africaLowerMiddleIncome,
  GMB: lowIncome,
  GNB: lowIncome,
  GRC: listEurostatNamaPay.of(
    { hotels: 0.4157, food_service: 0.4157, legal_account: 0.6228, prof_other: 0.4633 },
    2025,
  ),
  GTM: listUndataPay.of(
    row(columns2)([
      0.2957, 0.2957, 0.2957, 0.2957, 0.2957, 0.2863, 0.2714, 0.2714, 0.3164, 0.3164, 0.2485,
      0.2485, 0.3369, 0.3369, 0.5591, 0.5591, 0.5776, 0.5776,
    ]),
    2024,
  ),
  GUM: asiaAndThePacificHighIncome,
  GUY: americasHighIncome,
  HKG: joined(
    listUndataPay.of(
      row(columns18)([
        0.5282, 0.7867, 0.7867, 0.7867, 0.7867, 0.7867, 0.5282, 0.4179, 0.4179, 0.4454, 0.4454,
        0.9839, 0.9839, 0.3287, 0.3287, 0.916, 0.916, 0.916, 0.7893, 0.7893,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'mining utilities': 'B+C+D+E,',
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            admin_support: 'M+N,',
            'health social_care': 'O+P+Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'mining utilities': 'B+C+D+E',
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          admin_support: 'M+N',
          'health social_care': 'O+P+Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ arts_sport: 0.5004, personal_household: 0.8028 }, 2026, {
      at: words(
        'Median of ',
        { personal_household: '5', arts_sport: '6' },
        ' countries: Asia and the Pacific, High income',
      ),
    }),
  ),
  HND: lowerMiddleIncome,
  HTI: lowerMiddleIncome,
  IDN: asiaAndThePacificUpperMiddleIncome,
  IND: listOecdSupplyUse.of(
    row(columns19)([
      0.2531, 0.1496, 0.1496, 0.3089, 0.3463, 0.3463, 0.3438, 0.3656, 0.6309, 0.6309,
    ]),
    2021,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        {
          mfg_elec_veh: 'C,',
          logistics: 'H,',
          'hotels food_service': 'I,',
          banking: 'K,',
          prof_other: 'M,',
          'health social_care': 'Q,',
          rest: 'G,',
        },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', {
        mfg_elec_veh: 'C',
        logistics: 'H',
        'hotels food_service': 'I',
        banking: 'K',
        prof_other: 'M',
        'health social_care': 'Q',
        rest: 'G',
      }),
    },
  ),
  IRL: listEurostatNamaPay.of(
    row(columns20)([0.1104, 0.1104, 0.1104, 0.1104, 0.1104, 0.7659, 0.7659, 0.3969, 0.4911]),
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        {
          'hotels food_service': 'I,',
          legal_account: 'M69_M70,',
          prof_other: 'M69_M70 M71 M72 M73 M74_M75,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'hotels food_service': 'I',
        legal_account: 'M69_M70',
        prof_other: 'M69_M70 M71 M72 M73 M74_M75',
        rest: 'C',
      }),
    },
  ),
  IRN: listUndataPay.of(
    row(columns2)([
      0.2465, 0.2465, 0.2465, 0.2465, 0.2465, 0.1942, 0.1538, 0.1538, 0.1039, 0.1039, 0.2669,
      0.2669, 0.6082, 0.6082, 0.3723, 0.3723, 0.3961, 0.3961,
    ]),
    2024,
  ),
  IRQ: listOurFill.of(
    row(INDUSTRIES)([
      0.1611, 0.2868, 0.3351, 0.3823, 0.334, 0.3537, 0.3522, 0.3456, 0.4371, 0.3571, 0.3742, 0.3201,
      0.3376, 0.3646, 0.3692, 0.3861, 0.3616, 0.3616, 0.04452, 0.5046, 0.4809, 0.6018, 0.8589,
      0.8478, 0.745, 0.7865, 0.4801, 0.5279,
    ]),
    2026,
    {
      at: words(
        'Median of ',
        {
          utilities: '28',
          rest: '31',
          'wholesale retail transport logistics banking insurance public_admin education': '32',
          'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction': '33',
        },
        ' countries: Upper-middle income',
      ),
    },
  ),
  ISL: listEurostatNamaPay.of(
    { hotels: 0.8031, food_service: 0.8031, legal_account: 0.7439, prof_other: 0.7304 },
    2025,
  ),
  ISR: joined(
    listUndataPay.of(
      row(columns21)([
        0.441, 0.441, 0.441, 0.441, 0.441, 0.4429, 0.4429, 0.4285, 0.4285, 0.5146, 0.5146, 0.3401,
        0.3401, 0.5761, 0.5761, 0.7451, 0.7451, 0.6539, 0.6539,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            'arts_sport personal_household': 'R+S+T,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ mining: 0.4351, utilities: 0.3438 }, 2026, {
      at: 'Median of 32 countries: Europe and Central Asia, High income',
    }),
  ),
  ITA: listEurostatNamaPay.of(
    { hotels: 0.5468, food_service: 0.5468, legal_account: 0.2867, prof_other: 0.316 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { legal_account: 'M69T71,', prof_other: 'M69T71 M72 M73T75,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        legal_account: 'M69T71',
        prof_other: 'M69T71 M72 M73T75',
        rest: 'I',
      }),
    },
  ),
  JAM: listUndataPay.of(
    row(columns2)([
      0.3635, 0.3635, 0.3635, 0.3635, 0.3635, 0.3533, 0.4678, 0.4678, 0.4446, 0.4446, 0.5606,
      0.5606, 0.5121, 0.5121, 0.6981, 0.6981, 0.8854, 0.8854,
    ]),
    2023,
  ),
  JOR: listUndataPay.of(
    row(columns22)([
      0.2689, 0.2689, 0.2689, 0.2689, 0.2689, 0.2689, 0.2689, 0.3692, 0.3692, 0.3692, 0.3692,
      0.3692, 0.3692, 0.2682, 0.2682, 0.6105, 0.6105, 0.6105, 0.8631, 0.8631, 0.8631, 0.8631,
      0.9449, 0.9449,
    ]),
    2022,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          'wholesale retail transport logistics hotels food_service': 'G+H+I,',
          'banking insurance': 'K,',
          'legal_account prof_other admin_support': 'M+N,',
          'public_admin education health social_care': 'O+P+Q,',
          'arts_sport personal_household': 'R+S+T,',
          rest: 'B+C+D+E,',
        },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'wholesale retail transport logistics hotels food_service': 'G+H+I',
        'banking insurance': 'K',
        'legal_account prof_other admin_support': 'M+N',
        'public_admin education health social_care': 'O+P+Q',
        'arts_sport personal_household': 'R+S+T',
        rest: 'B+C+D+E',
      }),
    },
  ),
  JPN: joined(
    listOecdSupplyUse.of(
      row(columns11)([
        0.4876, 0.4876, 0.4876, 0.4876, 0.5618, 0.5618, 0.7359, 0.7359, 0.5254, 0.5254, 0.4037,
        0.4037, 0.6726, 0.6726, 0.8102, 0.8102,
      ]),
      2022,
      {
        at: words(
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.2314, admin_support: 0.6906, personal_household: 0.8028 }, 2026, {
      at: words(
        'Median of ',
        { rest: '5', admin_support: '6' },
        ' countries: Asia and the Pacific, High income',
      ),
    }),
  ),
  KEN: listUndataPay.of(
    row(columns2)([
      0.2633, 0.2633, 0.2633, 0.2633, 0.2633, 0.2359, 0.2931, 0.2931, 0.1587, 0.1587, 0.3118,
      0.3118, 0.1728, 0.1728, 0.2699, 0.2699, 0.6852, 0.6852,
    ]),
    2024,
  ),
  KGZ: listUndataPay.of(
    row(columns2)([
      0.1704, 0.1704, 0.1704, 0.1704, 0.1704, 0.2467, 0.09142, 0.09142, 0.4152, 0.4152, 0.1057,
      0.1057, 0.2651, 0.2651, 0.5518, 0.5518, 0.7109, 0.7109,
    ]),
    2024,
  ),
  KHM: lowerMiddleIncome,
  KOR: joined(
    listUndataPay.of(
      row(columns23)([
        0.4839, 0.4839, 0.4839, 0.4839, 0.4839, 0.4599, 0.4599, 0.3822, 0.3822, 0.7111, 0.7111,
      ]),
      2023,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2023',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          'banking insurance': 'K',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of(row(columns24)([0.5251, 0.5251, 0.6043, 0.6043, 0.6372, 0.6372]), 2022, {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        { 'hotels food_service': 'I,', 'legal_account prof_other': 'M,', rest: 'G,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'hotels food_service': 'I',
        'legal_account prof_other': 'M',
        rest: 'G',
      }),
    }),
    listOurFill.of({ utilities: 0.2314 }, 2026, {
      at: 'Median of 5 countries: Asia and the Pacific, High income',
    }),
  ),
  KWT: arabStatesHighIncome,
  LAO: lowerMiddleIncome,
  LBN: lowerMiddleIncome,
  LBR: lowIncome,
  LBY: africaUpperMiddleIncome,
  LCA: americasUpperMiddleIncome,
  LKA: listUndataPay.of(
    row(columns2)([
      0.334, 0.334, 0.334, 0.334, 0.334, 0.338, 0.1538, 0.1538, 0.1613, 0.1613, 0.2762, 0.2762,
      0.2677, 0.2677, 0.4091, 0.4091, 0.5671, 0.5671,
    ]),
    2024,
  ),
  LSO: joined(
    listUndataPay.of(
      row(columns25)([
        0.3266, 0.3266, 0.3266, 0.3266, 0.3266, 0.2028, 0.2028, 0.6366, 0.6366, 1.34, 1.34, 0.2428,
        0.2428, 0.1198, 0.1198, 0.6062,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            personal_household: 'R+S+T,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          personal_household: 'R+S+T',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of({ utilities: 0.3324, banking: 0.4378, insurance: 0.4378 }, 2023, {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        { utilities: 'B+C+D+E,', rest: 'K,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', { utilities: 'B+C+D+E', rest: 'K' }),
    }),
  ),
  LTU: listEurostatNamaPay.of(
    {
      mfg_food: 0.6051,
      mfg_light: 0.6051,
      mfg_process: 0.6051,
      mfg_metal: 0.6051,
      mfg_elec_veh: 0.6051,
    },
    2025,
    {
      at: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE C, 2025',
      note: note.sectorPayShare2,
    },
  ),
  LUX: listEurostatNamaPay.of(
    row(columns26)([
      0.6169, 0.6169, 0.6169, 0.6169, 0.6169, 0.5543, 0.5543, 0.729, 0.729, 0.789, 0.789, 0.58,
      0.58,
    ]),
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        {
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'legal_account prof_other': 'M,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'legal_account prof_other': 'M',
        rest: 'C',
      }),
    },
  ),
  LVA: listEurostatNamaPay.of(
    { hotels: 0.8082, food_service: 0.8082, legal_account: 0.5866, prof_other: 0.5866 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  MAC: asiaAndThePacificHighIncome,
  MAR: listOecdSupplyUse.of(
    row(columns27)([
      0.2141, 0.2141, 0.1433, 0.1433, 0.2644, 0.2644, 0.4733, 0.4733, 0.7322, 0.7322,
    ]),
    2024,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        {
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'G,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'G',
      }),
    },
  ),
  MDA: listUndataPay.of(
    row(columns2)([
      0.6947, 0.6947, 0.6947, 0.6947, 0.6947, 0.7163, 0.6103, 0.6103, 0.5703, 0.5703, 0.5447,
      0.5447, 0.4478, 0.4478, 0.7698, 0.7698, 0.8793, 0.8793,
    ]),
    2024,
  ),
  MDG: lowIncome,
  MDV: asiaAndThePacificUpperMiddleIncome,
  MEX: joined(
    listUndataPay.of(
      row(columns3)([
        0.3055, 0.3055, 0.3055, 0.3055, 0.3055, 0.2719, 0.2719, 0.2948, 0.2948, 0.3421, 0.3421,
        0.225, 0.225, 0.2941, 0.2941, 0.7894, 0.7894,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.2059 }, 2026, {
      at: 'Median of 9 countries: Americas, Upper-middle income',
    }),
  ),
  MKD: listEurostatNamaPay.of(
    { hotels: 0.8432, food_service: 0.8432, legal_account: 0.5046, prof_other: 0.5959 },
    2021,
  ),
  MLI: lowIncome,
  MLT: joined(
    listUndataPay.of({ mining: 0.4677, utilities: 0.4677 }, 2024, {
      at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 B+C+D+E, 2024',
      note: note.sectorPayShare,
    }),
    listEurostatNamaPay.of(
      { hotels: 0.4145, food_service: 0.4145, legal_account: 0.4009, prof_other: 0.4009 },
      2025,
      {
        at: words(
          'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
          { 'legal_account prof_other': 'M,', rest: 'I,' },
          ' 2025',
        ),
        note: words('Published only for a wider group: ', {
          'legal_account prof_other': 'M',
          rest: 'I',
        }),
      },
    ),
  ),
  MMR: lowerMiddleIncome,
  MNE: listEurostatNamaPay.of(
    row(columns3)([
      0.587, 0.587, 0.587, 0.587, 0.587, 0.5735, 0.5735, 0.5818, 0.5818, 0.5186, 0.5186, 0.3864,
      0.3864, 0.7114, 0.7114, 0.8422, 0.8422,
    ]),
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        {
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  MNG: listUndataPay.of(
    row(columns2)([
      0.3098, 0.3098, 0.3098, 0.3098, 0.3098, 0.2009, 0.3316, 0.3316, 0.4429, 0.4429, 0.489, 0.489,
      0.294, 0.294, 0.563, 0.563, 0.7836, 0.7836,
    ]),
    2024,
  ),
  MOZ: joined(
    listUndataPay.of(
      row(columns28)([
        0.3648, 0.3648, 0.3648, 0.3648, 0.3648, 0.1773, 0.1657, 0.1657, 0.7349, 0.7349, 0.4662,
        0.4662, 0.7159, 0.7159, 0.7971, 0.7971,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            utilities: 'B+C+D+E,',
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          utilities: 'B+C+D+E',
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of({ hotels: 1.384, food_service: 1.384 }, 2023, {
      at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 I, 2023',
      note: note.sectorPayShare5,
    }),
  ),
  MRT: africaLowerMiddleIncome,
  MUS: listUndataPay.of(
    row(columns2)([
      0.3522, 0.3522, 0.3522, 0.3522, 0.3522, 0.3544, 0.2921, 0.2921, 0.3625, 0.3625, 0.3439,
      0.3439, 0.422, 0.422, 0.4102, 0.4102, 0.7346, 0.7346,
    ]),
    2024,
  ),
  MWI: lowIncome,
  MYS: joined(
    listUndataPay.of(
      {
        mfg_food: 0.3351,
        mfg_light: 0.3351,
        mfg_process: 0.3351,
        mfg_metal: 0.3351,
        mfg_elec_veh: 0.3351,
      },
      2024,
      {
        at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 C, 2024',
        note: note.sectorPayShare2,
      },
    ),
    listOurFill.of(
      row(columns29)([
        0.3456, 0.3571, 0.3742, 0.3201, 0.3376, 0.3646, 0.3692, 0.3861, 0.3616, 0.3616, 0.04452,
        0.5046, 0.4809, 0.6018, 0.8589, 0.8478, 0.745, 0.7865, 0.4801, 0.5279,
      ]),
      2026,
      {
        at: words(
          'Median of ',
          {
            utilities: '28',
            rest: '31',
            'wholesale retail transport logistics banking insurance public_admin education': '32',
          },
          ' countries: Upper-middle income',
        ),
      },
    ),
  ),
  NAM: listUndataPay.of(
    row(columns2)([
      0.232, 0.232, 0.232, 0.232, 0.232, 0.2116, 0.4143, 0.4143, 0.323, 0.323, 0.5143, 0.5143, 0.3,
      0.3, 0.821, 0.821, 0.6792, 0.6792,
    ]),
    2024,
  ),
  NCL: asiaAndThePacificHighIncome,
  NER: listUndataPay.of(
    row(columns7)([
      0.1061, 0.1061, 0.1061, 0.1061, 0.1061, 0.151, 0.1021, 0.1021, 0.3219, 0.3219, 0.2911, 0.2911,
      0.583, 0.583, 0.4417, 0.4417, 0.7287, 0.7287, 0.3042,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          personal_household: 'R+S+T,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        personal_household: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  NGA: listUndataPay.of(
    row(columns2)([
      0.4479, 0.4479, 0.4479, 0.4479, 0.4479, 0.5352, 0.05301, 0.05301, 0.3452, 0.3452, 0.2264,
      0.2264, 0.4358, 0.4358, 0.06353, 0.06353, 0.4802, 0.4802,
    ]),
    2024,
  ),
  NIC: lowerMiddleIncome,
  NLD: listEurostatNamaPay.of(
    { hotels: 0.584, food_service: 0.584, legal_account: 0.565, prof_other: 0.5947 },
    2025,
  ),
  NOR: listEurostatNamaPay.of(
    row(columns20)([0.626, 0.626, 0.626, 0.626, 0.626, 0.6963, 0.6963, 0.6865, 0.6737]),
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        {
          'hotels food_service': 'I,',
          legal_account: 'M69T71,',
          prof_other: 'M69T71 M72 M73T75,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'hotels food_service': 'I',
        legal_account: 'M69T71',
        prof_other: 'M69T71 M72 M73T75',
        rest: 'C',
      }),
    },
  ),
  NPL: lowerMiddleIncome,
  NZL: listOecdSupplyUse.of({ mfg_elec_veh: 0.5542, prof_other: 0.5143 }, 2019, {
    at: words(
      'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
      { mfg_elec_veh: 'C,', prof_other: 'M,' },
      ' 2019',
    ),
    note: words('Published only for a wider group: ', { mfg_elec_veh: 'C', prof_other: 'M' }),
  }),
  OMN: listUndataPay.of(
    row(columns15)([
      0.2202, 0.2202, 0.2202, 0.2202, 0.2202, 0.1006, 0.277, 0.277, 0.176, 0.176, 0.2476, 0.2476,
      0.2019, 0.2019, 0.3283, 0.3283, 0.3283, 0.8104, 0.8104, 0.6108,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          admin_support: 'M+N,',
          'health social_care': 'Q,',
          arts_sport: 'R+S+T,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        admin_support: 'M+N',
        'health social_care': 'Q',
        arts_sport: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  PAK: lowerMiddleIncome,
  PAN: listUndataPay.of(
    row(columns2)([
      0.2131, 0.2131, 0.2131, 0.2131, 0.2131, 0.2458, 0.1568, 0.1568, 0.1859, 0.1859, 0.3378,
      0.3378, 0.2973, 0.2973, 0.2156, 0.2156, 0.7906, 0.7906,
    ]),
    2023,
  ),
  PER: listOecdSupplyUse.of(row(columns30)([0.2386, 0.2565, 0.2565, 0.292, 0.4145, 0.3835]), 2024, {
    at: words(
      'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
      { mfg_elec_veh: 'C,', banking: 'K,', legal_account: 'M69_70,', prof_other: 'M,', rest: 'G,' },
      ' 2024',
    ),
    note: words('Published only for a wider group: ', {
      mfg_elec_veh: 'C',
      banking: 'K',
      legal_account: 'M69_70',
      prof_other: 'M',
      rest: 'G',
    }),
  }),
  PHL: asiaAndThePacificUpperMiddleIncome,
  PNG: lowerMiddleIncome,
  POL: listEurostatNamaPay.of(
    row(columns31)([0.4358, 0.4358, 0.3771, 0.3771, 0.4582, 0.4582]),
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'hotels food_service': 'I,', 'legal_account prof_other': 'M,', rest: 'H,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'hotels food_service': 'I',
        'legal_account prof_other': 'M',
        rest: 'H',
      }),
    },
  ),
  PRI: americasHighIncome,
  PRT: listEurostatNamaPay.of(
    { hotels: 0.5263, food_service: 0.5263, legal_account: 0.6578, prof_other: 0.6578 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  PRY: listUndataPay.of(
    row(columns32)([
      0.1969, 0.1969, 0.1969, 0.1969, 0.1969, 0.2059, 0.3611, 0.3611, 0.318, 0.318, 0.3429, 0.3429,
      0.2615, 0.2615, 0.3205, 0.3205, 0.3205, 0.9942, 0.9942, 0.9942, 0.9942, 0.5315, 0.5315,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other admin_support': 'M+N,',
          'public_admin education health social_care': 'O+P+Q,',
          'arts_sport personal_household': 'R+S+T,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other admin_support': 'M+N',
        'public_admin education health social_care': 'O+P+Q',
        'arts_sport personal_household': 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  PSE: lowerMiddleIncome,
  PYF: asiaAndThePacificHighIncome,
  QAT: listUndataPay.of(
    row(columns7)([
      0.1682, 0.1682, 0.1682, 0.1682, 0.1682, 0.07749, 0.2559, 0.2559, 0.4805, 0.4805, 0.519, 0.519,
      0.1379, 0.1379, 0.4825, 0.4825, 0.785, 0.785, 0.7463,
    ]),
    2019,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          utilities: 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          personal_household: 'R+S+T,',
          rest: 'C,',
        },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', {
        utilities: 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        personal_household: 'R+S+T',
        rest: 'C',
      }),
    },
  ),
  RUS: listOurFill.of(
    row(INDUSTRIES)([
      0.2796, 0.4351, 0.5824, 0.611, 0.4818, 0.611, 0.5496, 0.3438, 0.5889, 0.5321, 0.6115, 0.6052,
      0.5539, 0.6067, 0.6484, 0.5694, 0.3961, 0.3934, 0.05394, 0.5745, 0.5878, 0.6009, 0.7401,
      0.8345, 0.7796, 0.9041, 0.5953, 0.6626,
    ]),
    2026,
    {
      at: words(
        'Median of ',
        { 'mining utilities': '32', rest: '34' },
        ' countries: Europe and Central Asia, High income',
      ),
    },
  ),
  RWA: lowIncome,
  SAU: arabStatesHighIncome,
  SDN: lowIncome,
  SEN: listOecdSupplyUse.of(
    { mfg_metal: 0.1635, legal_account: 0.4087, prof_other: 0.4087 },
    2023,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        { mfg_metal: 'C,', rest: 'M,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', { mfg_metal: 'C', rest: 'M' }),
    },
  ),
  SGP: joined(
    listOecdSupplyUse.of({ wholesale: 0.209, retail: 0.209 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G, 2022',
      note: note.sectorPayShare3,
    }),
    listOurFill.of({ mining: 0.2948 }, 2026, {
      at: 'Median of 6 countries: Asia and the Pacific, High income',
    }),
  ),
  SLB: lowerMiddleIncome,
  SLE: lowIncome,
  SLV: listUndataPay.of(
    row(columns2)([
      0.4035, 0.4035, 0.4035, 0.4035, 0.4035, 0.3533, 0.3791, 0.3791, 0.2796, 0.2796, 0.2553,
      0.2553, 0.3421, 0.3421, 0.2047, 0.2047, 0.8401, 0.8401,
    ]),
    2023,
  ),
  SOM: lowIncome,
  SRB: listEurostatNamaPay.of(
    { hotels: 0.7656, food_service: 0.7656, legal_account: 0.512, prof_other: 0.5176 },
    2025,
  ),
  STP: africaLowerMiddleIncome,
  SUR: americasUpperMiddleIncome,
  SVN: listEurostatNamaPay.of(
    { hotels: 0.6684, food_service: 0.6684, legal_account: 0.5666, prof_other: 0.5665 },
    2025,
  ),
  SWE: listEurostatNamaPay.of(
    { hotels: 0.7114, food_service: 0.7114, legal_account: 0.6122, prof_other: 0.6122 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  SWZ: joined(
    listUndataPay.of(row(columns4)([0.2439, 0.2439, 0.2439, 0.2439, 0.2439, 0.2439]), 2024, {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        { utilities: 'B+C+D+E,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { utilities: 'B+C+D+E', rest: 'C' }),
    }),
    listOurFill.of(
      row(columns33)([
        0.057, 0.2531, 0.2531, 0.3022, 0.3634, 0.3078, 0.292, 0.3876, 0.4368, 0.3679, 0.02293,
        0.4087, 0.4087, 0.4394, 0.7932, 0.8769, 0.6407, 0.6407, 0.4072, 0.461,
      ]),
      2026,
      {
        at: words(
          'Median of ',
          {
            'real_estate legal_account prof_other admin_support arts_sport personal_household': '7',
            rest: '8',
            'agri public_admin': '9',
          },
          ' countries: Africa, Lower-middle income',
        ),
      },
    ),
  ),
  TCD: lowIncome,
  TGO: africaLowerMiddleIncome,
  THA: asiaAndThePacificUpperMiddleIncome,
  TJK: lowerMiddleIncome,
  TKM: listOurFill.of(
    row(INDUSTRIES)([
      0.195, 0.3443, 0.459, 0.5653, 0.3926, 0.4438, 0.5804, 0.487, 0.3948, 0.3653, 0.468, 0.5106,
      0.5462, 0.5186, 0.3976, 0.5496, 0.403, 0.4478, 0.04874, 0.5811, 0.5811, 0.6132, 0.8551,
      0.8558, 0.797, 0.8663, 0.4801, 0.5333,
    ]),
    2026,
    {
      at: words(
        'Median of ',
        { utilities: '12', rest: '13' },
        ' countries: Europe and Central Asia, Upper-middle income',
      ),
    },
  ),
  TLS: lowerMiddleIncome,
  TON: asiaAndThePacificUpperMiddleIncome,
  TTO: americasHighIncome,
  TUN: joined(
    listUndataPay.of(
      row(columns34)([
        0.4668, 0.4668, 0.4668, 0.4668, 0.4668, 0.4497, 0.4309, 0.4309, 0.4539, 0.4539, 0.3038,
        0.3038, 0.5453, 0.5453, 0.5857, 0.5857,
      ]),
      2024,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            utilities: 'B+C+D+E,',
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          utilities: 'B+C+D+E',
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(row(columns35)([0.02293, 0.4087, 0.4087, 0.4394, 0.4072, 0.461]), 2026, {
      at: 'Median of 7 countries: Africa, Lower-middle income',
    }),
  ),
  TUR: listEurostatNamaPay.of(
    { hotels: 0.3976, food_service: 0.3976, legal_account: 0.4126, prof_other: 0.4126 },
    2025,
    {
      at: words(
        'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ',
        { 'legal_account prof_other': 'M,', rest: 'I,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        rest: 'I',
      }),
    },
  ),
  TWN: asiaAndThePacificHighIncome,
  TZA: africaLowerMiddleIncome,
  UGA: lowIncome,
  UKR: listUndataPay.of(
    row(columns2)([
      0.5804, 0.5804, 0.5804, 0.5804, 0.5804, 0.4479, 0.4422, 0.4422, 0.5813, 0.5813, 0.3244,
      0.3244, 0.3692, 0.3692, 0.5811, 0.5811, 0.9261, 0.9261,
    ]),
    2024,
  ),
  URY: americasHighIncome,
  UZB: listUndataPay.of(
    row(columns2)([
      0.1798, 0.1798, 0.1798, 0.1798, 0.1798, 0.186, 0.2489, 0.2489, 0.189, 0.189, 0.042, 0.042,
      0.2453, 0.2453, 0.5517, 0.5517, 0.7828, 0.7828,
    ]),
    2024,
  ),
  VCT: americasUpperMiddleIncome,
  VEN: listUndataPay.of(
    row(columns2)([
      0.1499, 0.1499, 0.1499, 0.1499, 0.1499, 0.1071, 0.1042, 0.1042, 0.1569, 0.1569, 0.0727,
      0.0727, 0.3581, 0.3581, 0.599, 0.599, 0.8303, 0.8303,
    ]),
    2016,
  ),
  VNM: asiaAndThePacificUpperMiddleIncome,
  VUT: lowerMiddleIncome,
  WSM: asiaAndThePacificUpperMiddleIncome,
  YEM: lowIncome,
  ZAF: listOecdSupplyUse.of(
    { mfg_metal: 0.4867, legal_account: 0.5274, prof_other: 0.5896 },
    2021,
    {
      at: words(
        'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ',
        { mfg_metal: 'C,', legal_account: 'M69_70,', prof_other: 'M69_70 M71 M72 M73 M74_75,' },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', {
        mfg_metal: 'C',
        legal_account: 'M69_70',
        prof_other: 'M69_70 M71 M72 M73 M74_75',
      }),
    },
  ),
  ZMB: africaLowerMiddleIncome,
  ZWE: africaLowerMiddleIncome,
  BMU: listUndataPay.of(
    row(columns36)([
      0.475, 0.6197, 0.6197, 0.6197, 0.6197, 0.6197, 0.475, 0.6727, 0.6727, 0.523, 0.523, 0.7924,
      0.7924, 0.3233, 0.3233, 0.7219, 0.7219, 0.8875, 0.8875,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          'mining utilities': 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        'mining utilities': 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  CUW: listUndataPay.of(
    row(columns36)([
      0.5133, 0.5473, 0.5473, 0.5473, 0.5473, 0.5473, 0.5133, 0.8069, 0.8069, 1.003, 1.003, 0.5577,
      0.5577, 0.701, 0.701, 0.8542, 0.8542, 0.9199, 0.9199,
    ]),
    2016,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        {
          'mining utilities': 'B+C+D+E,',
          'wholesale retail': 'G,',
          'transport logistics': 'H,',
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'C,',
        },
        ' 2016',
      ),
      note: words('Published only for a wider group: ', {
        'mining utilities': 'B+C+D+E',
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  CYM: listUndataPay.of(
    row(columns2)([
      0.5308, 0.5308, 0.5308, 0.5308, 0.5308, 0.4058, 0.4406, 0.4406, 0.6377, 0.6377, 0.5612,
      0.5612, 0.2847, 0.2847, 0.6163, 0.6163, 0.6938, 0.6938,
    ]),
    2024,
  ),
  FRO: listUndataPay.of(
    row(columns2)([
      0.5742, 0.5742, 0.5742, 0.5742, 0.5742, 0.5371, 0.6103, 0.6103, 0.6626, 0.6626, 0.7529,
      0.7529, 0.4766, 0.4766, 0.7681, 0.7681, 0.9562, 0.9562,
    ]),
    2024,
  ),
  GRL: joined(
    listUndataPay.of(
      row(columns37)([
        0.6139, 0.6139, 0.6139, 0.6139, 0.6139, 0.5398, 0.5398, 0.6078, 0.6078, 0.6982, 0.6982,
      ]),
      2021,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            rest: 'C,',
          },
          ' 2021',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of(row(columns38)([0.4002, 0.4002, 0.6083, 0.6083, 0.9096, 0.9096]), 2019, {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
        { 'legal_account prof_other': 'M,', 'health social_care': 'Q,', rest: 'K,' },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', {
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'K',
      }),
    }),
  ),
  SMR: joined(
    listUndataPay.of(
      row(columns39)([
        0.5475, 0.5475, 0.5475, 0.5475, 0.5475, 0.4386, 0.4386, 0.607, 0.607, 0.682, 0.682, 0.2895,
        0.2895, 0.4661, 0.4661,
      ]),
      2021,
      {
        at: words(
          'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2021',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listUndataPay.of({ hotels: 1.03, food_service: 1.03 }, 2020, {
      at: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 I, 2020',
      note: note.sectorPayShare5,
    }),
  ),
} satisfies ByCountry;
