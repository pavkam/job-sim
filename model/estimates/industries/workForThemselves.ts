/** Of the people in this kind of business, those who work for themselves. */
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
  'transport',
  'logistics',
  'social_care',
] as const;
const columns2 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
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
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
  'social_care',
] as const;
const columns5 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'prof_other',
  'social_care',
] as const;
const columns6 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'banking',
  'prof_other',
] as const;
const columns7 = [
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
  'health',
  'social_care',
] as const;
const columns8 = [
  'utilities',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'prof_other',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns9 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'prof_other',
] as const;
const columns10 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'prof_other',
] as const;
const columns11 = [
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
  'health',
  'social_care',
] as const;
const columns12 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'food_service',
  'legal_account',
  'prof_other',
  'social_care',
] as const;
const columns13 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'banking',
  'insurance',
  'prof_other',
  'social_care',
] as const;
const columns14 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'prof_other',
  'social_care',
] as const;
const columns15 = [
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'banking',
  'prof_other',
] as const;
const columns16 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'social_care',
] as const;
const columns17 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'prof_other',
  'social_care',
] as const;
const columns18 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'banking',
  'prof_other',
] as const;
const columns19 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'insurance',
  'prof_other',
] as const;
const columns20 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'hotels',
  'prof_other',
  'social_care',
] as const;
const columns21 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'prof_other',
  'social_care',
] as const;
const columns22 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
] as const;
const columns23 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'hotels',
  'insurance',
  'social_care',
] as const;
const columns24 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'insurance',
  'prof_other',
  'social_care',
] as const;
const columns25 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'prof_other',
] as const;
const columns26 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'prof_other',
] as const;
const columns27 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'real_estate',
  'arts_sport',
] as const;
const columns28 = [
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
const columns29 = [
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
] as const;
const columns30 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
] as const;
const columns31 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'hotels',
  'insurance',
  'prof_other',
  'social_care',
] as const;
const columns32 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'insurance',
  'prof_other',
] as const;
const columns33 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
] as const;
const columns34 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'insurance',
  'prof_other',
] as const;
const columns35 = [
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
] as const;
const columns36 = [
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'health',
  'social_care',
] as const;
const columns37 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'prof_other',
] as const;
const columns38 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'wholesale',
  'transport',
  'logistics',
  'banking',
  'prof_other',
  'social_care',
] as const;
const columns39 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'prof_other',
  'social_care',
] as const;
const columns40 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'insurance',
  'prof_other',
] as const;
const listIlostatStatusKind = guesses(
  'share',
  from.ilostatStatusKind,
  words(
    'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
    {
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
const listOurFill = guesses(
  'share',
  from.ourFill,
  words(
    'Median of ',
    { 'utilities real_estate arts_sport': '7', rest: '8' },
    ' countries: Asia and the Pacific, High income',
  ),
  { error: noneKnown, method: method.fillMedian },
);

const europeAndCentralAsiaUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8723, 0.01406, 0.07129, 0.1117, 0.07992, 0.1275, 0.03398, 0.01912, 0.2624, 0.09959, 0.2019,
    0.1225, 0.04757, 0.09263, 0.1418, 0.09094, 0.006113, 0, 0.1235, 0.2283, 0.1711, 0.08939, 0,
    0.01815, 0.02521, 0.01525, 0.07902, 0.3829,
  ]),
  2026,
  { at: 'Median of 11 countries: Europe and Central Asia, Upper-middle income' },
);
const highIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.4619, 0.02711, 0.07007, 0.08425, 0.06452, 0.07501, 0.05811, 0.02824, 0.2305, 0.1134, 0.128,
    0.1277, 0.08922, 0.1072, 0.1338, 0.117, 0.04751, 0.03848, 0.2515, 0.2499, 0.2491, 0.1245,
    0.002865, 0.04085, 0.06405, 0.07101, 0.205, 0.3165,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        real_estate: '51',
        'mining utilities legal_account prof_other admin_support health social_care arts_sport':
          '52',
        rest: '53',
      },
      ' countries: High income',
    ),
  },
);
const americasHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.4619, 0.05778, 0.2153, 0.282, 0.1651, 0.3432, 0.1657, 0.03455, 0.3344, 0.119, 0.3372, 0.379,
    0.1712, 0.05314, 0.3606, 0.1578, 0.03247, 0.03678, 0.2084, 0.2659, 0.3313, 0.2018, 0.004796,
    0.03435, 0.06275, 0.1125, 0.269, 0.3837,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { 'real_estate legal_account prof_other admin_support health social_care': '8', rest: '9' },
      ' countries: Americas, High income',
    ),
  },
);
const asiaAndThePacificUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.779, 0.05124, 0.2797, 0.3377, 0.1835, 0.3039, 0.1722, 0.04498, 0.1423, 0.2914, 0.5689, 0.4857,
    0.09401, 0.1172, 0.3268, 0.0701, 0.04134, 0.02439, 0.3726, 0.1549, 0.249, 0.1473, 0.0007404,
    0.02886, 0.03602, 0.07475, 0.2508, 0.3055,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { real_estate: '10', mining: '11', rest: '13' },
      ' countries: Asia and the Pacific, Upper-middle income',
    ),
  },
);
const africaLowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8869, 0.4432, 0.6041, 0.6165, 0.5665, 0.5262, 0.6041, 0.2337, 0.408, 0.6891, 0.834, 0.3824,
    0.3744, 0.07882, 0.6388, 0.228, 0.1668, 0, 0.3891, 0.09448, 0.3119, 0.09889, 0.01749, 0.04646,
    0.09406, 0.1512, 0.3774, 0.4932,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        'admin_support arts_sport': '19',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh real_estate legal_account prof_other':
          '20',
        rest: '21',
      },
      ' countries: Africa, Lower-middle income',
    ),
  },
);
const americasUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.558, 0.08359, 0.3378, 0.4074, 0.1356, 0.3617, 0.1148, 0.1083, 0.2378, 0.2093, 0.5015, 0.4654,
    0.328, 0.05463, 0.4475, 0.1836, 0.05571, 0.06664, 0.2954, 0.4344, 0.398, 0.1559, 0.00422,
    0.04486, 0.1565, 0.07763, 0.305, 0.3508,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        'utilities hotels food_service info_comms real_estate legal_account prof_other education arts_sport personal_household':
          '13',
        rest: '14',
      },
      ' countries: Americas, Upper-middle income',
    ),
  },
);
const africaUpperMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8089, 0.2281, 0.4743, 0.4743, 0.4743, 0.4743, 0.4743, 0.1104, 0.4336, 0.164, 0.6235, 0.3464,
    0.2653, 0.05353, 0.4414, 0.1006, 0.03909, 0.01724, 0.2542, 0.1638, 0.2446, 0.06565, 0.004089,
    0.02533, 0.07947, 0.08052, 0.09483, 0.2823,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { real_estate: '4', rest: '5' },
      ' countries: Africa, Upper-middle income',
    ),
  },
);
const asiaAndThePacificHighIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.4582, 0.01227, 0.07499, 0.1032, 0.06946, 0.1125, 0.063, 0.02013, 0.115, 0.123, 0.1533, 0.1667,
    0.09838, 0.05513, 0.1357, 0.0819, 0.05524, 0.01363, 0.2368, 0.1766, 0.1692, 0.091, 0.006109,
    0.04138, 0.05199, 0.06254, 0.1213, 0.1858,
  ]),
  2026,
);
const lowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8591, 0.2359, 0.5742, 0.5162, 0.4698, 0.5028, 0.4471, 0.1802, 0.3278, 0.6185, 0.8113, 0.5079,
    0.2822, 0.1523, 0.6248, 0.1772, 0.09129, 0.004946, 0.3891, 0.1613, 0.3119, 0.1474, 0.008045,
    0.04214, 0.1225, 0.1157, 0.3532, 0.3753,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      {
        real_estate: '36',
        'admin_support arts_sport': '37',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh legal_account prof_other': '38',
        rest: '39',
      },
      ' countries: Lower-middle income',
    ),
  },
);
const asiaAndThePacificLowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8773, 0.1535, 0.5101, 0.4937, 0.4299, 0.5133, 0.219, 0.1331, 0.1059, 0.6185, 0.8175, 0.5351,
    0.1655, 0.2276, 0.6435, 0.1772, 0.09129, 0, 0.4246, 0.2405, 0.2881, 0.1562, 0.00522, 0.02693,
    0.1274, 0.08047, 0.356, 0.3319,
  ]),
  2026,
  {
    at: words(
      'Median of ',
      { real_estate: '10', rest: '11' },
      ' countries: Asia and the Pacific, Lower-middle income',
    ),
  },
);

export const workForThemselves = {
  AFG: joined(
    listIlostatStatusKind.of(
      row(columns)([0.8743, 0.8743, 0.8743, 0.8743, 0.8743, 0.7884, 0.7884, 0.1706]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { 'transport logistics': 'H,', social_care: 'Q,', rest: 'C,' },
          ' 2021',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.2683, legal_account: 0.109, prof_other: 0.2667 }, 2026, {
      at: words('Median of ', { utilities: '16', rest: '17' }, ' countries: Low income'),
    }),
    listIlostatStatusKind.of({ banking: 0.414, insurance: 0.414 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K, 2017',
      note: note.sectorSelfEmployedShare5,
    }),
  ),
  AGO: listIlostatStatusKind.of(
    {
      mfg_food: 0.5901,
      mfg_process: 0.5901,
      mfg_elec_veh: 0.5901,
      logistics: 0.4304,
      prof_other: 0.3113,
    },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        logistics: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  ALB: listIlostatStatusKind.of({ mfg_elec_veh: 0.1659 }, 2024, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2024',
    note: note.sectorSelfEmployedShare,
  }),
  ARM: listIlostatStatusKind.of(
    { mfg_process: 0.07992, mfg_elec_veh: 0.07992, transport: 0.2924, prof_other: 0.07763 },
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  AZE: europeAndCentralAsiaUpperMiddleIncome,
  BDI: joined(
    listIlostatStatusKind.of(
      row(columns2)([0.4808, 0.4808, 0.4808, 0.4808, 0.4808, 0.3603, 0.3603, 0.4691, 0.0962]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { 'transport logistics': 'H,', prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
          ' 2020',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          prof_other: 'M',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.5137 }, 2026, {
      at: 'Median of 14 countries: Africa, Low income',
    }),
  ),
  BEL: listIlostatStatusKind.of(
    row(columns3)([
      0.07933, 0.07933, 0.07933, 0.07933, 0.07933, 0.1572, 0.1572, 0.05521, 0.05521, 0.261, 0.261,
      0.08115, 0.08115, 0.3777, 0.3777, 0.1582, 0.1582,
    ]),
    2025,
  ),
  BEN: listIlostatStatusKind.of(
    row(columns4)([0.6892, 0.6892, 0.6892, 0.6892, 0.6635, 0.6635, 0.3162, 0.3957]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  BFA: listIlostatStatusKind.of(
    row(columns5)([0.7958, 0.7958, 0.7958, 0.7958, 0.7958, 0.327, 0.1742, 0.2353]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  BGR: listIlostatStatusKind.of(
    row(columns3)([
      0.05811, 0.05811, 0.05811, 0.05811, 0.05811, 0.2002, 0.2002, 0.1027, 0.1027, 0.1427, 0.1427,
      0.06452, 0.06452, 0.3252, 0.3252, 0.08045, 0.08045,
    ]),
    2025,
  ),
  BHR: highIncome,
  BHS: listIlostatStatusKind.of(
    row(columns6)([0.3762, 0.3762, 0.3762, 0.3762, 0.3762, 0.05182, 0.2472]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        banking: 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  BLZ: joined(
    listIlostatStatusKind.of(
      row(columns7)([
        0.4457, 0.4457, 0.4457, 0.4457, 0.4457, 0.4664, 0.4664, 0.1777, 0.1777, 0.02868, 0.02868,
        0.2408, 0.2408,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2019',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'banking insurance':
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(
      row(columns8)([0.1083, 0.05463, 0.4475, 0.1836, 0.4344, 0.398, 0.04486, 0.305, 0.3508]),
      2026,
      { at: 'Median of 13 countries: Americas, Upper-middle income' },
    ),
  ),
  BRB: listIlostatStatusKind.of(
    row(columns9)([0.1657, 0.1657, 0.1657, 0.1657, 0.1657, 0.1948]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  BRN: listIlostatStatusKind.of(
    {
      mfg_food: 0.06149,
      mfg_light: 0.06149,
      mfg_process: 0.06149,
      mfg_elec_veh: 0.06149,
      prof_other: 0.1011,
    },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  BTN: listIlostatStatusKind.of(
    row(columns10)([0.4562, 0.4562, 0.4562, 0.4562, 0.4562, 0.6947, 0.1101]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  BWA: listIlostatStatusKind.of(
    row(columns10)([0.3947, 0.3947, 0.3947, 0.3947, 0.3947, 0.3464, 0.2446]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  CAN: americasHighIncome,
  CHL: listIlostatStatusKind.of(
    { mfg_light: 0.2427, mfg_metal: 0.2427, mfg_elec_veh: 0.2427, wholesale: 0.3527 },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { wholesale: 'G,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { wholesale: 'G', rest: 'C' }),
    },
  ),
  CHN: asiaAndThePacificUpperMiddleIncome,
  CIV: joined(
    listIlostatStatusKind.of(
      row(columns)([0.6181, 0.6181, 0.6181, 0.6181, 0.6181, 0.1959, 0.1959, 0.1756]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { 'transport logistics': 'H,', social_care: 'Q,', rest: 'C,' },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listIlostatStatusKind.of({ prof_other: 0.293 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M, 2019',
      note: note.sectorSelfEmployedShare7,
    }),
  ),
  CMR: joined(
    listIlostatStatusKind.of(
      row(columns11)([
        0.6414, 0.6414, 0.6414, 0.6414, 0.6414, 0.7651, 0.7651, 0.5254, 0.5254, 0.7376, 0.7376,
        0.07965, 0.07965, 0.1617, 0.1617,
      ]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'health social_care': 'Q,',
            rest: 'C,',
          },
          ' 2021',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance': 'K',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(
      { legal_account: 0.09448, prof_other: 0.3119, admin_support: 0.09889, arts_sport: 0.3774 },
      2026,
      {
        at: words(
          'Median of ',
          { 'admin_support arts_sport': '19', rest: '20' },
          ' countries: Africa, Lower-middle income',
        ),
      },
    ),
  ),
  COD: listOurFill.of(
    row(INDUSTRIES)([
      0.932, 0.5881, 0.6534, 0.6724, 0.6724, 0.6444, 0.6444, 0.2683, 0.3389, 0.7462, 0.8729, 0.4422,
      0.3212, 0.2005, 0.7715, 0.1875, 0.1053, 0.0107, 0.5137, 0.109, 0.2667, 0.07216, 0.0245,
      0.05041, 0.1398, 0.1032, 0.3418, 0.5086,
    ]),
    2026,
    {
      at: words(
        'Median of ',
        { real_estate: '14', 'utilities arts_sport': '16', rest: '17' },
        ' countries: Africa, Low income',
      ),
    },
  ),
  COG: africaLowerMiddleIncome,
  COM: joined(
    listIlostatStatusKind.of(
      row(columns12)([0.8421, 0.8421, 0.8421, 0.8421, 0.8421, 0.2629, 0.5123, 0, 0, 0.1512]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            logistics: 'H,',
            food_service: 'I,',
            'legal_account prof_other': 'M,',
            social_care: 'Q,',
            rest: 'C,',
          },
          ' 2021',
        ),
        note: words('Published only for a wider group: ', {
          logistics: 'H',
          food_service: 'I',
          'legal_account prof_other':
            'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ admin_support: 0.09889 }, 2026, {
      at: 'Median of 19 countries: Africa, Lower-middle income',
    }),
  ),
  CPV: listIlostatStatusKind.of(
    row(columns3)([
      0.4743, 0.4743, 0.4743, 0.4743, 0.4743, 0.6235, 0.6235, 0.2653, 0.2653, 0.05353, 0.05353,
      0.06506, 0.06506, 0.1648, 0.1648, 0, 0,
    ]),
    2015,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other':
          'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'health social_care':
          'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        rest: 'C',
      }),
    },
  ),
  CUB: americasUpperMiddleIncome,
  CYP: listIlostatStatusKind.of({ mfg_food: 0.09642, mfg_process: 0.09642 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  DEU: listIlostatStatusKind.of(
    row(columns3)([
      0.03064, 0.03064, 0.03064, 0.03064, 0.03064, 0.07752, 0.07752, 0.04126, 0.04126, 0.1202,
      0.1202, 0.09398, 0.09398, 0.2004, 0.2004, 0.07362, 0.07362,
    ]),
    2025,
  ),
  DJI: listIlostatStatusKind.of(
    row(columns13)([0.4262, 0.4262, 0.4262, 0.4262, 0.4262, 0.1485, 0.08908, 0.08908, 0.006791, 0]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          logistics: 'H,',
          'banking insurance': 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        logistics: 'H',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other:
          'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        social_care:
          'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        rest: 'C',
      }),
    },
  ),
  DNK: listIlostatStatusKind.of(
    row(columns3)([
      0.02909, 0.02909, 0.02909, 0.02909, 0.02909, 0.05513, 0.05513, 0.07817, 0.07817, 0.06096,
      0.06096, 0.03154, 0.03154, 0.161, 0.161, 0.04419, 0.04419,
    ]),
    2025,
  ),
  DZA: africaUpperMiddleIncome,
  ESP: listIlostatStatusKind.of(
    row(columns3)([
      0.0829, 0.0829, 0.0829, 0.0829, 0.0829, 0.2114, 0.2114, 0.1315, 0.1315, 0.1517, 0.1517,
      0.09949, 0.09949, 0.3193, 0.3193, 0.07777, 0.07777,
    ]),
    2025,
  ),
  EST: listIlostatStatusKind.of(
    row(columns3)([
      0.05485, 0.05485, 0.05485, 0.05485, 0.05485, 0.093, 0.093, 0.1401, 0.1401, 0.06512, 0.06512,
      0.0417, 0.0417, 0.2864, 0.2864, 0.03072, 0.03072,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care':
          'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        rest: 'C',
      }),
    },
  ),
  ETH: listIlostatStatusKind.of({ mfg_process: 0.674, transport: 0.5724 }, 2021, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { mfg_process: 'C,', transport: 'H,' },
      ' 2021',
    ),
    note: words('Published only for a wider group: ', { mfg_process: 'C', transport: 'H' }),
  }),
  FIN: listIlostatStatusKind.of(
    row(columns3)([
      0.05673, 0.05673, 0.05673, 0.05673, 0.05673, 0.107, 0.107, 0.1277, 0.1277, 0.1122, 0.1122,
      0.07325, 0.07325, 0.2372, 0.2372, 0.05339, 0.05339,
    ]),
    2025,
  ),
  FJI: listIlostatStatusKind.of(
    {
      mfg_light: 0.1463,
      mfg_process: 0.1463,
      mfg_metal: 0.1463,
      mfg_elec_veh: 0.1463,
      prof_other: 0.1097,
    },
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  GAB: listIlostatStatusKind.of(
    row(columns14)([
      0.5161, 0.5161, 0.5161, 0.5161, 0.5161, 0.3047, 0.3047, 0.08558, 0.08558, 0.2551, 0.08052,
    ]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'transport logistics': 'H,',
          'banking insurance': 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  GHA: listIlostatStatusKind.of(
    { mfg_food: 0.8064, mfg_process: 0.8064, mfg_elec_veh: 0.8064 },
    2025,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
      note: note.sectorSelfEmployedShare,
    },
  ),
  GIN: africaLowerMiddleIncome,
  GMB: listIlostatStatusKind.of(
    {
      mfg_food: 0.5808,
      mfg_light: 0.5808,
      mfg_process: 0.5808,
      mfg_elec_veh: 0.5808,
      prof_other: 0.3596,
    },
    2026,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2026',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  GNB: listIlostatStatusKind.of(
    row(columns14)([
      0.7791, 0.7791, 0.7791, 0.7791, 0.7791, 0.233, 0.233, 0.08731, 0.08731, 0.09811, 0.08326,
    ]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'transport logistics': 'H,',
          'banking insurance': 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other:
          'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  GTM: listIlostatStatusKind.of({ mfg_elec_veh: 0.4425 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  GUM: asiaAndThePacificHighIncome,
  GUY: listIlostatStatusKind.of(
    {
      mfg_food: 0.2927,
      mfg_light: 0.2927,
      mfg_process: 0.2927,
      mfg_elec_veh: 0.2927,
      prof_other: 0.2014,
    },
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  HKG: asiaAndThePacificHighIncome,
  HND: listIlostatStatusKind.of(
    row(columns15)([0.3952, 0.3952, 0.3952, 0.3036, 0.01286, 0.4505]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        banking:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  HRV: listIlostatStatusKind.of(
    row(columns3)([
      0.08425, 0.08425, 0.08425, 0.08425, 0.08425, 0.096, 0.096, 0.1227, 0.1227, 0.1915, 0.1915,
      0.01151, 0.01151, 0.2758, 0.2758, 0.03908, 0.03908,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  HTI: lowerMiddleIncome,
  HUN: listIlostatStatusKind.of(
    row(columns3)([
      0.05104, 0.05104, 0.05104, 0.05104, 0.05104, 0.1369, 0.1369, 0.07837, 0.07837, 0.07883,
      0.07883, 0.1024, 0.1024, 0.2756, 0.2756, 0.05848, 0.05848,
    ]),
    2025,
  ),
  IRL: listIlostatStatusKind.of(
    row(columns3)([
      0.06243, 0.06243, 0.06243, 0.06243, 0.06243, 0.09671, 0.09671, 0.1725, 0.1725, 0.08469,
      0.08469, 0.04751, 0.04751, 0.2236, 0.2236, 0.06362, 0.06362,
    ]),
    2025,
  ),
  IRQ: listIlostatStatusKind.of(
    {
      mfg_food: 0.3919,
      mfg_light: 0.3919,
      mfg_elec_veh: 0.3919,
      transport: 0.6913,
      prof_other: 0.3923,
    },
    2021,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  ISL: listIlostatStatusKind.of(
    row(columns3)([
      0.07501, 0.07501, 0.07501, 0.07501, 0.07501, 0.08646, 0.08646, 0.1396, 0.1396, 0.1149, 0.1149,
      0.04478, 0.04478, 0.2482, 0.2482, 0.08266, 0.08266,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  JAM: listIlostatStatusKind.of(
    { mfg_food: 0.3589, mfg_elec_veh: 0.3589, prof_other: 0.3226 },
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  JOR: listIlostatStatusKind.of({ mfg_process: 0.1259, prof_other: 0.1895 }, 2025, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { mfg_process: 'C,', prof_other: 'M,' },
      ' 2025',
    ),
    note: words('Published only for a wider group: ', { mfg_process: 'C', prof_other: 'M' }),
  }),
  JPN: listIlostatStatusKind.of(
    row(columns16)([0.03419, 0.03419, 0.03419, 0.03419, 0.01175, 0.01175, 0.2824, 0.2824, 0.03289]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'banking insurance': 'K,',
          'legal_account prof_other': 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  KAZ: europeAndCentralAsiaUpperMiddleIncome,
  KEN: listIlostatStatusKind.of(
    { mfg_light: 0.4885, mfg_process: 0.4885, mfg_elec_veh: 0.4885 },
    2021,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2021',
      note: note.sectorSelfEmployedShare,
    },
  ),
  KGZ: listIlostatStatusKind.of({ transport: 0.6871 }, 2023, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H, 2023',
    note: note.sectorSelfEmployedShare3,
  }),
  KHM: listIlostatStatusKind.of(
    { mfg_process: 0.1612, mfg_metal: 0.1612, prof_other: 0.04244, social_care: 0.1301 },
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  KOR: listIlostatStatusKind.of({ mfg_food: 0.103 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  KWT: highIncome,
  LAO: listIlostatStatusKind.of(
    { mfg_process: 0.6172, mfg_metal: 0.6172, social_care: 0.08047 },
    2017,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { social_care: 'Q,', rest: 'C,' },
        ' 2017',
      ),
      note: words('Published only for a wider group: ', { social_care: 'Q', rest: 'C' }),
    },
  ),
  LBN: listIlostatStatusKind.of(
    { mfg_food: 0.3236, mfg_elec_veh: 0.3236, prof_other: 0.4128 },
    2019,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  LBR: joined(
    listIlostatStatusKind.of(
      row(columns14)([
        0.6416, 0.6416, 0.6416, 0.6416, 0.6416, 0.624, 0.624, 0.3679, 0.3679, 0.2645, 0.1736,
      ]),
      2017,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            prof_other: 'M,',
            social_care: 'Q,',
            rest: 'C,',
          },
          ' 2017',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          'banking insurance': 'K',
          prof_other: 'M',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ utilities: 0.2683, real_estate: 0.5137 }, 2026, {
      at: words(
        'Median of ',
        { real_estate: '14', utilities: '16' },
        ' countries: Africa, Low income',
      ),
    }),
  ),
  LBY: africaUpperMiddleIncome,
  LCA: listIlostatStatusKind.of(
    row(columns17)([
      0.3817, 0.3817, 0.3817, 0.3817, 0.3817, 0.4333, 0.4333, 0.01832, 0.3855, 0.05678,
    ]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'transport logistics': 'H,',
          banking: 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        banking:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  LSO: listIlostatStatusKind.of(
    row(columns18)([0.3651, 0.3651, 0.3651, 0.3651, 0.3651, 0.3288, 0.1668, 0.2393]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        banking: 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  LTU: listIlostatStatusKind.of(
    row(columns3)([
      0.05822, 0.05822, 0.05822, 0.05822, 0.05822, 0.08617, 0.08617, 0.08068, 0.08068, 0.1074,
      0.1074, 0.0336, 0.0336, 0.1805, 0.1805, 0.04002, 0.04002,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  LUX: joined(
    listOurFill.of({ mining: 0.02836 }, 2026, {
      at: 'Median of 32 countries: Europe and Central Asia, High income',
    }),
    listIlostatStatusKind.of(
      row(columns3)([
        0.05717, 0.05717, 0.05717, 0.05717, 0.05717, 0.09196, 0.09196, 0.01711, 0.01711, 0.1339,
        0.1339, 0.0324, 0.0324, 0.1592, 0.1592, 0.1603, 0.1603,
      ]),
      2025,
      {
        note: words('Published only for a wider group: ', {
          'wholesale retail':
            'G. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'transport logistics':
            'H. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'hotels food_service':
            'I. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'banking insurance':
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'legal_account prof_other':
            'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'health social_care': 'Q',
          rest: 'C. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        }),
      },
    ),
  ),
  LVA: listIlostatStatusKind.of(
    row(columns3)([
      0.08165, 0.08165, 0.08165, 0.08165, 0.08165, 0.1134, 0.1134, 0.08016, 0.08016, 0.1107, 0.1107,
      0.07858, 0.07858, 0.3005, 0.3005, 0.08007, 0.08007,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  MAC: asiaAndThePacificHighIncome,
  MAR: africaLowerMiddleIncome,
  MDA: listIlostatStatusKind.of(
    row(columns3)([
      0.03398, 0.03398, 0.03398, 0.03398, 0.03398, 0.07333, 0.07333, 0.04818, 0.04818, 0.003393,
      0.003393, 0, 0, 0.09116, 0.09116, 0.001574, 0.001574,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service':
          'I. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care':
          'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        rest: 'C',
      }),
    },
  ),
  MDG: listIlostatStatusKind.of(
    row(columns19)([0.6444, 0.6444, 0.6444, 0.6444, 0.1646, 0.2409]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        insurance: 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  MDV: listIlostatStatusKind.of(
    row(columns9)([0.3472, 0.3472, 0.3472, 0.3472, 0.3472, 0.2241]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  MKD: listIlostatStatusKind.of({ transport: 0.1207 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H, 2025',
    note: note.sectorSelfEmployedShare3,
  }),
  MLI: listIlostatStatusKind.of(
    row(columns20)([0.7439, 0.7439, 0.7439, 0.7439, 0.7439, 0.4184, 0.7596, 0.1168, 0.1733]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', hotels: 'I,', prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        hotels: 'I',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  MLT: listIlostatStatusKind.of(
    row(columns3)([
      0.09729, 0.09729, 0.09729, 0.09729, 0.09729, 0.2038, 0.2038, 0.1958, 0.1958, 0.07481, 0.07481,
      0.05007, 0.05007, 0.2532, 0.2532, 0.05264, 0.05264,
    ]),
    2025,
  ),
  MMR: listIlostatStatusKind.of({ insurance: 0.08705, prof_other: 0.4399 }, 2020, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { insurance: 'K,', prof_other: 'M,' },
      ' 2020',
    ),
    note: words('Published only for a wider group: ', { insurance: 'K', prof_other: 'M' }),
  }),
  MNE: listIlostatStatusKind.of(
    row(columns3)([
      0.1767, 0.1767, 0.1767, 0.1767, 0.1767, 0.179, 0.179, 0.1032, 0.1032, 0.1823, 0.1823, 0, 0,
      0.2838, 0.2838, 0.02426, 0.02426,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  MNG: listIlostatStatusKind.of(
    { mfg_elec_veh: 0.3005, transport: 0.3858, social_care: 0.04509 },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C,', transport: 'H,', social_care: 'Q,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        mfg_elec_veh: 'C',
        transport: 'H',
        social_care: 'Q',
      }),
    },
  ),
  MOZ: listIlostatStatusKind.of(
    row(columns21)([0.6724, 0.6724, 0.6724, 0.6724, 0.348, 0.348, 0.3345, 0.2864, 0.2705]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'transport logistics': 'H,',
          banking: 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        banking: 'K',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  MRT: listIlostatStatusKind.of(
    row(columns22)([0.7891, 0.7891, 0.7891, 0.7891, 0.6078, 0.6078, 0.5766]),
    2019,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  MUS: listIlostatStatusKind.of(
    { mfg_food: 0.2637, mfg_process: 0.2637, prof_other: 0.1079 },
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  MWI: listIlostatStatusKind.of(
    row(columns10)([0.6339, 0.6339, 0.6339, 0.6339, 0.6339, 0.4422, 0.2667]),
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  MYS: asiaAndThePacificUpperMiddleIncome,
  NAM: listIlostatStatusKind.of(
    { mfg_food: 0.1872, mfg_light: 0.1872, mfg_process: 0.1872 },
    2023,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2023',
      note: note.sectorSelfEmployedShare,
    },
  ),
  NCL: listIlostatStatusKind.of(
    row(columns10)([0.151, 0.151, 0.151, 0.151, 0.151, 0.2862, 0.3754]),
    2020,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2020',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  NER: joined(
    listIlostatStatusKind.of(
      row(columns23)([0.9275, 0.9275, 0.9275, 0.9275, 0.9275, 0.3838, 0.9321, 0.04513, 0.2469]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { transport: 'H,', hotels: 'I,', insurance: 'K,', social_care: 'Q,', rest: 'C,' },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', {
          transport: 'H',
          hotels: 'I',
          insurance:
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listIlostatStatusKind.of({ prof_other: 0.2987 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M, 2017',
      note: note.sectorSelfEmployedShare7,
    }),
  ),
  NGA: listIlostatStatusKind.of({ insurance: 0.6203 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K, 2025',
    note: note.sectorSelfEmployedShare5,
  }),
  NIC: lowerMiddleIncome,
  NLD: listIlostatStatusKind.of(
    row(columns3)([
      0.06866, 0.06866, 0.06866, 0.06866, 0.06866, 0.1118, 0.1118, 0.1156, 0.1156, 0.1278, 0.1278,
      0.09058, 0.09058, 0.3762, 0.3762, 0.107, 0.107,
    ]),
    2025,
  ),
  NOR: listIlostatStatusKind.of(
    row(columns3)([
      0.01837, 0.01837, 0.01837, 0.01837, 0.01837, 0.01807, 0.01807, 0.07162, 0.07162, 0.02389,
      0.02389, 0.02138, 0.02138, 0.1026, 0.1026, 0.0308, 0.0308,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service':
          'I. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C. So few are in one of the two that the survey leaves the number out. It is the total less the others',
      }),
    },
  ),
  NPL: listIlostatStatusKind.of(
    {
      mfg_food: 0.3844,
      mfg_process: 0.3844,
      mfg_elec_veh: 0.3844,
      transport: 0.3604,
      prof_other: 0.3796,
    },
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  NZL: asiaAndThePacificHighIncome,
  OMN: highIncome,
  PAN: listIlostatStatusKind.of(
    { mfg_food: 0.533, mfg_process: 0.533, mfg_metal: 0.533, mfg_elec_veh: 0.533 },
    2025,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
      note: note.sectorSelfEmployedShare,
    },
  ),
  PNG: asiaAndThePacificLowerMiddleIncome,
  POL: listIlostatStatusKind.of(
    row(columns3)([
      0.07007, 0.07007, 0.07007, 0.07007, 0.07007, 0.1751, 0.1751, 0.1174, 0.1174, 0.1496, 0.1496,
      0.1125, 0.1125, 0.3827, 0.3827, 0.1247, 0.1247,
    ]),
    2025,
  ),
  PRI: americasHighIncome,
  PRY: americasUpperMiddleIncome,
  PSE: listIlostatStatusKind.of(
    { mfg_elec_veh: 0.333, transport: 0.6512, prof_other: 0.5353 },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C,', transport: 'H,', prof_other: 'M,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        mfg_elec_veh: 'C',
        transport: 'H',
        prof_other: 'M',
      }),
    },
  ),
  PYF: asiaAndThePacificHighIncome,
  QAT: listIlostatStatusKind.of(
    row(columns3)([
      0.002423, 0.002423, 0.002423, 0.002423, 0.002423, 0.01078, 0.01078, 0.003103, 0.003103,
      0.002405, 0.002405, 0.00524, 0.00524, 0.01946, 0.01946, 0.004966, 0.004966,
    ]),
    2024,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service':
          'I. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'banking insurance': 'K',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  ROU: listIlostatStatusKind.of(
    row(columns3)([
      0.02138, 0.02138, 0.02138, 0.02138, 0.02138, 0.0528, 0.0528, 0.09298, 0.09298, 0.03583,
      0.03583, 0.01335, 0.01335, 0.1614, 0.1614, 0.03014, 0.03014,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  RUS: listIlostatStatusKind.of(
    row(columns3)([
      0.04956, 0.04956, 0.04956, 0.04956, 0.04956, 0.09336, 0.09336, 0.08623, 0.08623, 0.03738,
      0.03738, 0.006706, 0.006706, 0.08038, 0.08038, 0.03033, 0.03033,
    ]),
    2025,
  ),
  RWA: listIlostatStatusKind.of(
    { mfg_food: 0.5375, mfg_process: 0.5375, mfg_metal: 0.5375, mfg_elec_veh: 0.5375 },
    2024,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2024',
      note: note.sectorSelfEmployedShare,
    },
  ),
  SAU: highIncome,
  SDN: joined(
    listIlostatStatusKind.of(
      row(columns24)([
        0.3317, 0.3317, 0.3317, 0.3317, 0.3317, 0.251, 0.251, 0.0107, 0.1143, 0.07259,
      ]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'transport logistics': 'H,',
            insurance: 'K,',
            prof_other: 'M,',
            social_care: 'Q,',
            rest: 'C,',
          },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          insurance:
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          prof_other: 'M',
          social_care:
            'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ arts_sport: 0.3418 }, 2026, {
      at: 'Median of 16 countries: Africa, Low income',
    }),
  ),
  SEN: listIlostatStatusKind.of({ mfg_process: 0.4833, prof_other: 0.1069 }, 2025, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { mfg_process: 'C,', prof_other: 'M,' },
      ' 2025',
    ),
    note: words('Published only for a wider group: ', { mfg_process: 'C', prof_other: 'M' }),
  }),
  SGP: listIlostatStatusKind.of(
    { mfg_food: 0.05509, mfg_light: 0.05509, mfg_metal: 0.05509, retail: 0.1081 },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { retail: 'G,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { retail: 'G', rest: 'C' }),
    },
  ),
  SLB: asiaAndThePacificLowerMiddleIncome,
  SLE: joined(
    listIlostatStatusKind.of(
      row(columns25)([0.7832, 0.7832, 0.7832, 0.7832, 0.7832, 0.5298, 0.5298, 0.04154, 0.297]),
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { 'transport logistics': 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
          ' 2018',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          banking:
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          prof_other: 'M',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.5137 }, 2026, {
      at: 'Median of 14 countries: Africa, Low income',
    }),
  ),
  SLV: listIlostatStatusKind.of({ mfg_process: 0.3301 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  SOM: listIlostatStatusKind.of(
    row(columns26)([0.495, 0.495, 0.495, 0.495, 0.501, 0.501, 0.1983, 0.1983, 0.138]),
    2019,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', 'banking insurance': 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  STP: joined(
    listOurFill.of(row(columns27)([0.6041, 0.6165, 0.5665, 0.5262, 0.6041, 0.3891, 0.3774]), 2026, {
      at: words(
        'Median of ',
        { arts_sport: '19', rest: '20' },
        ' countries: Africa, Lower-middle income',
      ),
    }),
    listIlostatStatusKind.of(
      row(columns28)([
        0.7177, 0.7177, 0.4586, 0.4586, 0.3835, 0.3835, 0.05282, 0.05282, 0, 0, 0.07904, 0.07904,
      ]),
      2017,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            'legal_account prof_other': 'M,',
            'health social_care': 'Q,',
            rest: 'G,',
          },
          ' 2017',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance':
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'legal_account prof_other':
            'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          'health social_care': 'Q',
          rest: 'G',
        }),
      },
    ),
  ),
  SUR: joined(
    listIlostatStatusKind.of(row(columns29)([0.295, 0.295, 0.295, 0.295, 0.2708, 0.2708]), 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', { 'transport logistics': 'H', rest: 'C' }),
    }),
    listIlostatStatusKind.of({ insurance: 0.03405, prof_other: 0.1325 }, 2016, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K,', prof_other: 'M,' },
        ' 2016',
      ),
      note: words('Published only for a wider group: ', {
        insurance:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
      }),
    }),
    listOurFill.of({ real_estate: 0.2954 }, 2026, {
      at: 'Median of 13 countries: Americas, Upper-middle income',
    }),
  ),
  SVK: listIlostatStatusKind.of({ mfg_food: 0.0873 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  SVN: listIlostatStatusKind.of(
    row(columns3)([
      0.06516, 0.06516, 0.06516, 0.06516, 0.06516, 0.1178, 0.1178, 0.1173, 0.1173, 0.1117, 0.1117,
      0.03848, 0.03848, 0.3071, 0.3071, 0.03896, 0.03896,
    ]),
    2025,
    {
      note: words('Published only for a wider group: ', {
        'wholesale retail': 'G',
        'transport logistics': 'H',
        'hotels food_service': 'I',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        'legal_account prof_other': 'M',
        'health social_care': 'Q',
        rest: 'C',
      }),
    },
  ),
  SWE: listIlostatStatusKind.of(
    row(columns3)([
      0.062, 0.062, 0.062, 0.062, 0.062, 0.107, 0.107, 0.06883, 0.06883, 0.115, 0.115, 0.0326,
      0.0326, 0.2254, 0.2254, 0.02189, 0.02189,
    ]),
    2025,
  ),
  SWZ: listIlostatStatusKind.of(
    row(columns30)([0.5006, 0.5006, 0.5006, 0.5006, 0.5006, 0.3824, 0.3824, 0.4052]),
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  TCD: listIlostatStatusKind.of(
    row(columns31)([
      0.9085, 0.9085, 0.9085, 0.9085, 0.9085, 0.6052, 0.6052, 0.6385, 0.08625, 0.3223, 0.2292,
    ]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          'transport logistics': 'H,',
          hotels: 'I,',
          insurance: 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        hotels: 'I',
        insurance:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  TGO: listIlostatStatusKind.of(
    row(columns32)([0.7797, 0.7797, 0.7797, 0.7797, 0.7797, 0.04045, 0.2353]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        insurance:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  TJK: joined(
    listIlostatStatusKind.of(
      row(columns14)([
        0.2764, 0.2764, 0.2764, 0.2764, 0.2764, 0.4842, 0.4842, 0.08611, 0.08611, 0.1715, 0.05671,
      ]),
      2016,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'transport logistics': 'H,',
            'banking insurance': 'K,',
            prof_other: 'M,',
            social_care: 'Q,',
            rest: 'C,',
          },
          ' 2016',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          'banking insurance': 'K',
          prof_other: 'M',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.3891 }, 2026, {
      at: 'Median of 36 countries: Lower-middle income',
    }),
  ),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: joined(
    listIlostatStatusKind.of(
      row(columns33)([0.6977, 0.6977, 0.6977, 0.6977, 0.6977, 0.5134]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { transport: 'H,', rest: 'C,' },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', { transport: 'H', rest: 'C' }),
      },
    ),
    listOurFill.of({ real_estate: 0.4246 }, 2026, {
      at: 'Median of 10 countries: Asia and the Pacific, Lower-middle income',
    }),
  ),
  TON: joined(
    listIlostatStatusKind.of(
      row(columns34)([0.829, 0.829, 0.829, 0.829, 0.829, 0.1368, 0.2124, 0.4109]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { logistics: 'H,', insurance: 'K,', prof_other: 'M,', rest: 'C,' },
          ' 2025',
        ),
        note: words('Published only for a wider group: ', {
          logistics: 'H',
          insurance: 'K',
          prof_other: 'M',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.3726 }, 2026, {
      at: 'Median of 10 countries: Asia and the Pacific, Upper-middle income',
    }),
  ),
  TTO: joined(
    listIlostatStatusKind.of(
      row(columns35)([
        0.1651, 0.1651, 0.1651, 0.1651, 0.1651, 0.2468, 0.2468, 0.406, 0.406, 0.3596, 0.3596,
        0.02863, 0.02863,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            'wholesale retail': 'G,',
            'transport logistics': 'H,',
            'hotels food_service': 'I,',
            'banking insurance': 'K,',
            rest: 'C,',
          },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          'banking insurance':
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(row(columns36)([0.2084, 0.2659, 0.3313, 0.2018, 0.06275, 0.1125]), 2026, {
      at: 'Median of 8 countries: Americas, High income',
    }),
  ),
  TWN: asiaAndThePacificHighIncome,
  TZA: listIlostatStatusKind.of(
    { mfg_food: 0.7933, mfg_light: 0.7933, mfg_process: 0.7933, prof_other: 0.172 },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  UGA: listIlostatStatusKind.of(
    row(columns37)([0.7279, 0.7279, 0.7279, 0.7279, 0.5996, 0.5996, 0.1053, 0.5076]),
    2021,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        banking: 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  UZB: listIlostatStatusKind.of(
    row(columns3)([
      0.6016, 0.6016, 0.6016, 0.6016, 0.6016, 0.8627, 0.8627, 0.7272, 0.7272, 0.8003, 0.8003,
      0.03529, 0.03529, 0.1839, 0.1839, 0.02206, 0.02206,
    ]),
    2020,
  ),
  VCT: americasUpperMiddleIncome,
  VEN: lowerMiddleIncome,
  VUT: listIlostatStatusKind.of(
    row(columns38)([
      0.5777, 0.5777, 0.5777, 0.5777, 0.5777, 0.5703, 0.3256, 0.3256, 0.09406, 0.2633, 0.1194,
    ]),
    2019,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          wholesale: 'G,',
          'transport logistics': 'H,',
          banking: 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2019',
      ),
      note: words('Published only for a wider group: ', {
        wholesale: 'G',
        'transport logistics': 'H',
        banking:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  WSM: joined(
    listIlostatStatusKind.of(
      row(columns39)([0.4337, 0.4337, 0.4337, 0.4337, 0.4337, 0.4043, 0.1238, 0.05522]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { logistics: 'H,', prof_other: 'M,', social_care: 'Q,', rest: 'C,' },
          ' 2022',
        ),
        note: words('Published only for a wider group: ', {
          logistics: 'H',
          prof_other: 'M',
          social_care:
            'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.3726 }, 2026, {
      at: 'Median of 10 countries: Asia and the Pacific, Upper-middle income',
    }),
  ),
  YEM: listOurFill.of(
    row(INDUSTRIES)([
      0.9348, 0.5836, 0.6906, 0.7001, 0.6732, 0.6584, 0.6584, 0.2683, 0.3587, 0.7186, 0.8798,
      0.4716, 0.3346, 0.2084, 0.7643, 0.2175, 0.1107, 0.02792, 0.5274, 0.109, 0.2667, 0.07712,
      0.02622, 0.0424, 0.1381, 0.1369, 0.3424, 0.5244,
    ]),
    2026,
    {
      at: words(
        'Median of ',
        {
          real_estate: '15',
          utilities: '16',
          'legal_account prof_other arts_sport': '17',
          rest: '18',
        },
        ' countries: Low income',
      ),
    },
  ),
  ZAF: africaUpperMiddleIncome,
  ZMB: listIlostatStatusKind.of(
    {
      mfg_food: 0.5429,
      mfg_light: 0.5429,
      mfg_process: 0.5429,
      mfg_elec_veh: 0.5429,
      prof_other: 0.4105,
    },
    2024,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2024',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  ZWE: listIlostatStatusKind.of({ transport: 0.3559 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H, 2025',
    note: note.sectorSelfEmployedShare3,
  }),
  GNQ: listIlostatStatusKind.of(
    row(columns13)([0.487, 0.487, 0.487, 0.487, 0.487, 0.3266, 0, 0, 0.4206, 0.08108]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          logistics: 'H,',
          'banking insurance': 'K,',
          prof_other: 'M,',
          social_care: 'Q,',
          rest: 'C,',
        },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        logistics: 'H',
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  GRD: listIlostatStatusKind.of(
    row(columns6)([0.3637, 0.3637, 0.3637, 0.3637, 0.3637, 0.05903, 0.1656]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        banking:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  KIR: listIlostatStatusKind.of(
    {
      mfg_light: 0.8975,
      mfg_process: 0.8975,
      mfg_metal: 0.8975,
      mfg_elec_veh: 0.8975,
      prof_other: 0.3797,
    },
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  MHL: listIlostatStatusKind.of(
    row(columns9)([0.1805, 0.1805, 0.1805, 0.1805, 0.1805, 0.03824]),
    2021,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  NRU: joined(
    listIlostatStatusKind.of(
      row(columns9)([0.06452, 0.06452, 0.06452, 0.06452, 0.06452, 0.1905]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { prof_other: 'M,', rest: 'C,' },
          ' 2021',
        ),
        note: words(
          'Published only for a wider group: ',
          { prof_other: 'M.', rest: 'C.' },
          ' So few are in one of the two that the survey leaves the number out. It is the total less the others',
        ),
      },
    ),
    listIlostatStatusKind.of(
      { retail: 0.2165, transport: 0.1538, logistics: 0.1538, insurance: 0, social_care: 0 },
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { retail: 'G,', insurance: 'K,', social_care: 'Q,', rest: 'H,' },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          retail: 'G',
          insurance:
            'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          social_care:
            'Q. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          rest: 'H. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        }),
      },
    ),
  ),
  PLW: listIlostatStatusKind.of(
    row(columns9)([0.1419, 0.1419, 0.1419, 0.1419, 0.1419, 0.0622]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        prof_other:
          'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        rest: 'C',
      }),
    },
  ),
  SYC: listIlostatStatusKind.of(
    {
      mfg_light: 0.2379,
      mfg_process: 0.2379,
      mfg_metal: 0.2379,
      mfg_elec_veh: 0.2379,
      prof_other: 0.2792,
    },
    2025,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    },
  ),
  TUV: listIlostatStatusKind.of(
    row(columns40)([0.2259, 0.2259, 0.2259, 0.2259, 0.2259, 0.0885, 0.02439, 0.07368]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', insurance: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        insurance:
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
} satisfies ByCountry;
