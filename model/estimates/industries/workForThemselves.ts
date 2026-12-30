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
const columns11 = [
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
const columns12 = [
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
const columns13 = [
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
const columns14 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'prof_other',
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
const columns28 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'real_estate',
  'arts_sport',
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
  'logistics',
  'prof_other',
  'social_care',
] as const;
const columns39 = [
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
    0.8671, 0, 0.07129, 0.1117, 0.07992, 0.1237, 0.03274, 0.005382, 0.2624, 0.09959, 0.2019, 0.1225,
    0.04818, 0.08127, 0.08979, 0.06292, 0.008838, 0, 0.1571, 0.2838, 0.1886, 0.07631, 0, 0.01815,
    0.02521, 0, 0.08204, 0.3834,
  ]),
  2026,
  { at: 'Median of 11 countries: Europe and Central Asia, Upper-middle income' },
);
const highIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.4619, 0, 0.07007, 0.0829, 0.06243, 0.07007, 0.05673, 0.002834, 0.2305, 0.107, 0.128, 0.1227,
    0.08623, 0.09325, 0.1281, 0.1084, 0.03795, 0.01175, 0.2446, 0.2499, 0.2491, 0.1198, 0, 0.03823,
    0.06405, 0.05302, 0.205, 0.3165,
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
    0.4619, 0.05603, 0.2153, 0.282, 0.1651, 0.3392, 0.1657, 0.01533, 0.3336, 0.119, 0.3372, 0.3781,
    0.1712, 0.05314, 0.3606, 0.1578, 0.03115, 0, 0.1197, 0.2659, 0.3313, 0.1947, 0.004796, 0.03435,
    0.06275, 0.08572, 0.2672, 0.3837,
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
    0.779, 0.04864, 0.2797, 0.3377, 0.1805, 0.3039, 0.1463, 0.03976, 0.1423, 0.2914, 0.5689, 0.4794,
    0.09401, 0.1057, 0.3268, 0.06053, 0.04134, 0, 0.3726, 0.1396, 0.2241, 0.1473, 0, 0.02886,
    0.0301, 0, 0.2357, 0.3059,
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
    0.8874, 0.4432, 0.6041, 0.6165, 0.5665, 0.507, 0.6041, 0.2337, 0.408, 0.6891, 0.834, 0.3824,
    0.3744, 0.01926, 0.6388, 0.2007, 0.1577, 0, 0.3891, 0, 0.2938, 0.09311, 0, 0.04646, 0.09406, 0,
    0.3774, 0.4932,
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
    0.558, 0.06946, 0.3377, 0.4074, 0.1356, 0.3617, 0.102, 0.08639, 0.235, 0.2093, 0.5015, 0.4648,
    0.328, 0.02288, 0.4475, 0.1836, 0.04205, 0.03261, 0.2954, 0.4344, 0.3917, 0.1542, 0.001678,
    0.03728, 0.1565, 0.06617, 0.305, 0.3508,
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
    0.8089, 0.2281, 0.4743, 0.4743, 0.4743, 0.4743, 0.4743, 0, 0.433, 0.164, 0.6235, 0.3464, 0.2653,
    0, 0.4414, 0, 0, 0, 0, 0, 0.2446, 0.06565, 0, 0.02533, 0.07947, 0.05756, 0.09682, 0.2784,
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
    0.4571, 0, 0.07348, 0.1017, 0.06795, 0.09601, 0.05086, 0, 0.08286, 0.07638, 0.1533, 0.1667,
    0.07277, 0.03581, 0.1311, 0.0819, 0.005876, 0.005876, 0.2368, 0.164, 0.1353, 0.06453, 0,
    0.04138, 0.05199, 0.02479, 0.1213, 0.1858,
  ]),
  2026,
);
const lowerMiddleIncome = listOurFill.of(
  row(INDUSTRIES)([
    0.8517, 0.2352, 0.5265, 0.5162, 0.4698, 0.4911, 0.4332, 0.1481, 0.3217, 0.6208, 0.8113, 0.5069,
    0.2437, 0.1058, 0.6388, 0.1201, 0.0812, 0, 0.4753, 0.1414, 0.2938, 0.129, 0.004059, 0.04277,
    0.1225, 0.05671, 0.3532, 0.4086,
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
    0.8591, 0.1109, 0.4562, 0.4937, 0.4299, 0.4837, 0.2146, 0.06077, 0.1059, 0.623, 0.8175, 0.5351,
    0.1655, 0.1645, 0.6836, 0.09407, 0.0812, 0, 0.6105, 0.3388, 0.2856, 0.153, 0.002376, 0.05059,
    0.1274, 0.06818, 0.356, 0.4086,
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
    listIlostatStatusKind.of({ banking: 0.414, insurance: 0.414 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K, 2017',
      note: note.sectorSelfEmployedShare5,
    }),
    listOurFill.of({ utilities: 0.2738, legal_account: 0, prof_other: 0.2841 }, 2026, {
      at: words('Median of ', { utilities: '16', rest: '17' }, ' countries: Low income'),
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
    listOurFill.of({ real_estate: 0.5661 }, 2026, {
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
    row(columns5)([0.7958, 0.7958, 0.7958, 0.7958, 0.7958, 0.327, 0.1742]),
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
        0.4457, 0.4457, 0.4457, 0.4457, 0.4457, 0.4664, 0.4664, 0.1777, 0.1777, 0, 0, 0.2408,
        0.2408,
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
          'banking insurance': 'K',
          'health social_care': 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(
      row(columns8)([0.08639, 0.02288, 0.4475, 0.1836, 0.4344, 0.3917, 0.03728, 0.305, 0.3508]),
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
    row(columns5)([0.4562, 0.4562, 0.4562, 0.4562, 0.4562, 0.6947, 0.1101]),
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
    row(columns5)([0.3947, 0.3947, 0.3947, 0.3947, 0.3947, 0.3464, 0.2446]),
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
      note: note.sectorSelfEmployedShare6,
    }),
  ),
  CMR: joined(
    listIlostatStatusKind.of(
      row(columns10)([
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
      { legal_account: 0, prof_other: 0.2938, admin_support: 0.09311, arts_sport: 0.3774 },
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
      0.932, 0.5881, 0.6534, 0.6724, 0.6724, 0.6444, 0.6444, 0.2738, 0.3389, 0.7462, 0.8657, 0.4299,
      0.251, 0.1048, 0.7715, 0.1549, 0.01211, 0, 0.5661, 0, 0.2841, 0.04951, 0, 0.05041, 0.1398,
      0.0962, 0.3402, 0.5374,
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
      row(columns11)([0.8421, 0.8421, 0.8421, 0.8421, 0.8421, 0.2629, 0.5123, 0, 0, 0.1512]),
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
          'legal_account prof_other': 'M',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ admin_support: 0.09311 }, 2026, {
      at: 'Median of 19 countries: Africa, Lower-middle income',
    }),
  ),
  CPV: listIlostatStatusKind.of(
    row(columns3)([
      0.4743, 0.4743, 0.4743, 0.4743, 0.4743, 0.6235, 0.6235, 0.2653, 0.2653, 0.05353, 0.05353, 0,
      0, 0, 0, 0, 0,
    ]),
    2015,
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
    row(columns12)([0.4262, 0.4262, 0.4262, 0.4262, 0.4262, 0.1485, 0, 0, 0, 0]),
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
        'banking insurance': 'K',
        prof_other: 'M',
        social_care: 'Q',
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
      0, 0, 0.2864, 0.2864, 0, 0,
    ]),
    2025,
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
    row(columns13)([0.5161, 0.5161, 0.5161, 0.5161, 0.5161, 0.3047, 0.3047, 0, 0, 0.2551, 0.08052]),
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
        'banking insurance': 'K',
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
    row(columns14)([0.7791, 0.7791, 0.7791, 0.7791, 0.7791, 0.233, 0]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        logistics: 'H',
        prof_other: 'M',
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
  HND: listIlostatStatusKind.of(row(columns15)([0.3952, 0.3952, 0.3952, 0.3036, 0, 0.4505]), 2025, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { transport: 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
      ' 2025',
    ),
    note: words('Published only for a wider group: ', {
      transport: 'H',
      banking: 'K',
      prof_other: 'M',
      rest: 'C',
    }),
  }),
  HRV: listIlostatStatusKind.of(
    row(columns3)([
      0.08425, 0.08425, 0.08425, 0.08425, 0.08425, 0.096, 0.096, 0.1227, 0.1227, 0.1915, 0.1915, 0,
      0, 0.2758, 0.2758, 0.03908, 0.03908,
    ]),
    2025,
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
      0, 0, 0.2482, 0.2482, 0.08266, 0.08266,
    ]),
    2025,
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
    { mfg_process: 0.09757, mfg_metal: 0.09757, prof_other: 0.09073 },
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
  KOR: listIlostatStatusKind.of({ mfg_food: 0.103 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  KWT: highIncome,
  LAO: listIlostatStatusKind.of(
    { mfg_process: 0.6162, mfg_metal: 0.6162, social_care: 0.09637 },
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { social_care: 'Q,', rest: 'C,' },
        ' 2022',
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
      row(columns13)([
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
    listOurFill.of({ utilities: 0.2738, real_estate: 0.5661 }, 2026, {
      at: words(
        'Median of ',
        { real_estate: '14', utilities: '16' },
        ' countries: Africa, Low income',
      ),
    }),
  ),
  LBY: africaUpperMiddleIncome,
  LCA: listIlostatStatusKind.of(
    row(columns17)([0.3817, 0.3817, 0.3817, 0.3817, 0.3817, 0.4333, 0.4333, 0, 0.3855, 0.05678]),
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
        banking: 'K',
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
      0.1074, 0, 0, 0.1805, 0.1805, 0.04002, 0.04002,
    ]),
    2025,
  ),
  LUX: joined(
    listIlostatStatusKind.of(
      row(columns3)([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.1603, 0.1603]),
      2025,
    ),
    listOurFill.of({ mining: 0 }, 2026, {
      at: 'Median of 32 countries: Europe and Central Asia, High income',
    }),
  ),
  LVA: listIlostatStatusKind.of(
    row(columns3)([
      0.08165, 0.08165, 0.08165, 0.08165, 0.08165, 0.1134, 0.1134, 0.08016, 0.08016, 0.1107, 0.1107,
      0, 0, 0.3005, 0.3005, 0.08007, 0.08007,
    ]),
    2025,
  ),
  MAC: asiaAndThePacificHighIncome,
  MAR: africaLowerMiddleIncome,
  MDA: listIlostatStatusKind.of(
    row(columns3)([
      0.03398, 0.03398, 0.03398, 0.03398, 0.03398, 0.07333, 0.07333, 0.04818, 0.04818, 0, 0, 0, 0,
      0.09116, 0.09116, 0, 0,
    ]),
    2025,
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
    row(columns5)([0.6339, 0.6339, 0.6339, 0.6339, 0.6339, 0.4422, 0.2667]),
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
    row(columns5)([0.151, 0.151, 0.151, 0.151, 0.151, 0.2862, 0.3754]),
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
      row(columns23)([0.9275, 0.9275, 0.9275, 0.9275, 0.9275, 0.3838, 0.9321, 0, 0.2469]),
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
          insurance: 'K',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listIlostatStatusKind.of({ prof_other: 0.2987 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M, 2017',
      note: note.sectorSelfEmployedShare6,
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
      0, 0, 0, 0, 0, 0.01807, 0.01807, 0.07162, 0.07162, 0, 0, 0, 0, 0.1026, 0.1026, 0.0308, 0.0308,
    ]),
    2025,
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
      0.002423, 0.002423, 0.002423, 0.002423, 0.002423, 0.01078, 0.01078, 0.003103, 0.003103, 0, 0,
      0.00524, 0.00524, 0.01946, 0.01946, 0.004966, 0.004966,
    ]),
    2024,
  ),
  ROU: listIlostatStatusKind.of(
    row(columns3)([
      0.02138, 0.02138, 0.02138, 0.02138, 0.02138, 0.0528, 0.0528, 0.09298, 0.09298, 0.03583,
      0.03583, 0, 0, 0.1614, 0.1614, 0.03014, 0.03014,
    ]),
    2025,
  ),
  RUS: listIlostatStatusKind.of(
    row(columns3)([
      0.04956, 0.04956, 0.04956, 0.04956, 0.04956, 0.09336, 0.09336, 0.08623, 0.08623, 0.03738,
      0.03738, 0.006706, 0.006706, 0.08038, 0.08038, 0.03033, 0.03033,
    ]),
    2025,
  ),
  RWA: listIlostatStatusKind.of(
    { mfg_food: 0.5258, mfg_process: 0.5258, mfg_metal: 0.5258, mfg_elec_veh: 0.5258 },
    2025,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
      note: note.sectorSelfEmployedShare,
    },
  ),
  SAU: highIncome,
  SDN: joined(
    listIlostatStatusKind.of(
      row(columns24)([0.3317, 0.3317, 0.3317, 0.3317, 0.3317, 0.251, 0.251, 0, 0.1143, 0]),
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
          insurance: 'K',
          prof_other: 'M',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ arts_sport: 0.3402 }, 2026, {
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
      row(columns25)([0.7832, 0.7832, 0.7832, 0.7832, 0.7832, 0.5298, 0.5298, 0, 0.297]),
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { 'transport logistics': 'H,', banking: 'K,', prof_other: 'M,', rest: 'C,' },
          ' 2018',
        ),
        note: words('Published only for a wider group: ', {
          'transport logistics': 'H',
          banking: 'K',
          prof_other: 'M',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of({ real_estate: 0.5661 }, 2026, {
      at: 'Median of 14 countries: Africa, Low income',
    }),
  ),
  SLV: listIlostatStatusKind.of({ mfg_process: 0.3301 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  SOM: listIlostatStatusKind.of(
    row(columns26)([0.3982, 0.3982, 0.3982, 0.3982, 0.4299, 0.4299, 0.221, 0.221, 0.2841]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { 'transport logistics': 'H,', 'banking insurance': 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        'transport logistics': 'H',
        'banking insurance': 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
  STP: joined(
    listIlostatStatusKind.of(
      row(columns27)([
        0.7177, 0.7177, 0.4586, 0.4586, 0.3835, 0.3835, 0, 0, 0, 0, 0.07904, 0.07904,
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
          'banking insurance': 'K',
          'legal_account prof_other': 'M',
          'health social_care': 'Q',
          rest: 'G',
        }),
      },
    ),
    listOurFill.of(row(columns28)([0.6041, 0.6165, 0.5665, 0.507, 0.6041, 0.3891, 0.3774]), 2026, {
      at: words(
        'Median of ',
        { arts_sport: '19', rest: '20' },
        ' countries: Africa, Lower-middle income',
      ),
    }),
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
    listIlostatStatusKind.of({ insurance: 0, prof_other: 0.1325 }, 2016, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K,', prof_other: 'M,' },
        ' 2016',
      ),
      note: words('Published only for a wider group: ', { insurance: 'K', prof_other: 'M' }),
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
      0, 0, 0.3071, 0.3071, 0.03896, 0.03896,
    ]),
    2025,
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
      0.9085, 0.9085, 0.9085, 0.9085, 0.9085, 0.6052, 0.6052, 0.6385, 0, 0.3223, 0.2292,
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
        insurance: 'K',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  TGO: listIlostatStatusKind.of(
    row(columns32)([0.7797, 0.7797, 0.7797, 0.7797, 0.7797, 0, 0.2353]),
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
  TJK: joined(
    listIlostatStatusKind.of(
      row(columns13)([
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
    listOurFill.of({ real_estate: 0.4753 }, 2026, {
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
    listOurFill.of({ real_estate: 0.6105 }, 2026, {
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
        0.1651, 0.1651, 0.1651, 0.1651, 0.1651, 0.2468, 0.2468, 0.406, 0.406, 0.3596, 0.3596, 0, 0,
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
          'banking insurance': 'K',
          rest: 'C',
        }),
      },
    ),
    listOurFill.of(row(columns36)([0.1197, 0.2659, 0.3313, 0.1947, 0.06275, 0.08572]), 2026, {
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
  VUT: listIlostatStatusKind.of({ mfg_process: 0.7663, prof_other: 0.2337 }, 2025, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { mfg_process: 'C,', prof_other: 'M,' },
      ' 2025',
    ),
    note: words('Published only for a wider group: ', { mfg_process: 'C', prof_other: 'M' }),
  }),
  WSM: joined(
    listIlostatStatusKind.of(
      row(columns38)([0.4337, 0.4337, 0.4337, 0.4337, 0.4337, 0.4043, 0.1238, 0]),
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
          social_care: 'Q',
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
      0.9348, 0.5836, 0.6906, 0.7001, 0.6732, 0.6584, 0.6584, 0.2738, 0.3587, 0.7191, 0.8762, 0.436,
      0.2995, 0.1606, 0.7643, 0.162, 0.05257, 0, 0.6047, 0, 0.2841, 0.04655, 0.009138, 0.0424,
      0.1381, 0.1334, 0.3424, 0.5399,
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
    row(columns12)([0.487, 0.487, 0.487, 0.487, 0.487, 0.3266, 0, 0, 0.4206, 0.08108]),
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
        'banking insurance': 'K',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  GRD: listIlostatStatusKind.of(
    row(columns6)([0.3637, 0.3637, 0.3637, 0.3637, 0.3637, 0, 0.1656]),
    2023,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { banking: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2023',
      ),
      note: words('Published only for a wider group: ', {
        banking: 'K',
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
    listIlostatStatusKind.of(row(columns9)([0, 0, 0, 0, 0, 0]), 2021, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M,', rest: 'C,' },
        ' 2021',
      ),
      note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
    }),
    listIlostatStatusKind.of(
      { retail: 0.2165, transport: 0, logistics: 0, insurance: 0, social_care: 0 },
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { retail: 'G,', insurance: 'K,', social_care: 'Q,', rest: 'H,' },
          ' 2024',
        ),
        note: words('Published only for a wider group: ', {
          retail: 'G',
          insurance: 'K',
          social_care: 'Q',
          rest: 'H',
        }),
      },
    ),
  ),
  PLW: listIlostatStatusKind.of(row(columns9)([0.1419, 0.1419, 0.1419, 0.1419, 0.1419, 0]), 2023, {
    at: words(
      'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
      { prof_other: 'M,', rest: 'C,' },
      ' 2023',
    ),
    note: words('Published only for a wider group: ', { prof_other: 'M', rest: 'C' }),
  }),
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
    row(columns39)([0.2259, 0.2259, 0.2259, 0.2259, 0.2259, 0.0885, 0, 0.07368]),
    2022,
    {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { transport: 'H,', insurance: 'K,', prof_other: 'M,', rest: 'C,' },
        ' 2022',
      ),
      note: words('Published only for a wider group: ', {
        transport: 'H',
        insurance: 'K',
        prof_other: 'M',
        rest: 'C',
      }),
    },
  ),
} satisfies ByCountry;
