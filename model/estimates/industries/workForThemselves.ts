/** Of the people in this kind of business, those who work for themselves. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, joined, noneKnown, words } from '../../kit/number';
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
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'prof_other',
] as const;
const columns9 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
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
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'banking',
  'prof_other',
] as const;
const columns15 = [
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
const columns16 = [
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
const columns17 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'banking',
  'prof_other',
] as const;
const columns18 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'insurance',
  'prof_other',
] as const;
const columns19 = [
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
const columns20 = [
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
const columns21 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
] as const;
const columns22 = [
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
const columns23 = [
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
const columns24 = [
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
const columns25 = [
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
const columns26 = [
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
const columns27 = [
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
] as const;
const columns28 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'prof_other',
] as const;
const columns29 = [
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
const columns30 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'insurance',
  'prof_other',
] as const;
const columns31 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
] as const;
const columns32 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'insurance',
  'prof_other',
] as const;
const columns33 = [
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
const columns34 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'prof_other',
] as const;
const columns35 = [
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
const columns36 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'prof_other',
  'social_care',
] as const;
const columns37 = [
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
const listIlostatStatusKindStatusByRest = guesses(
  'share',
  from.ilostatStatusKind,
  'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, {year}, survey BB:7040',
  {
    error: noneKnown,
    note: 'Public administration alone (O84) accounts for at most 0.82% working for themselves. The survey leaves the self-employed cell blank with an unreliable flag (U). At most 121 of 14,755 people can be outside employee status. Some may have an unknown status. Including international bodies (U99) adds 5,868 workers, of whom 4,085 work for themselves (flagged U). This gives 20.39% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    method: method.statusByRest,
  },
);
const listEurostatNamaEmp = guesses(
  'share',
  from.eurostatNamaEmp,
  'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, {year}',
  {
    error: noneKnown,
    note: 'Employment and pay both cover public administration alone. The domestic accounts count 152,700 people at work and 152,700 employees in {year}. The self-employed count is blank. The difference gives an estimated 0 people at published precision. The labour survey gives 0.09% for O in {year}. It uses a different way of counting workers.',
    method: method.domesticStatusResidual,
  },
);

const europeAndCentralAsiaUpperMiddleIncome = asEstimated(
  middle(
    'sector_self_employed_share',
    'share',
    [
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
      'legal_account',
      'prof_other',
      'admin_support',
      'public_admin',
      'education',
      'health',
      'social_care',
      'arts_sport',
      'personal_household',
    ],
    (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
  ),
);

export const workForThemselves = {
  AFG: asEstimated(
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
    middle(
      'sector_self_employed_share',
      'share',
      ['utilities', 'legal_account', 'prof_other'],
      (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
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
  BDI: asEstimated(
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.2039 }, 2020),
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
  BHR: europeAndCentralAsiaUpperMiddleIncome,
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
  BLZ: asEstimated(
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
    middle(
      'sector_self_employed_share',
      'share',
      [
        'utilities',
        'hotels',
        'food_service',
        'info_comms',
        'legal_account',
        'prof_other',
        'education',
        'arts_sport',
        'personal_household',
      ],
      (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  BRB: listIlostatStatusKind.of(
    row(columns8)([0.1657, 0.1657, 0.1657, 0.1657, 0.1657, 0.1948]),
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
    row(columns9)([0.4562, 0.4562, 0.4562, 0.4562, 0.4562, 0.6947, 0.1101]),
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
  BWA: joined(
    listIlostatStatusKind.of(
      row(columns9)([0.3947, 0.3947, 0.3947, 0.3947, 0.3947, 0.3464, 0.2446]),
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
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.07941 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024, survey BX:15710',
      note: 'Public administration alone (O84) accounts for 8.02% working for themselves. Including international bodies (U99) adds 1,585 workers, of whom at most 0 work for themselves. This gives 7.94% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
  CAN: europeAndCentralAsiaUpperMiddleIncome,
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
  CHN: europeAndCentralAsiaUpperMiddleIncome,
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
  CMR: asEstimated(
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
    middle(
      'sector_self_employed_share',
      'share',
      ['legal_account', 'prof_other', 'admin_support', 'arts_sport'],
      (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  COD: europeAndCentralAsiaUpperMiddleIncome,
  COG: europeAndCentralAsiaUpperMiddleIncome,
  COM: asEstimated(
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
          'legal_account prof_other':
            'M. So few are in one of the two that the survey leaves the number out. It is the total less the others',
          social_care: 'Q',
          rest: 'C',
        }),
      },
    ),
    middle('sector_self_employed_share', 'share', ['admin_support'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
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
  CUB: europeAndCentralAsiaUpperMiddleIncome,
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
    row(columns12)([0.4262, 0.4262, 0.4262, 0.4262, 0.4262, 0.1485, 0.08908, 0.08908, 0.006791, 0]),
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
  DZA: europeAndCentralAsiaUpperMiddleIncome,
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
  FIN: joined(
    listIlostatStatusKind.of(
      row(columns3)([
        0.05673, 0.05673, 0.05673, 0.05673, 0.05673, 0.107, 0.107, 0.1277, 0.1277, 0.1122, 0.1122,
        0.07325, 0.07325, 0.2372, 0.2372, 0.05339, 0.05339,
      ]),
      2025,
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025),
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
    row(columns13)([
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
  GIN: europeAndCentralAsiaUpperMiddleIncome,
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
    row(columns13)([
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
  GUM: europeAndCentralAsiaUpperMiddleIncome,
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
  HKG: europeAndCentralAsiaUpperMiddleIncome,
  HND: listIlostatStatusKind.of(
    row(columns14)([0.3952, 0.3952, 0.3952, 0.3036, 0.01286, 0.4505]),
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
  HTI: europeAndCentralAsiaUpperMiddleIncome,
  HUN: joined(
    listIlostatStatusKind.of(
      row(columns3)([
        0.05104, 0.05104, 0.05104, 0.05104, 0.05104, 0.1369, 0.1369, 0.07837, 0.07837, 0.07883,
        0.07883, 0.1024, 0.1024, 0.2756, 0.2756, 0.05848, 0.05848,
      ]),
      2025,
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration alone. The domestic accounts count 348,350 people at work and 348,350 employees in 2025. The self-employed count is blank. The difference gives an estimated 0 people at published precision. The labour survey gives 0.70% for O in 2025. It uses a different way of counting workers.',
    }),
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
    row(columns15)([0.03419, 0.03419, 0.03419, 0.03419, 0.01175, 0.01175, 0.2824, 0.2824, 0.03289]),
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
  KWT: europeAndCentralAsiaUpperMiddleIncome,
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
  LBR: asEstimated(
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
    middle('sector_self_employed_share', 'share', ['utilities', 'real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  LBY: europeAndCentralAsiaUpperMiddleIncome,
  LCA: listIlostatStatusKind.of(
    row(columns16)([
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
    row(columns17)([0.3651, 0.3651, 0.3651, 0.3651, 0.3651, 0.3288, 0.1668, 0.2393]),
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
  LTU: joined(
    listIlostatStatusKind.of(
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
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration alone. The domestic accounts count 101,580 people at work and 101,580 employees in 2025. The self-employed count is blank. The difference gives an estimated 0 people at published precision. The labour survey gives 0.00% for O in 2025. It uses a different way of counting workers.',
    }),
  ),
  LUX: asEstimated(
    middle('sector_self_employed_share', 'share', ['mining'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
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
  MAC: europeAndCentralAsiaUpperMiddleIncome,
  MAR: europeAndCentralAsiaUpperMiddleIncome,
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
    row(columns18)([0.6444, 0.6444, 0.6444, 0.6444, 0.1646, 0.2409]),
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
    row(columns8)([0.3472, 0.3472, 0.3472, 0.3472, 0.3472, 0.2241]),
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
    row(columns19)([0.7439, 0.7439, 0.7439, 0.7439, 0.7439, 0.4184, 0.7596, 0.1168, 0.1733]),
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
    row(columns20)([0.6724, 0.6724, 0.6724, 0.6724, 0.348, 0.348, 0.3345, 0.2864, 0.2705]),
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
    row(columns21)([0.7891, 0.7891, 0.7891, 0.7891, 0.6078, 0.6078, 0.5766]),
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
  MWI: joined(
    listIlostatStatusKind.of(
      row(columns9)([0.6339, 0.6339, 0.6339, 0.6339, 0.6339, 0.4422, 0.2667]),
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
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.2621 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024, survey BA:1448',
      note: 'Public administration alone (O84) accounts for at most 1.42% working for themselves. The survey leaves the self-employed cell blank with an unreliable flag (U). At most 489 of 34,388 people can be outside employee status. Some may have an unknown status. Including international bodies (U99) adds 21,516 workers, of whom 14,165 work for themselves. This gives 26.21% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
  MYS: europeAndCentralAsiaUpperMiddleIncome,
  NAM: joined(
    listIlostatStatusKind.of({ mfg_food: 0.1872, mfg_light: 0.1872, mfg_process: 0.1872 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2023',
      note: note.sectorSelfEmployedShare,
    }),
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.05198 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2018, survey BA:1468',
      note: 'Public administration alone (O84) accounts for 5.23% working for themselves. Including international bodies (U99) adds 1,035 workers, of whom at most 43 work for themselves (flagged U). This gives 5.20% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
  NCL: listIlostatStatusKind.of(
    row(columns9)([0.151, 0.151, 0.151, 0.151, 0.151, 0.2862, 0.3754]),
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
      row(columns22)([0.9275, 0.9275, 0.9275, 0.9275, 0.9275, 0.3838, 0.9321, 0.04513, 0.2469]),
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
  NIC: europeAndCentralAsiaUpperMiddleIncome,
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
  NZL: europeAndCentralAsiaUpperMiddleIncome,
  OMN: europeAndCentralAsiaUpperMiddleIncome,
  PAN: listIlostatStatusKind.of(
    { mfg_food: 0.533, mfg_process: 0.533, mfg_metal: 0.533, mfg_elec_veh: 0.533 },
    2025,
    {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
      note: note.sectorSelfEmployedShare,
    },
  ),
  PNG: europeAndCentralAsiaUpperMiddleIncome,
  POL: listIlostatStatusKind.of(
    row(columns3)([
      0.07007, 0.07007, 0.07007, 0.07007, 0.07007, 0.1751, 0.1751, 0.1174, 0.1174, 0.1496, 0.1496,
      0.1125, 0.1125, 0.3827, 0.3827, 0.1247, 0.1247,
    ]),
    2025,
  ),
  PRI: europeAndCentralAsiaUpperMiddleIncome,
  PRY: europeAndCentralAsiaUpperMiddleIncome,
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
  PYF: europeAndCentralAsiaUpperMiddleIncome,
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
  SAU: europeAndCentralAsiaUpperMiddleIncome,
  SDN: asEstimated(
    listIlostatStatusKind.of(
      row(columns23)([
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
    middle('sector_self_employed_share', 'share', ['arts_sport'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  SEN: joined(
    listIlostatStatusKind.of({ mfg_process: 0.4833, prof_other: 0.1069 }, 2025, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_process: 'C,', prof_other: 'M,' },
        ' 2025',
      ),
      note: words('Published only for a wider group: ', { mfg_process: 'C', prof_other: 'M' }),
    }),
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.09789 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025, survey BA:13368',
      note: 'Public administration alone (O84) accounts for at most 1.49% working for themselves. The survey leaves the self-employed cell blank with an unreliable flag (U). At most 346 of 23,260 people can be outside employee status. Some may have an unknown status. Including international bodies (U99) adds 6,018 workers, of whom 2,520 work for themselves (flagged U). This gives 9.79% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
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
  SLB: europeAndCentralAsiaUpperMiddleIncome,
  SLE: asEstimated(
    listIlostatStatusKind.of(
      row(columns24)([0.7832, 0.7832, 0.7832, 0.7832, 0.7832, 0.5298, 0.5298, 0.04154, 0.297]),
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  SLV: listIlostatStatusKind.of({ mfg_process: 0.3301 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
    note: note.sectorSelfEmployedShare,
  }),
  SOM: joined(
    listIlostatStatusKind.of(
      row(columns25)([0.495, 0.495, 0.495, 0.495, 0.501, 0.501, 0.1983, 0.1983, 0.138]),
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
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.3446 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2019, survey BA:15656',
      note: 'Public administration alone (O84) accounts for at most 0.47% working for themselves. The survey leaves the self-employed cell blank with an unreliable flag (U). At most 75 of 15,905 people can be outside employee status. Some may have an unknown status. Including international bodies (U99) adds 59,551 workers, of whom 25,930 work for themselves. This gives 34.46% for both groups. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
  STP: asEstimated(
    middle(
      'sector_self_employed_share',
      'share',
      [
        'mfg_food',
        'mfg_light',
        'mfg_process',
        'mfg_metal',
        'mfg_elec_veh',
        'real_estate',
        'arts_sport',
      ],
      (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
    listIlostatStatusKind.of(
      row(columns26)([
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
  SUR: asEstimated(
    listIlostatStatusKind.of(row(columns27)([0.295, 0.295, 0.295, 0.295, 0.2708, 0.2708]), 2022, {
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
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
    row(columns28)([0.5006, 0.5006, 0.5006, 0.5006, 0.5006, 0.3824, 0.3824, 0.4052]),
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
    row(columns29)([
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
    row(columns30)([0.7797, 0.7797, 0.7797, 0.7797, 0.7797, 0.04045, 0.2353]),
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
  TJK: asEstimated(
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.09793 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2016, survey BA:498',
      note: 'Public administration alone (O84) accounts for 9.90% working for themselves. Including international bodies (U99) adds 998 workers, of whom at most 0 work for themselves. This gives 9.79% for both groups. The denominator excludes 4,527 people of unknown status. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
  ),
  TKM: europeAndCentralAsiaUpperMiddleIncome,
  TLS: asEstimated(
    listIlostatStatusKind.of(
      row(columns31)([0.6977, 0.6977, 0.6977, 0.6977, 0.6977, 0.5134]),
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  TON: asEstimated(
    listIlostatStatusKind.of(
      row(columns32)([0.829, 0.829, 0.829, 0.829, 0.829, 0.1368, 0.2124, 0.4109]),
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  TTO: asEstimated(
    listIlostatStatusKind.of(
      row(columns33)([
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
    middle(
      'sector_self_employed_share',
      'share',
      ['real_estate', 'legal_account', 'prof_other', 'admin_support', 'health', 'social_care'],
      (value, where) => estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  TWN: europeAndCentralAsiaUpperMiddleIncome,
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
    row(columns34)([0.7279, 0.7279, 0.7279, 0.7279, 0.5996, 0.5996, 0.1053, 0.5076]),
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
  VCT: europeAndCentralAsiaUpperMiddleIncome,
  VEN: europeAndCentralAsiaUpperMiddleIncome,
  VUT: listIlostatStatusKind.of(
    row(columns35)([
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
  WSM: asEstimated(
    listIlostatStatusKind.of(
      row(columns36)([0.4337, 0.4337, 0.4337, 0.4337, 0.4337, 0.4043, 0.1238, 0.05522]),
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
    middle('sector_self_employed_share', 'share', ['real_estate'], (value, where) =>
      estimated(value, method.fillMedian, from.ourFill.at(where, 2026)),
    ),
  ),
  YEM: europeAndCentralAsiaUpperMiddleIncome,
  ZAF: europeAndCentralAsiaUpperMiddleIncome,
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
        'banking insurance':
          'K. So few are in one of the two that the survey leaves the number out. It is the total less the others',
        prof_other: 'M',
        social_care: 'Q',
        rest: 'C',
      }),
    },
  ),
  GRD: joined(
    listIlostatStatusKind.of(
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
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.2225 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023, survey BA:1193',
      note: 'Public administration alone (O84) accounts for at most 3.25% working for themselves. The survey leaves the self-employed cell blank with an unreliable flag (U). At most 70 of 2,154 people can be outside employee status. Some may have an unknown status. Including international bodies (U99) adds 16,169 workers, of whom 4,006 work for themselves. This gives 22.25% for both groups. The denominator excludes 637 people of unknown status. The combined figure assumes the residual is self-employment. It is an estimate. These totals cannot identify how individual contractors were classified.',
    }),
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
    row(columns8)([0.1805, 0.1805, 0.1805, 0.1805, 0.1805, 0.03824]),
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
      row(columns8)([0.06452, 0.06452, 0.06452, 0.06452, 0.06452, 0.1905]),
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
    row(columns8)([0.1419, 0.1419, 0.1419, 0.1419, 0.1419, 0.0622]),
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
    row(columns37)([0.2259, 0.2259, 0.2259, 0.2259, 0.2259, 0.0885, 0.02439, 0.07368]),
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
