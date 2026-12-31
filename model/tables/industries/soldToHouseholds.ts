/** Share of its sales that go to households. */
import { INDUSTRIES } from '../../kit/names';
import { joined, measured, modelled, noneKnown, share, words } from '../../kit/number';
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
const columns2 = [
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
  'hotels',
  'food_service',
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
const columns3 = [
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
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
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
] as const;
const columns4 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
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
const columns5 = [
  'agri',
  'mfg_food',
  'mfg_process',
  'mfg_metal',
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
const columns6 = [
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
const columns7 = [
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
] as const;
const columns8 = [
  'hotels',
  'food_service',
  'legal_account',
  'prof_other',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const listOecdNasuUse = measures(
  'share',
  from.oecdNasuUse,
  'OECD DF_USEBP_T1611 (domestic use at basic prices): P3S14DC over TU for the products of this kind of business',
  {
    error: noneKnown,
    note: words(
      'Only what households pay themselves; care and schooling paid by the state do not ',
      {
        real_estate:
          'count. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
        rest: 'count',
      },
    ),
  },
);
const listOecdNasuUseSectorSharedCode = models(
  'share',
  from.oecdNasuUse,
  'OECD DF_USEBP_T1611 (domestic use at basic prices): P3S14DC over TU for the products of this kind of business',
  { error: noneKnown, note: note.sectorHouseholdShare8, method: method.sectorSharedCode },
);
const listEurostatNaio = measures(
  'share',
  from.eurostatNaio,
  words(
    'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
    {
      agri: 'CPA_A01 + CPA_A02 + CPA_A03',
      mining: 'CPA_B',
      mfg_food: 'CPA_C10-12',
      mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
      mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
      mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
      mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
      utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
      construction: 'CPA_F',
      wholesale: 'CPA_G46',
      retail: 'CPA_G45 + CPA_G47',
      transport: 'CPA_H49 + CPA_H50 + CPA_H51',
      logistics: 'CPA_H52 + CPA_H53',
      info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
      banking: 'CPA_K64 + CPA_K66',
      insurance: 'CPA_K65',
      real_estate: 'CPA_L68A + CPA_L68B',
      admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
      public_admin: 'CPA_O + CPA_U',
      education: 'CPA_P',
      health: 'CPA_Q86',
      social_care: 'CPA_Q87_88',
      arts_sport: 'CPA_R90-92 + CPA_R93',
      personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
    },
  ),
  {
    error: noneKnown,
    note: words(
      'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government ',
      {
        real_estate:
          'spending. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
        rest: 'spending',
      },
    ),
  },
);
const listEurostatNaioSectorSharedCode = models(
  'share',
  from.eurostatNaio,
  words(
    'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
    {
      legal_account: 'CPA_M69_70',
      prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M69_70',
      rest: 'CPA_I',
    },
  ),
  { error: noneKnown, note: note.sectorHouseholdShare2, method: method.sectorSharedCode },
);
const listFigaro = measures(
  'share',
  from.figaro,
  'FIGARO naio_10_fcp_ii4, {year}, BG: household final consumption (P3_S14) of BG products in BG over the output of the industries (all uses, all countries)',
  {
    error: noneKnown,
    note: words('Only what households pay ', {
      real_estate:
        'themselves. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
      rest: 'themselves',
    }),
  },
);
const listFigaroSectorSharedCode = models(
  'share',
  from.figaro,
  'FIGARO naio_10_fcp_ii4, {year}, BG: household final consumption (P3_S14) of BG products in BG over the output of the industries (all uses, all countries)',
  { error: noneKnown, note: note.sectorHouseholdShare4, method: method.sectorSharedCode },
);

export const soldToHouseholds = {
  ALB: joined(
    listOecdNasuUse.of(
      row(columns)([
        0.56283, 0.0003029, 0.70414, 0.38175, 0.064517, 0.28236, 0.32227, 0.36207, 0.041294,
        0.53222, 0.46588, 0.51881, 0.26946, 0.25973, 0.2002, 0.54259, 0.90759, 0.13457, 0.00043928,
        0.35061, 0.38752, 0.31954, 0.437, 0.57652,
      ]),
      2020,
    ),
    listOecdNasuUseSectorSharedCode.of(
      { hotels: 0.61165, food_service: 0.61165, legal_account: 0.0019124, prof_other: 0.038919 },
      2020,
    ),
  ),
  AUS: joined(
    listOecdNasuUse.of(
      row(columns2)([
        0.11999, 0.014282, 0.39506, 0.14574, 0.14622, 0.017066, 0.26573, 0.23861, 0.000081181,
        0.26743, 0.7948, 0.23088, 0.024897, 0.59806, 0.73031, 0.13492, 0.16004, 0.8434, 0.65341,
        0.031101, 0.0056084, 0.27402, 0.36415, 0.18409, 0.53931, 0.74415,
      ]),
      2023,
    ),
    listOecdNasuUseSectorSharedCode.of({ legal_account: 0.026069, prof_other: 0.026069 }, 2023),
  ),
  AUT: joined(
    listEurostatNaio.of(
      row(columns)([
        0.15215, 0.0074638, 0.22356, 0.068772, 0.040089, 0.0012242, 0.0038544, 0.097359, 0.014423,
        0.15722, 0.73199, 0.29521, 0.070367, 0.083443, 0.19553, 0.5909, 0.62256, 0.15295, 0.0036933,
        0.091764, 0.14183, 0.1849, 0.50572, 0.44442,
      ]),
      2023,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.85422, food_service: 0.85422, legal_account: 0.023247, prof_other: 0.015688 },
      2023,
    ),
  ),
  BEL: listEurostatNaio.of(
    row(INDUSTRIES)([
      0.099942, 0, 0.19512, 0.072059, 0.029424, 0.0073942, 0.021992, 0.2598, 0.0036685, 0.096733,
      0.74028, 0.079756, 0.013509, 0.36485, 0.76098, 0.12481, 0.23503, 0.5976, 0.7399, 0.040308,
      0.0067875, 0.15719, 0.090823, 0.030784, 0.22759, 0.40787, 0.43427, 0.42587,
    ]),
    2022,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          retail: 'CPA_G45 + CPA_G47',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          real_estate: 'CPA_L68A + CPA_L68B',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
          personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
      ),
    },
  ),
  BGR: joined(
    listFigaro.of(
      row(columns)([
        0.2006, 0.01214, 0.4428, 0.1534, 0.07745, 0.01525, 0.1139, 0.255, 0.01769, 0.2884, 0.3221,
        0.2311, 0.1296, 0.156, 0.08988, 0.08301, 0.7298, 0.1105, 0.02896, 0.09564, 0.2055, 0.09869,
        0.3203, 0.1904,
      ]),
      2024,
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.6475, food_service: 0.6475, legal_account: 0.07487, prof_other: 0.08097 },
      2024,
    ),
  ),
  BRA: joined(
    listFigaro.of(
      row(columns)([
        0.1762, 0.002104, 0.4942, 0.3761, 0.1937, 0.04325, 0.278, 0.3169, 0.004018, 0.2873, 0.5985,
        0.2416, 0.2031, 0.2191, 0.3958, 0.6605, 0.8192, 0.0539, 0.01241, 0.262, 0.4195, 0.3784,
        0.4965, 0.6249,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: household final consumption (P3_S14) of BR products in BR over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.7563, food_service: 0.7563, legal_account: 0.06604, prof_other: 0.03552 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, BR: household final consumption (P3_S14) of BR products in BR over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  CAN: listOecdNasuUse.of(
    row(INDUSTRIES)([
      0.079281, 0.0084742, 0.38774, 0.076373, 0.10109, 0.01015, 0.15871, 0.33896, 0.0011518,
      0.26857, 0.76263, 0.25603, 0.10269, 0.63796, 0.83259, 0.18704, 0.34849, 0.51299, 0.74724,
      0.08697, 0.028336, 0.065648, 0.0062167, 0.19619, 0.14869, 0.34586, 0.69921, 0.35316,
    ]),
    2022,
  ),
  CHE: joined(
    listFigaro.of(
      row(columns)([
        0.1266, 0.03823, 0.2537, 0.03162, 0.02004, 0.007975, 0.01825, 0.2231, 0.0176, 0.05372,
        0.4199, 0.1006, 0.04032, 0.06734, 0.07989, 0.05072, 0.7647, 0.1089, 0.2302, 0.02568, 0.9677,
        0.6533, 0.1933, 0.4733,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: household final consumption (P3_S14) of CH products in CH over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.4622, food_service: 0.4622, legal_account: 0.01474, prof_other: 0.007763 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CH: household final consumption (P3_S14) of CH products in CH over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  CHL: joined(
    listOecdNasuUse.of(
      row(columns2)([
        0.12978, 0, 0.44852, 0.18428, 0.10831, 0.036341, 0.14483, 0.2425, 0, 0.33338, 0.68729,
        0.27331, 0.1998, 0.63, 0.80397, 0.2639, 0.34043, 0.57483, 0.7081, 0.06048, 0.014597,
        0.35146, 0.40819, 0.051331, 0.70465, 0.12842,
      ]),
      2023,
    ),
    listOecdNasuUseSectorSharedCode.of({ legal_account: 0.024493, prof_other: 0.024493 }, 2023),
  ),
  CHN: joined(
    listFigaro.of(
      row(columns)([
        0.2723, 0.007778, 0.5658, 0.09341, 0.03704, 0.006039, 0.06808, 0.1432, 0.01729, 0.07499,
        0.1928, 0.1982, 0.1053, 0.2215, 0.1679, 0.452, 0.6791, 0.1217, 0.01477, 0.2054, 0.7073,
        0.1246, 0.1062, 0.2577,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: household final consumption (P3_S14) of CN products in CN over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.3637, food_service: 0.3637, legal_account: 0.02878, prof_other: 0.02714 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, CN: household final consumption (P3_S14) of CN products in CN over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  CYP: joined(
    listEurostatNaio.of(
      row(columns)([
        0.24118, 0.0038295, 0.27746, 0.14992, 0.03547, 0.018749, 0.097869, 0.30351, 0.0022101,
        0.090933, 0.70332, 0.065302, 0.039782, 0.022917, 0.13656, 0.52142, 0.68887, 0.073563,
        0.0047724, 0.32688, 0.16559, 0.20081, 0.6547, 0.68089,
      ]),
      2023,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.92046, food_service: 0.92046, legal_account: 0.006797, prof_other: 0.015287 },
      2023,
    ),
  ),
  CZE: listEurostatNaio.of(
    row(columns3)([
      0.18876, 0.056461, 0.41033, 0.052417, 0.052426, 0.0049453, 0.017197, 0.23682, 0.0064675,
      0.29244, 0.18755, 0.022891, 0.67995, 0.80974, 0.11607, 0.1117, 0.54302, 0.0052611, 0.0074091,
      0.17425, 0.0032335, 0.084494, 0.095573, 0.27094, 0.45589,
    ]),
    2022,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
        },
      ),
      note: note.sectorHouseholdShare2,
    },
  ),
  DEU: joined(
    listEurostatNaio.of(
      row(columns)([
        0.24092, 0.42872, 0.43624, 0.25471, 0.13257, 0.013133, 0.09035, 0.31255, 0.012069, 0.14616,
        0.63911, 0.19304, 0.019324, 0.10295, 0.24192, 0.44738, 0.63187, 0.12453, 0.020116, 0.11354,
        0.18184, 0.40898, 0.48571, 0.53967,
      ]),
      2023,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.82367, food_service: 0.82367, legal_account: 0.0076036, prof_other: 0.016973 },
      2023,
    ),
  ),
  DNK: listOecdNasuUse.of(
    row(INDUSTRIES)([
      0.049452, 0.0047921, 0.19363, 0.070648, 0.033866, 0.0011783, 0.020063, 0.36474, 0.0097048,
      0.12797, 0.70801, 0.036135, 0.046286, 0.55012, 0.73071, 0.092754, 0.33371, 0.72094, 0.71045,
      0.0033937, 0.007287, 0.17064, 0.0073814, 0.07041, 0.11105, 0.11462, 0.41999, 0.3644,
    ]),
    2023,
  ),
  ESP: joined(
    listEurostatNaio.of(
      row(columns)([
        0.17102, 0.0037013, 0.3145, 0.099361, 0.1281, 0.0043618, 0.016152, 0.24229, 0.030518,
        0.17918, 0.30848, 0.19818, 0.036286, 0.14751, 0.37473, 0.65172, 0.69245, 0.10286, 0.0098751,
        0.16282, 0.20053, 0.24996, 0.534, 0.50185,
      ]),
      2022,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.85005, food_service: 0.85005, legal_account: 0.010304, prof_other: 0.023317 },
      2022,
    ),
  ),
  EST: joined(
    listEurostatNaio.of(
      row(columns)([
        0.04307, 0.006641, 0.53416, 0.043195, 0.019557, 0.010147, 0.026232, 0.23252, 0.0010718,
        0.19958, 0.65297, 0.11744, 0.01635, 0.073059, 0.28148, 0.5239, 0.52485, 0.06188, 0.014357,
        0.057872, 0.13528, 0.326, 0.33355, 0.35223,
      ]),
      2020,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.81672, food_service: 0.81672, legal_account: 0.0054708, prof_other: 0.015938 },
      2020,
    ),
  ),
  FIN: joined(
    listOecdNasuUse.of(
      row(columns)([
        0.12159, 0, 0.40716, 0.035933, 0.054159, 0.0033403, 0.015329, 0.33764, 0.0016935, 0.19729,
        0.70073, 0.13588, 0.035512, 0.092544, 0.3196, 0.68831, 0.71923, 0.028019, 0.019818,
        0.028593, 0.14629, 0.14232, 0.41054, 0.33414,
      ]),
      2023,
    ),
    listOecdNasuUseSectorSharedCode.of(
      { hotels: 0.68323, food_service: 0.68323, legal_account: 0.0051858, prof_other: 0.023265 },
      2023,
    ),
  ),
  FRA: listEurostatNaio.of(
    row(INDUSTRIES)([
      0.1394, 0.00060626, 0.40389, 0.1376, 0.10712, 0.0059591, 0.061879, 0.18353, 0.062338,
      0.090055, 0.61186, 0.16827, 0.086772, 0.70531, 0.81952, 0.13964, 0.071929, 0.63645, 0.70185,
      0.083848, 0.015612, 0.066869, 0.0031661, 0.085841, 0.15439, 0.2237, 0.33158, 0.34163,
    ]),
    2022,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          retail: 'CPA_G45 + CPA_G47',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          real_estate: 'CPA_L68A + CPA_L68B',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
          personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
      ),
    },
  ),
  GBR: joined(
    listOecdNasuUse.of(
      row(columns)([
        0.25969, 0.00082482, 0.34915, 0.19173, 0.042289, 0.031925, 0.018545, 0.20511, 0.0051536,
        0.11676, 0.71407, 0.23029, 0.037737, 0.13221, 0.25509, 0.40778, 0.82309, 0.15822, 0.01487,
        0.14258, 0.073617, 0.21683, 0.49886, 0.71503,
      ]),
      2024,
    ),
    listOecdNasuUseSectorSharedCode.of(
      { hotels: 0.72752, food_service: 0.72752, legal_account: 0.010451, prof_other: 0.031279 },
      2024,
    ),
  ),
  GRC: joined(
    listEurostatNaio.of(
      row(columns)([
        0.35108, 0.0014178, 0.6002, 0.17904, 0.11538, 0.024898, 0.21099, 0.37477, 0.034705, 0.36278,
        0.36599, 0.085976, 0.022909, 0.45279, 0.35396, 0.34673, 0.71966, 0.26432, 0.027478, 0.27154,
        0.30429, 0.34579, 0.57581, 0.49433,
      ]),
      2020,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.93449, food_service: 0.93449, legal_account: 0.012922, prof_other: 0.010177 },
      2020,
    ),
  ),
  HRV: listEurostatNaio.of(
    row(INDUSTRIES)([
      0.29659, 0.004152, 0.59102, 0.26963, 0.15621, 0.026407, 0.19023, 0.33976, 0.0024345, 0.30854,
      0.31574, 0.17836, 0.040978, 0.90852, 0.89881, 0.36505, 0.19047, 0.48519, 0.78985, 0.013944,
      0.030845, 0.35522, 0.0043804, 0.12765, 0.23672, 0.38353, 0.389, 0.30665,
    ]),
    2021,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          retail: 'CPA_G45 + CPA_G47',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          real_estate: 'CPA_L68A + CPA_L68B',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
          personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
      ),
    },
  ),
  HUN: listEurostatNaio.of(
    row(INDUSTRIES)([
      0.13104, 0.21271, 0.31569, 0.056254, 0.070422, 0.0019473, 0.0023554, 0.20368, 0.0041684,
      0.10732, 0.74513, 0.056989, 0.044196, 0.65263, 0.91204, 0.13403, 0.34803, 0.45828, 0.66727,
      0.038654, 0.0061359, 0.056103, 0.0040487, 0.14172, 0.19011, 0.1554, 0.43782, 0.42964,
    ]),
    2024,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          retail: 'CPA_G45 + CPA_G47',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          real_estate: 'CPA_L68A + CPA_L68B',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
          personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
      ),
    },
  ),
  IDN: joined(
    listFigaro.of(
      row(columns)([
        0.4454, 0, 0.5844, 0.179, 0.1428, 0.06423, 0.2199, 0.3112, 0.01485, 0.2615, 0.333, 0.3928,
        0.2541, 0.3997, 0.3896, 0.266, 0.582, 0.2413, 0.02688, 0.4532, 0.2013, 0.6624, 0.07507,
        0.6418,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: household final consumption (P3_S14) of ID products in ID over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.6634, food_service: 0.6634, legal_account: 0.1542, prof_other: 0.08574 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, ID: household final consumption (P3_S14) of ID products in ID over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  IND: joined(
    listFigaro.of(
      row(columns)([
        0.4901, 0.00228, 0.6797, 0.257, 0.119, 0.02651, 0.09657, 0.2693, 0.001605, 0.2017, 0.335,
        0.3341, 0.1643, 0.2209, 0.4405, 0.6243, 0.9527, 0.006102, 0.02278, 0.4445, 0.6558, 0.9147,
        0.1866, 0.4324,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: household final consumption (P3_S14) of IN products in IN over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.4402, food_service: 0.4402, legal_account: 0.0475, prof_other: 0.02317 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IN: household final consumption (P3_S14) of IN products in IN over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  IRL: joined(
    listFigaro.of(
      row(columns)([
        0.1005, 0.05127, 0.1217, 0.0221, 0.007387, 0.005635, 0.00176, 0.2995, 0.01578, 0.03669,
        0.897, 0.04226, 0.02259, 0.01222, 0.04264, 0.06139, 0.8239, 0.01283, 0.04864, 0.2249,
        0.2324, 0.2077, 0.5217, 0.7201,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: household final consumption (P3_S14) of IE products in IE over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.7603, food_service: 0.7603, legal_account: 0.01267, prof_other: 0.008674 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, IE: household final consumption (P3_S14) of IE products in IE over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  ITA: joined(
    listEurostatNaio.of(
      row(columns)([
        0.26411, 0.037226, 0.35842, 0.10984, 0.10172, 0.0075162, 0.02893, 0.17854, 0.038134,
        0.31429, 0.66955, 0.22319, 0.080266, 0.11278, 0.15867, 0.67271, 0.7215, 0.070513, 0.011768,
        0.12565, 0.1565, 0.18722, 0.2944, 0.7772,
      ]),
      2022,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.72449, food_service: 0.72449, legal_account: 0.04363, prof_other: 0.027844 },
      2022,
    ),
  ),
  JPN: joined(
    listFigaro.of(
      row(columns)([
        0.1905, 0.05131, 0.4707, 0.09365, 0.1024, 0.01996, 0.09133, 0.2675, 0.006962, 0.1788,
        0.3039, 0.3166, 0.2692, 0.2241, 0.2255, 0.9283, 0.7785, 0.06447, 0.01895, 0.2592, 0.4688,
        0.1811, 0.3798, 0.7083,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: household final consumption (P3_S14) of JP products in JP over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.6495, food_service: 0.6495, legal_account: 0.3334, prof_other: 0.1129 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, JP: household final consumption (P3_S14) of JP products in JP over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  KAZ: listOecdNasuUse.of(
    row(INDUSTRIES)([
      0.47093, 0.0064126, 0.61034, 0.28315, 0.056673, 0.0012649, 0.32237, 0.44026, 0.0048863,
      0.19689, 0.654, 0.18122, 0.22651, 0.18526, 0.84862, 0.31371, 0.30362, 0.29691, 0.85641,
      0.014082, 0.0043709, 0.15607, 0, 0.38327, 0.73158, 0.12354, 0.72231, 0.8913,
    ]),
    2024,
  ),
  KOR: joined(
    listFigaro.of(
      row(columns)([
        0.2172, 0.003416, 0.3103, 0.1222, 0.02376, 0.008798, 0.05684, 0.1507, 0.00475, 0.2718,
        0.6363, 0.1482, 0.08007, 0.1944, 0.2441, 0.7069, 0.5998, 0.07737, 0.01388, 0.4156, 0.2134,
        0.4083, 0.5847, 0.6298,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: household final consumption (P3_S14) of KR products in KR over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.4621, food_service: 0.4621, legal_account: 0.02078, prof_other: 0.01395 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, KR: household final consumption (P3_S14) of KR products in KR over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  LTU: joined(
    listEurostatNaio.of(
      row(columns4)([
        0.2383, 0, 0.28991, 0.1316, 0.052429, 0.082497, 0.36563, 0.023759, 0.28742, 0.7865,
        0.053613, 0.02314, 0.21833, 0.25293, 0.56958, 0.57584, 0.10078, 0.0086545, 0.12421, 0.16838,
        0.28718, 0.44735, 0.72508,
      ]),
      2020,
      {
        at: words(
          'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
          {
            agri: 'CPA_A01 + CPA_A02 + CPA_A03',
            mining: 'CPA_B',
            mfg_food: 'CPA_C10-12',
            mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
            mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
            mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
            utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
            construction: 'CPA_F',
            wholesale: 'CPA_G46',
            retail: 'CPA_G45 + CPA_G47',
            transport: 'CPA_H49 + CPA_H50 + CPA_H51',
            logistics: 'CPA_H52 + CPA_H53',
            info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
            banking: 'CPA_K64 + CPA_K66',
            insurance: 'CPA_K65',
            real_estate: 'CPA_L68A + CPA_L68B',
            admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
            public_admin: 'CPA_O + CPA_U',
            education: 'CPA_P',
            health: 'CPA_Q86',
            social_care: 'CPA_Q87_88',
            arts_sport: 'CPA_R90-92 + CPA_R93',
            personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
          },
        ),
      },
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.80766, food_service: 0.80766, legal_account: 0.043884, prof_other: 0.02601 },
      2020,
    ),
  ),
  LUX: joined(
    listEurostatNaio.of(
      row(columns)([
        0.08265, 0, 0.012288, 0.032161, 0.016488, 0.019922, 0.027493, 0.24401, 0.028723, 0.026683,
        0.74273, 0.052641, 0.010908, 0.035777, 0.0039271, 0.091504, 0.56074, 0.030682, 0.032038,
        0.034446, 0.21094, 0.21085, 0.35459, 0.59325,
      ]),
      2022,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.72955, food_service: 0.72955, legal_account: 0.0018481, prof_other: 0.0027642 },
      2022,
    ),
  ),
  LVA: joined(
    listEurostatNaio.of(
      row(columns)([
        0.14812, 0.0078421, 0.45696, 0.02065, 0.037057, 0.012192, 0.049085, 0.28472, 0.0033632,
        0.069606, 0.67173, 0.12177, 0.010448, 0.14971, 0.19842, 0.6995, 0.63569, 0.13533, 0.0087024,
        0.19557, 0.34763, 0.12234, 0.51933, 0.55055,
      ]),
      2020,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.91882, food_service: 0.91882, legal_account: 0.0072866, prof_other: 0.016747 },
      2020,
    ),
  ),
  MEX: joined(
    listFigaro.of(
      row(columns)([
        0.1549, 0.0004755, 0.6786, 0.2176, 0.2666, 0.08199, 0.116, 0.3959, 0.0022, 0.4474, 0.4657,
        0.6506, 0.2731, 0.59, 0.6768, 0.6191, 0.7897, 0.08571, 0.005808, 0.237, 0.1931, 0.4505,
        0.8655, 0.9282,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: household final consumption (P3_S14) of MX products in MX over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.9367, food_service: 0.9367, legal_account: 0.06392, prof_other: 0.0541 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, MX: household final consumption (P3_S14) of MX products in MX over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  MKD: joined(
    listOecdNasuUse.of(
      row(columns)([
        0.30973, 0.0097449, 0.50816, 0.067777, 0.0083358, 0.0023062, 0.042291, 0.28168, 0.0054678,
        0.41935, 0.42708, 0.12066, 0.041925, 0.21619, 0.5539, 0.73894, 0.89546, 0.047472, 0.0010536,
        0.193, 0.15757, 0.29781, 0.52645, 0.49902,
      ]),
      2020,
    ),
    listOecdNasuUseSectorSharedCode.of(
      { hotels: 0.6601, food_service: 0.6601, legal_account: 0.0006303, prof_other: 0.0041345 },
      2020,
    ),
  ),
  MLT: joined(
    listEurostatNaio.of(
      row(columns5)([
        0.18802, 0.47098, 0.047874, 0.050272, 0.0050961, 0.083397, 0.92759, 0.054245, 0.021705,
        0.0589, 0.073528, 0.3562, 0.61724, 0.024492, 0.016355, 0.19014, 0.14588, 0.17028, 0.013643,
        0.52683,
      ]),
      2020,
      {
        at: words(
          'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
          {
            agri: 'CPA_A01 + CPA_A02 + CPA_A03',
            mfg_food: 'CPA_C10-12',
            mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
            mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
            construction: 'CPA_F',
            wholesale: 'CPA_G46',
            retail: 'CPA_G45 + CPA_G47',
            transport: 'CPA_H49 + CPA_H50 + CPA_H51',
            logistics: 'CPA_H52 + CPA_H53',
            info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
            banking: 'CPA_K64 + CPA_K66',
            insurance: 'CPA_K65',
            real_estate: 'CPA_L68A + CPA_L68B',
            admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
            public_admin: 'CPA_O + CPA_U',
            education: 'CPA_P',
            health: 'CPA_Q86',
            social_care: 'CPA_Q87_88',
            arts_sport: 'CPA_R90-92 + CPA_R93',
            personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
          },
        ),
      },
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.90007, food_service: 0.90007, legal_account: 0.055682, prof_other: 0.018769 },
      2020,
    ),
  ),
  NLD: joined(
    listOecdNasuUse.of(
      row(columns)([
        0.066176, 0.0018182, 0.15533, 0.098558, 0.037058, 0.0030162, 0.062229, 0.2087, 0.0020014,
        0.10853, 0.83274, 0.13395, 0.033343, 0.10084, 0.2366, 0.85166, 0.63491, 0.083895, 0.013574,
        0.10256, 0.14402, 0.086694, 0.53542, 0.37779,
      ]),
      2024,
    ),
    listOecdNasuUseSectorSharedCode.of(
      { hotels: 0.80185, food_service: 0.80185, legal_account: 0.035394, prof_other: 0.024698 },
      2024,
    ),
  ),
  NOR: joined(
    listFigaro.of(
      row(columns)([
        0.07344, 0.005911, 0.291, 0.1178, 0.06678, 0.02231, 0.07033, 0.2913, 0.007921, 0.2954,
        0.3292, 0.09547, 0.2253, 0.1155, 0.2085, 0.6124, 0.5974, 0.1089, 0.07178, 0.06218, 0.1192,
        0.1001, 0.4051, 0.2568,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: household final consumption (P3_S14) of NO products in NO over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.8147, food_service: 0.8147, legal_account: 0.03092, prof_other: 0.01985 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, NO: household final consumption (P3_S14) of NO products in NO over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  POL: joined(
    listEurostatNaio.of(
      row(columns6)([
        0.21235, 0.093065, 0.38669, 0.16783, 0.10208, 0.0044957, 0.064362, 0.2823, 0.073781,
        0.13359, 0.46333, 0.19584, 0.45546, 0.66848, 0.64812, 0.19699, 0.013837, 0.1131, 0.16793,
        0.15186, 0.28372, 0.53148,
      ]),
      2020,
      {
        at: words(
          'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
          {
            agri: 'CPA_A01 + CPA_A02 + CPA_A03',
            mining: 'CPA_B',
            mfg_food: 'CPA_C10-12',
            mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
            mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
            mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
            mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
            utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
            construction: 'CPA_F',
            wholesale: 'CPA_G46',
            retail: 'CPA_G45 + CPA_G47',
            info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
            banking: 'CPA_K64 + CPA_K66',
            insurance: 'CPA_K65',
            real_estate: 'CPA_L68A + CPA_L68B',
            admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
            public_admin: 'CPA_O + CPA_U',
            education: 'CPA_P',
            health: 'CPA_Q86',
            social_care: 'CPA_Q87_88',
            arts_sport: 'CPA_R90-92 + CPA_R93',
            personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
          },
        ),
      },
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.72553, food_service: 0.72553, legal_account: 0.046222, prof_other: 0.020678 },
      2020,
    ),
  ),
  PRT: joined(
    listEurostatNaio.of(
      row(columns)([
        0.20949, 0.0016316, 0.45486, 0.13187, 0.062779, 0.0051295, 0.01731, 0.21689, 0.0051468,
        0.39776, 0.77242, 0.094721, 0.088774, 0.18819, 0.24854, 0.6152, 0.73871, 0.060874, 0.02442,
        0.20003, 0.29011, 0.4258, 0.4873, 0.72252,
      ]),
      2020,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.84794, food_service: 0.84794, legal_account: 0.04391, prof_other: 0.043082 },
      2020,
    ),
  ),
  ROU: joined(
    listFigaro.of(
      row(columns)([
        0.4071, 0.09103, 0.6502, 0.2125, 0.08527, 0.06625, 0.1507, 0.2739, 0.01484, 0, 0.7392,
        0.1728, 0.03138, 0.18, 0.114, 0.4095, 0.8036, 0.1498, 0.01387, 0.1694, 0.2404, 1, 0.4681,
        0.4573,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: household final consumption (P3_S14) of RO products in RO over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.6212, food_service: 0.6212, legal_account: 0.1176, prof_other: 0.07578 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RO: household final consumption (P3_S14) of RO products in RO over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  RUS: joined(
    listFigaro.of(
      row(columns)([
        0.3067, 0.01103, 0.6554, 0.2488, 0.09118, 0.0159, 0.1155, 0.1786, 0.003941, 0.2629, 0.8226,
        0.1967, 0.02535, 0.276, 0.3811, 0.5044, 0.5348, 0.05096, 0.0128, 0.2423, 0.4169, 0.3858,
        0.523, 0.593,
      ]),
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: household final consumption (P3_S14) of RU products in RU over the output of the industries (all uses, all countries)',
      },
    ),
    listFigaroSectorSharedCode.of(
      { hotels: 0.7972, food_service: 0.7972, legal_account: 0.07905, prof_other: 0.02319 },
      2024,
      {
        at: 'FIGARO naio_10_fcp_ii4, 2024, RU: household final consumption (P3_S14) of RU products in RU over the output of the industries (all uses, all countries)',
      },
    ),
  ),
  SVK: listEurostatNaio.of(
    row(INDUSTRIES)([
      0.21101, 0.053806, 0.5138, 0.09398, 0.060646, 0.0044413, 0.0058285, 0.28368, 0.038333,
      0.14564, 0.49127, 0.10161, 0.061207, 0.47073, 0.95086, 0.19638, 0.29894, 0.62791, 0.76839,
      0.013039, 0.030985, 0.065055, 0.0033469, 0.10313, 0.13009, 0.18587, 0.56746, 0.46003,
    ]),
    2020,
    {
      at: words(
        'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ',
        {
          agri: 'CPA_A01 + CPA_A02 + CPA_A03',
          mining: 'CPA_B',
          mfg_food: 'CPA_C10-12',
          mfg_light: 'CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process: 'CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal: 'CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh: 'CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities: 'CPA_D + CPA_E36 + CPA_E37-39',
          construction: 'CPA_F',
          wholesale: 'CPA_G46',
          retail: 'CPA_G45 + CPA_G47',
          transport: 'CPA_H49 + CPA_H50 + CPA_H51',
          logistics: 'CPA_H52 + CPA_H53',
          hotels: 'CPA_I55',
          food_service: 'CPA_I56',
          info_comms: 'CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking: 'CPA_K64 + CPA_K66',
          insurance: 'CPA_K65',
          real_estate: 'CPA_L68A + CPA_L68B',
          legal_account: 'CPA_M69',
          prof_other: 'CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M70',
          admin_support: 'CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin: 'CPA_O + CPA_U',
          education: 'CPA_P',
          health: 'CPA_Q86',
          social_care: 'CPA_Q87_88',
          arts_sport: 'CPA_R90-92 + CPA_R93',
          personal_household: 'CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
      ),
    },
  ),
  SVN: joined(
    listEurostatNaio.of(
      row(columns)([
        0.38794, 0.0079729, 0.41167, 0.066351, 0.015589, 0.0044138, 0.01302, 0.32153, 0.0060539,
        0.21083, 0.68153, 0.041576, 0.08771, 0.13468, 0.36335, 0.52279, 0.67534, 0.091826, 0.012969,
        0.10691, 0.13881, 0.2939, 0.48938, 0.49123,
      ]),
      2020,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.8136, food_service: 0.8136, legal_account: 0.041217, prof_other: 0.022922 },
      2020,
    ),
  ),
  SWE: joined(
    listEurostatNaio.of(
      row(columns)([
        0.06198, 0.0076746, 0.38058, 0.020562, 0.030811, 0.0021609, 0.012105, 0.25262, 0.00025018,
        0.22904, 0.72532, 0.21574, 0.033349, 0.067797, 0.28709, 0.71557, 0.57875, 0.14683,
        0.0080531, 0.045694, 0.090044, 0.14055, 0.40294, 0.35756,
      ]),
      2023,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.82374, food_service: 0.82374, legal_account: 0.00090798, prof_other: 0.011857 },
      2023,
    ),
  ),
  TUR: joined(
    listEurostatNaio.of(
      row(columns)([
        0.33057, 0.041398, 0.63799, 0.35886, 0.07621, 0.0121, 0.15049, 0.11883, 0.0098579, 0.34075,
        0.35713, 0.34234, 0.10025, 0.18954, 0.30347, 0.28046, 0.70712, 0.18158, 0.044346, 0.20586,
        0.13975, 0.63023, 0.72708, 0.46988,
      ]),
      2023,
    ),
    listEurostatNaioSectorSharedCode.of(
      { hotels: 0.83893, food_service: 0.83893, legal_account: 0.096834, prof_other: 0.027605 },
      2023,
    ),
  ),
  TWN: joined(
    measured(
      share(
        row(columns7)([
          0.36734, 0, 0.45186, 0.090832, 0.015251, 0.013276, 0.04682, 0.14701, 0.002618, 0.16075,
          0.58574, 0.2414, 0.11771, 0.26888, 0.31183, 0.69267, 0.69861, 0.14125, 0.035944, 0.50405,
        ]),
      ),
      from.wiod2016.at(
        'WIOD 2016 release, national input-output table TWN, 2014: CONS_h over domestic use of the products of this kind of business',
        2014,
        words('Year 2014, the newest of this database. Only what households pay ', {
          real_estate:
            'themselves. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
          rest: 'themselves',
        }),
      ),
    ),
    modelled(
      share(
        row(columns8)([0.66996, 0.66996, 0.0015077, 0.008482, 0.33532, 0.33532, 0.74556, 0.80191]),
      ),
      from.wiod2016.at(
        'WIOD 2016 release, national input-output table TWN, 2014: CONS_h over domestic use of the products of this kind of business',
        2014,
        'Year 2014, the newest of this database. The table groups this kind of business with another: both get the group figure',
      ),
      method.sectorSharedCode,
    ),
  ),
  USA: listOecdNasuUse.of(
    row(INDUSTRIES)([
      0.14785, 0.00014984, 0.55516, 0.18394, 0.22556, 0.025688, 0.14918, 0.40006, 0, 0.28735,
      0.82074, 0.38557, 0.040091, 0.66617, 0.76709, 0.23844, 0.25798, 0.65326, 0.60611, 0.22455,
      0.024453, 0.099426, 0.0046419, 0.27322, 0.94556, 0.98829, 0.6831, 0.75912,
    ]),
    2024,
  ),
} satisfies ByCountry;
