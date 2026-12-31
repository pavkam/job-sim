/** What this kind of business adds to GDP. */
import { INDUSTRIES } from '../../kit/names';
import { estimated, joined, noneKnown, ofGdp, words } from '../../kit/number';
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
  'personal_household',
] as const;
const columns2 = [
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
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
  'arts_sport',
  'personal_household',
] as const;
const columns4 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'legal_account',
  'prof_other',
] as const;
const columns5 = [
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
const columns6 = [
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
const columns7 = [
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
const columns8 = [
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
const columns9 = [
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
const columns10 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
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
const columns11 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
] as const;
const columns12 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'health',
  'social_care',
] as const;
const columns13 = [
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
  'arts_sport',
  'personal_household',
] as const;
const columns14 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'hotels',
  'food_service',
] as const;
const listUndataAccounts = guesses(
  'of GDP',
  from.undataAccounts,
  words(
    'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
    {
      'wholesale retail': 'G',
      'transport logistics': 'H',
      'hotels food_service': 'I',
      'banking insurance': 'K',
      'legal_account prof_other': 'M',
      'health social_care': 'Q',
      'arts_sport personal_household': 'R+S+T',
      rest: 'C',
    },
    ' over B.1*g, {year}',
  ),
  {
    error: noneKnown,
    note: words(
      'The country reports ',
      {
        'wholesale retail': 'trade as 8.9%',
        'transport logistics': 'transport and storage as 2.9%',
        'hotels food_service': 'hotels and restaurants as 2.0%',
        'banking insurance': 'finance and insurance as 1.5%',
        'legal_account prof_other admin_support arts_sport personal_household':
          'professional services, support services, other services as 0.4%',
        'health social_care': 'health and social work as 2.9%',
        rest: 'manufacturing as 8.4%',
      },
      ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
    ),
    method: method.sectorAccounts,
  },
);
const listOecdSupplyUse = guesses(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C23 C26 C17 C18 C29 C20 C22 C21 C33 C30 C27 C28 C24 C19 C25 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H52 H50 H51 H49 H53 I J58 J61 J59_60 J62_63 K66 K65 K64 L68B L68A M72 M73 M71 M74_75 M69_70 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T U, over GDP from DF_TABLE1_OUTPUT',
  { error: noneKnown, note: note.sectorValueAdded3, method: method.sectorSplit },
);
const listOecdSupplyUseLawFirms = guesses(
  'of GDP',
  from.oecdSupplyUse,
  'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C23 C26 C17 C18 C29 C20 C22 C21 C33 C30 C27 C28 C24 C19 C25 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H52 H50 H51 H49 H53 I J58 J61 J59_60 J62_63 K66 K65 K64 L68B L68A M72 M73 M71 M74_75 M69_70 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T U, over GDP from DF_TABLE1_OUTPUT',
  {
    error: noneKnown,
    note: words(
      'Law and accounting, head offices and consulting together are 1.6168% of GDP. Law and accounting get 49.3% of that, their part of the value added of the two in the business statistics in ',
      {
        legal_account: '2023',
        prof_other:
          '2023. The rest of it is here, with engineers, researchers, advertising and others',
      },
    ),
    method: method.lawFirms,
  },
);
const listEurostatNama = guesses(
  'of GDP',
  from.eurostatNama,
  'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE I',
  { error: noneKnown, note: note.sectorValueAdded, method: method.sectorSplit },
);
const listEurostatNamaLawFirms = guesses(
  'of GDP',
  from.eurostatNama,
  words('Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE ', {
    legal_account: 'M69_M70',
    prof_other: 'M71 + M72 + M73 + M74_M75 + part of M69_M70',
  }),
  {
    error: noneKnown,
    note: words(
      'Law and accounting, head offices and consulting together are 2.6958% of GDP. Law and accounting get 63.0% of that, their part of the value added of the two in the business statistics in ',
      {
        legal_account: '2024',
        prof_other:
          '2024. The rest of it is here, with engineers, researchers, advertising and others',
      },
    ),
    method: method.lawFirms,
  },
);
const listUnAmaBranches = guesses(
  'of GDP',
  from.unAmaBranches,
  words(
    'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ',
    {
      'mining utilities': 'C-E less D,',
      'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'D,',
      'wholesale retail hotels food_service': 'G-H,',
      'transport logistics info_comms': 'I,',
      rest: 'J-P,',
    },
    ' over GDP, {year}',
  ),
  {
    error: noneKnown,
    note: words('', {
      'mining utilities':
        'Mining and utilities together are 30.7% of GDP. What the ground earns is 22.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.4%.',
      'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
        'The branch, manufacturing, is 5.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      'wholesale retail hotels food_service':
        'The branch, trade, hotels and restaurants, is 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      'transport logistics info_comms':
        'The branch, transport and communication, is 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      rest: 'The branch, all other services, is 19.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
    }),
    method: method.sectorUn,
  },
);
const listOecdTiva2026 = guesses(
  'of GDP',
  from.oecdTiva2026,
  words(
    'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
    {
      'hotels food_service': 'I,',
      'banking insurance': 'K,',
      'legal_account prof_other': 'M,',
      'health social_care': 'Q,',
      rest: 'G,',
    },
    ' {year}, over World Bank NY.GDP.MKTP.CD of the same year',
  ),
  {
    error: noneKnown,
    note: words(
      'TiVA gives ',
      {
        'hotels food_service': 'I',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'G',
      },
      ' as one group; split by the number of people who work in each part.',
    ),
    method: method.tivaSplit,
  },
);

export const valueAdded = {
  AFG: listUndataAccounts.of(
    row(columns)([
      0.0087784, 0.047136, 0.00032406, 0.0021034, 0.025837, 0.0046977, 0.08472, 0.020113, 0.0093127,
      0.0052916, 0.014456, 0.0023955, 0.012404, 0.0014697, 0.00045625, 0.00079975, 0.028724,
      0.00051022, 0.000020846, 0.00098853,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support arts_sport personal_household': 'M+N+R+S+T',
          'health social_care': 'Q',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
    },
  ),
  AGO: listUndataAccounts.of(
    row(columns2)([
      0.015693, 0.01134, 0.024222, 0.0095743, 0.0077371, 0.016709, 0.17604, 0.022494, 0.0058097,
      0.0071283, 0.0076361, 0.0097091, 0.0072122, 0.0019566, 0.0055323, 0.052715, 0.072196,
      0.033063, 0.013517, 0.0012222, 0.00019397, 0.0043768,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 19.3%',
          'transport logistics': 'transport and storage as 2.8%',
          'hotels food_service': 'hotels and restaurants as 1.5%',
          'banking insurance': 'finance and insurance as 1.7%',
          'legal_account prof_other admin_support':
            'professional services, support services as 6.0%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 12.0%',
          'arts_sport personal_household': 'other services as 0.5%',
          rest: 'manufacturing as 6.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ALB: joined(
    listOecdSupplyUse.of({ hotels: 0.011396, food_service: 0.038217 }, 2024),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0079708, prof_other: 0.023123 }, 2024),
  ),
  ARE: listUndataAccounts.of(
    row(columns)([
      0.010494, 0.011501, 0.040868, 0.012142, 0.017279, 0.067803, 0.06109, 0.050957, 0.021153,
      0.010477, 0.01444, 0.096954, 0.010985, 0.0017563, 0.02067, 0.030348, 0.018788, 0.00065234,
      0.00071264, 0.012227,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.9%',
          'transport logistics': 'transport and storage as 7.2%',
          'hotels food_service': 'hotels and restaurants as 2.5%',
          'banking insurance': 'finance and insurance as 10.8%',
          'legal_account prof_other admin_support':
            'professional services, support services as 5.3%',
          'health social_care': 'health and social work as 1.9%',
          'arts_sport personal_household': 'other services as 1.3%',
          rest: 'manufacturing as 9.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ARG: listOecdSupplyUse.of(
    { legal_account: 0.018241, prof_other: 0.026684, health: 0.03843, social_care: 0.0053634 },
    2022,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B09 B08 B07 B06 C33 C30 C29 C28 C27 C26 C25 C24 C23 C22 C21 C20 C19 C18 C17 C16 C15 C14 C13 C12 C11 C10 C31_32 D E36 E37T39 F G47 G46 G45 H53 H52 H51 H50 H49 I56 I55 J61 J58 J62_63 J59_60 K66 K65 K64 L68B L68A M N O P Q R S96 S95 S94 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  ARM: listUndataAccounts.of(
    row(columns3)([
      0.043709, 0.020306, 0.0090212, 0.0094466, 0.02145, 0.018364, 0.12552, 0.032762, 0.0043665,
      0.0072134, 0.015128, 0.092206, 0.0047008, 0.0035476, 0.015373, 0.037138, 0.011077, 0.015918,
      0.018561,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 14.4%',
          'transport logistics': 'transport and storage as 3.7%',
          'hotels food_service': 'hotels and restaurants as 2.2%',
          'banking insurance': 'finance and insurance as 9.7%',
          'legal_account prof_other': 'professional services as 1.9%',
          'health social_care': 'health and social work as 4.8%',
          'arts_sport personal_household': 'other services as 3.4%',
          rest: 'manufacturing as 10.4%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  AUS: listOecdSupplyUse.of(
    row(columns4)([0.013932, 0.011011, 0.0075899, 0.016516, 0.0077657, 0.017976, 0.038136]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B07 B05 B06 B08 B09 C D E36 E37T39 F42 F43 F41 G46 G45 G47 H49 H50 H53 H51 H52 I55 I56 J63 J62 J60 J58 J59 J61 K65 K64 K66 L68B L68A M N O P Q86 Q87_88 R S, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  AUT: joined(
    listEurostatNama.of({ hotels: 0.013738, food_service: 0.02591 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.016975, prof_other: 0.03429 }, 2025),
  ),
  AZE: listUnAmaBranches.of(
    row(columns5)([
      0.28293, 0.012819, 0.010743, 0.010702, 0.010913, 0.0072079, 0.023697, 0.036384, 0.085672,
      0.041637, 0.018105, 0.0030173, 0.0063281, 0.029087, 0.0060963, 0.00081312, 0.10653, 0.0013569,
      0.0058802, 0.0088557, 0.021492, 0.022141, 0.011986, 0.0011967, 0.0040067, 0.0088678,
    ]),
    2024,
  ),
  BDI: listUnAmaBranches.of(
    row(columns5)([
      0.008907, 0.031535, 0.052508, 0.017185, 0.013496, 0.0054692, 0.0015357, 0.011697, 0.03921,
      0.033763, 0.0012271, 0.00050242, 0.0021089, 0.0044423, 0.016541, 0.0017175, 0.0079986,
      0.002863, 0.011068, 0.021616, 0.018667, 0.064705, 0.018873, 0.065365, 0.0021359, 0.084258,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.0% of GDP. What the ground earns is 0.2% of GDP (World Bank, mean of 2015 to 2017); utilities of this size would usually add 0.2%. The branch is too small for both, so each was cut to 89%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 31.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  BEL: joined(
    listEurostatNama.of({ hotels: 0.0028294, food_service: 0.015532 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.024038, prof_other: 0.071441 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 7.2946% of GDP. Law and accounting get 33.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  BEN: listUndataAccounts.of(
    row(columns3)([
      0.036669, 0.03412, 0.0035483, 0.0060734, 0.014402, 0.021611, 0.10825, 0.082542, 0.0053591,
      0.00073306, 0.026899, 0.01398, 0.0015295, 0.001726, 0.012654, 0.0092511, 0.0005452, 0.0011563,
      0.012476,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.0%',
          'transport logistics': 'transport and storage as 8.8%',
          'hotels food_service': 'hotels and restaurants as 2.8%',
          'banking insurance': 'finance and insurance as 1.6%',
          'legal_account prof_other': 'professional services as 1.4%',
          'health social_care': 'health and social work as 1.0%',
          'arts_sport personal_household': 'other services as 1.4%',
          rest: 'manufacturing as 9.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BFA: listUndataAccounts.of(
    row(columns3)([
      0.03622, 0.013745, 0.011178, 0.0040064, 0.0010266, 0.044336, 0.063399, 0.010075, 0.0015449,
      0.00028206, 0.014814, 0.012498, 0.003179, 0.0011274, 0.0041982, 0.010054, 0.015765, 0.0019815,
      0.024382,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.8%',
          'transport logistics': 'transport and storage as 1.2%',
          'hotels food_service': 'hotels and restaurants as 1.5%',
          'banking insurance': 'finance and insurance as 1.6%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 2.6%',
          'arts_sport personal_household': 'other services as 2.6%',
          rest: 'manufacturing as 6.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BGD: listOecdTiva2026.of(
    row(columns6)([
      0.010406, 0.083503, 0.0008808, 0.020774, 0.030561, 0.0027844, 0.0083148, 0.017295, 0.03503,
      0.00018386,
    ]),
    2022,
  ),
  BHR: listUndataAccounts.of(
    row(columns3)([
      0.036359, 0.029002, 0.048561, 0.050683, 0.034062, 0.016036, 0.016702, 0.023403, 0.018624,
      0.006106, 0.010346, 0.14064, 0.024478, 0.0028583, 0.017507, 0.02115, 0.0069776, 0.0025877,
      0.024163,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 3.3%',
          'transport logistics': 'transport and storage as 4.2%',
          'hotels food_service': 'hotels and restaurants as 1.6%',
          'banking insurance': 'finance and insurance as 16.5%',
          'legal_account prof_other': 'professional services as 2.0%',
          'health social_care': 'health and social work as 2.8%',
          'arts_sport personal_household': 'other services as 2.7%',
          rest: 'manufacturing as 19.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BHS: listUndataAccounts.of(
    row(columns3)([
      0.0015055, 0.00091492, 0.00010755, 0.0012207, 0.0025495, 0.028093, 0.083054, 0.022947,
      0.022542, 0.083939, 0.040444, 0.062951, 0.01921, 0.0093272, 0.023754, 0.019335, 0.00093456,
      0.033356, 0.046413,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.1%',
          'transport logistics': 'transport and storage as 4.5%',
          'hotels food_service': 'hotels and restaurants as 12.4%',
          'banking insurance': 'finance and insurance as 8.2%',
          'legal_account prof_other': 'professional services as 3.3%',
          'health social_care': 'health and social work as 2.0%',
          'arts_sport personal_household': 'other services as 8.0%',
          rest: 'manufacturing as 0.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BIH: listUndataAccounts.of(
    row(columns3)([
      0.020374, 0.03839, 0.022689, 0.03205, 0.01348, 0.045061, 0.10611, 0.02358, 0.010986,
      0.0055002, 0.015482, 0.029244, 0.0077668, 0.0077009, 0.02378, 0.044994, 0.0045042, 0.010398,
      0.017192,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 15.1%',
          'transport logistics': 'transport and storage as 3.5%',
          'hotels food_service': 'hotels and restaurants as 2.1%',
          'banking insurance': 'finance and insurance as 3.7%',
          'legal_account prof_other': 'professional services as 3.1%',
          'health social_care': 'health and social work as 4.9%',
          'arts_sport personal_household': 'other services as 2.8%',
          rest: 'manufacturing as 12.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BLR: listUndataAccounts.of(
    row(columns3)([
      0.047148, 0.033168, 0.054997, 0.040924, 0.028824, 0.025112, 0.069748, 0.040842, 0.011173,
      0.0025948, 0.010173, 0.031155, 0.0048934, 0.0032771, 0.022703, 0.038977, 0.0038916, 0.011195,
      0.010632,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.5%',
          'transport logistics': 'transport and storage as 5.2%',
          'hotels food_service': 'hotels and restaurants as 1.3%',
          'banking insurance': 'finance and insurance as 3.6%',
          'legal_account prof_other': 'professional services as 2.6%',
          'health social_care': 'health and social work as 4.3%',
          'arts_sport personal_household': 'other services as 2.2%',
          rest: 'manufacturing as 20.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BLZ: listUndataAccounts.of(
    row(columns3)([
      0.022363, 0.017362, 0.013214, 0.010673, 0.0023276, 0.038039, 0.099992, 0.03242, 0.012967,
      0.010743, 0.065058, 0.073166, 0.0088729, 0.001647, 0.0054204, 0.015909, 0.0017074, 0.0054894,
      0.021174,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.8%',
          'transport logistics': 'transport and storage as 4.5%',
          'hotels food_service': 'hotels and restaurants as 7.6%',
          'banking insurance': 'finance and insurance as 8.2%',
          'legal_account prof_other': 'professional services as 0.7%',
          'health social_care': 'health and social work as 1.8%',
          'arts_sport personal_household': 'other services as 2.7%',
          rest: 'manufacturing as 6.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BOL: listUndataAccounts.of(
    row(columns)([
      0.05566, 0.043006, 0.015651, 0.015266, 0.0010785, 0.015319, 0.065496, 0.04058, 0.0047552,
      0.0025841, 0.04776, 0.042679, 0.00455, 0.0043007, 0.010307, 0.016156, 0.03784, 0.002453,
      0.0062893, 0.023301,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.1%',
          'transport logistics': 'transport and storage as 4.5%',
          'hotels food_service': 'hotels and restaurants as 5.0%',
          'banking insurance': 'finance and insurance as 4.7%',
          'legal_account prof_other admin_support':
            'professional services, support services as 3.1%',
          'health social_care': 'health and social work as 4.0%',
          'arts_sport personal_household': 'other services as 3.0%',
          rest: 'manufacturing as 13.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BRA: listOecdSupplyUse.of(
    row(columns7)([
      0.03042, 0.076735, 0.025634, 0.008103, 0.043151, 0.0064539, 0.016157, 0.017023, 0.035683,
      0.0065834,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C17 C13 C16 C20 C33 C11 C23 C27 C25 C19 C12 C29 C22 C18 C15 C21 C26 C24 C30 C10 C28 C14 C31_32 D E F G H I55 I56 J61 J58 J59_60 J62_63 K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  BRB: listUndataAccounts.of(
    row(columns)([
      0.018974, 0.0070562, 0.0076475, 0.004673, 0.011145, 0.045158, 0.10985, 0.029389, 0.024787,
      0.080392, 0.03137, 0.057204, 0.0048772, 0.005341, 0.012948, 0.040355, 0.023305, 0.0076946,
      0.0077403, 0.017646,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 15.5%',
          'transport logistics': 'transport and storage as 5.4%',
          'hotels food_service': 'hotels and restaurants as 11.2%',
          'banking insurance': 'finance and insurance as 6.2%',
          'legal_account prof_other admin_support':
            'professional services, support services as 5.9%',
          'health social_care': 'health and social work as 3.1%',
          'arts_sport personal_household': 'other services as 2.5%',
          rest: 'manufacturing as 4.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BRN: listUndataAccounts.of(
    row(columns3)([
      0.041085, 0.027935, 0.043723, 0.016783, 0.040826, 0.030675, 0.028908, 0.0073242, 0.010805,
      0.0022226, 0.011496, 0.051374, 0.0092881, 0.001156, 0.014456, 0.016523, 0.00037037, 0.0018358,
      0.0072054,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 6.0%',
          'transport logistics': 'transport and storage as 1.8%',
          'hotels food_service': 'hotels and restaurants as 1.4%',
          'banking insurance': 'finance and insurance as 6.1%',
          'legal_account prof_other': 'professional services as 1.6%',
          'health social_care': 'health and social work as 1.7%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 17.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BTN: listUndataAccounts.of(
    row(columns)([
      0.0061714, 0.021285, 0.013521, 0.007426, 0.017776, 0.03111, 0.083208, 0.064633, 0.0063754,
      0.01095, 0.009146, 0.049141, 0.0066426, 0.00052505, 0.0044123, 0.013919, 0.016124, 0.00038234,
      0.00057865, 0.0011856,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.4%',
          'transport logistics': 'transport and storage as 7.1%',
          'hotels food_service': 'hotels and restaurants as 2.0%',
          'banking insurance': 'finance and insurance as 5.6%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.9%',
          'health social_care': 'health and social work as 1.7%',
          'arts_sport personal_household': 'other services as 0.2%',
          rest: 'manufacturing as 6.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BWA: listUndataAccounts.of(
    row(columns3)([
      0.018542, 0.014404, 0.014537, 0.0061494, 0.0032805, 0.024713, 0.1116, 0.017439, 0.005671,
      0.0091933, 0.0088511, 0.055558, 0.0089014, 0.0036368, 0.016915, 0.028097, 0.0017938,
      0.0025835, 0.021825,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.6%',
          'transport logistics': 'transport and storage as 2.3%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 6.4%',
          'legal_account prof_other': 'professional services as 2.1%',
          'health social_care': 'health and social work as 3.0%',
          'arts_sport personal_household': 'other services as 2.4%',
          rest: 'manufacturing as 5.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  CHE: listUndataAccounts.of(
    row(columns8)([
      0.00071271, 0.02234, 0.022212, 0.043418, 0.052279, 0.049004, 0.015073, 0.07846, 0.047897,
      0.023494, 0.023752, 0.010098, 0.011696, 0.072789, 0.013652, 0.0067892, 0.077927, 0.024345,
      0.047733, 0.043662, 0.059779, 0.029129, 0.0085664, 0.014271,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 1.6% of GDP; inside it split by what the ground earns, 0.0% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 18.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 8.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 18.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 19.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CHL: listOecdSupplyUse.of(
    { legal_account: 0.028447, prof_other: 0.03064, health: 0.04714, social_care: 0.014115 },
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B07 B06 B08 B05 B09 C21 C25 C31 C19 C20 C13 C15 C23 C28 C12 C33 C14 C16 C22 C24 C27 C11 C18 C10 C30 C17 C26 C32 C29 D E F41 F42 F43 G46 G47 G45 H53 H49 H52 H50 H51 I56 I55 J61 J58 J60 J59 J62_63 K64 K65 K66 L68B L68A M N O P Q R S T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CHN: listOecdTiva2026.of(
    row(columns6)([
      0.014044, 0.080823, 0.0031527, 0.013116, 0.054067, 0.0062146, 0.0095614, 0.018233, 0.019348,
      0.0015613,
    ]),
    2022,
  ),
  CIV: listOecdTiva2026.of(
    row(columns6)([
      0.0098048, 0.12835, 0.00021805, 0.0076949, 0.025884, 0.0029365, 0.0064525, 0.0091629,
      0.0086812, 0,
    ]),
    2022,
  ),
  CMR: listOecdSupplyUse.of(
    row(columns9)([
      0.038793, 0.066515, 0.0090357, 0.013575, 0.00088532, 0.0087921, 0.099812, 0.10305, 0.010052,
      0.0067729, 0.044539, 0.020012, 0.0022462, 0.0068058, 0.010154, 0.0084483, 0.0012699,
    ]),
    2024,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C D E F G H I J K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  COD: listUnAmaBranches.of(
    row(columns5)([
      0.25513, 0.00059622, 0.056758, 0.012841, 0.0063002, 0.0058356, 0.0082863, 0.10524, 0.0080309,
      0.068437, 0.010884, 0.01119, 0.031174, 0.022336, 0.0042702, 0.0034311, 0.010346, 0.0092762,
      0.045775, 0.028184, 0.02514, 0.012666, 0.0059367, 0.00026432, 0.026454, 0.0062112,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 26.3% of GDP. What the ground earns is 13.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.8%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 15.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  COG: listUnAmaBranches.of(
    row(columns5)([
      0.26907, 0.037592, 0.044594, 0.013174, 0.012956, 0.00095625, 0.0038913, 0.026028, 0.10145,
      0.045443, 0.0055718, 0.0031452, 0.011235, 0.012718, 0.028878, 0.0023636, 0.052199, 0.0040485,
      0.016562, 0.028353, 0.031195, 0.031636, 0.014994, 0.0012761, 0.0035024, 0.029412,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 27.3% of GDP. What the ground earns is 31.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.5%. The branch is too small for both, so each was cut to 86%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 24.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  COL: listOecdSupplyUse.of(
    row(columns10)([
      0.028329, 0.04748, 0.015772, 0.013282, 0.0036463, 0.011586, 0.088176, 0.0033338, 0.036702,
      0.02822, 0.011385, 0.010263, 0.0191,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B06 B07 B08 B09 B05 C D E37 E36 E38 E39 F42 F41 F43 G H51 H53 H50 H49 H52 I J K L M N79 N77 N78 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  COM: listUnAmaBranches.of(
    row(columns5)([
      0.0037823, 0.015429, 0.057492, 0.0015682, 0.011578, 0.0013768, 0.008758, 0.07022, 0.10336,
      0.04232, 0.0028212, 0.016232, 0.012312, 0.0087698, 0.024155, 0.0019176, 0.040115, 0.0004923,
      0.0015601, 0.022653, 0.05066, 0.030603, 0.010647, 0.0077094, 0.0021097, 0.055693,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.3% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 38%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 8.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 20.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 24.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CPV: listOecdSupplyUse.of(
    row(columns11)([
      0.016085, 0.022852, 0.0041569, 0.0055925, 0.00079773, 0.0039318, 0.0079506, 0.01926,
      0.0013613,
    ]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C D E F G46 G47 G45 H52 H50 H49 H51 H53 I56 I55 J K64 K66 K65 L M N O P Q R S T U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CRI: listOecdSupplyUse.of(
    row(columns12)([
      0.035518, 0.06175, 0.019597, 0.013906, 0.0065623, 0.016222, 0.078001, 0.027117, 0.012172,
      0.058491, 0.0085915,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F41 F42 G H I56 I55 J K64 K66 K65 L68B L68A M71 M69 M74 M70 M75 M72 M73 N79 N81 N80 N78 N77 N82 O P Q R S96 S94 S95 T97 T98 U, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  CUB: listUnAmaBranches.of(
    row(columns5)([
      0.0016474, 0.028505, 0.022132, 0.016842, 0.013605, 0.0029662, 0.0070255, 0.040441, 0.1063,
      0.040409, 0.016161, 0.016828, 0.10191, 0.014449, 0.022103, 0.00268, 0.12178, 0.0013741,
      0.0045226, 0.013098, 0.048498, 0.035786, 0.14097, 0.015128, 0.013324, 0.022672,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.9% of GDP. What the ground earns is 0.8% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 3.7%. The branch is too small for both, so each was cut to 19%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 8.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 26.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 7.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 44.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  CYP: joined(
    listEurostatNama.of({ hotels: 0.023477, food_service: 0.033641 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.028191, prof_other: 0.039113 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 4.7790% of GDP. Law and accounting get 59.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  CZE: joined(
    listEurostatNama.of({ hotels: 0.0045731, food_service: 0.012903 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0093026, prof_other: 0.039234 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.5782% of GDP. Law and accounting get 58.9% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DEU: joined(
    listEurostatNama.of({ hotels: 0.003612, food_service: 0.012407 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.017892, prof_other: 0.045108 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.1086% of GDP. Law and accounting get 57.6% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DJI: listUnAmaBranches.of(
    row(columns5)([
      0.0024217, 0.01818, 0.021566, 0.0063711, 0.0062652, 0.00046212, 0.044567, 0.043507, 0.16958,
      0.14716, 0.018043, 0.011581, 0.041368, 0.044862, 0.011566, 0.00094646, 0.013227, 0.0027914,
      0.011418, 0.047973, 0.1324, 0.0382, 0.012799, 0.0010893, 0.0020656, 0.010275,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.7% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 3.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 5.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 21.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 28.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  DNK: joined(
    listEurostatNama.of({ hotels: 0.002657, food_service: 0.011224 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011332, prof_other: 0.050851 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3719% of GDP. Law and accounting get 47.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  DOM: listUndataAccounts.of(
    row(columns)([
      0.043491, 0.031301, 0.024781, 0.019369, 0.0037043, 0.029846, 0.087938, 0.062786, 0.011037,
      0.030901, 0.052361, 0.038471, 0.0042244, 0.0036925, 0.0081535, 0.015173, 0.030836, 0.0034817,
      0.01347, 0.029204,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support arts_sport personal_household': 'M+N+R+S+T',
          'health social_care': 'Q',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.8%',
          'transport logistics': 'transport and storage as 7.4%',
          'hotels food_service': 'hotels and restaurants as 8.3%',
          'banking insurance': 'finance and insurance as 4.3%',
          'legal_account prof_other admin_support arts_sport personal_household':
            'professional services, support services, other services as 7.0%',
          'health social_care': 'health and social work as 3.4%',
          rest: 'manufacturing as 12.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  DZA: listUnAmaBranches.of(
    row(columns5)([
      0.11401, 0.034244, 0.033659, 0.013316, 0.011726, 0.001891, 0.018652, 0.020123, 0.09616,
      0.056494, 0.020041, 0.0040018, 0.0062615, 0.019213, 0.010786, 0.00077812, 0.02476, 0.00020265,
      0.0011233, 0.010069, 0.11913, 0.048623, 0.022395, 0.00089569, 0.0033894, 0.0075215,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 13.3% of GDP. What the ground earns is 18.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 3.0%. The branch is too small for both, so each was cut to 63%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 25.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ECU: listUndataAccounts.of(
    row(columns)([
      0.051611, 0.034561, 0.025521, 0.018553, 0.0021136, 0.037606, 0.10912, 0.03033, 0.012212,
      0.0012665, 0.011859, 0.042406, 0.00652, 0.0065303, 0.020282, 0.042107, 0.034674, 0.0028665,
      0.0023458, 0.013319,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 14.7%',
          'transport logistics': 'transport and storage as 4.3%',
          'hotels food_service': 'hotels and restaurants as 1.3%',
          'banking insurance': 'finance and insurance as 4.9%',
          'legal_account prof_other admin_support':
            'professional services, support services as 6.9%',
          'health social_care': 'health and social work as 3.8%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 13.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  EGY: listOecdTiva2026.of(
    row(columns6)([
      0.0097537, 0.10349, 0.0042051, 0.014901, 0.031315, 0.0090069, 0.010932, 0.0098101, 0.023082,
      0.0032578,
    ]),
    2022,
  ),
  ESP: joined(
    listEurostatNama.of({ hotels: 0.01544, food_service: 0.044161 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.01272, prof_other: 0.037311 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3651% of GDP. Law and accounting get 53.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  EST: joined(
    listEurostatNama.of({ hotels: 0.0039616, food_service: 0.012566 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011489, prof_other: 0.044359 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.4824% of GDP. Law and accounting get 46.3% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  ETH: listUnAmaBranches.of(
    row(columns5)([
      0.0043847, 0.015283, 0.014252, 0.0092123, 0.0043453, 0.0009678, 0.005348, 0.041338, 0.10479,
      0.020319, 0.0058985, 0.00091375, 0.012588, 0.0062435, 0.021568, 0.00040812, 0.0075145,
      0.0014197, 0.0072884, 0.0096706, 0.013519, 0.022256, 0.0071975, 0.00031671, 0.0010713,
      0.091437,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.0% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.2%. The branch is too small for both, so each was cut to 45%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 16.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 18.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  FIN: joined(
    listEurostatNama.of({ hotels: 0.0024201, food_service: 0.012975 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0097572, prof_other: 0.037305 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.7986% of GDP. Law and accounting get 54.2% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  FJI: listUndataAccounts.of(
    row(columns3)([
      0.041787, 0.023571, 0.013662, 0.0038188, 0.030555, 0.02863, 0.072574, 0.05754, 0.0092396,
      0.041582, 0.0088724, 0.05154, 0.0089609, 0.0079454, 0.0063857, 0.029352, 0.00086162,
      0.0014636, 0.010873,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.1%',
          'transport logistics': 'transport and storage as 6.7%',
          'hotels food_service': 'hotels and restaurants as 5.0%',
          'banking insurance': 'finance and insurance as 6.1%',
          'legal_account prof_other': 'professional services as 1.4%',
          'health social_care': 'health and social work as 3.0%',
          'arts_sport personal_household': 'other services as 1.2%',
          rest: 'manufacturing as 11.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  FRA: joined(
    listEurostatNama.of({ hotels: 0.0052225, food_service: 0.01819 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.020072, prof_other: 0.054867 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.5833% of GDP. Law and accounting get 56.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GAB: listUnAmaBranches.of(
    row(columns5)([
      0.38661, 0.024662, 0.014031, 0.017945, 0.005103, 0.012627, 0.014956, 0.0041314, 0.02936,
      0.057229, 0.022057, 0.0021985, 0.0090928, 0.029417, 0.0033386, 0.0045061, 0.011477, 0.0010968,
      0.0075001, 0.018899, 0.07986, 0.03146, 0.018538, 0.006708, 0.0025486, 0.020996,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 40.2% of GDP. What the ground earns is 14.3% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.5%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 7.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 20.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GBR: joined(
    listOecdSupplyUse.of({ hotels: 0.005005, food_service: 0.020303 }, 2024, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C27 C23 C17 C30 C26 C33 C16 C29 C21 C25 C19 C22 C24 C20 C18 C28 C31_32 C10T12 C13T15 D E36 E37T39 F G46 G47 G45 H53 H49 H52 H51 H50 I J58 J61 J59_60 J62_63 K65 K64 K66 L68B L68A M71 M72 M73 M69_70 M74_75 N77 N78 N79 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S94 S95 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.020067, prof_other: 0.058129 }, 2024, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C27 C23 C17 C30 C26 C33 C16 C29 C21 C25 C19 C22 C24 C20 C18 C28 C31_32 C10T12 C13T15 D E36 E37T39 F G46 G47 G45 H53 H49 H52 H51 H50 I J58 J61 J59_60 J62_63 K65 K64 K66 L68B L68A M71 M72 M73 M69_70 M74_75 N77 N78 N79 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S94 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 4.0365% of GDP. Law and accounting get 49.7% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GEO: joined(
    listOecdSupplyUse.of({ hotels: 0.011417, food_service: 0.021856 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C27 C25 C19 C23 C28 C33 C26 C17 C16 C22 C20 C29 C21 C24 C18 C30 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G45 G46 H50 H52 H49 H51 H53 I J61 J58 J62_63 J59_60 K65 K66 K64 L M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.005414, prof_other: 0.014478 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C27 C25 C19 C23 C28 C33 C26 C17 C16 C22 C20 C29 C21 C24 C18 C30 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G45 G46 H50 H52 H49 H51 H53 I J61 J58 J62_63 J59_60 K65 K66 K64 L M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S95 S96 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 0.61804% of GDP. Law and accounting get 87.6% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GHA: listUndataAccounts.of(
    row(columns)([
      0.034432, 0.035136, 0.0079206, 0.0060984, 0.017479, 0.033708, 0.17174, 0.042793, 0.0097676,
      0.0013226, 0.014018, 0.030663, 0.0034928, 0.00028798, 0.0057234, 0.0042047, 0.014013,
      0.00067583, 0.0006555, 0.004891,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 20.5%',
          'transport logistics': 'transport and storage as 5.3%',
          'hotels food_service': 'hotels and restaurants as 1.5%',
          'banking insurance': 'finance and insurance as 3.4%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.0%',
          'health social_care': 'health and social work as 1.5%',
          'arts_sport personal_household': 'other services as 0.6%',
          rest: 'manufacturing as 10.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  GIN: listUndataAccounts.of(
    row(columns3)([
      0.033053, 0.03921, 0.011583, 0.011392, 0.00084089, 0.017542, 0.068374, 0.021946, 0.0026909,
      0.0012706, 0.0045419, 0.028799, 0.0023488, 0.0018409, 0.0075291, 0.0078604, 0.00066884,
      0.00077105, 0.010497,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.6%',
          'transport logistics': 'transport and storage as 2.5%',
          'hotels food_service': 'hotels and restaurants as 0.6%',
          'banking insurance': 'finance and insurance as 3.1%',
          'legal_account prof_other': 'professional services as 0.9%',
          'health social_care': 'health and social work as 0.9%',
          'arts_sport personal_household': 'other services as 1.1%',
          rest: 'manufacturing as 9.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  GMB: listUndataAccounts.of(
    row(columns3)([
      0.0019754, 0.0035973, 0.0016079, 0.0019409, 0.0027268, 0.042761, 0.29557, 0.016058, 0.0034217,
      0.0030744, 0.017348, 0.026722, 0.00071677, 0.000051216, 0.00084982, 0.0097129, 0.00073908,
      0.0020031, 0.0071222,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 33.8%',
          'transport logistics': 'transport and storage as 1.9%',
          'hotels food_service': 'hotels and restaurants as 2.0%',
          'banking insurance': 'finance and insurance as 2.7%',
          'legal_account prof_other': 'professional services as 0.1%',
          'health social_care': 'health and social work as 1.0%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 1.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  GNB: listUnAmaBranches.of(
    row(columns5)([
      0.0074614, 0.047884, 0.022913, 0.0049209, 0.0043718, 0.037615, 0.007738, 0.014145, 0.12164,
      0.026773, 0.0026526, 0.0014636, 0.010294, 0.0077156, 0.0024023, 0.0050567, 0.044756,
      0.0007256, 0.0012551, 0.0039343, 0.019437, 0.014274, 0.0056619, 0.00021614, 0.0015803,
      0.01183,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.5% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.0%. The branch is too small for both, so each was cut to 78%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 11.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GRC: joined(
    listEurostatNama.of({ hotels: 0.018932, food_service: 0.048847 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0081172, prof_other: 0.029841 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.7723% of GDP. Law and accounting get 45.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  GTM: listUndataAccounts.of(
    row(columns3)([
      0.043692, 0.04857, 0.018554, 0.011868, 0.00926, 0.037018, 0.17274, 0.024112, 0.0069759,
      0.0031168, 0.031128, 0.043976, 0.0021461, 0.0061425, 0.015914, 0.023832, 0.0042353, 0.0023109,
      0.031268,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 21.0%',
          'transport logistics': 'transport and storage as 3.1%',
          'hotels food_service': 'hotels and restaurants as 3.4%',
          'banking insurance': 'finance and insurance as 4.6%',
          'legal_account prof_other': 'professional services as 2.2%',
          'health social_care': 'health and social work as 2.8%',
          'arts_sport personal_household': 'other services as 3.4%',
          rest: 'manufacturing as 13.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  GUM: estimated(
    ofGdp(
      row(INDUSTRIES)([
        0.018373, 0.0044644, 0.018533, 0.017579, 0.028288, 0.028854, 0.020851, 0.029064, 0.065488,
        0.048573, 0.056385, 0.026408, 0.021518, 0.0061288, 0.016402, 0.047894, 0.040813, 0.007856,
        0.12607, 0.010248, 0.032568, 0.036925, 0.057186, 0.049281, 0.04496, 0.014115, 0.011946,
        0.012428,
      ]),
    ),
    method.fillMedian,
    from.ourFill.at(
      words(
        'Median of ',
        {
          'agri construction info_comms real_estate':
            '4 countries with their own figure, Asia and the Pacific,',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
            '28 countries with their own figure,',
          'wholesale retail': '32 countries with their own figure,',
          'transport logistics health social_care': '31 countries with their own figure,',
          'hotels food_service': '8 countries with their own figure,',
          'legal_account prof_other': '5 countries with their own figure,',
          rest: '33 countries with their own figure,',
        },
        ' High income: this kind of business was not told apart in the source tables',
      ),
      2022,
      'The source shows no value added for this kind of business, which cannot be true for a whole economy. Scaled with the other kinds of business so that all of them add up to 0.90 of GDP, the median of the countries with their own figures',
    ),
  ),
  GUY: listUndataAccounts.of(
    row(columns3)([
      0.0090431, 0.0048261, 0.0016359, 0.002756, 0.00072561, 0.0070697, 0.018182, 0.0089622,
      0.0023251, 0.00041912, 0.0012569, 0.01328, 0.0036325, 0.00073999, 0.0021834, 0.0055471,
      0.00023026, 0.00034581, 0.0014518,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 2.5%',
          'transport logistics': 'transport and storage as 1.1%',
          'hotels food_service': 'hotels and restaurants as 0.2%',
          'banking insurance': 'finance and insurance as 1.7%',
          'legal_account prof_other': 'professional services as 0.3%',
          'health social_care': 'health and social work as 0.6%',
          'arts_sport personal_household': 'other services as 0.2%',
          rest: 'manufacturing as 1.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  HKG: listOecdTiva2026.of(
    row(columns6)([
      0.036678, 0.18255, 0.0046369, 0.029525, 0.16599, 0.018376, 0.0028863, 0.01591, 0.031002,
      0.0095438,
    ]),
    2022,
  ),
  HND: listUnAmaBranches.of(
    row(columns5)([
      0.0032757, 0.076219, 0.038509, 0.012757, 0.013192, 0.0079888, 0.041675, 0.039974, 0.12096,
      0.037687, 0.0081395, 0.0018723, 0.018066, 0.016425, 0.038405, 0.001855, 0.01148, 0.007629,
      0.02105, 0.043577, 0.060015, 0.050467, 0.034188, 0.0032736, 0.0048679, 0.064157,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.5% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.4%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 14.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 18.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 34.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  HRV: joined(
    listEurostatNama.of({ hotels: 0.018371, food_service: 0.041465 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.009828, prof_other: 0.035308 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.5927% of GDP. Law and accounting get 61.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  HTI: listUndataAccounts.of(
    row(columns3)([
      0.085627, 0.104, 0.036847, 0.033305, 0.0025388, 0.043607, 0.15604, 0.029377, 0.0036016,
      0.0037696, 0.017073, 0.022685, 0.0015684, 0.0025045, 0.010549, 0.035826, 0.0019303, 0.0023373,
      0.017038,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 20.0%',
          'transport logistics': 'transport and storage as 3.3%',
          'hotels food_service': 'hotels and restaurants as 2.1%',
          'banking insurance': 'finance and insurance as 2.4%',
          'legal_account prof_other': 'professional services as 1.3%',
          'health social_care': 'health and social work as 3.8%',
          'arts_sport personal_household': 'other services as 1.9%',
          rest: 'manufacturing as 26.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  HUN: joined(
    listEurostatNama.of({ hotels: 0.0046032, food_service: 0.016264 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.012683, prof_other: 0.041505 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.4631% of GDP. Law and accounting get 51.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  IDN: listUndataAccounts.of(
    row(columns)([
      0.072534, 0.062885, 0.033621, 0.013042, 0.0085684, 0.029123, 0.10255, 0.039704, 0.021849,
      0.0034467, 0.02338, 0.038917, 0.0022118, 0.00098068, 0.0061229, 0.012699, 0.012399, 0.0001808,
      0.0027186, 0.018644,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.2%',
          'transport logistics': 'transport and storage as 6.2%',
          'hotels food_service': 'hotels and restaurants as 2.7%',
          'banking insurance': 'finance and insurance as 4.1%',
          'legal_account prof_other admin_support':
            'professional services, support services as 2.0%',
          'health social_care': 'health and social work as 1.3%',
          'arts_sport personal_household': 'other services as 2.1%',
          rest: 'manufacturing as 19.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  IND: listOecdSupplyUse.of(
    row(columns9)([
      0.023093, 0.066534, 0.022459, 0.022212, 0.0094727, 0.013429, 0.078547, 0.036428, 0.005584,
      0.00061238, 0.0052656, 0.045899, 0.0038196, 0.014379, 0.016241, 0.013354, 0.0029255,
    ]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  IRL: listUndataAccounts.of(
    row(columns8)([
      0.0016305, 0.066689, 0.061783, 0.15267, 0.032816, 0.025294, 0.011677, 0.018811, 0.028998,
      0.010993, 0.010737, 0.0064537, 0.0092725, 0.037502, 0.0080227, 0.010536, 0.057524, 0.027755,
      0.022456, 0.024197, 0.026653, 0.011197, 0.0057158, 0.003821,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 1.3% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 33.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 9.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 8.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  IRN: listUndataAccounts.of(
    row(columns3)([
      0.033791, 0.056965, 0.055247, 0.040011, 0.025164, 0.033336, 0.10493, 0.082096, 0.0070282,
      0.001467, 0.0070309, 0.020576, 0.0017246, 0.0014669, 0.0073042, 0.023814, 0.0014009, 0.001979,
      0.0065235,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.8%',
          'transport logistics': 'transport and storage as 8.9%',
          'hotels food_service': 'hotels and restaurants as 0.8%',
          'banking insurance': 'finance and insurance as 2.2%',
          'legal_account prof_other': 'professional services as 0.9%',
          'health social_care': 'health and social work as 2.5%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 21.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  IRQ: listUnAmaBranches.of(
    row(columns5)([
      0.35174, 0.0074343, 0.0067512, 0.014632, 0.011322, 0.00043443, 0.0493, 0.015382, 0.05822,
      0.083372, 0.0064804, 0.00042967, 0.0058867, 0.0042536, 0.006497, 0.0014606, 0.01927,
      0.0042207, 0.0088778, 0.027205, 0.12959, 0.048829, 0.022399, 0.00093751, 0.0015299, 0.009497,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 40.1% of GDP. What the ground earns is 37.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 5.2%. The branch is too small for both, so each was cut to 95%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 8.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 28.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ISL: joined(
    listEurostatNama.of({ hotels: 0.011372, food_service: 0.023642 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.010201, prof_other: 0.027764 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.4403% of GDP. Law and accounting get 70.8% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  ISR: listUndataAccounts.of(
    row(columns13)([
      0.0017141, 0.015866, 0.011932, 0.025442, 0.017464, 0.036509, 0.019043, 0.045036, 0.041242,
      0.018444, 0.013442, 0.005441, 0.014475, 0.041425, 0.0079362, 0.0094427, 0.055688, 0.03752,
      0.018518, 0.010249, 0.015821,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.6%',
          'transport logistics': 'transport and storage as 3.2%',
          'hotels food_service': 'hotels and restaurants as 2.0%',
          'banking insurance': 'finance and insurance as 4.9%',
          'legal_account prof_other': 'professional services as 6.5%',
          'health social_care': 'health and social work as 5.6%',
          'arts_sport personal_household': 'other services as 2.6%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 12.8%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ITA: joined(
    listEurostatNama.of({ hotels: 0.0071707, food_service: 0.028255 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.018918, prof_other: 0.045492 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 3.2055% of GDP. Law and accounting get 59.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  JAM: listUndataAccounts.of(
    row(columns3)([
      0.032444, 0.020768, 0.013619, 0.012163, 0.00037811, 0.027988, 0.11373, 0.028835, 0.01254,
      0.032557, 0.029369, 0.052679, 0.01151, 0.0013345, 0.0046546, 0.021421, 0.0030841, 0.008185,
      0.021005,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 14.2%',
          'transport logistics': 'transport and storage as 4.1%',
          'hotels food_service': 'hotels and restaurants as 6.2%',
          'banking insurance': 'finance and insurance as 6.4%',
          'legal_account prof_other': 'professional services as 0.6%',
          'health social_care': 'health and social work as 2.5%',
          'arts_sport personal_household': 'other services as 2.9%',
          rest: 'manufacturing as 7.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  JOR: listOecdTiva2026.of(
    row(columns6)([
      0.0086227, 0.063267, 0.0022868, 0.01101, 0.050146, 0.0057077, 0.0047168, 0.0043396, 0.03098,
      0.0010921,
    ]),
    2022,
  ),
  JPN: listUndataAccounts.of(
    row(columns8)([
      0.00053807, 0.02705, 0.021301, 0.046907, 0.048196, 0.04472, 0.026226, 0.073763, 0.056098,
      0.029336, 0.012847, 0.0053157, 0.01681, 0.03164, 0.012161, 0.010318, 0.033739, 0.047502,
      0.048304, 0.028893, 0.047347, 0.02757, 0.020747, 0.023327,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 2.7% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 18.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 9.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 15.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 4.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 19.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KEN: listOecdTiva2026.of(
    row(columns6)([
      0.0072445, 0.073369, 0.0010305, 0.010625, 0.07181, 0.0051379, 0.0058085, 0.0087562, 0.014348,
      0.0042947,
    ]),
    2022,
  ),
  KGZ: listUndataAccounts.of(
    row(columns3)([
      0.033315, 0.05005, 0.029947, 0.021375, 0.0022914, 0.066268, 0.11225, 0.028429, 0.0029654,
      0.0034184, 0.017628, 0.060228, 0.010687, 0.0025819, 0.011252, 0.01913, 0.0013633, 0.0038567,
      0.010558,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 17.9%',
          'transport logistics': 'transport and storage as 3.1%',
          'hotels food_service': 'hotels and restaurants as 2.1%',
          'banking insurance': 'finance and insurance as 7.1%',
          'legal_account prof_other': 'professional services as 1.4%',
          'health social_care': 'health and social work as 2.0%',
          'arts_sport personal_household': 'other services as 1.4%',
          rest: 'manufacturing as 13.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  KHM: listUnAmaBranches.of(
    row(columns5)([
      0.0023621, 0.031724, 0.19617, 0.017419, 0.02402, 0.011382, 0.031433, 0.03727, 0.083773,
      0.030893, 0.010009, 0.0022891, 0.012234, 0.0047188, 0.026663, 0.00087822, 0.037654, 0.0028763,
      0.0046159, 0.030151, 0.031922, 0.015722, 0.0061685, 0.00030696, 0.0083349, 0.012873,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 3.4% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 28.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 17.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KOR: listUndataAccounts.of(
    row(columns8)([
      0.00079835, 0.022153, 0.033042, 0.053541, 0.059959, 0.097484, 0.02411, 0.047828, 0.032347,
      0.023928, 0.016169, 0.003459, 0.020266, 0.034207, 0.020441, 0.0029877, 0.045119, 0.030151,
      0.047353, 0.044277, 0.04386, 0.025623, 0.010783, 0.015871,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 2.5% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 16.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 14.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  KWT: listUnAmaBranches.of(
    row(columns5)([
      0.39442, 0.0129, 0.01029, 0.017229, 0.017982, 0.012084, 0.0090033, 0.020213, 0.021052,
      0.018801, 0.014961, 0.0017088, 0.0028953, 0.026107, 0.011442, 0.0019908, 0.058453, 0.0036879,
      0.022591, 0.017751, 0.16359, 0.0057383, 0.0038503, 0.00127, 0.0063002, 0.089813,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 40.3% of GDP. What the ground earns is 38.1% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 0.9%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 4.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 38.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LAO: listUndataAccounts.of(
    row(columns)([
      0.043155, 0.038943, 0.021361, 0.0047602, 0.00093235, 0.010033, 0.11158, 0.0076322, 0.010571,
      0.013512, 0.0041041, 0.018192, 0.00087115, 0.0003164, 0.011737, 0.0024063, 0.0011136,
      0.0034728, 0.0031507, 0.015511,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.2%',
          'transport logistics': 'transport and storage as 1.8%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 1.9%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.4%',
          'health social_care': 'health and social work as 0.5%',
          'arts_sport personal_household': 'other services as 1.9%',
          rest: 'manufacturing as 10.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LBN: listUndataAccounts.of(
    row(columns3)([
      0.041241, 0.030948, 0.021694, 0.023427, 0.0036738, 0.033162, 0.11817, 0.02721, 0.0042133,
      0.0051129, 0.014495, 0.073369, 0.017724, 0.0066259, 0.036103, 0.017806, 0.0015097, 0.0073441,
      0.05649,
    ]),
    2020,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 15.1%',
          'transport logistics': 'transport and storage as 3.1%',
          'hotels food_service': 'hotels and restaurants as 2.0%',
          'banking insurance': 'finance and insurance as 9.1%',
          'legal_account prof_other': 'professional services as 4.3%',
          'health social_care': 'health and social work as 1.9%',
          'arts_sport personal_household': 'other services as 6.4%',
          rest: 'manufacturing as 12.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LBR: listUndataAccounts.of(
    row(columns3)([
      0.017723, 0.017044, 0.0070695, 0.0051965, 0.00035518, 0.058794, 0.20765, 0.0091137, 0.0014495,
      0.003529, 0.024813, 0.027582, 0.00055182, 0.00068645, 0.0047233, 0.0098649, 0.0004394,
      0.00088581, 0.0080162,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 26.6%',
          'transport logistics': 'transport and storage as 1.1%',
          'hotels food_service': 'hotels and restaurants as 2.8%',
          'banking insurance': 'finance and insurance as 2.8%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 1.0%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 4.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LBY: listUnAmaBranches.of(
    row(columns5)([
      0.37479, 0.0095684, 0.009405, 0.003721, 0.0032767, 0.00052837, 0.0066804, 0.010882, 0.052,
      0.017359, 0.0061579, 0.0026318, 0.0041178, 0.012775, 0.020802, 0.0015005, 0.049467, 0.0036835,
      0.02041, 0.021637, 0.16593, 0.072395, 0.041897, 0.001676, 0.0050764, 0.014213,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 38.1% of GDP. What the ground earns is 35.6% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.7%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 41.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LCA: listUndataAccounts.of(
    row(columns3)([
      0.012128, 0.0094158, 0.0071656, 0.0057885, 0.0012619, 0.034763, 0.091381, 0.035281, 0.014111,
      0.029587, 0.17918, 0.051127, 0.0061996, 0.001862, 0.0061281, 0.021737, 0.0023325, 0.0080608,
      0.020895,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.6%',
          'transport logistics': 'transport and storage as 4.9%',
          'hotels food_service': 'hotels and restaurants as 20.9%',
          'banking insurance': 'finance and insurance as 5.7%',
          'legal_account prof_other': 'professional services as 0.8%',
          'health social_care': 'health and social work as 2.4%',
          'arts_sport personal_household': 'other services as 2.9%',
          rest: 'manufacturing as 3.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LKA: listUndataAccounts.of(
    row(columns3)([
      0.050089, 0.077628, 0.029441, 0.01047, 0.0035304, 0.044025, 0.079933, 0.093821, 0.018893,
      0.011004, 0.013647, 0.05882, 0.0074294, 0.0018673, 0.010793, 0.018899, 0.00071698, 0.010551,
      0.05348,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.4%',
          'transport logistics': 'transport and storage as 11.3%',
          'hotels food_service': 'hotels and restaurants as 2.5%',
          'banking insurance': 'finance and insurance as 6.6%',
          'legal_account prof_other': 'professional services as 1.3%',
          'health social_care': 'health and social work as 2.0%',
          'arts_sport personal_household': 'other services as 6.4%',
          rest: 'manufacturing as 17.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LSO: listUndataAccounts.of(
    row(columns3)([
      0.033937, 0.066852, 0.013695, 0.004763, 0.0014331, 0.0053119, 0.073609, 0.015708, 0.0011453,
      0.0011498, 0.002767, 0.11823, 0.02166, 0.0018772, 0.0035495, 0.011318, 0.0014862, 0.00019627,
      0.0083713,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 7.9%',
          'transport logistics': 'transport and storage as 1.7%',
          'hotels food_service': 'hotels and restaurants as 0.4%',
          'banking insurance': 'finance and insurance as 14.0%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 1.3%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 12.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  LTU: listOecdSupplyUse.of(
    {
      mfg_food: 0.024822,
      mfg_light: 0.061683,
      mfg_process: 0.01568,
      mfg_metal: 0.032261,
      mfg_elec_veh: 0.015827,
    },
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A01 A02 B C D E F43 F42 F41 G45 G46 G47 H52 H53 H50 H51 H49 I56 I55 J61 J58 J63 J62 J60 J59 K65 K66 K64 L68B L68A M73 M71 M72 M70 M69 M75 M74 N79 N78 N77 N81 N80 N82 O P Q86 Q88 Q87 R93 R92 R91 R90 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  LUX: listUndataAccounts.of(
    row(columns8)([
      0.0016445, 0.0064374, 0.0057314, 0.0090292, 0.0096794, 0.0063537, 0.0070238, 0.037845,
      0.043336, 0.020205, 0.014984, 0.0038622, 0.01121, 0.21283, 0.036401, 0.015966, 0.055511,
      0.055911, 0.064559, 0.054178, 0.048933, 0.011035, 0.0080784, 0.009057,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2025',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 0.9% of GDP; inside it split by what the ground earns, 0.1% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 3.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 24.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 12.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 17.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 1.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LVA: joined(
    listEurostatNama.of({ hotels: 0.0026547, food_service: 0.014636 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.010578, prof_other: 0.031947 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 1.8048% of GDP. Law and accounting get 58.6% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  MAC: listUnAmaBranches.of(
    row(columns5)([
      0.00028584, 0.0015868, 0.00090069, 0.0014167, 0.0015404, 0.0010224, 0.0076752, 0.028677,
      0.049004, 0.0057074, 0.0057534, 0.012694, 0.043907, 0.015456, 0.045455, 0.0036684, 0.085683,
      0.0097645, 0.14747, 0.0331, 0.062663, 0.051383, 0.045822, 0.0079853, 0.013403, 0.014272,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.8% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.7%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 13.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 2.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 52.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MAR: listOecdTiva2026.of(
    row(columns6)([
      0.0067488, 0.076616, 0.0030611, 0.020132, 0.039906, 0.0044777, 0.01202, 0.017945, 0.028309,
      0.0042552,
    ]),
    2022,
  ),
  MDA: listUndataAccounts.of(
    row(columns3)([
      0.018131, 0.015194, 0.015135, 0.015436, 0.010194, 0.045447, 0.10701, 0.029259, 0.012723,
      0.0055016, 0.011538, 0.028332, 0.0037787, 0.0034518, 0.014955, 0.054383, 0.0054296, 0.011126,
      0.013131,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 15.2%',
          'transport logistics': 'transport and storage as 4.2%',
          'hotels food_service': 'hotels and restaurants as 1.7%',
          'banking insurance': 'finance and insurance as 3.2%',
          'legal_account prof_other': 'professional services as 1.8%',
          'health social_care': 'health and social work as 6.0%',
          'arts_sport personal_household': 'other services as 2.4%',
          rest: 'manufacturing as 7.4%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MDG: listUnAmaBranches.of(
    row(columns5)([
      0.01, 0.0292, 0.068456, 0.014063, 0.0095574, 0.00093025, 0.034159, 0.019361, 0.072903,
      0.056403, 0.03118, 0.0013657, 0.013279, 0.012937, 0.012769, 0.027376, 0.017614, 0.00086461,
      0.0081763, 0.019282, 0.029297, 0.0652, 0.016137, 0.001338, 0.0017543, 0.056967,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.4% of GDP. What the ground earns is 0.1% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 10.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MDV: listUndataAccounts.of(
    row(columns13)([
      0.00092776, 0.013307, 0.00332, 0.0011149, 0.0021298, 0.00093423, 0.015683, 0.051815, 0.036204,
      0.019549, 0.033321, 0.079061, 0.12395, 0.061719, 0.0068305, 0.00040224, 0.0092659, 0.028433,
      0.0058885, 0.0081381, 0.016432,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.8%',
          'transport logistics': 'transport and storage as 5.3%',
          'hotels food_service': 'hotels and restaurants as 20.3%',
          'banking insurance': 'finance and insurance as 6.9%',
          'legal_account prof_other': 'professional services as 1.0%',
          'health social_care': 'health and social work as 3.4%',
          'arts_sport personal_household': 'other services as 2.5%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 3.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MEX: listUndataAccounts.of(
    row(columns8)([
      0.027718, 0.038436, 0.033591, 0.040218, 0.031523, 0.058804, 0.015534, 0.062892, 0.13176,
      0.044853, 0.011394, 0.0074335, 0.031705, 0.041299, 0.0033958, 0.00080219, 0.023123, 0.012295,
      0.03736, 0.031126, 0.025558, 0.00090925, 0.0034413, 0.018132,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'mining utilities': 'B+D+E',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2024',
      ),
      note: words('The country reports ', {
        'mining utilities':
          'mining, electricity, gas, water and waste as 4.3% of GDP; inside it split by what the ground earns, 2.3% of GDP.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'manufacturing as 20.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'banking insurance':
          'finance and insurance as 4.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'legal_account prof_other admin_support':
          'professional services, support services as 3.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'public_admin education health social_care':
          'the state and defence, education, health and social work as 9.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'arts_sport personal_household':
          'other services as 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'trade, transport and storage, hotels and restaurants as 29.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MKD: joined(
    listOecdSupplyUse.of({ hotels: 0.0036859, food_service: 0.014076 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C19 C22 C24 C30 C25 C29 C20 C17 C26 C28 C33 C21 C16 C23 C27 C18 C31_32 C10T12 C13T15 D E36 E37T39 F G45 G47 G46 H50 H49 H51 H53 H52 I J61 J58 J59_60 J62_63 K66 K64 K65 L68A L68B M71 M72 M73 M69_70 M74_75 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0092345, prof_other: 0.017976 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C19 C22 C24 C30 C25 C29 C20 C17 C26 C28 C33 C21 C16 C23 C27 C18 C31_32 C10T12 C13T15 D E36 E37T39 F G45 G47 G46 H50 H49 H51 H53 H52 I J61 J58 J59_60 J62_63 K66 K64 K65 L68A L68B M71 M72 M73 M69_70 M74_75 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 1.2359% of GDP. Law and accounting get 74.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  MLI: listUndataAccounts.of(
    row(columns)([
      0.015517, 0.022387, 0.0090339, 0.007563, 0.0020531, 0.030576, 0.068815, 0.0074941, 0.00020908,
      0.00060584, 0.00010105, 0.016189, 0.00094566, 0.001687, 0.0030906, 0.014376, 0.011219,
      0.00017218, 0.00097165, 0.011188,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.9%',
          'transport logistics': 'transport and storage as 0.8%',
          'hotels food_service': 'hotels and restaurants as 0.1%',
          'banking insurance': 'finance and insurance as 1.7%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.9%',
          'health social_care': 'health and social work as 1.1%',
          'arts_sport personal_household': 'other services as 1.2%',
          rest: 'manufacturing as 5.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MLT: listUndataAccounts.of(
    row(columns3)([
      0.010463, 0.0081108, 0.012907, 0.010583, 0.010342, 0.042115, 0.02992, 0.026083, 0.021178,
      0.027214, 0.019457, 0.068395, 0.0083766, 0.026566, 0.065922, 0.03386, 0.016083, 0.05458,
      0.018823,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 7.2%',
          'transport logistics': 'transport and storage as 4.7%',
          'hotels food_service': 'hotels and restaurants as 4.7%',
          'banking insurance': 'finance and insurance as 7.7%',
          'legal_account prof_other': 'professional services as 9.2%',
          'health social_care': 'health and social work as 5.0%',
          'arts_sport personal_household': 'other services as 7.3%',
          rest: 'manufacturing as 5.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MMR: listUnAmaBranches.of(
    row(columns5)([
      0.054375, 0.039526, 0.11066, 0.076489, 0.029329, 0.0010485, 0.0051263, 0.048586, 0.14981,
      0.1051, 0.0099528, 0.0030349, 0.007987, 0.0063359, 0.0093809, 0.0052303, 0.0034702, 0.000207,
      0.00043011, 0.0068899, 0.0056846, 0.012765, 0.0030947, 0.0077861, 0.00055749, 0.010387,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 6.0% of GDP. What the ground earns is 4.4% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.5%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 20.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 12.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 6.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MNE: listUndataAccounts.of(
    row(columns8)([
      0.006635, 0.0076643, 0.0064229, 0.0063985, 0.0065251, 0.0043093, 0.0368, 0.045067, 0.10612,
      0.043849, 0.019067, 0.014546, 0.030506, 0.036282, 0.0048401, 0.0071684, 0.031063, 0.016635,
      0.065985, 0.032667, 0.030951, 0.0030904, 0.023272, 0.019687,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail transport logistics hotels food_service': 'G+H+I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail transport logistics hotels food_service':
            'trade, transport and storage, hotels and restaurants as 25.9%',
          'banking insurance': 'finance and insurance as 4.1%',
          'legal_account prof_other admin_support':
            'professional services, support services as 5.5%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 13.3%',
          'arts_sport personal_household': 'other services as 4.3%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 7.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MNG: listUndataAccounts.of(
    row(columns3)([
      0.022317, 0.018923, 0.012297, 0.0046465, 0.00056948, 0.036274, 0.063454, 0.044941, 0.0026069,
      0.0037712, 0.008158, 0.055127, 0.0024079, 0.0014487, 0.013998, 0.023483, 0.00055128,
      0.0032933, 0.0064245,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.0%',
          'transport logistics': 'transport and storage as 4.8%',
          'hotels food_service': 'hotels and restaurants as 1.2%',
          'banking insurance': 'finance and insurance as 5.8%',
          'legal_account prof_other': 'professional services as 1.5%',
          'health social_care': 'health and social work as 2.4%',
          'arts_sport personal_household': 'other services as 1.0%',
          rest: 'manufacturing as 5.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MOZ: listUndataAccounts.of(
    row(columns3)([
      0.011546, 0.011511, 0.005416, 0.0049817, 0.028895, 0.0018154, 0.06928, 0.051328, 0.0084567,
      0.0035468, 0.0039336, 0.054677, 0.0027675, 0.001068, 0.004061, 0.023785, 0.0010729,
      0.00029497, 0.0056752,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 7.1%',
          'transport logistics': 'transport and storage as 6.0%',
          'hotels food_service': 'hotels and restaurants as 0.7%',
          'banking insurance': 'finance and insurance as 5.7%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 2.5%',
          'arts_sport personal_household': 'other services as 0.6%',
          rest: 'manufacturing as 6.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MRT: listUndataAccounts.of(
    row(columns3)([
      0.021345, 0.015316, 0.00081562, 0.0083942, 0.017504, 0.045024, 0.075022, 0.036548, 0.0072657,
      0.0013858, 0.0041343, 0.023044, 0.012575, 0.00024093, 0.010142, 0.0127, 0.0015213, 0.00023958,
      0.0155,
    ]),
    2018,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.0%',
          'transport logistics': 'transport and storage as 4.4%',
          'hotels food_service': 'hotels and restaurants as 0.6%',
          'banking insurance': 'finance and insurance as 3.6%',
          'legal_account prof_other': 'professional services as 1.0%',
          'health social_care': 'health and social work as 1.4%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 6.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MUS: listUndataAccounts.of(
    row(columns3)([
      0.034874, 0.03928, 0.015568, 0.018478, 0.0041648, 0.038313, 0.058759, 0.032592, 0.014926,
      0.050356, 0.015145, 0.083698, 0.023255, 0.0076601, 0.043006, 0.03823, 0.0034777, 0.0083493,
      0.027169,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.7%',
          'transport logistics': 'transport and storage as 4.8%',
          'hotels food_service': 'hotels and restaurants as 6.6%',
          'banking insurance': 'finance and insurance as 10.7%',
          'legal_account prof_other': 'professional services as 5.1%',
          'health social_care': 'health and social work as 4.2%',
          'arts_sport personal_household': 'other services as 3.6%',
          rest: 'manufacturing as 11.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MWI: listUndataAccounts.of(
    row(columns3)([
      0.041082, 0.039505, 0.01639, 0.012044, 0.00082726, 0.020331, 0.071803, 0.033163, 0.0052741,
      0.0012409, 0.0087257, 0.056135, 0.0011213, 0.00027976, 0.0019247, 0.049015, 0.002184,
      0.00091623, 0.015336,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.2%',
          'transport logistics': 'transport and storage as 3.8%',
          'hotels food_service': 'hotels and restaurants as 1.0%',
          'banking insurance': 'finance and insurance as 5.7%',
          'legal_account prof_other': 'professional services as 0.2%',
          'health social_care': 'health and social work as 5.1%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 11.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MYS: listOecdTiva2026.of(
    row(columns6)([
      0.031737, 0.18264, 0.0053876, 0.022414, 0.055644, 0.0063955, 0.0059686, 0.01138, 0.0095119,
      0.00076738,
    ]),
    2022,
  ),
  NAM: listUndataAccounts.of(
    row(columns3)([
      0.037601, 0.023016, 0.012382, 0.023631, 0.003534, 0.043505, 0.073529, 0.018417, 0.013258,
      0.0041526, 0.01206, 0.075938, 0.0085772, 0.0011608, 0.0030393, 0.032711, 0.0032093, 0.0013695,
      0.019372,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.7%',
          'transport logistics': 'transport and storage as 3.2%',
          'hotels food_service': 'hotels and restaurants as 1.6%',
          'banking insurance': 'finance and insurance as 8.5%',
          'legal_account prof_other': 'professional services as 0.4%',
          'health social_care': 'health and social work as 3.6%',
          'arts_sport personal_household': 'other services as 2.1%',
          rest: 'manufacturing as 10.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  NCL: listUnAmaBranches.of(
    row(columns5)([
      0.014099, 0.02318, 0.013158, 0.020692, 0.022503, 0.014938, 0.0049129, 0.033448, 0.057154,
      0.021472, 0.021645, 0.0030917, 0.010694, 0.028792, 0.047566, 0.0038396, 0.12132, 0.0020301,
      0.030661, 0.084932, 0.091352, 0.044148, 0.046464, 0.0080975, 0.0087968, 0.022014,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.9% of GDP. What the ground earns is 7.3% of GDP (World Bank, mean of 2011 to 2021); utilities of this size would usually add 2.5%. The branch is too small for both, so each was cut to 19%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 9.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 10.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 7.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 51.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  NER: listUndataAccounts.of(
    row(columns3)([
      0.029138, 0.016886, 0.0044945, 0.0034907, 0.016924, 0.058957, 0.060812, 0.019602, 0.004626,
      0.0032291, 0.0023573, 0.0017015, 0.0078745, 0.001473, 0.0036947, 0.0025847, 0.0098707,
      0.00028534, 0.022752,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.0%',
          'transport logistics': 'transport and storage as 2.4%',
          'hotels food_service': 'hotels and restaurants as 0.6%',
          'banking insurance': 'finance and insurance as 1.0%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 1.2%',
          'arts_sport personal_household': 'other services as 2.3%',
          rest: 'manufacturing as 7.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  NGA: listUndataAccounts.of(
    row(columns3)([
      0.038613, 0.013175, 0.02937, 0.0010112, 0.0044042, 0.037134, 0.1452, 0.0097276, 0.00041414,
      0.0001988, 0.0067916, 0.015868, 0.011674, 0.0055141, 0.023703, 0.014673, 0.00048093, 0.001857,
      0.018088,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 18.2%',
          'transport logistics': 'transport and storage as 1.0%',
          'hotels food_service': 'hotels and restaurants as 0.7%',
          'banking insurance': 'finance and insurance as 2.8%',
          'legal_account prof_other': 'professional services as 2.9%',
          'health social_care': 'health and social work as 1.5%',
          'arts_sport personal_household': 'other services as 2.0%',
          rest: 'manufacturing as 8.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  NIC: listUnAmaBranches.of(
    row(columns5)([
      0.01, 0.044087, 0.053544, 0.018973, 0.017146, 0.0013056, 0.075055, 0.03029, 0.10839, 0.030218,
      0.0037048, 0.0038253, 0.017326, 0.01475, 0.022342, 0.0015443, 0.023009, 0.0066722, 0.028102,
      0.024833, 0.045453, 0.035705, 0.022017, 0.0011864, 0.0051195, 0.043793,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 8.5% of GDP. What the ground earns is 0.9% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.1%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 13.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 16.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 26.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  NLD: joined(
    listEurostatNama.of({ hotels: 0.0035862, food_service: 0.014132 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.018685, prof_other: 0.063349 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 5.3824% of GDP. Law and accounting get 34.7% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  NOR: joined(
    listOecdSupplyUse.of(
      row(columns14)([0.014224, 0.0053902, 0.0053758, 0.022204, 0.0092149, 0.0029316, 0.0091439]),
      2023,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.007716, prof_other: 0.031958 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E36 E37T39 F G45 G47 G46 H51 H49 H50 H53 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68A L68B M72 M73 M71 M74_75 M69_70 N79 N77 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 1.3754% of GDP. Law and accounting get 56.1% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  NPL: listUndataAccounts.of(
    row(columns3)([
      0.0099475, 0.01657, 0.0084567, 0.0073703, 0.0015062, 0.041748, 0.086454, 0.046169, 0.017294,
      0.008235, 0.013468, 0.055027, 0.0035356, 0.002002, 0.0065263, 0.016098, 0.00070793, 0.0011273,
      0.0051544,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.8%',
          'transport logistics': 'transport and storage as 6.3%',
          'hotels food_service': 'hotels and restaurants as 2.2%',
          'banking insurance': 'finance and insurance as 5.9%',
          'legal_account prof_other': 'professional services as 0.9%',
          'health social_care': 'health and social work as 1.7%',
          'arts_sport personal_household': 'other services as 0.6%',
          rest: 'manufacturing as 4.4%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  NZL: listOecdSupplyUse.of(
    row(columns4)([0.024764, 0.020317, 0.014692, 0.024409, 0.01433, 0.009298, 0.051254]),
    2019,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C D E F42 F43 F41 G45 G46 G47 H50 H49 H52 H51 H53 I56 I55 J61 J58 J62 J59 J63 J60 K65 K66 K64 L68B L68A M N79 N78 N77 N80T82 O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  OMN: listUnAmaBranches.of(
    row(columns5)([
      0.35302, 0.01781, 0.014206, 0.023788, 0.024827, 0.016685, 0.011574, 0.036303, 0.037808,
      0.025883, 0.020597, 0.0067751, 0.011479, 0.0087876, 0.02374, 0.0041317, 0.099176, 0.0041829,
      0.025623, 0.059865, 0.00066949, 0.010903, 0.005563, 0.0018349, 0.0017824, 0.06258,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 36.5% of GDP. What the ground earns is 24.4% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.2%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 9.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 9.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 30.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PAK: listUndataAccounts.of(
    row(columns3)([
      0.026168, 0.048404, 0.027149, 0.014643, 0.013699, 0.041063, 0.13384, 0.080751, 0.0062726,
      0.0025287, 0.012908, 0.01721, 0.0013525, 0.011467, 0.049258, 0.014952, 0.00055692, 0.00086065,
      0.013603,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 17.5%',
          'transport logistics': 'transport and storage as 8.7%',
          'hotels food_service': 'hotels and restaurants as 1.5%',
          'banking insurance': 'finance and insurance as 1.9%',
          'legal_account prof_other': 'professional services as 6.1%',
          'health social_care': 'health and social work as 1.6%',
          'arts_sport personal_household': 'other services as 1.4%',
          rest: 'manufacturing as 13.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  PAN: listUndataAccounts.of(
    row(columns3)([
      0.015409, 0.010791, 0.0042944, 0.006067, 0.011404, 0.073078, 0.12934, 0.089378, 0.05093,
      0.0061047, 0.013034, 0.051602, 0.0051144, 0.0078636, 0.022503, 0.027823, 0.0047163, 0.0025209,
      0.012984,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 20.2%',
          'transport logistics': 'transport and storage as 14.0%',
          'hotels food_service': 'hotels and restaurants as 1.9%',
          'banking insurance': 'finance and insurance as 5.7%',
          'legal_account prof_other': 'professional services as 3.0%',
          'health social_care': 'health and social work as 3.3%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 4.8%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  PER: listOecdTiva2026.of(
    row(columns6)([
      0.017721, 0.085952, 0.0018829, 0.035092, 0.036632, 0.0066835, 0.010689, 0.019482, 0.030067,
      0.0027294,
    ]),
    2022,
  ),
  PHL: listOecdTiva2026.of(
    row(columns6)([
      0.0098254, 0.15997, 0.0020799, 0.014845, 0.081635, 0.011385, 0.0065075, 0.0078853, 0.015797,
      0.0012743,
    ]),
    2022,
  ),
  PNG: listUndataAccounts.of(
    row(columns3)([
      0.0018336, 0.0005417, 0.0083192, 0.00069407, 0.0058541, 0.004527, 0.088275, 0.018957,
      0.0033713, 0.015033, 0.0030983, 0.01637, 0.009775, 0.0041723, 0.0039773, 0.011098, 0.0079912,
      0.0010208, 0.0053145,
    ]),
    2018,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.3%',
          'transport logistics': 'transport and storage as 2.2%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 2.6%',
          'legal_account prof_other': 'professional services as 0.8%',
          'health social_care': 'health and social work as 1.9%',
          'arts_sport personal_household': 'other services as 0.6%',
          rest: 'manufacturing as 1.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  POL: joined(
    listOecdSupplyUse.of(
      { transport: 0.039137, logistics: 0.018997, hotels: 0.0037415, food_service: 0.010567 },
      2022,
      {
        at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C28 C26 C33 C23 C24 C19 C18 C30 C25 C17 C21 C22 C29 C27 C20 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H I J58 J61 J62_63 J59_60 K65 K66 K64 L68B L68A M73 M72 M71 M74_75 M69_70 N77 N79 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
      },
    ),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.013361, prof_other: 0.033314 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A03 A02 B C28 C26 C33 C23 C24 C19 C18 C30 C25 C17 C21 C22 C29 C27 C20 C16 C31_32 C13T15 C10T12 D E36 E37T39 F G47 G45 G46 H I J58 J61 J62_63 J59_60 K65 K66 K64 L68B L68A M73 M72 M71 M74_75 M69_70 N77 N79 N78 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.3705% of GDP. Law and accounting get 56.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  PRI: listUnAmaBranches.of(
    row(columns5)([
      0.00058571, 0.177, 0.10162, 0.090147, 0.061637, 0.010784, 0.021103, 0.028391, 0.06295,
      0.016561, 0.010301, 0.0091138, 0.019459, 0.014681, 0.049635, 0.010236, 0.046257, 0.0053812,
      0.015878, 0.021275, 0.074767, 0.041215, 0.051712, 0.0087655, 0.0095189, 0.018234,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.2% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.9%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 44.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 12.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 35.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PRT: joined(
    listEurostatNama.of({ hotels: 0.015203, food_service: 0.039532 }, 2024),
    listEurostatNamaLawFirms.of({ legal_account: 0.0091944, prof_other: 0.036321 }, 2024, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.3601% of GDP. Law and accounting get 39.0% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  PRY: listUndataAccounts.of(
    row(columns8)([
      0.010594, 0.079437, 0.061676, 0.046936, 0.037915, 0.0082663, 0.010606, 0.032145, 0.084501,
      0.028499, 0.011398, 0.0038437, 0.023279, 0.049673, 0.0060251, 0.002673, 0.0087969, 0.012652,
      0.039824, 0.026607, 0.018705, 0.0020074, 0.010196, 0.041908,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.7%',
          'transport logistics': 'transport and storage as 4.0%',
          'hotels food_service': 'hotels and restaurants as 2.7%',
          'banking insurance': 'finance and insurance as 5.6%',
          'legal_account prof_other admin_support':
            'professional services, support services as 2.4%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 8.7%',
          'arts_sport personal_household': 'other services as 5.2%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 25.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  PSE: listUndataAccounts.of(
    row(columns3)([
      0.030451, 0.023618, 0.037971, 0.020722, 0.00041828, 0.063128, 0.11473, 0.0066321, 0.00067266,
      0.0012995, 0.0064861, 0.042376, 0.0093758, 0.0016422, 0.0049883, 0.074173, 0.0057304,
      0.0033599, 0.015189,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 17.8%',
          'transport logistics': 'transport and storage as 0.7%',
          'hotels food_service': 'hotels and restaurants as 0.8%',
          'banking insurance': 'finance and insurance as 5.2%',
          'legal_account prof_other': 'professional services as 0.7%',
          'health social_care': 'health and social work as 8.0%',
          'arts_sport personal_household': 'other services as 1.9%',
          rest: 'manufacturing as 11.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  PYF: listUnAmaBranches.of(
    row(columns5)([
      0.0025496, 0.011876, 0.0067412, 0.010601, 0.011529, 0.007654, 0.021858, 0.03658, 0.062506,
      0.039029, 0.039343, 0.0093967, 0.032502, 0.027553, 0.048879, 0.0039458, 0.11776, 0.0026871,
      0.040579, 0.045268, 0.18962, 0.0041536, 0.032295, 0.005628, 0.0040772, 0.019412,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.4% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 84%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 51.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  QAT: listUndataAccounts.of(
    row(columns)([
      0.014774, 0.011786, 0.019734, 0.020596, 0.013842, 0.036198, 0.0377, 0.027034, 0.021513,
      0.0034706, 0.0058807, 0.087047, 0.01515, 0.00075541, 0.0046271, 0.024879, 0.013862, 0.0045723,
      0.0016014, 0.013972,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 7.4%',
          'transport logistics': 'transport and storage as 4.9%',
          'hotels food_service': 'hotels and restaurants as 0.9%',
          'banking insurance': 'finance and insurance as 10.2%',
          'legal_account prof_other admin_support':
            'professional services, support services as 3.0%',
          'health social_care': 'health and social work as 1.8%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 8.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ROU: joined(
    listEurostatNama.of({ hotels: 0.0029059, food_service: 0.011231 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0062541, prof_other: 0.043798 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.1267% of GDP. Law and accounting get 29.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  RUS: joined(
    listUnAmaBranches.of({ mining: 0.076103, utilities: 0.034827 }, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 C-E less D, over GDP, 2024',
      note: 'Mining and utilities together are 11.1% of GDP. What the ground earns is 12.4% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 5.7%. The branch is too small for both, so each was cut to 61%.',
    }),
    estimated(
      ofGdp(
        row(columns2)([
          0.022963, 0.025641, 0.022249, 0.037472, 0.024232, 0.02736, 0.073638, 0.038113, 0.02408,
          0.0050326, 0.014304, 0.03519, 0.0085003, 0.010792, 0.025772, 0.02222, 0.039001, 0.055508,
          0.027353, 0.019073, 0.0071789, 0.010439,
        ]),
      ),
      method.sectorSplit,
      from.oecdNamain10.at(
        words(
          'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
          {
            'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C,',
            'banking insurance': 'K,',
            'legal_account prof_other admin_support': 'M_N,',
            'public_admin education health social_care': 'OTQ,',
            'arts_sport personal_household': 'RTU,',
            rest: 'GTI,',
          },
          ' current prices, divided by GDP',
        ),
        2020,
        'Group value added is measured; the split between the kinds of business inside the group follows employment',
      ),
    ),
  ),
  RWA: listUndataAccounts.of(
    row(columns3)([
      0.016916, 0.020102, 0.01193, 0.0043184, 0.0299, 0.034463, 0.068372, 0.055909, 0.030207,
      0.0060046, 0.032307, 0.024439, 0.00048935, 0.0022515, 0.029476, 0.011249, 0.0018776,
      0.0013983, 0.030756,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.3%',
          'transport logistics': 'transport and storage as 8.6%',
          'hotels food_service': 'hotels and restaurants as 3.8%',
          'banking insurance': 'finance and insurance as 2.5%',
          'legal_account prof_other': 'professional services as 3.2%',
          'health social_care': 'health and social work as 1.3%',
          'arts_sport personal_household': 'other services as 3.2%',
          rest: 'manufacturing as 8.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SAU: joined(
    listUnAmaBranches.of({ mining: 0.20068, utilities: 0.013873 }, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 C-E less D, over GDP, 2024',
      note: 'Mining and utilities together are 21.5% of GDP. What the ground earns is 22.8% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.6%. The branch is too small for both, so each was cut to 88%.',
    }),
    estimated(
      ofGdp(
        row(columns2)([
          0.030402, 0.035051, 0.026987, 0.04303, 0.025574, 0.022162, 0.067226, 0.014113, 0.0089353,
          0.0083232, 0.025963, 0.033392, 0.0079701, 0.0032116, 0.0071807, 0.013996, 0.075302,
          0.044846, 0.020509, 0.01195, 0.00033676, 0.019755,
        ]),
      ),
      method.sectorSplit,
      from.oecdNamain10.at(
        words(
          'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ',
          {
            'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C,',
            'banking insurance': 'K,',
            'legal_account prof_other admin_support': 'M_N,',
            'public_admin education health social_care': 'OTQ,',
            'arts_sport personal_household': 'RTU,',
            rest: 'GTI,',
          },
          ' current prices, divided by GDP',
        ),
        2024,
        'Group value added is measured; the split between the kinds of business inside the group follows employment',
      ),
    ),
  ),
  SDN: listUnAmaBranches.of(
    row(columns5)([
      0.061904, 0.045511, 0.043766, 0.018156, 0.013344, 0.00091333, 0.019922, 0.024157, 0.085313,
      0.093806, 0.014919, 0.0018852, 0.013258, 0.0089528, 0.01261, 0.0002519, 0.063403, 0.0041876,
      0.02881, 0.011807, 0.062137, 0.036175, 0.015491, 0.00069045, 0.00058825, 0.07038,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 8.2% of GDP. What the ground earns is 7.2% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 86%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 12.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 12.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 11.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 30.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SEN: listOecdSupplyUse.of(
    row(columns4)([0.034979, 0.081931, 0.0098932, 0.01764, 0.00074596, 0.0095211, 0.027834]),
    2023,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B C D E36 E37T39 F43 F42 F41 G46 G47 G45 H50 H53 H51 H52 H49 I55 I56 J59 J58 J60 J61 J63 J62 K65 K66 K64 L M N O P Q86 Q87_88 R S T, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  SGP: listOecdTiva2026.of(
    row(columns6)([
      0.13843, 0.065641, 0.0014785, 0.010362, 0.099584, 0.015361, 0.00978, 0.05504, 0.017291,
      0.0085465,
    ]),
    2022,
  ),
  SLB: listUnAmaBranches.of(
    row(columns5)([
      0.069495, 0.018874, 0.049608, 0.020937, 0.0107, 0.00077423, 0.003136, 0.037806, 0.11005,
      0.038576, 0.0048732, 0.0022121, 0.0045155, 0.014423, 0.01994, 0.0010824, 0.017366, 0.0010106,
      0.0049863, 0.036317, 0.032716, 0.040777, 0.023376, 0.00030687, 0.0032317, 0.07555,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 7.3% of GDP. What the ground earns is 1.2% of GDP (World Bank, mean of 2016 to 2018); utilities of this size would usually add 0.3%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 10.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 15.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 25.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SLE: listUndataAccounts.of(
    row(columns)([
      0.02626, 0.018416, 0.0084589, 0.013302, 0.00048105, 0.0073195, 0.2366, 0.024658, 0.0015053,
      0.00056924, 0.013449, 0.017954, 0.0025623, 0.0002195, 0.0046453, 0.01053, 0.0078688,
      0.0010784, 0.0015009, 0.0053181,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 24.4%',
          'transport logistics': 'transport and storage as 2.6%',
          'hotels food_service': 'hotels and restaurants as 1.4%',
          'banking insurance': 'finance and insurance as 2.1%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.5%',
          'health social_care': 'health and social work as 0.9%',
          'arts_sport personal_household': 'other services as 0.7%',
          rest: 'manufacturing as 6.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SLV: listUndataAccounts.of(
    row(columns3)([
      0.056064, 0.035698, 0.018821, 0.013413, 0.0027409, 0.029994, 0.079322, 0.034293, 0.0083237,
      0.0028338, 0.030123, 0.069531, 0.0050635, 0.0065236, 0.01503, 0.034906, 0.00049638, 0.0019237,
      0.024724,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.9%',
          'transport logistics': 'transport and storage as 4.3%',
          'hotels food_service': 'hotels and restaurants as 3.3%',
          'banking insurance': 'finance and insurance as 7.5%',
          'legal_account prof_other': 'professional services as 2.2%',
          'health social_care': 'health and social work as 3.5%',
          'arts_sport personal_household': 'other services as 2.7%',
          rest: 'manufacturing as 12.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SOM: listUnAmaBranches.of(
    row(columns5)([
      0.0018076, 0.0061693, 0.006398, 0.0021856, 0.0031656, 0.0038887, 0.0041455, 0.017524,
      0.042012, 0.023965, 0.012565, 0.0042823, 0.029575, 0.045905, 0.0047633, 0.0019166, 0.028677,
      0.00040089, 0.0034543, 0.010532, 0.015728, 0.0085078, 0.0095772, 0.0017814, 0.0012747,
      0.022813,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.6% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.3%. The branch is too small for both, so each was cut to 18%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 10.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SRB: joined(
    listOecdSupplyUse.of({ hotels: 0.0026313, food_service: 0.010714 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C17 C28 C29 C18 C26 C33 C16 C21 C23 C25 C19 C30 C27 C20 C24 C22 C31_32 C13T15 C10T12 D E36 E37T39 F G46 G47 G45 H53 H51 H50 H49 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68B L68A M73 M71 M72 M69_70 M74_75 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.0086548, prof_other: 0.039238 }, 2022, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B C17 C28 C29 C18 C26 C33 C16 C21 C23 C25 C19 C30 C27 C20 C24 C22 C31_32 C13T15 C10T12 D E36 E37T39 F G46 G47 G45 H53 H51 H50 H49 H52 I J61 J58 J59_60 J62_63 K65 K64 K66 L68B L68A M73 M71 M72 M69_70 M74_75 N79 N78 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S94 S96 S95 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.0856% of GDP. Law and accounting get 41.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  STP: listOecdTiva2026.of(
    row(columns6)([
      0.014164, 0.1608, 0.014069, 0.092508, 0.083735, 0.0093975, 0.0014839, 0.0022124, 0.019244,
      0.0028931,
    ]),
    2022,
  ),
  SUR: listUndataAccounts.of(
    row(columns)([
      0.082277, 0.023942, 0.045683, 0.031546, 0.014841, 0.11118, 0.12238, 0.017958, 0.010204,
      0.0034916, 0.011848, 0.076047, 0.0080835, 0.00062256, 0.0030883, 0.013116, 0.011769,
      0.0031633, 0.0053767, 0.0064914,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 23.4%',
          'transport logistics': 'transport and storage as 2.8%',
          'hotels food_service': 'hotels and restaurants as 1.5%',
          'banking insurance': 'finance and insurance as 8.4%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.7%',
          'health social_care': 'health and social work as 1.5%',
          'arts_sport personal_household': 'other services as 1.2%',
          rest: 'manufacturing as 19.8%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SVK: joined(
    listEurostatNama.of({ hotels: 0.0070117, food_service: 0.016346 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.011266, prof_other: 0.041479 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.7788% of GDP. Law and accounting get 40.5% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SVN: joined(
    listEurostatNama.of({ hotels: 0.0071152, food_service: 0.015965 }, 2025),
    listEurostatNamaLawFirms.of({ legal_account: 0.0079598, prof_other: 0.056021 }, 2025, {
      note: words(
        'Law and accounting, head offices and consulting together are 2.0707% of GDP. Law and accounting get 38.4% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SWE: joined(
    listOecdSupplyUse.of({ hotels: 0.0037007, food_service: 0.011556 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C18 C27 C16 C19 C25 C23 C20 C24 C30 C21 C33 C29 C22 C26 C28 C17 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H53 H49 H52 H50 H51 I J58 J61 J59_60 J62_63 K64 K65 K66 L68B L68A M73 M72 M71 M74_75 M69_70 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.012797, prof_other: 0.060596 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A01 A03 B C18 C27 C16 C19 C25 C23 C20 C24 C30 C21 C33 C29 C22 C26 C28 C17 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H53 H49 H52 H50 H51 I J58 J61 J59_60 J62_63 K64 K65 K66 L68B L68A M73 M72 M71 M74_75 M69_70 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S96 S95 S94 T U, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 2.8531% of GDP. Law and accounting get 44.9% of that, their part of the value added of the two in the business statistics in ',
        {
          legal_account: '2024',
          prof_other:
            '2024. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  SWZ: listUndataAccounts.of(
    row(columns3)([
      0.097103, 0.096201, 0.050008, 0.01271, 0.03519, 0.017559, 0.13358, 0.038506, 0.0042782,
      0.0032266, 0.0057056, 0.051836, 0.0037231, 0.002378, 0.016388, 0.021273, 0.0020851,
      0.00021551, 0.0093346,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 15.1%',
          'transport logistics': 'transport and storage as 4.3%',
          'hotels food_service': 'hotels and restaurants as 0.9%',
          'banking insurance': 'finance and insurance as 5.6%',
          'legal_account prof_other': 'professional services as 1.9%',
          'health social_care': 'health and social work as 2.3%',
          'arts_sport personal_household': 'other services as 1.0%',
          rest: 'manufacturing as 29.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TCD: listUndataAccounts.of(
    row(columns3)([
      0.054097, 0.0074177, 0.0038863, 0.0034099, 0.020131, 0.015217, 0.079865, 0.026263, 0.0017872,
      0.007, 0.0042217, 0.001427, 0.0051818, 0.0010384, 0.016383, 0.0052501, 0.0086382, 0.00040606,
      0.0064357,
    ]),
    2018,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.5%',
          'transport logistics': 'transport and storage as 2.8%',
          'hotels food_service': 'hotels and restaurants as 1.1%',
          'banking insurance': 'finance and insurance as 0.7%',
          'legal_account prof_other': 'professional services as 1.7%',
          'health social_care': 'health and social work as 1.4%',
          'arts_sport personal_household': 'other services as 0.7%',
          rest: 'manufacturing as 8.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TGO: listUndataAccounts.of(
    row(columns3)([
      0.062424, 0.032096, 0.00733, 0.0062638, 0.018221, 0.011852, 0.046048, 0.072275, 0.0044615,
      0.0022852, 0.020462, 0.019466, 0.009283, 0.00089872, 0.027199, 0.01567, 0.0021311, 0.00094174,
      0.028491,
    ]),
    2019,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 5.8%',
          'transport logistics': 'transport and storage as 7.7%',
          'hotels food_service': 'hotels and restaurants as 2.3%',
          'banking insurance': 'finance and insurance as 2.9%',
          'legal_account prof_other': 'professional services as 2.8%',
          'health social_care': 'health and social work as 1.8%',
          'arts_sport personal_household': 'other services as 2.9%',
          rest: 'manufacturing as 12.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  THA: listOecdTiva2026.of(
    row(columns6)([
      0.02997, 0.14215, 0.0045738, 0.034015, 0.057153, 0.015588, 0.0051038, 0.0097328, 0.022683,
      0.0033319,
    ]),
    2022,
  ),
  TJK: listUndataAccounts.of(
    row(columns3)([
      0.026154, 0.030288, 0.024179, 0.012183, 0.039562, 0.01983, 0.085876, 0.029968, 0.010849,
      0.0030207, 0.025836, 0.030296, 0.0075769, 0.00044204, 0.0038312, 0.020958, 0.00071671,
      0.0080913, 0.012306,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 10.6%',
          'transport logistics': 'transport and storage as 4.1%',
          'hotels food_service': 'hotels and restaurants as 2.9%',
          'banking insurance': 'finance and insurance as 3.8%',
          'legal_account prof_other': 'professional services as 0.4%',
          'health social_care': 'health and social work as 2.2%',
          'arts_sport personal_household': 'other services as 2.0%',
          rest: 'manufacturing as 13.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TKM: listUnAmaBranches.of(
    row(columns5)([
      0.015386, 0.074804, 0.062688, 0.062449, 0.063683, 0.04206, 0.0032676, 0.016085, 0.037876,
      0.044638, 0.01941, 0.0014404, 0.003021, 0.025215, 0.029604, 0.0039489, 0.089253, 0.0044591,
      0.019322, 0.013309, 0.057236, 0.063772, 0.041323, 0.0041258, 0.0092609, 0.013707,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.9% of GDP. What the ground earns is 15.5% of GDP (World Bank, mean of 2017 to 2019); utilities of this size would usually add 3.3%. The branch is too small for both, so each was cut to 10%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 30.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 5.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 34.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TLS: listUndataAccounts.of(
    row(columns2)([
      0.0022813, 0.0014316, 0.012268, 0.00024746, 0.000039847, 0.0009894, 0.097827, 0.016419,
      0.019755, 0.0050921, 0.0013789, 0.011366, 0.011361, 0.0015326, 0.00035964, 0.013957, 0.21766,
      0.036987, 0.017091, 0.022219, 0.0043504, 0.013258,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1200, ISIC rev. 4 ',
        {
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'C',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'G+H+I',
        },
        ' over B.1*g, 2023',
      ),
      note: words(
        'The country reports ',
        {
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'manufacturing as 1.6%',
          'banking insurance': 'finance and insurance as 2.3%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.6%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 29.4%',
          'arts_sport personal_household': 'other services as 1.8%',
          rest: 'trade, transport and storage, hotels and restaurants as 14.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TON: listUndataAccounts.of(
    row(columns3)([
      0.0054507, 0.034785, 0.013218, 0.0014893, 0.0004525, 0.025586, 0.065942, 0.018379, 0.014428,
      0.0042236, 0.009545, 0.042786, 0.005777, 0.00096607, 0.0010872, 0.018441, 0.0024621,
      0.00072329, 0.011171,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.2%',
          'transport logistics': 'transport and storage as 3.3%',
          'hotels food_service': 'hotels and restaurants as 1.4%',
          'banking insurance': 'finance and insurance as 4.9%',
          'legal_account prof_other': 'professional services as 0.2%',
          'health social_care': 'health and social work as 2.1%',
          'arts_sport personal_household': 'other services as 1.2%',
          rest: 'manufacturing as 5.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TTO: listUndataAccounts.of(
    row(columns3)([
      0.057181, 0.03283, 0.029123, 0.019911, 0.003482, 0.078684, 0.17447, 0.027259, 0.016955,
      0.0049758, 0.010624, 0.061833, 0.01275, 0.0056874, 0.016783, 0.0040012, 0.00067824, 0.001099,
      0.0081465,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 25.3%',
          'transport logistics': 'transport and storage as 4.4%',
          'hotels food_service': 'hotels and restaurants as 1.6%',
          'banking insurance': 'finance and insurance as 7.5%',
          'legal_account prof_other': 'professional services as 2.2%',
          'health social_care': 'health and social work as 0.5%',
          'arts_sport personal_household': 'other services as 0.9%',
          rest: 'manufacturing as 14.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  TUN: listOecdTiva2026.of(
    row(columns6)([
      0.015726, 0.078897, 0.012511, 0.033397, 0.029928, 0.015022, 0.016728, 0.013471, 0.0020353,
      0.00019328,
    ]),
    2022,
  ),
  TUR: joined(
    listOecdSupplyUse.of({ hotels: 0.0079597, food_service: 0.027001 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C25 C24 C26 C19 C22 C28 C30 C18 C33 C23 C17 C27 C21 C29 C16 C20 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H51 H53 H50 H52 H49 I J61 J58 J59_60 J62_63 K64 K66 K65 L68B L68A M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S96 S94 T, over GDP from DF_TABLE1_OUTPUT',
    }),
    listOecdSupplyUseLawFirms.of({ legal_account: 0.00655, prof_other: 0.014324 }, 2023, {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C25 C24 C26 C19 C22 C28 C30 C18 C33 C23 C17 C27 C21 C29 C16 C20 C31_32 C10T12 C13T15 D E36 E37T39 F G47 G46 G45 H51 H53 H50 H52 H49 I J61 J58 J59_60 J62_63 K64 K66 K65 L68B L68A M73 M71 M72 M69_70 M74_75 N78 N79 N77 N80T82 O P Q86 Q87_88 R93 R90T92 S95 S96 S94 T, over GDP from DF_TABLE1_OUTPUT',
      note: words(
        'Law and accounting, head offices and consulting together are 0.97213% of GDP. Law and accounting get 67.4% of that, their part of the people at work in the two in ',
        {
          legal_account: '2025',
          prof_other:
            '2025. The rest of it is here, with engineers, researchers, advertising and others',
        },
      ),
    }),
  ),
  TWN: listOecdTiva2026.of(
    row(columns6)([
      0.025706, 0.12794, 0.003135, 0.019963, 0.055818, 0.0061786, 0.0034871, 0.019223, 0.022742,
      0.0070016,
    ]),
    2022,
    {
      at: words(
        'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ',
        {
          'hotels food_service': 'I,',
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          'health social_care': 'Q,',
          rest: 'G,',
        },
        ' 2022, over IMF WEO NGDPD of the same year',
      ),
    },
  ),
  TZA: listUndataAccounts.of(
    row(columns3)([
      0.010714, 0.027084, 0.00548, 0.0061786, 0.0095904, 0.018661, 0.06706, 0.070717, 0.012599,
      0.0019108, 0.016083, 0.023964, 0.018857, 0.00059536, 0.0027694, 0.015025, 0.0014387, 0.001278,
      0.015386,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.6%',
          'transport logistics': 'transport and storage as 8.3%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 4.3%',
          'legal_account prof_other': 'professional services as 0.3%',
          'health social_care': 'health and social work as 1.6%',
          'arts_sport personal_household': 'other services as 1.7%',
          rest: 'manufacturing as 5.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  UGA: listUndataAccounts.of(
    row(columns3)([
      0.035863, 0.023589, 0.027996, 0.009918, 0.047473, 0.021585, 0.076234, 0.037042, 0.00031997,
      0.0041256, 0.020522, 0.010385, 0.016306, 0.0024551, 0.0169, 0.026522, 0.0029153, 0.0017614,
      0.025954,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.8%',
          'transport logistics': 'transport and storage as 3.7%',
          'hotels food_service': 'hotels and restaurants as 2.5%',
          'banking insurance': 'finance and insurance as 2.7%',
          'legal_account prof_other': 'professional services as 1.9%',
          'health social_care': 'health and social work as 2.9%',
          'arts_sport personal_household': 'other services as 2.8%',
          rest: 'manufacturing as 14.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  UKR: listOecdTiva2026.of(
    row(columns6)([
      0.0084592, 0.083604, 0.00083452, 0.0043302, 0.019351, 0.0017068, 0.0067738, 0.012589,
      0.015955, 0.0022949,
    ]),
    2022,
  ),
  URY: listUndataAccounts.of(
    row(columns3)([
      0.044338, 0.019529, 0.020614, 0.013325, 0.0023913, 0.055525, 0.064873, 0.028354, 0.017636,
      0.0055966, 0.014719, 0.039548, 0.0093393, 0.0093144, 0.043102, 0.061528, 0.010597, 0.009581,
      0.027624,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.0%',
          'transport logistics': 'transport and storage as 4.6%',
          'hotels food_service': 'hotels and restaurants as 2.0%',
          'banking insurance': 'finance and insurance as 4.9%',
          'legal_account prof_other': 'professional services as 5.2%',
          'health social_care': 'health and social work as 7.2%',
          'arts_sport personal_household': 'other services as 3.7%',
          rest: 'manufacturing as 10.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  UZB: listUndataAccounts.of(
    row(columns3)([
      0.067805, 0.082351, 0.02918, 0.026371, 0.0020097, 0.012705, 0.045466, 0.04686, 0.0057455,
      0.010549, 0.047786, 0.039614, 0.002739, 0.0023246, 0.00979, 0.022125, 0.0011923, 0.0007613,
      0.014826,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 5.8%',
          'transport logistics': 'transport and storage as 5.3%',
          'hotels food_service': 'hotels and restaurants as 5.8%',
          'banking insurance': 'finance and insurance as 4.2%',
          'legal_account prof_other': 'professional services as 1.2%',
          'health social_care': 'health and social work as 2.3%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 20.8%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  VCT: listUndataAccounts.of(
    row(columns3)([
      0.012052, 0.0093575, 0.0071208, 0.0057526, 0.0012546, 0.030264, 0.079555, 0.061548, 0.024615,
      0.0067808, 0.04106, 0.063472, 0.007697, 0.0026322, 0.0086623, 0.025977, 0.0027875, 0.0036899,
      0.016706,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.0%',
          'transport logistics': 'transport and storage as 8.6%',
          'hotels food_service': 'hotels and restaurants as 4.8%',
          'banking insurance': 'finance and insurance as 7.1%',
          'legal_account prof_other': 'professional services as 1.1%',
          'health social_care': 'health and social work as 2.9%',
          'arts_sport personal_household': 'other services as 2.0%',
          rest: 'manufacturing as 3.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  VEN: listUnAmaBranches.of(
    row(columns5)([
      0.3025, 0.052603, 0.063888, 0.022638, 0.02046, 0.0015584, 0.014377, 0.044196, 0.15815,
      0.046023, 0.0056431, 0.003588, 0.016251, 0.0084562, 0.0038391, 0.00026534, 0.088634,
      0.000013694, 0.000057616, 0.002471, 0.013181, 0.0079971, 0.0054695, 0.00029473, 0.0014661,
      0.0062276,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 31.7% of GDP. What the ground earns is 16.0% of GDP (World Bank, mean of 2012 to 2014); utilities of this size would usually add 1.4%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 16.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 22.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 13.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  VNM: listUndataAccounts.of(
    row(columns3)([
      0.032363, 0.11788, 0.030651, 0.026375, 0.038008, 0.042299, 0.054926, 0.042051, 0.010944,
      0.0032794, 0.022955, 0.041616, 0.0063712, 0.001586, 0.018333, 0.028911, 0.00057446, 0.0033792,
      0.010925,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.7%',
          'transport logistics': 'transport and storage as 5.3%',
          'hotels food_service': 'hotels and restaurants as 2.6%',
          'banking insurance': 'finance and insurance as 4.8%',
          'legal_account prof_other': 'professional services as 2.0%',
          'health social_care': 'health and social work as 2.9%',
          'arts_sport personal_household': 'other services as 1.4%',
          rest: 'manufacturing as 24.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  VUT: listUnAmaBranches.of(
    row(columns5)([
      0.0011819, 0.0077714, 0.0084128, 0.0004002, 0.00047479, 0.0087062, 0.021663, 0.10858,
      0.050334, 0.046685, 0.0072409, 0.014711, 0.015521, 0.016018, 0.037648, 0.0038516, 0.055344,
      0.0027425, 0.024031, 0.02886, 0.060913, 0.064801, 0.020911, 0.0011123, 0.013847, 0.038659,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.3% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.2%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 18.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 7.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 35.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  WSM: listUndataAccounts.of(
    row(columns8)([
      0.0013838, 0.021716, 0.0085648, 0.0022009, 0.0017746, 0.011451, 0.017167, 0.066934, 0.18278,
      0.021105, 0.0071925, 0.012394, 0.0096057, 0.11484, 0.0087955, 0.0032013, 0.0091615, 0.026714,
      0.064181, 0.027548, 0.0077193, 0.00071707, 0.0047162, 0.023414,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2023',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 25.0%',
          'transport logistics': 'transport and storage as 2.8%',
          'hotels food_service': 'hotels and restaurants as 2.2%',
          'banking insurance': 'finance and insurance as 12.4%',
          'legal_account prof_other admin_support':
            'professional services, support services as 3.9%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 10.0%',
          'arts_sport personal_household': 'other services as 2.8%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 6.4%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  YEM: listUnAmaBranches.of(
    row(columns5)([
      0.020075, 0.042229, 0.042943, 0.017488, 0.011614, 0.00044076, 0.0022928, 0.039365, 0.14349,
      0.12095, 0.018543, 0.0006879, 0.004793, 0.0058505, 0.0086468, 0.00016796, 0.016833, 0.0007094,
      0.0054476, 0.013188, 0.16453, 0.034347, 0.01468, 0.00064629, 0.0008686, 0.0061529,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.2% of GDP. What the ground earns is 2.5% of GDP (World Bank, mean of 2016 to 2018); utilities of this size would usually add 0.3%. The branch is too small for both, so each was cut to 81%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 11.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 18.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 14.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 26.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ZAF: listOecdSupplyUse.of(
    row(columns4)([0.035486, 0.050414, 0.0091702, 0.012338, 0.00176, 0.012538, 0.025358]),
    2021,
    {
      at: 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A03 A02 A01 B05 B08 B07 B09 B06 C D E F G47 G45 G46 H53 H50 H52 H49 H51 I55 I56 J58 J63 J62 J61 J59_60 K65 K64 K66 L68A L68B M N O P Q86 Q87_88 R93 R90T92 S96 S94 S95, over GDP from DF_TABLE1_OUTPUT',
    },
  ),
  ZMB: listUndataAccounts.of(
    row(columns3)([
      0.038524, 0.019105, 0.016171, 0.010477, 0.00075339, 0.0094069, 0.18331, 0.10729, 0.01337,
      0.0041695, 0.0036489, 0.059001, 0.0051173, 0.0033193, 0.007156, 0.022427, 0.00078056,
      0.00053556, 0.0062979,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 19.3%',
          'transport logistics': 'transport and storage as 12.1%',
          'hotels food_service': 'hotels and restaurants as 0.8%',
          'banking insurance': 'finance and insurance as 6.4%',
          'legal_account prof_other': 'professional services as 1.0%',
          'health social_care': 'health and social work as 2.3%',
          'arts_sport personal_household': 'other services as 0.7%',
          rest: 'manufacturing as 8.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ZWE: listUnAmaBranches.of(
    row(columns5)([
      0.16424, 0.047704, 0.042541, 0.023415, 0.03835, 0.0036345, 0.0055273, 0.010179, 0.12477,
      0.031556, 0.010583, 0.0058512, 0.0028948, 0.0090404, 0.019217, 0.0018948, 0.036553, 0.0038086,
      0.015426, 0.036834, 0.060457, 0.06535, 0.0089733, 0.0022515, 0.0037397, 0.056677,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 17.0% of GDP. What the ground earns is 3.3% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 0.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 15.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 5.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 31.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  ABW: listUndataAccounts.of(
    row(columns13)([
      0.0029033, 0.0088999, 0.0079238, 0.012483, 0.013382, 0.0087842, 0.012401, 0.043635, 0.049967,
      0.025537, 0.018937, 0.049095, 0.1425, 0.061529, 0.010523, 0.0038599, 0.013421, 0.032218,
      0.0072653, 0.021418, 0.024013,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2023',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.4%',
          'transport logistics': 'transport and storage as 4.4%',
          'hotels food_service': 'hotels and restaurants as 19.2%',
          'banking insurance': 'finance and insurance as 7.2%',
          'legal_account prof_other': 'professional services as 1.7%',
          'health social_care': 'health and social work as 3.9%',
          'arts_sport personal_household': 'other services as 4.5%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 6.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  AIA: listUndataAccounts.of(
    row(columns3)([
      0.0025234, 0.0022467, 0.0035394, 0.0037943, 0.0024906, 0.028133, 0.032216, 0.038635, 0.028651,
      0.053525, 0.15536, 0.044632, 0.0076333, 0.0054934, 0.0191, 0.020865, 0.0047052, 0.012681,
      0.014217,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 6.0%',
          'transport logistics': 'transport and storage as 6.7%',
          'hotels food_service': 'hotels and restaurants as 20.9%',
          'banking insurance': 'finance and insurance as 5.2%',
          'legal_account prof_other': 'professional services as 2.5%',
          'health social_care': 'health and social work as 2.6%',
          'arts_sport personal_household': 'other services as 2.7%',
          rest: 'manufacturing as 1.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  AND: listUndataAccounts.of(
    row(columns8)([
      0.0019593, 0.006006, 0.0053473, 0.0084242, 0.0090307, 0.0059279, 0.0083684, 0.066863,
      0.076566, 0.010831, 0.0080319, 0.016728, 0.048553, 0.10042, 0.017174, 0.010328, 0.035908,
      0.036167, 0.045707, 0.038358, 0.034644, 0.0078123, 0.02539, 0.028466,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'public_admin education health social_care': 'O+P+Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 14.3%',
          'transport logistics': 'transport and storage as 1.9%',
          'hotels food_service': 'hotels and restaurants as 6.5%',
          'banking insurance': 'finance and insurance as 11.8%',
          'legal_account prof_other admin_support':
            'professional services, support services as 8.2%',
          'public_admin education health social_care':
            'the state and defence, education, health and social work as 12.7%',
          'arts_sport personal_household': 'other services as 5.4%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 4.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ATG: listUndataAccounts.of(
    row(columns3)([
      0.0044097, 0.003926, 0.0061851, 0.0066304, 0.0043523, 0.068995, 0.079007, 0.051574, 0.038246,
      0.03006, 0.08725, 0.080947, 0.013844, 0.0022764, 0.0079148, 0.036394, 0.0082071, 0.0075743,
      0.0084918,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 14.8%',
          'transport logistics': 'transport and storage as 9.0%',
          'hotels food_service': 'hotels and restaurants as 11.7%',
          'banking insurance': 'finance and insurance as 9.5%',
          'legal_account prof_other': 'professional services as 1.0%',
          'health social_care': 'health and social work as 4.5%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'manufacturing as 2.6%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  BMU: listUndataAccounts.of(
    row(columns13)([
      0.00073326, 0.0022478, 0.0020012, 0.0031528, 0.0033798, 0.0022185, 0.0031319, 0.024238,
      0.027755, 0.012886, 0.0095561, 0.0090444, 0.026252, 0.12973, 0.022187, 0.013, 0.045201,
      0.040859, 0.009214, 0.0073775, 0.0082712,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 5.2%',
          'transport logistics': 'transport and storage as 2.2%',
          'hotels food_service': 'hotels and restaurants as 3.5%',
          'banking insurance': 'finance and insurance as 15.2%',
          'legal_account prof_other': 'professional services as 5.8%',
          'health social_care': 'health and social work as 5.0%',
          'arts_sport personal_household': 'other services as 1.6%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 1.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  CAF: listUnAmaBranches.of(
    row(columns5)([
      0.001439, 0.026693, 0.023765, 0.03744, 0.040136, 0.026346, 0.0061462, 0.068345, 0.078262,
      0.0056235, 0.0041702, 0.0069748, 0.020244, 0.010145, 0.02071, 0.003542, 0.049365, 0.0048775,
      0.016959, 0.017081, 0.030849, 0.025889, 0.023382, 0.0052728, 0.0061337, 0.0068768,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.8% of GDP. What the ground earns is 0.3% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 23%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 15.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 17.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 2.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 21.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  COK: listUndataAccounts.of(
    row(columns13)([
      0.00043173, 0.0013234, 0.0011783, 0.0018563, 0.00199, 0.0013062, 0.001844, 0.079411, 0.090935,
      0.044434, 0.032951, 0.048465, 0.14067, 0.035023, 0.0059899, 0.0076024, 0.026433, 0.027118,
      0.0061153, 0.003801, 0.0042614,
    ]),
    2022,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2022',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 17.0%',
          'transport logistics': 'transport and storage as 7.7%',
          'hotels food_service': 'hotels and restaurants as 18.9%',
          'banking insurance': 'finance and insurance as 4.1%',
          'legal_account prof_other': 'professional services as 3.4%',
          'health social_care': 'health and social work as 3.3%',
          'arts_sport personal_household': 'other services as 0.8%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 1.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  CUW: listUndataAccounts.of(
    row(columns13)([
      0.0033691, 0.010328, 0.0091951, 0.014486, 0.015529, 0.010193, 0.01439, 0.027743, 0.031768,
      0.029708, 0.02203, 0.02051, 0.059532, 0.16841, 0.028802, 0.004479, 0.015573, 0.026878,
      0.0060612, 0.024119, 0.027041,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 6.0%',
          'transport logistics': 'transport and storage as 5.2%',
          'hotels food_service': 'hotels and restaurants as 8.0%',
          'banking insurance': 'finance and insurance as 19.7%',
          'legal_account prof_other': 'professional services as 2.0%',
          'health social_care': 'health and social work as 3.3%',
          'arts_sport personal_household': 'other services as 5.1%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 7.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  CYM: listUndataAccounts.of(
    row(columns3)([
      0.0014965, 0.0013324, 0.002099, 0.0022502, 0.0014771, 0.028117, 0.032197, 0.016981, 0.012593,
      0.012919, 0.037499, 0.24277, 0.04152, 0.033574, 0.11674, 0.039673, 0.0089465, 0.01163,
      0.013039,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 6.0%',
          'transport logistics': 'transport and storage as 3.0%',
          'hotels food_service': 'hotels and restaurants as 5.0%',
          'banking insurance': 'finance and insurance as 28.4%',
          'legal_account prof_other': 'professional services as 15.0%',
          'health social_care': 'health and social work as 4.9%',
          'arts_sport personal_household': 'other services as 2.5%',
          rest: 'manufacturing as 0.9%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  DMA: listUndataAccounts.of(
    row(columns)([
      0.0082638, 0.0073575, 0.011591, 0.012426, 0.0081564, 0.039681, 0.045439, 0.053508, 0.03968,
      0.0062395, 0.01811, 0.054359, 0.0092969, 0.0062427, 0.021706, 0.021862, 0.023477, 0.0052941,
      0.0036738, 0.0041188,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.5%',
          'transport logistics': 'transport and storage as 9.3%',
          'hotels food_service': 'hotels and restaurants as 2.4%',
          'banking insurance': 'finance and insurance as 6.4%',
          'legal_account prof_other admin_support':
            'professional services, support services as 5.0%',
          'health social_care': 'health and social work as 2.9%',
          'arts_sport personal_household': 'other services as 0.8%',
          rest: 'manufacturing as 4.8%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  ERI: listUnAmaBranches.of(
    row(columns5)([
      0.072467, 0.010423, 0.0092803, 0.01462, 0.015673, 0.010288, 0.023128, 0.044797, 0.051298,
      0.034663, 0.025705, 0.0045717, 0.013269, 0.062532, 0.02723, 0.0046572, 0.064908, 0.0064132,
      0.022298, 0.022459, 0.040562, 0.03404, 0.030744, 0.0069329, 0.008065, 0.0090419,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 9.6% of GDP. What the ground earns is 8.2% of GDP (World Bank, mean of 2009 to 2011); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 88%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 6.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 11.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 12.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 27.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  FRO: listUndataAccounts.of(
    row(columns3)([
      0.01636, 0.014566, 0.022947, 0.0246, 0.016148, 0.03339, 0.038235, 0.042843, 0.031771,
      0.003455, 0.010028, 0.02891, 0.0049445, 0.0055802, 0.019402, 0.082469, 0.018597, 0.0089665,
      0.010053,
    ]),
    2024,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 7.2%',
          'transport logistics': 'transport and storage as 7.5%',
          'hotels food_service': 'hotels and restaurants as 1.3%',
          'banking insurance': 'finance and insurance as 3.4%',
          'legal_account prof_other': 'professional services as 2.5%',
          'health social_care': 'health and social work as 10.1%',
          'arts_sport personal_household': 'other services as 1.9%',
          rest: 'manufacturing as 9.5%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  FSM: listUnAmaBranches.of(
    row(columns5)([
      0.0040219, 0.00087102, 0.0007755, 0.0012217, 0.0013097, 0.0008597, 0.017178, 0.057773,
      0.066156, 0.017196, 0.012752, 0.0058959, 0.017113, 0.031021, 0.045921, 0.0078539, 0.10946,
      0.010815, 0.037604, 0.037875, 0.068404, 0.057405, 0.051847, 0.011692, 0.013601, 0.015248,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.1% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 65%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 0.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 14.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 46.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GNQ: listUnAmaBranches.of(
    row(columns5)([
      0.20588, 0.032964, 0.029349, 0.046236, 0.049565, 0.032536, 0.026261, 0.030558, 0.034993,
      0.025651, 0.019022, 0.0031186, 0.0090517, 0.046275, 0.030474, 0.0052119, 0.072639, 0.0071771,
      0.024955, 0.025134, 0.045394, 0.038095, 0.034406, 0.0077587, 0.0090256, 0.010119,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 23.2% of GDP. What the ground earns is 19.8% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 19.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 31.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GRD: listUnAmaBranches.of(
    row(columns5)([
      0.0060178, 0.0065732, 0.0058523, 0.0092197, 0.0098836, 0.0064877, 0.025703, 0.053552,
      0.061323, 0.024786, 0.018381, 0.0054652, 0.015863, 0.044715, 0.042513, 0.007271, 0.10134,
      0.010013, 0.034813, 0.035064, 0.063327, 0.053145, 0.047999, 0.010824, 0.012591, 0.014117,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 3.2% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 98%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 3.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 13.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 8.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 43.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  GRL: listUndataAccounts.of(
    row(columns)([
      0.0057431, 0.0051133, 0.0080554, 0.0086355, 0.0056685, 0.044054, 0.050446, 0.0433, 0.03211,
      0.0046364, 0.013457, 0.010782, 0.001844, 0.0049159, 0.017092, 0.017215, 0.033386, 0.0075286,
      0.0061105, 0.0068507,
    ]),
    2019,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2019',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 9.4%',
          'transport logistics': 'transport and storage as 7.5%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 1.3%',
          'legal_account prof_other admin_support':
            'professional services, support services as 3.9%',
          'health social_care': 'health and social work as 4.1%',
          'arts_sport personal_household': 'other services as 1.3%',
          rest: 'manufacturing as 3.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  KIR: listUndataAccounts.of(
    row(columns)([
      0.0081565, 0.007262, 0.011441, 0.012264, 0.0080505, 0.063609, 0.072839, 0.026819, 0.019888,
      0.0080264, 0.023297, 0.043856, 0.0075007, 0.0013122, 0.0045625, 0.0045954, 0.036112,
      0.0081435, 0.012837, 0.014392,
    ]),
    2023,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 300, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2023',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.6%',
          'transport logistics': 'transport and storage as 4.7%',
          'hotels food_service': 'hotels and restaurants as 3.1%',
          'banking insurance': 'finance and insurance as 5.1%',
          'legal_account prof_other admin_support':
            'professional services, support services as 1.0%',
          'health social_care': 'health and social work as 4.4%',
          'arts_sport personal_household': 'other services as 2.7%',
          rest: 'manufacturing as 4.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  KNA: listUnAmaBranches.of(
    row(columns5)([
      0.002054, 0.0067394, 0.0060003, 0.0094528, 0.010133, 0.0066518, 0.0087728, 0.060444, 0.069216,
      0.03044, 0.022573, 0.0061685, 0.017904, 0.054915, 0.039237, 0.0067108, 0.093529, 0.0092412,
      0.032131, 0.032362, 0.058448, 0.04905, 0.044301, 0.00999, 0.011621, 0.013029,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 1.1% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 33%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 3.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 15.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 40.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  LIE: listUndataAccounts.of(
    row(columns3)([
      0.059086, 0.052606, 0.082875, 0.088842, 0.058318, 0.030969, 0.035463, 0.0079269, 0.0058783,
      0.0021876, 0.0063495, 0.083353, 0.014256, 0.033147, 0.11525, 0.01984, 0.0044741, 0.0092722,
      0.010395,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 6.6%',
          'transport logistics': 'transport and storage as 1.4%',
          'hotels food_service': 'hotels and restaurants as 0.9%',
          'banking insurance': 'finance and insurance as 9.8%',
          'legal_account prof_other': 'professional services as 14.8%',
          'health social_care': 'health and social work as 2.4%',
          'arts_sport personal_household': 'other services as 2.0%',
          rest: 'manufacturing as 34.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MCO: listUnAmaBranches.of(
    row(columns5)([
      0, 0.0055661, 0.0049556, 0.0078071, 0.0083693, 0.0054937, 0, 0.086523, 0.099078, 0.017218,
      0.012768, 0.0088299, 0.025629, 0.031061, 0.058017, 0.0099225, 0.13829, 0.013664, 0.047509,
      0.047851, 0.086421, 0.072525, 0.065503, 0.014771, 0.017183, 0.019265,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 0.0% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 0%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 3.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 22.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 59.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  MHL: listUndataAccounts.of(
    row(columns13)([
      0.0031834, 0.0097584, 0.0086882, 0.013687, 0.014673, 0.0096316, 0.013597, 0.059963, 0.068665,
      0.046019, 0.034126, 0.0044792, 0.013001, 0.048443, 0.0082852, 0.001105, 0.0038422, 0.039562,
      0.0089213, 0.0055976, 0.0062757,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 200, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.9%',
          'transport logistics': 'transport and storage as 8.0%',
          'hotels food_service': 'hotels and restaurants as 1.7%',
          'banking insurance': 'finance and insurance as 5.7%',
          'legal_account prof_other': 'professional services as 0.5%',
          'health social_care': 'health and social work as 4.8%',
          'arts_sport personal_household': 'other services as 1.2%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 7.3%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  MSR: listUndataAccounts.of(
    row(columns3)([
      0.0064762, 0.005766, 0.0090837, 0.0097378, 0.006392, 0.05286, 0.06053, 0.028982, 0.021492,
      0.0053818, 0.015621, 0.040729, 0.0069659, 0.0013857, 0.0048181, 0.035095, 0.0079141,
      0.0081957, 0.0091885,
    ]),
    2023,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 11.3%',
          'transport logistics': 'transport and storage as 5.0%',
          'hotels food_service': 'hotels and restaurants as 2.1%',
          'banking insurance': 'finance and insurance as 4.8%',
          'legal_account prof_other': 'professional services as 0.6%',
          'health social_care': 'health and social work as 4.3%',
          'arts_sport personal_household': 'other services as 1.7%',
          rest: 'manufacturing as 3.7%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  NRU: listUnAmaBranches.of(
    row(columns5)([
      0.0061484, 0.033538, 0.02986, 0.047041, 0.050428, 0.033102, 0.13159, 0.086981, 0.099602,
      0.054027, 0.040065, 0.0088767, 0.025765, 0.097466, 0.018634, 0.003187, 0.044417, 0.0043887,
      0.015259, 0.015369, 0.027757, 0.023294, 0.021039, 0.0047443, 0.005519, 0.0061875,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 13.8% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 19.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 22.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 19.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 19.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  PLW: listUndataAccounts.of(
    row(columns3)([
      0.0020168, 0.0017956, 0.0028288, 0.0030325, 0.0019906, 0.064346, 0.073683, 0.034471, 0.025562,
      0.018897, 0.054849, 0.026312, 0.0045002, 0.0038827, 0.0135, 0.029465, 0.0066446, 0.018841,
      0.021124,
    ]),
    2025,
    {
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.8%',
          'transport logistics': 'transport and storage as 6.0%',
          'hotels food_service': 'hotels and restaurants as 7.4%',
          'banking insurance': 'finance and insurance as 3.1%',
          'legal_account prof_other': 'professional services as 1.7%',
          'health social_care': 'health and social work as 3.6%',
          'arts_sport personal_household': 'other services as 4.0%',
          rest: 'manufacturing as 1.2%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  PRK: listUnAmaBranches.of(
    row(columns5)([
      0.0061484, 0.03543, 0.031545, 0.049695, 0.053274, 0.03497, 0.16571, 0.00082364, 0.00094316,
      0.0032763, 0.0024296, 0.000084055, 0.00024397, 0.0059106, 0.027894, 0.0047706, 0.066489,
      0.0065694, 0.022842, 0.023006, 0.04155, 0.034869, 0.031493, 0.0071018, 0.0082614, 0.0092622,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 17.2% of GDP. No figure for what the ground earns, so split by workers.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 20.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 0.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 28.4% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SMR: listUndataAccounts.of(
    row(columns13)([
      0.014405, 0.044158, 0.039315, 0.061937, 0.066396, 0.043584, 0.061527, 0.063805, 0.073064,
      0.011494, 0.0085239, 0.0044214, 0.012833, 0.031068, 0.0053136, 0.015722, 0.054665, 0.0083477,
      0.0018825, 0.011007, 0.01234,
    ]),
    2024,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2024',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 13.7%',
          'transport logistics': 'transport and storage as 2.0%',
          'hotels food_service': 'hotels and restaurants as 1.7%',
          'banking insurance': 'finance and insurance as 3.6%',
          'legal_account prof_other': 'professional services as 7.0%',
          'health social_care': 'health and social work as 1.0%',
          'arts_sport personal_household': 'other services as 2.3%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 33.1%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SSD: listUnAmaBranches.of(
    row(columns5)([
      0.36932, 0.0069198, 0.0061609, 0.0097059, 0.010405, 0.0068299, 0.026261, 0.030995, 0.035492,
      0.026181, 0.019415, 0.0031631, 0.009181, 0.04723, 0.027146, 0.0046428, 0.064707, 0.0063934,
      0.022229, 0.022389, 0.040437, 0.033935, 0.030649, 0.0069115, 0.00804, 0.009014,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 39.6% of GDP. What the ground earns is 16.7% of GDP (World Bank, mean of 2013 to 2015); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 4.0% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 7.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 9.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 27.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SXM: listUnAmaBranches.of(
    row(columns5)([
      0.0054875, 0.002141, 0.0019062, 0.0030031, 0.0032193, 0.0021132, 0.023438, 0.092244, 0.10563,
      0.036357, 0.026961, 0.0094138, 0.027324, 0.065589, 0.050959, 0.0087155, 0.12147, 0.012002,
      0.041729, 0.04203, 0.075908, 0.063702, 0.057535, 0.012974, 0.015093, 0.016921,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 2.9% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2016 to 2018); utilities of this size would usually add 2.6%. The branch is too small for both, so each was cut to 89%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 1.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 23.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 12.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 51.9% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  SYC: listUndataAccounts.of(
    row(columns13)([
      0.0034992, 0.010727, 0.0095502, 0.015045, 0.016129, 0.010587, 0.014946, 0.023926, 0.027397,
      0.032585, 0.024164, 0.030879, 0.089628, 0.046165, 0.0078956, 0.0037283, 0.012963, 0.036214,
      0.0081663, 0.010371, 0.011628,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'B+C+D+E',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 5.1%',
          'transport logistics': 'transport and storage as 5.7%',
          'hotels food_service': 'hotels and restaurants as 12.1%',
          'banking insurance': 'finance and insurance as 5.4%',
          'legal_account prof_other': 'professional services as 1.7%',
          'health social_care': 'health and social work as 4.4%',
          'arts_sport personal_household': 'other services as 2.2%',
          rest: 'mining, manufacturing, electricity, gas, water and waste as 8.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  SYR: listUnAmaBranches.of(
    row(columns5)([
      0.10147, 0.004494, 0.0040011, 0.0063033, 0.0067572, 0.0044355, 0.026261, 0.06866, 0.078623,
      0.013158, 0.0097574, 0.007007, 0.020338, 0.023737, 0.020775, 0.0035531, 0.04952, 0.0048929,
      0.017012, 0.017135, 0.030946, 0.02597, 0.023456, 0.0052894, 0.006153, 0.0068984,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 12.8% of GDP. What the ground earns is 4.5% of GDP (World Bank, mean of 2018 to 2020); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 2.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 17.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 4.7% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 21.2% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TCA: listUnAmaBranches.of(
    row(columns5)([
      0.0061484, 0.0010332, 0.00091985, 0.0014491, 0.0015535, 0.0010197, 0.036938, 0.12122, 0.13881,
      0.029175, 0.021636, 0.012371, 0.035907, 0.052633, 0.032668, 0.0055872, 0.07787, 0.007694,
      0.026752, 0.026944, 0.048663, 0.040838, 0.036884, 0.0083175, 0.0096756, 0.010848,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 4.3% of GDP. What the ground earns is 0.0% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 0.6% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 30.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 10.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 33.3% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
  TUV: listUndataAccounts.of(
    row(columns)([
      0.0017058, 0.0015187, 0.0023926, 0.0025648, 0.0016836, 0.057204, 0.065505, 0.018115, 0.013433,
      0.0045205, 0.013121, 0.067395, 0.011527, 0.0025074, 0.0087182, 0.0087809, 0.05018, 0.011316,
      0.018511, 0.020753,
    ]),
    2020,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other admin_support': 'M+N',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2020',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 12.3%',
          'transport logistics': 'transport and storage as 3.2%',
          'hotels food_service': 'hotels and restaurants as 1.8%',
          'banking insurance': 'finance and insurance as 7.9%',
          'legal_account prof_other admin_support':
            'professional services, support services as 2.0%',
          'health social_care': 'health and social work as 6.1%',
          'arts_sport personal_household': 'other services as 3.9%',
          rest: 'manufacturing as 1.0%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  VGB: listUndataAccounts.of(
    row(columns3)([
      0.0024696, 0.0021987, 0.0034639, 0.0037133, 0.0024375, 0.03839, 0.043961, 0.021273, 0.015775,
      0.016878, 0.048989, 0.28194, 0.04822, 0.023439, 0.081495, 0.056025, 0.012634, 0.0063352,
      0.0071026,
    ]),
    2025,
    {
      at: words(
        'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          'arts_sport personal_household': 'R+S+T',
          rest: 'C',
        },
        ' over B.1*g, 2025',
      ),
      note: words(
        'The country reports ',
        {
          'wholesale retail': 'trade as 8.2%',
          'transport logistics': 'transport and storage as 3.7%',
          'hotels food_service': 'hotels and restaurants as 6.6%',
          'banking insurance': 'finance and insurance as 33.0%',
          'legal_account prof_other': 'professional services as 10.5%',
          'health social_care': 'health and social work as 6.9%',
          'arts_sport personal_household': 'other services as 1.3%',
          rest: 'manufacturing as 1.4%',
        },
        ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      ),
    },
  ),
  XKX: listUnAmaBranches.of(
    row(columns5)([
      0.0061484, 0.022604, 0.020125, 0.031705, 0.033988, 0.02231, 0.047814, 0.064691, 0.074078,
      0.018353, 0.01361, 0.0066019, 0.019162, 0.033109, 0.022354, 0.0038232, 0.053285, 0.0052648,
      0.018305, 0.018437, 0.033299, 0.027944, 0.025239, 0.0056914, 0.0066207, 0.0074228,
    ]),
    2024,
    {
      note: words('', {
        'mining utilities':
          'Mining and utilities together are 5.4% of GDP. What the ground earns is 0.6% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 2.6%.',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'The branch, manufacturing, is 13.1% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'wholesale retail hotels food_service':
          'The branch, trade, hotels and restaurants, is 16.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        'transport logistics info_comms':
          'The branch, transport and communication, is 6.5% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
        rest: 'The branch, all other services, is 22.8% of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.',
      }),
    },
  ),
} satisfies ByCountry;
