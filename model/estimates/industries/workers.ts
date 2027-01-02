/** Share of all workers in this kind of business. */
import { INDUSTRIES } from '../../kit/names';
import { estimated, joined, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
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
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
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
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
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
const columns4 = [
  'agri',
  'mining',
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
  'arts_sport',
  'personal_household',
] as const;
const columns5 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'health',
  'social_care',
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
  'arts_sport',
  'personal_household',
] as const;
const columns7 = [
  'agri',
  'mining',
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
] as const;
const columns8 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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
const columns9 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
] as const;
const columns10 = [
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
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns11 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns12 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'banking',
  'insurance',
  'health',
  'social_care',
] as const;
const columns13 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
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
const columns14 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'banking',
  'insurance',
] as const;
const columns15 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns16 = [
  'wholesale',
  'retail',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
] as const;
const columns17 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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
  'arts_sport',
  'personal_household',
] as const;
const columns18 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'health',
  'social_care',
] as const;
const columns19 = [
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
const columns20 = [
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
const columns21 = [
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
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns22 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'info_comms',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns23 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'health',
  'social_care',
] as const;
const columns24 = [
  'agri',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns25 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns26 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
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
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns28 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
] as const;
const listWorkSurveys = guesses(
  'share',
  from.workSurveys,
  'EMP_TEMP_SEX_EC2_NB_A (survey BB:6361, {year}) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
  { error: noneKnown, note: note.employmentBySector, method: method.sectorSplitOwn },
);
const listWorkSurveysMissingIndustryWorkers = guesses(
  'share',
  from.workSurveys,
  'EMP_TEMP_SEX_EC2_NB_A (survey BB:6361, {year}) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
  {
    error: noneKnown,
    note: words(
      '',
      {
        mfg_elec_veh:
          'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00895% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 6.58730%',
        transport:
          'We reserved 0.59845% of all jobs for the missing counts in Warehousing, post and delivery. This industry keeps its proportion of the remaining jobs. The whole section still represents 5.32800%',
        logistics:
          'The survey has no row for these activities. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.59845% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 5.32800%',
        banking:
          'We reserved 0.00169% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.06480%',
        insurance:
          'The survey has no row for these activities. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00169% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.06480%',
        legal_account:
          'The survey has no row for these activities. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.06298% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.19910%',
        prof_other:
          'We reserved 0.06298% of all jobs for the missing counts in Legal and accounting firms. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.19910%',
        rest: 'We reserved 0.00895% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 6.58730%',
      },
      ' of employment.',
    ),
    method: method.missingIndustryWorkers,
  },
);
const listIloModel = guesses(
  'share',
  from.iloModel,
  'split by cluster medians of EMP_TEMP_SEX_EC2_NB_A; EMP_2EMP_SEX_ECO_NB_A for the sections',
  { error: noneKnown, note: note.employmentBySector5, method: method.sectorSplitCluster },
);
const listOecdTim2025 = guesses(
  'share',
  from.oecdTim2025,
  words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
    mfg_food: 'C10T12 over section C, {year}, times the ILO share of section C (8.8%)',
    mfg_light:
      'C13T15 + C16T18 + C31T33 over section C, {year}, times the ILO share of section C (8.8%)',
    mfg_process:
      'C19 + C20_21 + C22 + C23 over section C, {year}, times the ILO share of section C (8.8%)',
    mfg_metal: 'C24_25 + C28 over section C, {year}, times the ILO share of section C (8.8%)',
    mfg_elec_veh: 'C26_27 + C29_30 over section C, {year}, times the ILO share of section C (8.8%)',
    transport: 'H49 + H50 + H51 over section H, {year}, times the ILO share of section H (4.5%)',
    logistics: 'H52 + H53 over section H, {year}, times the ILO share of section H (4.5%)',
  }),
  {
    error: noneKnown,
    note: words(
      'The size of section ',
      { 'transport logistics': 'H', rest: 'C' },
      ' is the one we had from the ILO; how it divides inside comes from the OECD.',
    ),
    method: method.timSplit,
  },
);

export const workers = {
  AFG: joined(
    listWorkSurveys.of(
      row(columns)([
        0.502318, 0.00389, 0.0037, 0.122704, 0.002234, 0.117345, 0.001057, 0.005316, 0.002555,
        0.001058, 0.005743, 0.054451, 0.03235, 0.008063, 0.000253, 0.00021, 0.014964,
      ]),
      2017,
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns2)([
          0.007286087, 0.056546068, 0.000178757, 0.001772588, 0.0000895, 0.047295533, 0.005984467,
          0.000631144, 0.000016856, 0.000629817, 0.001361183,
        ]),
        2017,
      )
      .between(
        {
          mfg_elec_veh: { low: 0, high: 0.065873 },
          logistics: { low: 0, high: 0.05328 },
          insurance: { low: 0, high: 0.000648 },
          legal_account: { low: 0, high: 0.001991 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  AGO: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.468377, 0.013649, 0.018821, 0.008426, 0.005134, 0.007326, 0.000112, 0.003945, 0.0349,
        0.006692, 0.205359, 0.033503, 0.006885, 0.003549, 0.006999, 0.004425, 0.000731, 0.001623,
        0.001675, 0.026264, 0.041271, 0.029283, 0.009723, 0.001553, 0.001583, 0.053673,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13951, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.004334058, insurance: 0.000182942 }, 2025, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13951, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.01829% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2022, 2021. This gives an estimated 0.01829% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.45170% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.004517 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  ALB: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.361728, 0.006652, 0.023965, 0.058662, 0.006761, 0.009115, 0.0029, 0.017384, 0.079669,
      0.007166, 0.105882, 0.017579, 0.003802, 0.013508, 0.045299, 0.015939, 0.008238, 0.001507,
      0.002343, 0.005377, 0.007736, 0.026222, 0.063979, 0.051716, 0.029324, 0.001935, 0.006545,
      0.019065,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:480, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ARE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.011955, 0.014052, 0.008565, 0.022336, 0.032754, 0.036126, 0.008774, 0.007715, 0.175366,
      0.034425, 0.090339, 0.045208, 0.014932, 0.015631, 0.03966, 0.023348, 0.02448, 0.003804,
      0.0239, 0.009028, 0.038782, 0.093698, 0.041424, 0.028594, 0.019923, 0.001222, 0.005002,
      0.128959,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:716, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ARG: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.062126, 0.004436, 0.026711, 0.035643, 0.013826, 0.018334, 0.007582, 0.009144, 0.082366,
      0.130235, 0.053601, 0.037013, 0.021651, 0.003481, 0.044916, 0.023047, 0.011015, 0.009332,
      0.007683, 0.015693, 0.022956, 0.04089, 0.070339, 0.062074, 0.056648, 0.007906, 0.018525,
      0.102826,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:150, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ARM: joined(
    listWorkSurveys.of(
      row(columns4)([
        0.271389, 0.010193, 0.02137, 0.090664, 0.006515, 0.1297, 0.036541, 0.003875, 0.006858,
        0.026477, 0.023567, 0.013601, 0.000951, 0.002172, 0.00403, 0.006374, 0.004435, 0.063912,
        0.088693, 0.019909, 0.034884,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:173, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns5)([
          0.043623447, 0.029292321, 0.005983681, 0.009572693, 0.000270858, 0.044431286, 0.000716714,
        ]),
        2023,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:173, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2023, 2022, 2021, 2020, 2019. This gives an estimated 0.02709% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 8.87430%',
              health:
                'We reserved 0.07167% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 4.51480%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2023, 2022, 2021, 2020, 2019. This gives an estimated 0.07167% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 4.51480%',
              rest: 'We reserved 0.02709% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 8.87430%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.088743 }, social_care: { low: 0, high: 0.045148 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  AUS: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.020111, 0.020432, 0.015692, 0.012402, 0.008549, 0.018603, 0.008747, 0.014454, 0.09203,
      0.021551, 0.104553, 0.028054, 0.021966, 0.007326, 0.058616, 0.03525, 0.028717, 0.009194,
      0.013464, 0.021994, 0.04666, 0.032216, 0.067697, 0.088621, 0.091715, 0.070133, 0.019481,
      0.021771,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:518, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  AUT: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.028448, 0.001512, 0.01747, 0.023651, 0.022887, 0.054498, 0.02975, 0.01265, 0.078494,
      0.038999, 0.096537, 0.02317, 0.025103, 0.019762, 0.037272, 0.038061, 0.025332, 0.006192,
      0.010773, 0.016368, 0.050335, 0.036882, 0.075997, 0.072085, 0.072105, 0.041892, 0.017667,
      0.026109,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:103, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  AZE: listIloModel.of(
    row(INDUSTRIES)([
      0.343431, 0.007654, 0.013853, 0.01678, 0.007686, 0.011974, 0.006994, 0.012823, 0.078741,
      0.018421, 0.126336, 0.031376, 0.010855, 0.003841, 0.01483, 0.012802, 0.006292, 0.001151,
      0.019607, 0.005326, 0.008424, 0.020877, 0.047524, 0.07585, 0.033349, 0.005882, 0.013251,
      0.044069,
    ]),
    2025,
    { note: note.employmentBySector6 },
  ),
  BDI: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.851675, 0.007775, 0.002543, 0.00612, 0.000921, 0.001105, 0.000396, 0.000933, 0.011619,
        0.0035, 0.034173, 0.012414, 0.000359, 0.000378, 0.002921, 0.000954, 0.001264, 0.00018,
        0.000109, 0.000832, 0.001174, 0.003773, 0.003056, 0.016412, 0.000523, 0.031002,
      ]),
      2020,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:7040, 2020) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ health: 0.0038335, social_care: 0.0000545 }, 2020, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:7040, 2020) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            health:
              'We reserved 0.00545% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs.',
            social_care:
              'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00545% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.38880% of employment.',
        ),
      })
      .between(
        { social_care: { low: 0, high: 0.003888 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BEL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.008638, 0.000522, 0.024337, 0.017963, 0.030246, 0.026649, 0.014174, 0.013281, 0.06264,
      0.032976, 0.07943, 0.027939, 0.026998, 0.006265, 0.034391, 0.042716, 0.025762, 0.004605,
      0.006193, 0.016356, 0.050075, 0.056249, 0.102476, 0.097631, 0.078857, 0.071311, 0.017077,
      0.024244,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2257, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BEN: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.407496, 0.003706, 0.003644, 0.03651, 0.011384, 0.166095, 0.044329, 0.00229, 0.000652,
        0.044044, 0.003871, 0.005005, 0.000751, 0.001248, 0.002061, 0.005515, 0.005181, 0.004515,
        0.017954, 0.009788, 0.001019, 0.004766, 0.077268,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:426, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.054546512,
          mfg_light: 0.073356893,
          mfg_process: 0.003507866,
          mfg_metal: 0.009172729,
          mfg_elec_veh: 0.000326,
        },
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:426, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.03260% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.03260% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 14.09100% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.14091 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BFA: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.519351, 0.044413, 0.046212, 0.025347, 0.009478, 0.00519, 0.001176, 0.003497, 0.031139,
        0.03088, 0.128615, 0.014769, 0.001802, 0.000166, 0.01605, 0.001509, 0.003219, 0.001123,
        0.001987, 0.002035, 0.002766, 0.004486, 0.008159, 0.020438, 0.003469, 0.064139,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:15678, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ health: 0.008504, social_care: 0.000083 }, 2023, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:15678, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            health:
              'We reserved 0.00830% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs.',
            social_care:
              'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00830% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.85870% of employment.',
        ),
      })
      .between(
        { social_care: { low: 0, high: 0.008587 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BGD: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.449466, 0.000643, 0.01064, 0.088118, 0.014093, 0.005631, 0.001678, 0.001999, 0.055315,
      0.014483, 0.116217, 0.094127, 0.003219, 0.00098, 0.023114, 0.00387, 0.006794, 0.000619,
      0.001739, 0.00165, 0.003432, 0.006102, 0.010982, 0.026283, 0.008002, 0.000042, 0.000887,
      0.049876,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:673, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BGR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.047758, 0.008486, 0.034221, 0.046373, 0.023745, 0.036462, 0.019907, 0.023162, 0.076302,
      0.040781, 0.135021, 0.049147, 0.016295, 0.016585, 0.030169, 0.044114, 0.018737, 0.005319,
      0.006573, 0.02266, 0.022709, 0.028676, 0.077581, 0.063047, 0.039117, 0.025769, 0.015829,
      0.025455,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2258, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BHR: listIloModel.of(
    row(INDUSTRIES)([
      0.008483, 0.00211, 0.01866, 0.021513, 0.016563, 0.02641, 0.015696, 0.001924, 0.229417,
      0.038611, 0.117124, 0.015449, 0.009782, 0.011858, 0.036989, 0.013856, 0.023196, 0.005537,
      0.014593, 0.007731, 0.017283, 0.033177, 0.251198, 0.035519, 0.003557, 0.002073, 0.001443,
      0.020247,
    ]),
    2025,
    { note: note.employmentBySector4 },
  ),
  BHS: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.012491, 0.005748, 0.010403, 0.083394, 0.013058, 0.112441, 0.034026, 0.026596, 0.102497,
        0.090918, 0.017557, 0.020883, 0.00874, 0.006434, 0.011097, 0.010315, 0.061634, 0.14758,
        0.048557, 0.038344, 0.003274, 0.03208, 0.067074,
      ]),
      2024,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:17, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.012570511,
          mfg_light: 0.011041826,
          mfg_process: 0.000596802,
          mfg_metal: 0.010348861,
          mfg_elec_veh: 0.000301,
        },
        2024,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:17, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey has no row for these activities. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.03010% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.03010% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 3.48590% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.034859 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BIH: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.133786, 0.013919, 0.025542, 0.069562, 0.018904, 0.040795, 0.015174, 0.038842, 0.088349,
      0.01761, 0.120778, 0.051022, 0.018914, 0.008422, 0.043642, 0.025335, 0.013282, 0.004838,
      0.000779, 0.009387, 0.01058, 0.008508, 0.070733, 0.057495, 0.047048, 0.00832, 0.01103,
      0.027403,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:493, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BLR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.098841, 0.005307, 0.044594, 0.045342, 0.03457, 0.0393, 0.024478, 0.039595, 0.072079,
      0.014726, 0.119129, 0.062303, 0.013561, 0.002274, 0.016413, 0.024303, 0.011452, 0.002467,
      0.006375, 0.006341, 0.016034, 0.019766, 0.04545, 0.110365, 0.070135, 0.01237, 0.017483,
      0.024948,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13362, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BLZ: listIloModel.of(
    row(INDUSTRIES)([
      0.160093, 0.001585, 0.024001, 0.026933, 0.009425, 0.011631, 0.002243, 0.006109, 0.073201,
      0.021098, 0.16153, 0.031608, 0.010059, 0.0087, 0.096989, 0.021486, 0.021825, 0.00363,
      0.004702, 0.00404, 0.004853, 0.061746, 0.069297, 0.053044, 0.022606, 0.004286, 0.012254,
      0.071026,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  BOL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.219774, 0.01298, 0.048454, 0.054111, 0.009055, 0.013493, 0.000843, 0.003812, 0.077717,
      0.014097, 0.17555, 0.067935, 0.006334, 0.002577, 0.087682, 0.004467, 0.005786, 0.000846,
      0.00336, 0.009515, 0.008323, 0.021469, 0.021031, 0.04188, 0.025821, 0.002957, 0.009156,
      0.050972,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:74, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BRA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.075475, 0.00584, 0.021969, 0.043503, 0.018436, 0.02119, 0.011176, 0.007529, 0.072848,
      0.053997, 0.136208, 0.04427, 0.013994, 0.004337, 0.048974, 0.017434, 0.014014, 0.002096,
      0.007575, 0.020551, 0.021652, 0.042084, 0.05153, 0.065252, 0.05805, 0.01071, 0.011801,
      0.097505,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:6355, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  BRB: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.019763, 0.002262, 0.021076, 0.082586, 0.018036, 0.127785, 0.027385, 0.018377, 0.073668,
        0.05292, 0.015169, 0.038706, 0.004526, 0.009448, 0.016154, 0.014294, 0.073309, 0.110655,
        0.066639, 0.036878, 0.021509, 0.016655, 0.057053,
      ]),
      2024,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:338, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.036288989,
          mfg_light: 0.019505332,
          mfg_process: 0.009720407,
          mfg_metal: 0.009074233,
          mfg_elec_veh: 0.000557039,
        },
        2024,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:338, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2024, 2023, 2022, 2019, 2018. This gives an estimated 0.05570% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.05570% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 7.51460% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.075146 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BRN: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.010194, 0.036764, 0.015349, 0.112182, 0.034473, 0.094623, 0.012691, 0.014896, 0.008799,
        0.083785, 0.022477, 0.017402, 0.004315, 0.004662, 0.003824, 0.017454, 0.047852, 0.19187,
        0.089936, 0.037048, 0.001467, 0.01027, 0.060571,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:8230, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.021460137,
          mfg_light: 0.021089725,
          mfg_process: 0.015178008,
          mfg_metal: 0.008900843,
          mfg_elec_veh: 0.000465287,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:8230, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2022, 2021. This gives an estimated 0.04653% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.04653% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 6.70940% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.067094 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BTN: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.436168, 0.004368, 0.017232, 0.057036, 0.010462, 0.0815, 0.043143, 0.003386, 0.019162,
        0.029465, 0.007626, 0.009898, 0.001835, 0.002031, 0.000921, 0.002825, 0.014665, 0.087298,
        0.061019, 0.019194, 0.000804, 0.006223, 0.019159,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:625, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.007408595,
          mfg_light: 0.03693167,
          mfg_process: 0.01078743,
          mfg_metal: 0.009051305,
          mfg_elec_veh: 0.000402,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:625, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.04020% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.04020% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 6.45810% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.064581 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  BWA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.20563, 0.011452, 0.016663, 0.018709, 0.008682, 0.005611, 0.002647, 0.010627, 0.053201,
      0.009736, 0.128064, 0.01774, 0.00459, 0.01476, 0.026161, 0.007124, 0.009789, 0.002151,
      0.001844, 0.005232, 0.008882, 0.063786, 0.179643, 0.079674, 0.033223, 0.003747, 0.005158,
      0.065475,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:15710, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  CAN: joined(
    listIloModel.of(
      row(columns8)([
        0.010866, 0.012039, 0.011805, 0.077684, 0.01892, 0.122186, 0.011009, 0.043273, 0.039144,
        0.038929, 0.011011, 0.013138, 0.024636, 0.026533, 0.035713, 0.075875, 0.093632, 0.111803,
        0.033478, 0.022735, 0.032311,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 7 surveyed countries (income+region); section G: median of 7 surveyed countries (income+region); section H: median of 7 surveyed countries (income+region); section I: median of 7 surveyed countries (income+region); section K: median of 7 surveyed countries (income+region); section M: median of 7 surveyed countries (income+region); section Q: median of 7 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.016148, 0.023412, 0.013614, 0.020087, 0.014575, 0.026108, 0.019338]),
      2022,
    ),
  ),
  CHE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.02123, 0.000492, 0.014696, 0.021119, 0.018982, 0.034918, 0.028944, 0.009874, 0.066508,
      0.039882, 0.070912, 0.024633, 0.019815, 0.012906, 0.027518, 0.03822, 0.043417, 0.011168,
      0.013211, 0.01804, 0.075577, 0.038853, 0.053053, 0.075184, 0.083604, 0.071964, 0.018634,
      0.046645,
    ]),
    2020,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:253, 2020) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  CHL: joined(
    listIloModel.of(
      row(columns8)([
        0.06062, 0.032418, 0.012949, 0.07679, 0.024927, 0.160986, 0.009877, 0.038823, 0.024039,
        0.01703, 0.004817, 0.010257, 0.018415, 0.019834, 0.033822, 0.057849, 0.085448, 0.059326,
        0.017764, 0.011973, 0.063169,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 7 surveyed countries (income+region); section G: median of 7 surveyed countries (income+region); section H: median of 7 surveyed countries (income+region); section I: median of 7 surveyed countries (income+region); section K: median of 7 surveyed countries (income+region); section M: median of 7 surveyed countries (income+region); section Q: median of 7 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.0217, 0.015001, 0.014647, 0.037111, 0.0073402, 0.045483, 0.017585]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (9.6%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (6.3%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (6.3%)',
        }),
      },
    ),
  ),
  CHN: joined(
    listIloModel.of(
      row(columns8)([
        0.216801, 0.005173, 0.012148, 0.112284, 0.019898, 0.114509, 0.007261, 0.030207, 0.008203,
        0.013485, 0.00155, 0.004308, 0.004288, 0.008177, 0.025711, 0.069384, 0.046959, 0.022554,
        0.00182, 0.008509, 0.035808,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 13 surveyed countries (income+region); section G: median of 13 surveyed countries (income+region); section H: median of 13 surveyed countries (income+region); section I: median of 13 surveyed countries (income+region); section K: median of 13 surveyed countries (income+region); section M: median of 13 surveyed countries (income+region); section Q: median of 13 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.015563, 0.046735, 0.036439, 0.040088, 0.046321, 0.026654, 0.019164]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (18.5%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (18.5%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (18.5%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (18.5%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (18.5%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.6%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (4.6%)',
        }),
      },
    ),
  ),
  CIV: joined(
    listWorkSurveys.of(
      row(columns4)([
        0.457485, 0.00578, 0.002809, 0.034939, 0.0119, 0.155778, 0.04245, 0.000534, 0.000871,
        0.030737, 0.006768, 0.0058, 0.000658, 0.006027, 0.001395, 0.001981, 0.005015, 0.022677,
        0.023404, 0.004197, 0.063054,
      ]),
      2019,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7345, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns5)([
          0.022880677, 0.058766929, 0.009997768, 0.006378626, 0.000267, 0.017111126, 0.000340874,
        ]),
        2019,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7345, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.02670% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 9.82910%',
              health:
                'We reserved 0.03409% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.74520%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2019, 2017. This gives an estimated 0.03409% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.74520%',
              rest: 'We reserved 0.02670% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 9.82910%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.098291 }, social_care: { low: 0, high: 0.017452 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  CMR: listIloModel.of(
    row(INDUSTRIES)([
      0.420865, 0.004831, 0.02892, 0.049586, 0.006736, 0.01012, 0.00066, 0.003305, 0.042682,
      0.012569, 0.142689, 0.049424, 0.004821, 0.005479, 0.03603, 0.008457, 0.005123, 0.000575,
      0.000712, 0.000311, 0.000464, 0.012029, 0.027426, 0.048384, 0.021322, 0.003205, 0.004135,
      0.049141,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  COD: estimated(
    share(
      row(INDUSTRIES)([
        0.524, 0.028, 0.01718, 0.023064, 0.0050704, 0.0051373, 0.00016684, 0.0033811, 0.033,
        0.012705, 0.12729, 0.03572, 0.004562, 0.0007476, 0.011252, 0.0037176, 0.0045274, 0.00022246,
        0.0023757, 0.001943, 0.0053187, 0.02024, 0.027082, 0.061696, 0.019706, 0.0015975, 0.0032909,
        0.017,
      ]),
    ),
    method.congoWorkers,
    from.insRdcEcvm2024.at(
      words(
        'Final report, December 2025, table 6-3, page 45, row RDC: ',
        {
          agri: 'farming, and livestock, forestry and fishing, 52.4%',
          mining: 'mining, 2.8%',
          'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities': 'other industry, 5.4%',
          construction: 'building, 3.3%',
          'wholesale retail': 'trade, 14%',
          'transport logistics info_comms': 'transport and telecoms, 4.4%',
          'hotels food_service': 'restaurants and hotels, 1.2%',
          'education health social_care': 'education and health, 8.3%',
          personal_household: 'personal services, 1.7%',
          rest: 'other services, 6.5%',
        },
        ' of all who work',
      ),
      2024,
      words('', {
        'agri mining construction personal_household': 'The survey names this branch by itself.',
        rest: 'Inside the branch it is shared out as in the middle of 14 similar countries.',
      }),
    ),
  ),
  COG: listIloModel.of(
    row(INDUSTRIES)([
      0.351992, 0.008156, 0.049256, 0.084453, 0.011472, 0.017236, 0.001125, 0.002442, 0.04224,
      0.015476, 0.175691, 0.04258, 0.004154, 0.004702, 0.03092, 0.00696, 0.008463, 0.00095,
      0.002728, 0.004512, 0.006737, 0.018979, 0.019586, 0.030773, 0.011846, 0.001781, 0.003289,
      0.041502,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  COL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.142115, 0.012847, 0.028591, 0.047919, 0.015918, 0.013405, 0.00368, 0.013037, 0.067345,
      0.020006, 0.152255, 0.057383, 0.018992, 0.006411, 0.070579, 0.017048, 0.013045, 0.005263,
      0.013513, 0.010507, 0.019554, 0.045982, 0.035164, 0.043114, 0.03615, 0.007038, 0.011552,
      0.071587,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:358, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  COM: joined(
    listWorkSurveys.of(
      row(columns10)([
        0.337274, 0.007712, 0.007476, 0.040264, 0.000505, 0.005696, 0.000599, 0.01253, 0.074327,
        0.013336, 0.057174, 0.03518, 0.001866, 0.004258, 0.01565, 0.001704, 0.004635, 0.001213,
        0.001403, 0.033524, 0.07032, 0.065814, 0.00438, 0.173743,
      ]),
      2014,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14125, 2014) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          hotels: 0.001158975,
          food_service: 0.009664025,
          health: 0.0183435,
          social_care: 0.0002525,
        },
        2014,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14125, 2014) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              hotels:
                'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.11590% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.08230%',
              food_service:
                'We reserved 0.11590% of all jobs for the missing counts in Hotels and accommodation. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.08230%',
              health:
                'We reserved 0.02525% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.85960%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.02525% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.85960%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { hotels: { low: 0, high: 0.010823 }, social_care: { low: 0, high: 0.018596 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  CPV: listIloModel.of(
    row(INDUSTRIES)([
      0.091888, 0.005539, 0.030689, 0.043599, 0.007931, 0.01067, 0.001522, 0.010172, 0.122949,
      0.010999, 0.153086, 0.044342, 0.012515, 0.024726, 0.071223, 0.01458, 0.009747, 0.000965,
      0.001682, 0.003069, 0.006206, 0.042124, 0.099497, 0.067106, 0.021067, 0.001489, 0.005509,
      0.08511,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 4 surveyed countries (income+region); section G: median of 4 surveyed countries (income+region); section H: median of 4 surveyed countries (income+region); section I: median of 4 surveyed countries (income+region); section K: median of 4 surveyed countries (income+region); section M: median of 4 surveyed countries (income+region); section Q: median of 4 surveyed countries (income+region).',
    },
  ),
  CRI: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.108199, 0.00147, 0.028145, 0.048931, 0.015529, 0.011019, 0.0052, 0.016898, 0.063337,
      0.027809, 0.133714, 0.043095, 0.019344, 0.013634, 0.047028, 0.023181, 0.024882, 0.00455,
      0.006163, 0.015678, 0.022354, 0.040024, 0.047485, 0.065982, 0.047459, 0.006971, 0.012147,
      0.09977,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:12883, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  CUB: listIloModel.of(
    row(INDUSTRIES)([
      0.15821, 0.004897, 0.025752, 0.028899, 0.010112, 0.012479, 0.002406, 0.019817, 0.053754,
      0.008127, 0.062221, 0.027997, 0.008909, 0.008503, 0.094794, 0.005847, 0.011281, 0.001876,
      0.011084, 0.002667, 0.003204, 0.015269, 0.053031, 0.060625, 0.19396, 0.036769, 0.021791,
      0.055716,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  CYP: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.022196, 0.001561, 0.021831, 0.013975, 0.012848, 0.009721, 0.001182, 0.009807, 0.094534,
      0.045686, 0.106016, 0.018093, 0.026273, 0.033618, 0.048172, 0.050936, 0.049365, 0.005758,
      0.008816, 0.041017, 0.042864, 0.03227, 0.075964, 0.073127, 0.048297, 0.00924, 0.020599,
      0.076233,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:36, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  CZE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.026511, 0.003959, 0.019524, 0.037544, 0.036709, 0.071645, 0.074202, 0.026001, 0.076468,
      0.025113, 0.083913, 0.040453, 0.018169, 0.008442, 0.023819, 0.040208, 0.017826, 0.005722,
      0.007619, 0.016242, 0.034486, 0.02411, 0.068268, 0.08112, 0.058934, 0.026762, 0.019236,
      0.026996,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:149, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  DEU: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.010926, 0.001297, 0.015535, 0.026642, 0.026608, 0.061766, 0.048323, 0.016633, 0.063251,
      0.026948, 0.097493, 0.018445, 0.030034, 0.008322, 0.028586, 0.039557, 0.023501, 0.007529,
      0.009213, 0.015981, 0.039878, 0.046087, 0.073024, 0.069026, 0.080643, 0.068382, 0.013452,
      0.032919,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2242, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  DJI: listIloModel.of(
    row(INDUSTRIES)([
      0.095653, 0.001381, 0.012838, 0.022011, 0.00299, 0.004492, 0.000293, 0.017659, 0.087093,
      0.011704, 0.132868, 0.095752, 0.009341, 0.007833, 0.051511, 0.017049, 0.007556, 0.000848,
      0.001541, 0.006935, 0.010354, 0.071585, 0.185306, 0.082832, 0.022541, 0.003389, 0.004324,
      0.032321,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  DNK: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.016484, 0.001607, 0.019187, 0.014029, 0.028798, 0.039376, 0.011749, 0.013351, 0.061398,
      0.05253, 0.092877, 0.025418, 0.016287, 0.007055, 0.029801, 0.041384, 0.020258, 0.007456,
      0.013041, 0.013167, 0.052092, 0.040421, 0.056953, 0.084388, 0.074039, 0.114809, 0.026795,
      0.025252,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2487, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  DOM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.065938, 0.001257, 0.032965, 0.034291, 0.012483, 0.014906, 0.002521, 0.006817, 0.08356,
      0.021057, 0.180707, 0.052508, 0.007344, 0.020727, 0.064657, 0.01221, 0.021215, 0.003195,
      0.004065, 0.011023, 0.008884, 0.027206, 0.06013, 0.063442, 0.035541, 0.007089, 0.033882,
      0.11038,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13413, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  DZA: listIloModel.of(
    row(INDUSTRIES)([
      0.08762, 0.015308, 0.033096, 0.047018, 0.008553, 0.011507, 0.001641, 0.016149, 0.183527,
      0.010744, 0.149534, 0.043662, 0.012324, 0.005372, 0.015474, 0.008673, 0.00662, 0.000655,
      0.00271, 0.000473, 0.000957, 0.014116, 0.156645, 0.099055, 0.037054, 0.002618, 0.006666,
      0.022228,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 4 surveyed countries (income+region); section G: median of 4 surveyed countries (income+region); section H: median of 4 surveyed countries (income+region); section I: median of 4 surveyed countries (income+region); section K: median of 4 surveyed countries (income+region); section M: median of 4 surveyed countries (income+region); section Q: median of 4 surveyed countries (income+region).',
    },
  ),
  ECU: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.323339, 0.004913, 0.036551, 0.035377, 0.012012, 0.013341, 0.001344, 0.006202, 0.061873,
      0.017101, 0.144523, 0.043558, 0.013954, 0.00355, 0.06119, 0.008544, 0.005814, 0.001226,
      0.002994, 0.009033, 0.01024, 0.034983, 0.030545, 0.036711, 0.020214, 0.002952, 0.006076,
      0.051838,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:19, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  EGY: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.18237, 0.002082, 0.027766, 0.056064, 0.023833, 0.017463, 0.006311, 0.01815, 0.137135,
      0.013455, 0.142757, 0.083882, 0.008049, 0.007959, 0.028203, 0.008295, 0.006227, 0.001791,
      0.002612, 0.01205, 0.010813, 0.011945, 0.040396, 0.072404, 0.032174, 0.004541, 0.00546,
      0.035812,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:582, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ESP: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.034367, 0.001436, 0.025961, 0.023073, 0.020406, 0.031605, 0.020368, 0.012402, 0.068854,
      0.037131, 0.107867, 0.035564, 0.021282, 0.021305, 0.060934, 0.037807, 0.015314, 0.005782,
      0.008092, 0.017129, 0.040863, 0.053824, 0.0645, 0.070718, 0.061504, 0.03271, 0.020326,
      0.048877,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2244, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  EST: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.028133, 0.003054, 0.022038, 0.052274, 0.018753, 0.034066, 0.026891, 0.015659, 0.083085,
        0.033678, 0.102157, 0.045856, 0.029034, 0.010025, 0.031799, 0.057522, 0.0184, 0.013715,
        0.036651, 0.037333, 0.056437, 0.09439, 0.051725, 0.019153, 0.026224, 0.028917,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:42, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.021765311, insurance: 0.001265689 }, 2025, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:42, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.12657% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2022, 2021. This gives an estimated 0.12657% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 2.30310% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.023031 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  ETH: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.611822, 0.005603, 0.010025, 0.013512, 0.004016, 0.002894, 0.00057, 0.006485, 0.021969,
      0.007647, 0.056458, 0.014075, 0.003251, 0.000425, 0.010779, 0.002526, 0.007822, 0.000203,
      0.000486, 0.001958, 0.003669, 0.008011, 0.010504, 0.026791, 0.007037, 0.000547, 0.001245,
      0.159673,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1126, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  FIN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.034634, 0.003042, 0.016174, 0.022324, 0.016031, 0.049429, 0.025316, 0.011971, 0.068962,
      0.03176, 0.071747, 0.033856, 0.020843, 0.006615, 0.035466, 0.051951, 0.016652, 0.003518,
      0.010321, 0.012491, 0.056396, 0.054584, 0.046064, 0.073302, 0.071983, 0.096869, 0.025845,
      0.031854,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2486, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  FJI: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.248087, 0.006357, 0.010228, 0.062392, 0.023203, 0.171313, 0.048511, 0.006198, 0.052145,
        0.020483, 0.010909, 0.015739, 0.003753, 0.005012, 0.008253, 0.002421, 0.020927, 0.057527,
        0.057911, 0.023546, 0.001221, 0.006696, 0.07475,
      ]),
      2024,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1135, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.029080751,
          mfg_light: 0.023708814,
          mfg_process: 0.006318588,
          mfg_metal: 0.002698347,
          mfg_elec_veh: 0.0006105,
        },
        2024,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1135, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.06105% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.06105% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 6.24170% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.062417 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  FRA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.023602, 0.000936, 0.02341, 0.017168, 0.019234, 0.028238, 0.023122, 0.019249, 0.067431,
      0.039062, 0.092517, 0.029364, 0.019889, 0.010388, 0.036181, 0.038496, 0.028387, 0.006197,
      0.013528, 0.014703, 0.05454, 0.043416, 0.080547, 0.07897, 0.066226, 0.068621, 0.021563,
      0.035014,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:148, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  GAB: joined(
    listWorkSurveys.of(
      row(columns11)([
        0.142973, 0.023558, 0.008093, 0.072982, 0.007033, 0.145573, 0.03905, 0.011975, 0.00941,
        0.071649, 0.011724, 0.001524, 0.003106, 0.007752, 0.032145, 0.127401, 0.077756, 0.006081,
        0.07528,
      ]),
      2024,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:583, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns12)([
          0.03527012, 0.029003933, 0.010381535, 0.00740993, 0.003172482, 0.002158388, 0.000327612,
          0.032655483, 0.004557517,
        ]),
        2024,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:583, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_process:
                'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 1.03815% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 8.52380%',
              mfg_elec_veh:
                'The survey has no row for these activities. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.31725% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 8.52380%',
              banking:
                'We reserved 0.03276% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.24860%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.03276% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.24860%',
              health:
                'We reserved 0.45575% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 3.72130%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.45575% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 3.72130%',
              rest: 'We reserved 1.35540% of all jobs for the missing counts in Chemicals, plastics and building materials, Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 8.52380%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_process: { low: 0, high: 0.085238 },
          mfg_elec_veh: { low: 0, high: 0.085238 },
          insurance: { low: 0, high: 0.002486 },
          social_care: { low: 0, high: 0.037213 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  GBR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.008514, 0.003465, 0.010229, 0.014771, 0.013283, 0.022217, 0.017812, 0.013449, 0.061171,
      0.022773, 0.084341, 0.025778, 0.022515, 0.010829, 0.043929, 0.049397, 0.032816, 0.007714,
      0.011719, 0.019055, 0.067481, 0.042992, 0.087071, 0.106889, 0.078075, 0.064631, 0.027889,
      0.029195,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:666, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  GEO: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.328963, 0.005566, 0.028348, 0.016057, 0.013367, 0.007063, 0.000678, 0.034289, 0.07022,
      0.01758, 0.104176, 0.038185, 0.013211, 0.011735, 0.022465, 0.00864, 0.016931, 0.002371,
      0.002949, 0.004512, 0.010307, 0.014035, 0.051101, 0.096293, 0.031888, 0.001795, 0.020544,
      0.026731,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13950, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  GHA: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.377159, 0.0163, 0.003499, 0.043891, 0.012802, 0.189973, 0.027867, 0.005061, 0.002718,
        0.053034, 0.003146, 0.007585, 0.001185, 0.000948, 0.000673, 0.004882, 0.005902, 0.011242,
        0.03966, 0.012219, 0.001041, 0.00495, 0.055499,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1163, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.042273554,
          mfg_light: 0.062349521,
          mfg_process: 0.006462804,
          mfg_metal: 0.007602064,
          mfg_elec_veh: 0.000077057,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1163, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2017, 2015, 2013. This gives an estimated 0.00771% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.00771% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 11.87650% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.118765 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  GIN: listIloModel.of(
    row(INDUSTRIES)([
      0.475458, 0.028521, 0.022633, 0.038807, 0.005271, 0.00792, 0.000517, 0.005368, 0.03616,
      0.016486, 0.187157, 0.042733, 0.004169, 0.000379, 0.002494, 0.003701, 0.001189, 0.000133,
      0.019259, 0.001804, 0.002693, 0.013686, 0.019887, 0.020067, 0.006839, 0.001028, 0.001661,
      0.033979,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  GMB: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.252702, 0.00301, 0.005493, 0.098943, 0.013128, 0.264303, 0.05023, 0.008516, 0.003591,
        0.037304, 0.005826, 0.011199, 0.000412, 0.002703, 0.000622, 0.003767, 0.013491, 0.031988,
        0.057306, 0.013562, 0.001823, 0.006251, 0.033397,
      ]),
      2026,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7014, 2026) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.015522553,
          mfg_light: 0.040856964,
          mfg_process: 0.008396907,
          mfg_metal: 0.015485632,
          mfg_elec_veh: 0.000172944,
        },
        2026,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7014, 2026) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2026, 2025, 2023. This gives an estimated 0.01729% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.01729% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 8.04350% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.080435 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  GNB: joined(
    listWorkSurveys.of(
      row(columns13)([
        0.614162, 0.005479, 0.005392, 0.037213, 0.004528, 0.11341, 0.02074, 0.001635, 0.001178,
        0.015253, 0.003491, 0.005296, 0.001831, 0.001156, 0.005963, 0.027632, 0.031438, 0.010128,
        0.000683, 0.00336, 0.037796,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15952, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns14)([
          0.027258878, 0.018852661, 0.001861733, 0.002526851, 0.000142877, 0.001552537, 0.000041463,
        ]),
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15952, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey has no row for these activities. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01429% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 5.06430%',
              banking:
                'We reserved 0.00415% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.15940%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00415% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.15940%',
              rest: 'We reserved 0.01429% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 5.06430%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.050643 }, insurance: { low: 0, high: 0.001594 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  GRC: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.092247, 0.001415, 0.037702, 0.019081, 0.017395, 0.017502, 0.005811, 0.018008, 0.046331,
      0.03171, 0.143405, 0.033272, 0.021048, 0.025791, 0.066543, 0.026034, 0.0149, 0.006052,
      0.002928, 0.028069, 0.044494, 0.026101, 0.082637, 0.077469, 0.057794, 0.01191, 0.016805,
      0.027547,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:317, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  GTM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.196631, 0.002133, 0.046875, 0.075315, 0.013229, 0.012928, 0.00892, 0.004427, 0.089464,
      0.01334, 0.181307, 0.031382, 0.007224, 0.002971, 0.054624, 0.005817, 0.011564, 0.000774,
      0.003939, 0.006145, 0.005811, 0.022113, 0.036718, 0.036914, 0.015191, 0.004769, 0.005132,
      0.104343,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:660, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  GUM: listIloModel.of(
    row(INDUSTRIES)([
      0.002295, 0.002566, 0.005652, 0.004637, 0.003353, 0.005572, 0.003271, 0.010415, 0.115524,
      0.019894, 0.099011, 0.026116, 0.020947, 0.006992, 0.044524, 0.015031, 0.024866, 0.002753,
      0.006327, 0.00457, 0.025193, 0.036376, 0.201923, 0.116733, 0.060974, 0.018771, 0.02774,
      0.087974,
    ]),
    2025,
  ),
  GUY: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.092984, 0.057104, 0.038254, 0.029507, 0.004599, 0.011837, 0.002756, 0.015277, 0.131148,
      0.01802, 0.134981, 0.062304, 0.012861, 0.007042, 0.038879, 0.010564, 0.010031, 0.003763,
      0.00044, 0.007757, 0.008354, 0.050081, 0.105591, 0.073643, 0.03292, 0.002414, 0.005047,
      0.031839,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1214, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  HKG: listIloModel.of(
    row(INDUSTRIES)([
      0.001727, 0.000442, 0.006808, 0.005586, 0.004039, 0.006711, 0.00394, 0.007555, 0.103729,
      0.023945, 0.119177, 0.034479, 0.027655, 0.012876, 0.081987, 0.035507, 0.046141, 0.005108,
      0.006312, 0.01199, 0.066094, 0.03076, 0.079798, 0.110002, 0.069882, 0.021513, 0.025011,
      0.051226,
    ]),
    2025,
  ),
  HND: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.218881, 0.001868, 0.06383, 0.046612, 0.0071, 0.011217, 0.006007, 0.007811, 0.093187,
      0.023624, 0.20821, 0.029806, 0.005122, 0.002782, 0.049418, 0.007587, 0.008967, 0.000594,
      0.000478, 0.006774, 0.006822, 0.02324, 0.030021, 0.039112, 0.021519, 0.00364, 0.003642,
      0.072127,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:504, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  HRV: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.043699, 0.003583, 0.026298, 0.041175, 0.026643, 0.041769, 0.019336, 0.029067, 0.072141,
      0.028499, 0.112178, 0.046045, 0.017599, 0.019904, 0.044926, 0.044725, 0.017183, 0.00512,
      0.005309, 0.015061, 0.034993, 0.027681, 0.066188, 0.082904, 0.057254, 0.026276, 0.021275,
      0.023172,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2251, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  HTI: listIloModel.of(
    row(INDUSTRIES)([
      0.443015, 0.001133, 0.014312, 0.025124, 0.004093, 0.005652, 0.000381, 0.002827, 0.033819,
      0.019041, 0.198456, 0.045219, 0.004411, 0.005388, 0.044925, 0.003795, 0.00734, 0.000696,
      0.001321, 0.003934, 0.006048, 0.015671, 0.022431, 0.027208, 0.009372, 0.000892, 0.004475,
      0.049018,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 36 surveyed countries (income); section G: median of 36 surveyed countries (income); section H: median of 36 surveyed countries (income); section I: median of 36 surveyed countries (income); section K: median of 36 surveyed countries (income); section M: median of 36 surveyed countries (income); section Q: median of 36 surveyed countries (income).',
    },
  ),
  HUN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.04406, 0.002569, 0.030839, 0.030959, 0.029739, 0.042029, 0.064083, 0.019403, 0.079491,
      0.031849, 0.094904, 0.036411, 0.025443, 0.007886, 0.027862, 0.034951, 0.020646, 0.004576,
      0.00715, 0.015615, 0.03194, 0.034341, 0.086547, 0.080744, 0.04247, 0.031326, 0.017445,
      0.024723,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:656, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  IDN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.275455, 0.011909, 0.048112, 0.060288, 0.014821, 0.008783, 0.005103, 0.006435, 0.066627,
      0.01715, 0.175895, 0.030292, 0.013263, 0.005819, 0.072666, 0.008222, 0.011623, 0.000906,
      0.003583, 0.001474, 0.003359, 0.011464, 0.034334, 0.049324, 0.016499, 0.000425, 0.004084,
      0.042085,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:510, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  IND: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.415187, 0.00294, 0.020066, 0.057812, 0.019515, 0.0193, 0.008231, 0.007048, 0.117952,
      0.01629, 0.095278, 0.039872, 0.006112, 0.002376, 0.02043, 0.014156, 0.011464, 0.000954,
      0.002528, 0.004279, 0.004833, 0.011962, 0.01498, 0.034223, 0.01347, 0.002951, 0.003161,
      0.03263,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14121, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  IRL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.038718, 0.001959, 0.023022, 0.030827, 0.035026, 0.011502, 0.00784, 0.013313, 0.065627,
      0.020988, 0.094236, 0.025299, 0.019661, 0.018105, 0.047888, 0.06406, 0.036868, 0.010817,
      0.004555, 0.023771, 0.047372, 0.037613, 0.052683, 0.08795, 0.078682, 0.058391, 0.021566,
      0.021663,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:772, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  IRN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.135076, 0.008007, 0.027899, 0.067977, 0.030314, 0.03354, 0.018654, 0.014244, 0.139871,
      0.017563, 0.16102, 0.098199, 0.006689, 0.001847, 0.016296, 0.011028, 0.013057, 0.001501,
      0.009033, 0.006074, 0.011039, 0.014977, 0.026828, 0.056941, 0.032083, 0.003334, 0.0062,
      0.03071,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:675, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  IRQ: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.081353, 0.006417, 0.011912, 0.015635, 0.015581, 0.018419, 0.000625, 0.02818, 0.161947,
      0.012117, 0.133577, 0.099668, 0.006164, 0.000851, 0.021464, 0.00297, 0.003785, 0.001167,
      0.002002, 0.009351, 0.007179, 0.036201, 0.161739, 0.094421, 0.035178, 0.002601, 0.002856,
      0.02664,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:16073, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ISL: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.041854, 0.000803, 0.01496, 0.07973, 0.036374, 0.076869, 0.042475, 0.020709, 0.019164,
        0.039839, 0.043303, 0.025877, 0.004204, 0.008101, 0.009494, 0.038602, 0.041129, 0.057964,
        0.122225, 0.061603, 0.064559, 0.036642, 0.023375,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2255, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.039465936,
          mfg_light: 0.006490259,
          mfg_process: 0.011200786,
          mfg_metal: 0.032369854,
          mfg_elec_veh: 0.000617165,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2255, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2022, 2021. This gives an estimated 0.06172% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.06172% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 9.01440% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.090144 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  ISR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.007878, 0.000758, 0.014203, 0.015438, 0.015136, 0.015873, 0.029344, 0.007991, 0.054812,
      0.028137, 0.075048, 0.028673, 0.016627, 0.0064, 0.031344, 0.067343, 0.026778, 0.007036,
      0.007641, 0.026038, 0.056048, 0.038805, 0.102139, 0.133631, 0.066222, 0.057737, 0.018955,
      0.043967,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:706, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ITA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.03462, 0.001174, 0.021859, 0.042009, 0.026737, 0.061275, 0.027034, 0.016332, 0.069751,
      0.030942, 0.105962, 0.026857, 0.023099, 0.013611, 0.053632, 0.029474, 0.02181, 0.002094,
      0.006323, 0.025717, 0.041981, 0.043323, 0.050201, 0.070916, 0.060183, 0.022667, 0.015734,
      0.054682,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2238, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  JAM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.139962, 0.003218, 0.023127, 0.021397, 0.006452, 0.008803, 0.000242, 0.006664, 0.100805,
      0.014597, 0.172763, 0.033399, 0.011557, 0.031667, 0.052589, 0.012639, 0.018535, 0.005554,
      0.005787, 0.007328, 0.009329, 0.085464, 0.051545, 0.058085, 0.023017, 0.005854, 0.018455,
      0.071166,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:65, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  JOR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.027398, 0.004484, 0.030559, 0.023021, 0.019613, 0.011332, 0.002883, 0.007114, 0.075816,
      0.013993, 0.10267, 0.03795, 0.003309, 0.006172, 0.029716, 0.01225, 0.012133, 0.001381,
      0.002283, 0.01109, 0.010203, 0.023275, 0.152993, 0.073494, 0.032792, 0.001156, 0.003884,
      0.267036,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:682, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  JPN: joined(
    listWorkSurveys.of(
      row(columns15)([
        0.027856, 0.000258, 0.023372, 0.026601, 0.026935, 0.04228, 0.034693, 0.004956, 0.071205,
        0.03549, 0.012366, 0.007839, 0.045637, 0.051947, 0.014729, 0.048589, 0.064944, 0.060184,
        0.080101, 0.082397, 0.021333, 0.036043,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:259, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    estimated(
      share(row(columns16)([0.043263, 0.095832, 0.013213, 0.006965, 0.002986, 0.017986])),
      method.jobsJapanSplit,
      from.japanEconomicCensus2021.at(
        words(
          'Table 9-2, Japan, persons engaged, total: ',
          {
            'banking insurance':
              '671 life insurance, 672 non-life insurance and 673 mutual aid, over J finance and insurance: 515921 of 1494577. The size of ISIC section K:',
            'legal_account prof_other':
              '721 lawyers and patent attorneys, 72J notaries and judicial scriveners, 723 administrative scriveners and 724 accountants, over L research, professional and technical services: 315816 of 2218223. The size of ISIC section M:',
            rest: 'I1 wholesale without 542 motor vehicles, over I wholesale and retail with 89 automobile maintenance: 3680231 of 11832319. The size of ISIC section G:',
          },
          ' EMP_2EMP_SEX_ECO_NB_A (ilostat_modelled_2026nov)',
        ),
        2021,
        {
          wholesale:
            '31.1% of the branch. The labour survey as the ILO has it doesn’t tell wholesale apart',
          retail:
            '68.9% of the branch. The labour survey as the ILO has it doesn’t tell wholesale apart',
          banking:
            '65.5% of the branch. The labour survey as the ILO has it doesn’t tell insurance apart',
          insurance:
            '34.5% of the branch. The labour survey as the ILO has it doesn’t tell insurance apart',
          legal_account:
            '14.2% of the branch. The labour survey as the ILO has it doesn’t tell law and accounting firms apart',
          prof_other:
            '85.8% of the branch. The labour survey as the ILO has it doesn’t tell law and accounting firms apart',
        },
      ),
    ),
  ),
  KAZ: joined(
    listIloModel.of(
      row(columns8)([
        0.112818, 0.030327, 0.025718, 0.077778, 0.021168, 0.145179, 0.004718, 0.018217, 0.018912,
        0.017624, 0.003224, 0.02074, 0.011829, 0.018709, 0.033958, 0.054801, 0.124341, 0.053309,
        0.009402, 0.015107, 0.039989,
      ]),
      2025,
      { note: note.employmentBySector6 },
    ),
    listOecdTim2025.of(
      row(columns9)([0.020106, 0.016919, 0.0098665, 0.01745, 0.0050406, 0.045048, 0.027703]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (6.9%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (6.9%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (6.9%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (6.9%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (6.9%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (7.3%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (7.3%)',
        }),
      },
    ),
  ),
  KEN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.489601, 0.00733, 0.012681, 0.022882, 0.004005, 0.0114, 0.001111, 0.003544, 0.056341,
      0.012944, 0.13109, 0.045381, 0.007995, 0.001889, 0.019477, 0.003709, 0.007799, 0.000558,
      0.004058, 0.004286, 0.006461, 0.030985, 0.01128, 0.040188, 0.008476, 0.002537, 0.002147,
      0.049846,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:3465, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  KGZ: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.153752, 0.005885, 0.025002, 0.054288, 0.014936, 0.016287, 0.001544, 0.019207, 0.135958,
        0.026997, 0.133198, 0.077256, 0.006412, 0.006908, 0.065578, 0.01422, 0.001851, 0.003454,
        0.005494, 0.008504, 0.038426, 0.096164, 0.039082, 0.00492, 0.005039, 0.020728,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:496, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.018855977, insurance: 0.000053023 }, 2023, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:496, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.00530% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2023, 2022, 2021, 2020, 2019. This gives an estimated 0.00530% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 1.89090% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.018909 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  KHM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.372047, 0.001347, 0.015711, 0.140418, 0.005733, 0.012078, 0.005061, 0.00679, 0.07587,
      0.020825, 0.136335, 0.030959, 0.007981, 0.003216, 0.03164, 0.002762, 0.01005, 0.000454,
      0.002531, 0.004123, 0.002415, 0.025959, 0.025778, 0.01967, 0.006268, 0.000551, 0.010067,
      0.023364,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1321, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  KOR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.047898, 0.000314, 0.013291, 0.028652, 0.021348, 0.036524, 0.052513, 0.008499, 0.067428,
      0.03761, 0.074086, 0.038811, 0.020867, 0.006839, 0.073766, 0.039604, 0.015491, 0.012696,
      0.018343, 0.007877, 0.043418, 0.047746, 0.046633, 0.067554, 0.05435, 0.05609, 0.019228,
      0.042527,
    ]),
    2019,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:14110, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  KWT: listIloModel.of(
    row(INDUSTRIES)([
      0.018844, 0.016281, 0.008402, 0.009687, 0.007458, 0.011892, 0.007067, 0.004872, 0.154667,
      0.033206, 0.100727, 0.025136, 0.015915, 0.007058, 0.022016, 0.020386, 0.006466, 0.001543,
      0.005891, 0.007926, 0.017721, 0.022914, 0.198073, 0.010764, 0.005866, 0.003418, 0.011409,
      0.244393,
    ]),
    2025,
    { note: note.employmentBySector4 },
  ),
  LAO: joined(
    listWorkSurveys.of(
      row(columns17)([
        0.390404, 0.0026, 0.000919, 0.036459, 0.002671, 0.086519, 0.001715, 0.000959, 0.001493,
        0.007202, 0.000473, 0.000544, 0.001194, 0.016166, 0.005454, 0.358004, 0.023146, 0.002173,
        0.016075,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:6651, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns18)([
          0.0026731, 0.017469327, 0.002449609, 0.000536767, 0.000570197, 0.016193914, 0.001618086,
          0.004020142, 0.000297858,
        ]),
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:6651, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2022, 2015, 2010. This gives an estimated 0.05702% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 2.36990%',
              transport:
                'We reserved 0.16181% of all jobs for the missing counts in Warehousing, post and delivery. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.78120%',
              logistics:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2022, 2015, 2010. This gives an estimated 0.16181% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.78120%',
              health:
                'We reserved 0.02979% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.43180%',
              social_care:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2022, 2015, 2010. This gives an estimated 0.02979% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.43180%',
              rest: 'We reserved 0.05702% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 2.36990%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_elec_veh: { low: 0, high: 0.023699 },
          logistics: { low: 0, high: 0.017812 },
          social_care: { low: 0, high: 0.004318 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  LBN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.03443, 0.000283, 0.033132, 0.035936, 0.011583, 0.019109, 0.00265, 0.007469, 0.091006,
      0.017556, 0.182217, 0.047376, 0.005837, 0.006711, 0.035025, 0.017562, 0.019392, 0.006425,
      0.004075, 0.01219, 0.024243, 0.032697, 0.110682, 0.089545, 0.042825, 0.006414, 0.008252,
      0.095379,
    ]),
    2019,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14074, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  LBR: listIloModel.of(
    row(INDUSTRIES)([
      0.402412, 0.026059, 0.011226, 0.015604, 0.002976, 0.003342, 0.000202, 0.004294, 0.020555,
      0.021572, 0.221905, 0.040191, 0.005086, 0.001938, 0.025086, 0.010372, 0.015671, 0.00043,
      0.00276, 0.003103, 0.007793, 0.04159, 0.020682, 0.047381, 0.019966, 0.001571, 0.001797,
      0.024436,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 15 surveyed countries (income+region); section G: median of 15 surveyed countries (income+region); section H: median of 14 surveyed countries (income+region); section I: median of 15 surveyed countries (income+region); section K: median of 15 surveyed countries (income+region); section M: median of 15 surveyed countries (income+region); section Q: median of 14 surveyed countries (income+region).',
    },
  ),
  LBY: listIloModel.of(
    row(INDUSTRIES)([
      0.082994, 0.01864, 0.022186, 0.031519, 0.005734, 0.007714, 0.0011, 0.003615, 0.116039,
      0.010331, 0.143787, 0.038763, 0.010941, 0.006282, 0.018095, 0.016662, 0.010472, 0.001036,
      0.004441, 0.007052, 0.014262, 0.02488, 0.178966, 0.120972, 0.05686, 0.004018, 0.008189,
      0.034453,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 4 surveyed countries (income+region); section G: median of 4 surveyed countries (income+region); section H: median of 4 surveyed countries (income+region); section I: median of 4 surveyed countries (income+region); section K: median of 4 surveyed countries (income+region); section M: median of 4 surveyed countries (income+region); section Q: median of 4 surveyed countries (income+region).',
    },
  ),
  LCA: listIloModel.of(
    row(INDUSTRIES)([
      0.079825, 0.003405, 0.020284, 0.022762, 0.007965, 0.00983, 0.001895, 0.013188, 0.088649,
      0.018391, 0.140807, 0.037755, 0.012015, 0.013651, 0.152188, 0.009983, 0.018123, 0.003014,
      0.003373, 0.006882, 0.008267, 0.083083, 0.089398, 0.045405, 0.030619, 0.005804, 0.015002,
      0.058435,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  LKA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.255088, 0.007426, 0.04404, 0.098649, 0.017203, 0.009347, 0.002787, 0.007454, 0.070666,
      0.023663, 0.125135, 0.05672, 0.009088, 0.010133, 0.023135, 0.010225, 0.017185, 0.002977,
      0.001795, 0.003456, 0.007291, 0.01902, 0.052908, 0.053052, 0.021606, 0.001448, 0.005629,
      0.042874,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1359, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  LSO: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.436792, 0.023026, 0.01833, 0.052189, 0.004916, 0.002612, 0.000695, 0.003989, 0.061163,
      0.002195, 0.088593, 0.021702, 0.001259, 0.005185, 0.022971, 0.003027, 0.003805, 0.000956,
      0.005891, 0.001804, 0.001245, 0.014158, 0.03696, 0.030694, 0.02083, 0.004832, 0.002, 0.128181,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  LTU: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.047732, 0.000872, 0.025585, 0.063579, 0.016162, 0.033253, 0.016314, 0.018333, 0.074534,
      0.046237, 0.093514, 0.038112, 0.026358, 0.007944, 0.020663, 0.049648, 0.015054, 0.001713,
      0.007792, 0.017088, 0.044186, 0.048493, 0.067619, 0.093586, 0.06064, 0.01772, 0.023113,
      0.024157,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2245, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  LUX: estimated(
    share(
      row(columns19)([
        0.007685, 0.004395, 0.018339, 0.026911, 0.004557, 0.031739, 0.072051, 0.05669, 0.004258,
        0.013032, 0.033891,
      ]),
    ),
    method.jobsWorkplaceSplit,
    from.eurostatNamaEmp.at(
      words(
        'Eurostat nama_10_a64_e, EMP_DC (employment in the country), THS_PER, LU, 2025: NACE ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          rest: 'C',
        },
        ' over TOTAL (521.92)',
      ),
      2025,
      words(
        'Eurostat gives section ',
        {
          'wholesale retail': 'G',
          'transport logistics': 'H',
          'hotels food_service': 'I',
          rest: 'C',
        },
        ' as a whole for Luxembourg; split by the survey.',
      ),
    ),
  ),
  LVA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.068163, 0.003072, 0.02288, 0.0511, 0.016629, 0.023849, 0.0095, 0.019589, 0.070464, 0.037819,
      0.102713, 0.045489, 0.0262, 0.005632, 0.031051, 0.045944, 0.017702, 0.00342, 0.020825,
      0.013031, 0.031155, 0.031892, 0.074136, 0.089626, 0.048728, 0.03078, 0.029502, 0.02911,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2246, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MAC: listIloModel.of(
    row(INDUSTRIES)([
      0.004598, 0.000163, 0.00377, 0.003093, 0.002237, 0.003716, 0.002181, 0.003647, 0.106528,
      0.016124, 0.080251, 0.033967, 0.027244, 0.017945, 0.114269, 0.053725, 0.024899, 0.002756,
      0.00837, 0.020341, 0.112127, 0.041415, 0.073539, 0.093425, 0.067666, 0.020831, 0.023526,
      0.037643,
    ]),
    2025,
  ),
  MAR: listIloModel.of(
    row(INDUSTRIES)([
      0.278986, 0.004712, 0.032477, 0.055684, 0.007564, 0.011364, 0.000742, 0.004854, 0.121948,
      0.014659, 0.166417, 0.047974, 0.00468, 0.004265, 0.028049, 0.010489, 0.006604, 0.000741,
      0.001871, 0.00819, 0.012227, 0.016853, 0.066537, 0.048486, 0.013013, 0.001956, 0.004096,
      0.024562,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  MDA: listIloModel.of(
    row(INDUSTRIES)([
      0.537927, 0.000429, 0.012679, 0.015357, 0.007034, 0.01096, 0.006401, 0.014084, 0.055711,
      0.010714, 0.07348, 0.01942, 0.006719, 0.004173, 0.016111, 0.021457, 0.007074, 0.001294,
      0.003152, 0.004302, 0.006803, 0.008234, 0.034265, 0.056236, 0.036781, 0.006487, 0.008191,
      0.014526,
    ]),
    2025,
    { note: note.employmentBySector6 },
  ),
  MDG: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.69325, 0.027564, 0.010523, 0.035656, 0.003368, 0.003497, 0.000301, 0.001459, 0.017388,
        0.00627, 0.068765, 0.017258, 0.007591, 0.001112, 0.019906, 0.002312, 0.000385, 0.000403,
        0.001391, 0.005398, 0.007693, 0.026525, 0.005332, 0.000781, 0.000689, 0.033619,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:220, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.001488932, insurance: 0.000076068 }, 2022, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:220, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.00761% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2022, 2015, 2012. This gives an estimated 0.00761% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.15650% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.001565 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MDV: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.111195, 0.002079, 0.060361, 0.021767, 0.003361, 0.009809, 0.003805, 0.03335, 0.036764,
        0.034968, 0.071163, 0.03771, 0.051143, 0.017856, 0.051538, 0.008019, 0.011984, 0.001819,
        0.005037, 0.00265, 0.022281, 0.01702, 0.157619, 0.120699, 0.010159, 0.030823,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:17293, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ health: 0.062340094, social_care: 0.002679906 }, 2025, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:17293, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            health:
              'We reserved 0.26799% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs.',
            social_care:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2019, 2016, 2014. This gives an estimated 0.26799% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 6.50200% of employment.',
        ),
      })
      .between(
        { social_care: { low: 0, high: 0.06502 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MEX: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.113696, 0.006643, 0.032046, 0.04048, 0.022285, 0.026685, 0.044021, 0.008406, 0.064406,
      0.028976, 0.176812, 0.042625, 0.008615, 0.008611, 0.067614, 0.009023, 0.01292, 0.001457,
      0.004546, 0.004011, 0.0422, 0.036924, 0.037839, 0.048841, 0.032572, 0.002047, 0.008489,
      0.067211,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:463, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MKD: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.096675, 0.008621, 0.03682, 0.053135, 0.01721, 0.020384, 0.058071, 0.028632, 0.065577,
      0.038312, 0.117461, 0.037733, 0.013802, 0.009056, 0.034584, 0.03388, 0.011626, 0.003846,
      0.00142, 0.013153, 0.01632, 0.029115, 0.074856, 0.067729, 0.052179, 0.01237, 0.024292,
      0.023143,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:501, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MLI: joined(
    listWorkSurveys.of(
      row(columns20)([
        0.551299, 0.015868, 0.016582, 0.034579, 0.006416, 0.008206, 0.00197, 0.002827, 0.025028,
        0.028561, 0.187226, 0.023605, 0.000524, 0.00188, 0.001036, 0.000083, 0.000499, 0.002354,
        0.001574, 0.012048, 0.009377, 0.023412, 0.009, 0.000244, 0.001826, 0.031595,
      ]),
      2024,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:219, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ hotels: 0.0000415, food_service: 0.0023385 }, 2024, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:219, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            hotels:
              'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00415% of all jobs. The range allows any division of the section. It is not a confidence interval.',
            food_service:
              'We reserved 0.00415% of all jobs for the missing counts in Hotels and accommodation. This industry keeps its proportion of the remaining jobs.',
          },
          ' The whole section still represents 0.23800% of employment.',
        ),
      })
      .between(
        { hotels: { low: 0, high: 0.00238 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MLT: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.00686, 0.000577, 0.01982, 0.022207, 0.016249, 0.020354, 0.017591, 0.01148, 0.07359,
      0.037442, 0.077475, 0.036152, 0.023355, 0.035782, 0.047097, 0.042791, 0.043936, 0.00738,
      0.009077, 0.028662, 0.02596, 0.047785, 0.076982, 0.078625, 0.055771, 0.046796, 0.059412,
      0.030789,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:341, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MMR: joined(
    listWorkSurveys.of(
      row(columns21)([
        0.483409, 0.006684, 0.015031, 0.060824, 0.019331, 0.011324, 0.000358, 0.002774, 0.05466,
        0.01842, 0.165428, 0.048507, 0.003655, 0.002893, 0.014016, 0.001708, 0.000397, 0.000505,
        0.000383, 0.010096, 0.007813, 0.027182, 0.001146, 0.032086,
      ]),
      2020,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7009, 2020) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        { banking: 0.005839, insurance: 0.000179, health: 0.005042063, social_care: 0.000309937 },
        2020,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:7009, 2020) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              banking:
                'We reserved 0.01790% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.60180%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01790% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.60180%',
              health:
                'We reserved 0.03099% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.53520%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2020, 2019, 2018, 2017, 2015. This gives an estimated 0.03099% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.53520%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { insurance: { low: 0, high: 0.006018 }, social_care: { low: 0, high: 0.005352 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MNE: listIloModel.of(
    row(INDUSTRIES)([
      0.041318, 0.00645, 0.015082, 0.018268, 0.008368, 0.013037, 0.007614, 0.033947, 0.086675,
      0.023542, 0.161463, 0.047246, 0.016346, 0.019105, 0.073761, 0.026567, 0.012686, 0.002321,
      0.018576, 0.024827, 0.039267, 0.034605, 0.079564, 0.061025, 0.046961, 0.008283, 0.032185,
      0.040912,
    ]),
    2025,
    { note: note.employmentBySector6 },
  ),
  MNG: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.236805, 0.068561, 0.030639, 0.03755, 0.01122, 0.006477, 0.000702, 0.019499, 0.071091,
      0.021089, 0.107448, 0.06034, 0.002785, 0.006033, 0.024026, 0.015071, 0.017411, 0.001043,
      0.001674, 0.003425, 0.012079, 0.011213, 0.070155, 0.087344, 0.041957, 0.00174, 0.008299,
      0.024327,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:702, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MOZ: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.730033, 0.008136, 0.002252, 0.027375, 0.000837, 0.093032, 0.014242, 0.001867, 0.001126,
        0.002299, 0.001482, 0.001743, 0.000121, 0.00034, 0.000709, 0.000984, 0.012793, 0.013348,
        0.022046, 0.008496, 0.000677, 0.000959, 0.027725,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:8363, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.008562038,
          mfg_light: 0.012336679,
          mfg_process: 0.002669089,
          mfg_metal: 0.003750694,
          mfg_elec_veh: 0.0000605,
        },
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:8363, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey has no row for these activities. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00605% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.00605% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 2.73790% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.027379 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MRT: joined(
    listWorkSurveys.of(
      row(columns13)([
        0.318327, 0.012355, 0.007834, 0.065233, 0.040325, 0.195706, 0.03725, 0.005892, 0.001443,
        0.007925, 0.004109, 0.002522, 0.000638, 0.009802, 0.0075, 0.03331, 0.041263, 0.012126,
        0.002566, 0.001255, 0.122005,
      ]),
      2019,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16077, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns14)([
          0.026016627, 0.026982303, 0.000660673, 0.010387973, 0.000419424, 0.005883503, 0.000265497,
        ]),
        2019,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16077, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2019, 2017. This gives an estimated 0.04194% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 6.44670%',
              banking:
                'We reserved 0.02655% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.61490%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2019, 2017. This gives an estimated 0.02655% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.61490%',
              rest: 'We reserved 0.04194% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 6.44670%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.064467 }, insurance: { low: 0, high: 0.006149 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  MUS: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.050871, 0.001387, 0.029507, 0.048037, 0.008754, 0.015874, 0.003164, 0.008599, 0.084216,
      0.028521, 0.127403, 0.048933, 0.01783, 0.053567, 0.029658, 0.034268, 0.028612, 0.010903,
      0.007453, 0.016209, 0.033215, 0.056083, 0.083181, 0.064593, 0.035844, 0.00576, 0.01147,
      0.056084,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:82, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  MWI: listIloModel.of(
    row(INDUSTRIES)([
      0.48873, 0.007022, 0.008241, 0.011454, 0.002185, 0.002453, 0.000149, 0.00519, 0.034381,
      0.006465, 0.066502, 0.019852, 0.002512, 0.002872, 0.037177, 0.002541, 0.006315, 0.000173,
      0.001598, 0.001816, 0.00456, 0.003511, 0.011302, 0.02013, 0.012806, 0.001008, 0.009141,
      0.229916,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 15 surveyed countries (income+region); section G: median of 15 surveyed countries (income+region); section H: median of 14 surveyed countries (income+region); section I: median of 15 surveyed countries (income+region); section K: median of 15 surveyed countries (income+region); section M: median of 15 surveyed countries (income+region); section Q: median of 14 surveyed countries (income+region).',
    },
  ),
  MYS: joined(
    listIloModel.of(
      row(columns8)([
        0.091839, 0.005313, 0.01089, 0.080489, 0.027863, 0.160348, 0.02007, 0.083495, 0.015623,
        0.023622, 0.002715, 0.006059, 0.008844, 0.016863, 0.059902, 0.048039, 0.060947, 0.036789,
        0.002968, 0.004105, 0.023026,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 13 surveyed countries (income+region); section G: median of 13 surveyed countries (income+region); section H: median of 13 surveyed countries (income+region); section I: median of 13 surveyed countries (income+region); section K: median of 13 surveyed countries (income+region); section M: median of 13 surveyed countries (income+region); section Q: median of 13 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.020945, 0.034659, 0.037808, 0.02315, 0.046577, 0.028395, 0.01866]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (16.3%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (16.3%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (16.3%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (16.3%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (16.3%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.7%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (4.7%)',
        }),
      },
    ),
  ),
  NAM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.201804, 0.024332, 0.031699, 0.028044, 0.006937, 0.020227, 0.002675, 0.007102, 0.049588,
      0.015777, 0.077665, 0.01986, 0.011375, 0.00824, 0.044057, 0.013838, 0.025789, 0.003995,
      0.001781, 0.014278, 0.013645, 0.093715, 0.062089, 0.066631, 0.027943, 0.004843, 0.005485,
      0.116587,
    ]),
    2018,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1468, 2018) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  NCL: listIloModel.of(
    row(INDUSTRIES)([
      0.017106, 0.050304, 0.013276, 0.010892, 0.007876, 0.013086, 0.007682, 0.013738, 0.103935,
      0.024995, 0.124399, 0.029405, 0.023585, 0.005809, 0.036989, 0.02303, 0.024497, 0.002712,
      0.011142, 0.003976, 0.021918, 0.09991, 0.100794, 0.075468, 0.06451, 0.01986, 0.014517,
      0.054589,
    ]),
    2025,
  ),
  NER: joined(
    listWorkSurveys.of(
      row(columns22)([
        0.730725, 0.003299, 0.001396, 0.012744, 0.019587, 0.058845, 0.017255, 0.00324, 0.001641,
        0.001531, 0.000781, 0.000715, 0.005143, 0.006678, 0.012179, 0.000276, 0.033069,
      ]),
      2017,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14071, 2017) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns23)([
          0.036905065, 0.030910937, 0.003783139, 0.004488859, 0.000138, 0.000138, 0.010279,
          0.000550204, 0.000174796, 0.003388, 0.000138,
        ]),
        2017,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:14071, 2017) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01380% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 7.62260%',
              hotels:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01380% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.04170%',
              food_service:
                'We reserved 0.01380% of all jobs for the missing counts in Hotels and accommodation. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.04170%',
              banking:
                'We reserved 0.01748% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.07250%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2017, 2012. This gives an estimated 0.01748% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.07250%',
              health:
                'We reserved 0.01380% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.35260%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01380% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.35260%',
              rest: 'We reserved 0.01380% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 7.62260%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_elec_veh: { low: 0, high: 0.076226 },
          hotels: { low: 0, high: 0.010417 },
          insurance: { low: 0, high: 0.000725 },
          social_care: { low: 0, high: 0.003526 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  NGA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.390782, 0.002396, 0.031414, 0.067932, 0.004289, 0.010344, 0.000312, 0.001717, 0.028762,
        0.019417, 0.221139, 0.036635, 0.001241, 0.001083, 0.068114, 0.002315, 0.001758, 0.001972,
        0.003094, 0.007831, 0.00986, 0.031924, 0.01, 0.000579, 0.002592, 0.037937,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:8313, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.004514269, insurance: 0.000046731 }, 2025, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:8313, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.00467% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2023, 2022, 2019. This gives an estimated 0.00467% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.45610% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.004561 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  NIC: listIloModel.of(
    row(INDUSTRIES)([
      0.285857, 0.0065, 0.030199, 0.053011, 0.008637, 0.011925, 0.000803, 0.006132, 0.057058,
      0.017674, 0.184215, 0.027514, 0.002684, 0.005612, 0.046795, 0.007844, 0.008407, 0.000797,
      0.001544, 0.009548, 0.014678, 0.021344, 0.036643, 0.044596, 0.022335, 0.002126, 0.006173,
      0.079347,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 36 surveyed countries (income); section G: median of 36 surveyed countries (income); section H: median of 36 surveyed countries (income); section I: median of 36 surveyed countries (income); section K: median of 36 surveyed countries (income); section M: median of 36 surveyed countries (income); section Q: median of 36 surveyed countries (income).',
    },
  ),
  NLD: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.016674, 0.001413, 0.013838, 0.01514, 0.013652, 0.028354, 0.01117, 0.009874, 0.046676,
      0.047276, 0.098911, 0.02977, 0.018786, 0.00993, 0.03913, 0.045144, 0.022081, 0.005454,
      0.008501, 0.020934, 0.071241, 0.046297, 0.076544, 0.078461, 0.079321, 0.097797, 0.025252,
      0.02238,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2236, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  NOR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.026197, 0.021071, 0.016773, 0.006356, 0.006339, 0.026183, 0.010866, 0.013207, 0.078646,
      0.036528, 0.083196, 0.036982, 0.01704, 0.0092, 0.028696, 0.046679, 0.014106, 0.004283,
      0.011258, 0.018205, 0.045026, 0.04447, 0.065424, 0.079513, 0.091894, 0.111483, 0.025825,
      0.024553,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2250, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  NPL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.230539, 0.007103, 0.030158, 0.072606, 0.017039, 0.022687, 0.0041, 0.008815, 0.136593,
      0.023978, 0.144627, 0.034372, 0.010244, 0.013579, 0.040884, 0.008339, 0.01768, 0.001558,
      0.002641, 0.002913, 0.003466, 0.010391, 0.020804, 0.077349, 0.02514, 0.001953, 0.003868,
      0.026576,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:7344, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  NZL: joined(
    listIloModel.of(
      row(columns8)([
        0.055398, 0.00311, 0.011496, 0.102304, 0.022197, 0.110477, 0.007361, 0.046873, 0.034755,
        0.03079, 0.003408, 0.016425, 0.010151, 0.055956, 0.039952, 0.063366, 0.085427, 0.090145,
        0.027751, 0.023429, 0.030269,
      ]),
      2025,
    ),
    listOecdTim2025.of(
      row(columns9)([0.0306, 0.024854, 0.0077503, 0.016503, 0.006982, 0.0276, 0.014668]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (8.7%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (8.7%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (8.7%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (8.7%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (8.7%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.2%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (4.2%)',
        }),
      },
    ),
  ),
  OMN: listIloModel.of(
    row(INDUSTRIES)([
      0.061119, 0.025593, 0.023049, 0.026574, 0.02046, 0.032623, 0.019388, 0.006263, 0.242633,
      0.036476, 0.110645, 0.037549, 0.023775, 0.017116, 0.053389, 0.007446, 0.010063, 0.002402,
      0.007497, 0.006743, 0.015076, 0.057963, 0.000608, 0.01534, 0.006357, 0.003704, 0.002421,
      0.127728,
    ]),
    2025,
    { note: note.employmentBySector4 },
  ),
  PAK: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.344487, 0.003299, 0.015941, 0.088888, 0.017954, 0.018611, 0.003169, 0.006454, 0.0974,
      0.014853, 0.140999, 0.055254, 0.003415, 0.002121, 0.019932, 0.006355, 0.005678, 0.000612,
      0.005193, 0.002196, 0.003443, 0.008615, 0.030268, 0.042795, 0.01769, 0.001164, 0.001746,
      0.041469,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:538, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PAN: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.129456, 0.001489, 0.013185, 0.077414, 0.028984, 0.14941, 0.054167, 0.024559, 0.01241,
        0.04878, 0.008725, 0.022305, 0.003032, 0.009033, 0.01324, 0.013829, 0.041031, 0.06391,
        0.06201, 0.036124, 0.010817, 0.011526, 0.089208,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:511, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.02890809,
          mfg_light: 0.029260797,
          mfg_process: 0.005354383,
          mfg_metal: 0.01155666,
          mfg_elec_veh: 0.00027507,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:511, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2014, 2013. This gives an estimated 0.02751% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.02751% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 7.53550% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.075355 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  PER: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.236319, 0.010074, 0.02467, 0.038144, 0.008223, 0.013339, 0.001441, 0.006567, 0.065629,
      0.032374, 0.157019, 0.071543, 0.006562, 0.003801, 0.070842, 0.007616, 0.008057, 0.00147,
      0.002532, 0.009108, 0.0166, 0.029273, 0.043912, 0.046677, 0.02873, 0.002608, 0.009083,
      0.047786,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:16208, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PHL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.203307, 0.004723, 0.025639, 0.024541, 0.005822, 0.007312, 0.011487, 0.003773, 0.100036,
      0.011853, 0.192976, 0.060955, 0.017299, 0.006569, 0.046887, 0.010405, 0.012928, 0.001803,
      0.005535, 0.004076, 0.004939, 0.056634, 0.060076, 0.032878, 0.013661, 0.001102, 0.009716,
      0.063069,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:629, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PNG: joined(
    listWorkSurveys.of(
      row(columns11)([
        0.375813, 0.022822, 0.002621, 0.041419, 0.005806, 0.329755, 0.021618, 0.003059, 0.003956,
        0.001501, 0.002289, 0.003204, 0.004133, 0.001438, 0.025461, 0.023703, 0.071344, 0.00267,
        0.020887,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:16221, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns12)([
          0.006100378, 0.00260486, 0.001039491, 0.002344555, 0.000093716, 0.005093707, 0.000525293,
          0.017981, 0.000719,
        ]),
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:16221, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_process:
                'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.10395% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.21830%',
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00937% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.21830%',
              banking:
                'We reserved 0.05253% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.56190%',
              insurance:
                'The survey has no row for these activities. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.05253% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.56190%',
              health:
                'We reserved 0.07190% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.87000%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.07190% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.87000%',
              rest: 'We reserved 0.11332% of all jobs for the missing counts in Chemicals, plastics and building materials, Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.21830%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_process: { low: 0, high: 0.012183 },
          mfg_elec_veh: { low: 0, high: 0.012183 },
          insurance: { low: 0, high: 0.005619 },
          social_care: { low: 0, high: 0.0187 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  POL: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.061563, 0.011628, 0.030843, 0.045284, 0.033906, 0.046175, 0.037471, 0.021312, 0.076523,
      0.028119, 0.100303, 0.045953, 0.022306, 0.006281, 0.01774, 0.04023, 0.021494, 0.006906,
      0.009572, 0.01871, 0.030641, 0.027107, 0.071839, 0.081191, 0.051835, 0.017635, 0.013374,
      0.02406,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2241, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PRI: listIloModel.of(
    row(INDUSTRIES)([
      0.011537, 0.000334, 0.032868, 0.027274, 0.011125, 0.011621, 0.001798, 0.010545, 0.055818,
      0.020097, 0.129789, 0.027424, 0.013572, 0.016221, 0.06376, 0.014199, 0.036078, 0.010204,
      0.005996, 0.014875, 0.01602, 0.035322, 0.116432, 0.099437, 0.10133, 0.030342, 0.022171,
      0.063815,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 7 surveyed countries (income+region); section G: median of 7 surveyed countries (income+region); section H: median of 7 surveyed countries (income+region); section I: median of 7 surveyed countries (income+region); section K: median of 7 surveyed countries (income+region); section M: median of 7 surveyed countries (income+region); section Q: median of 7 surveyed countries (income+region).',
    },
  ),
  PRT: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.024462, 0.002931, 0.020396, 0.056883, 0.021971, 0.036168, 0.02343, 0.011447, 0.070633,
      0.02917, 0.116671, 0.032399, 0.014561, 0.017944, 0.04666, 0.042143, 0.016897, 0.004034,
      0.010767, 0.022375, 0.031465, 0.036766, 0.068613, 0.079968, 0.063967, 0.037273, 0.016204,
      0.043802,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2252, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PRY: listIloModel.of(
    row(INDUSTRIES)([
      0.127799, 0.002403, 0.036475, 0.040932, 0.014323, 0.017676, 0.003408, 0.002283, 0.080122,
      0.026011, 0.19915, 0.04515, 0.014368, 0.003762, 0.041945, 0.011728, 0.010742, 0.001787,
      0.005269, 0.010974, 0.013182, 0.031198, 0.057253, 0.059263, 0.033838, 0.006415, 0.014289,
      0.088255,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  PSE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.068226, 0.006896, 0.039811, 0.044629, 0.032991, 0.027506, 0.000491, 0.006819, 0.125726,
      0.033959, 0.179765, 0.044957, 0.003628, 0.004169, 0.038308, 0.01317, 0.008634, 0.00262,
      0.000893, 0.006734, 0.007466, 0.005608, 0.107431, 0.108111, 0.039633, 0.005409, 0.004672,
      0.031737,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:592, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  PYF: listIloModel.of(
    row(INDUSTRIES)([
      0.021223, 0.001738, 0.012549, 0.010296, 0.007445, 0.01237, 0.007262, 0.014139, 0.07548,
      0.022676, 0.112856, 0.051132, 0.041011, 0.014646, 0.093261, 0.021083, 0.026537, 0.002938,
      0.011401, 0.005548, 0.03058, 0.056136, 0.220554, 0.007485, 0.047267, 0.014551, 0.007093,
      0.050744,
    ]),
    2025,
  ),
  QAT: listIloModel.of(
    row(INDUSTRIES)([
      0.017495, 0.015938, 0.009297, 0.010719, 0.008253, 0.013159, 0.007821, 0.011009, 0.311806,
      0.028446, 0.086289, 0.042496, 0.026907, 0.010414, 0.032485, 0.011832, 0.011144, 0.00266,
      0.010007, 0.004506, 0.010074, 0.089133, 0.054552, 0.035279, 0.031048, 0.018091, 0.006317,
      0.082822,
    ]),
    2025,
    { note: note.employmentBySector4 },
  ),
  ROU: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.100861, 0.006585, 0.03039, 0.047869, 0.022782, 0.028072, 0.054579, 0.024346, 0.109314,
      0.026065, 0.152639, 0.060787, 0.016312, 0.006363, 0.024593, 0.026605, 0.010209, 0.001724,
      0.003736, 0.01534, 0.014445, 0.027973, 0.05189, 0.047588, 0.048706, 0.01205, 0.009053,
      0.019124,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:436, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  RUS: joined(
    listIloModel.of(
      row(columns8)([
        0.05334, 0.02313, 0.030767, 0.065671, 0.038969, 0.104884, 0.007168, 0.020374, 0.021478,
        0.016936, 0.004091, 0.015953, 0.012205, 0.029147, 0.02513, 0.068135, 0.096973, 0.047787,
        0.033321, 0.021666, 0.031505,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 32 surveyed countries (income+region); section G: median of 32 surveyed countries (income+region); section H: median of 32 surveyed countries (income+region); section I: median of 32 surveyed countries (income+region); section K: median of 32 surveyed countries (income+region); section M: median of 32 surveyed countries (income+region); section Q: median of 32 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.02272, 0.017875, 0.02608, 0.036091, 0.040019, 0.044741, 0.043843]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (14.3%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (14.3%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (14.3%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (14.3%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (14.3%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (8.9%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (8.9%)',
        }),
      },
    ),
  ),
  RWA: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.542772, 0.013358, 0.002165, 0.066195, 0.016562, 0.095703, 0.036693, 0.015774, 0.002664,
        0.026387, 0.002726, 0.006336, 0.000174, 0.001519, 0.000961, 0.004592, 0.016228, 0.013235,
        0.031613, 0.005864, 0.001729, 0.001612, 0.053279,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1590, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.012132119,
          mfg_light: 0.020838005,
          mfg_process: 0.005686088,
          mfg_metal: 0.003144624,
          mfg_elec_veh: 0.000058164,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1590, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2023, 2022, 2021. This gives an estimated 0.00582% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.00582% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 4.18590% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.041859 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  SAU: joined(
    listIloModel.of(
      row(columns8)([
        0.02521, 0.008945, 0.008521, 0.119817, 0.038702, 0.117399, 0.014535, 0.045339, 0.011649,
        0.009301, 0.00222, 0.007946, 0.007936, 0.017744, 0.034586, 0.106894, 0.06366, 0.029113,
        0.016964, 0.003054, 0.179153,
      ]),
      2025,
      { note: note.employmentBySector4 },
    ),
    listOecdTim2025.of(
      row(columns9)([0.013479, 0.028615, 0.025845, 0.019736, 0.0033883, 0.022899, 0.01735]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (9.1%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.0%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (4.0%)',
        }),
      },
    ),
  ),
  SDN: listIloModel.of(
    row(INDUSTRIES)([
      0.39775, 0.031052, 0.008935, 0.012419, 0.002369, 0.00266, 0.000161, 0.01249, 0.06972,
      0.010616, 0.109198, 0.056976, 0.00721, 0.002083, 0.026968, 0.003176, 0.004161, 0.000114,
      0.003731, 0.005255, 0.013196, 0.008899, 0.043928, 0.039622, 0.01378, 0.001085, 0.000622,
      0.111823,
    ]),
    2022,
    {
      note: 'Sections split with medians of similar countries: section C: median of 15 surveyed countries (income+region); section G: median of 15 surveyed countries (income+region); section H: median of 14 surveyed countries (income+region); section I: median of 15 surveyed countries (income+region); section K: median of 15 surveyed countries (income+region); section M: median of 15 surveyed countries (income+region); section Q: median of 14 surveyed countries (income+region).',
    },
  ),
  SEN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.272574, 0.008112, 0.024477, 0.057333, 0.006923, 0.012344, 0.000522, 0.004135, 0.07213,
      0.029359, 0.216085, 0.052874, 0.004912, 0.002693, 0.021792, 0.006155, 0.004121, 0.000458,
      0.002827, 0.001331, 0.003891, 0.003848, 0.006235, 0.03541, 0.009885, 0.000943, 0.000853,
      0.137778,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13368, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SGP: estimated(
    share(
      row(columns24)([
        0.000367, 0.000228, 0.012661, 0.016827, 0.019437, 0.027962, 0.043203, 0.005842, 0.074279,
        0.035221, 0.035977, 0.029558, 0.00822, 0.057606, 0.050779, 0.007833, 0.010471, 0.058926,
        0.04348, 0.041886, 0.033473, 0.016544, 0.010221, 0.097806,
      ]),
    ),
    method.jobsWorkplaceSplit,
    from.singstatEmpSector.at(
      words('SingStat M182841, 2025 (thousands): ', {
        'agri mining utilities':
          'Others 26.5 over manufacturing, construction, services and others together, 4116.9',
        'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh':
          'Manufacturing 494.4 over manufacturing, construction, services and others together, 4116.9',
        'wholesale retail':
          'Wholesale And Retail Trade 450.8 over manufacturing, construction, services and others together, 4116.9',
        'transport logistics':
          'Transportation And Storage 269.8 over manufacturing, construction, services and others together, 4116.9',
        'hotels food_service':
          'Accommodation And Food Services 271 over manufacturing, construction, services and others together, 4116.9',
        'banking insurance':
          'Financial And Insurance Services 241.3 over manufacturing, construction, services and others together, 4116.9',
        'legal_account prof_other':
          'Professional Services 285.7 over manufacturing, construction, services and others together, 4116.9',
        rest: 'Community, Social And Personal Services 1002.1 over manufacturing, construction, services and others together, 4116.9; foreign domestic workers 316.9 from stats.mom.gov.sg/statistics/employment, table "Annual employment change by Industry and Residential Status", Dec 2025: Overall Total less Total (excl MDW)',
      }),
      2025,
      {
        personal_household:
          'With the 316.9 thousand foreign domestic workers, who work for households.',
        rest: "The size of the group counts residents and foreign workers; its split is the survey's.",
      },
    ),
  ),
  SLB: listIloModel.of(
    row(INDUSTRIES)([
      0.434334, 0.004905, 0.006652, 0.02527, 0.004904, 0.003829, 0.000245, 0.001697, 0.025558,
      0.010026, 0.085008, 0.020465, 0.002057, 0.001475, 0.005543, 0.004469, 0.00951, 0.000708,
      0.001477, 0.001833, 0.003301, 0.039563, 0.033429, 0.064553, 0.030055, 0.000697, 0.004939,
      0.173496,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  SLE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.546298, 0.023987, 0.011734, 0.011894, 0.002512, 0.006035, 0.000193, 0.002144, 0.033435,
      0.002442, 0.229914, 0.030779, 0.001495, 0.000411, 0.017877, 0.003372, 0.002529, 0.000495,
      0.001267, 0.000352, 0.002719, 0.010142, 0.01328, 0.022561, 0.007142, 0.001729, 0.002097,
      0.011165,
    ]),
    2018,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:15953, 2018) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SLV: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.136099, 0.001133, 0.059595, 0.054845, 0.013296, 0.014476, 0.002616, 0.006627, 0.094869,
      0.025465, 0.196147, 0.04103, 0.007924, 0.003539, 0.069253, 0.00991, 0.012305, 0.001229,
      0.002407, 0.008883, 0.00747, 0.039694, 0.047881, 0.024909, 0.025278, 0.000635, 0.004553,
      0.087932,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BX:461, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SOM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.276532, 0.02503, 0.026767, 0.040122, 0.006302, 0.013945, 0.015149, 0.01241, 0.031911,
        0.004767, 0.033287, 0.013882, 0.005791, 0.002929, 0.037239, 0.015531, 0.008953, 0.002669,
        0.008394, 0.042115, 0.058992, 0.049438, 0.0452, 0.014852, 0.007151, 0.192302,
      ]),
      2019,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:15656, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.008122086, insurance: 0.000216914 }, 2019, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:15656, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.02169% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.02169% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.83390% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.008339 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  SRB: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.176312, 0.010686, 0.033288, 0.046415, 0.028395, 0.036212, 0.032954, 0.026467, 0.053393,
      0.023084, 0.10406, 0.037754, 0.015677, 0.006862, 0.027941, 0.041729, 0.011713, 0.004348,
      0.00299, 0.014504, 0.029173, 0.019618, 0.052216, 0.065461, 0.049655, 0.009154, 0.01993,
      0.020009,
    ]),
    2019,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:467, 2019) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  STP: listIloModel.of(
    row(INDUSTRIES)([
      0.24557, 0.080798, 0.018537, 0.031783, 0.004317, 0.006486, 0.000423, 0.020919, 0.0528,
      0.007443, 0.0845, 0.022389, 0.002184, 0.003241, 0.02131, 0.008016, 0.005667, 0.000636,
      0.001165, 0.00044, 0.000656, 0.012218, 0.0433, 0.067233, 0.020627, 0.003101, 0.008975,
      0.225267,
    ]),
    2025,
    { note: note.employmentBySector3 },
  ),
  SUR: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.07721, 0.025376, 0.050246, 0.021133, 0.018541, 0.01956, 0.008138, 0.010401, 0.083123,
        0.023106, 0.074079, 0.04447, 0.020104, 0.003013, 0.018822, 0.025095, 0.006814, 0.008892,
        0.0161, 0.112515, 0.089722, 0.100172, 0.040896, 0.019418, 0.018297, 0.033194,
      ]),
      2016,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15691, 2016) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.02740614, insurance: 0.00415986 }, 2016, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15691, 2016) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.41599% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Only one survey is available. The split uses the median in countries with similar incomes. This gives an estimated 0.41599% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 3.15660% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.031566 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  SVK: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.02443, 0.002281, 0.022913, 0.031978, 0.027205, 0.066191, 0.072776, 0.022915, 0.097629,
      0.030265, 0.096403, 0.045417, 0.021394, 0.011554, 0.026935, 0.041037, 0.020706, 0.003946,
      0.006968, 0.016843, 0.020966, 0.019704, 0.082711, 0.079026, 0.049319, 0.025496, 0.015506,
      0.017486,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:398, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SVN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.034382, 0.002969, 0.02492, 0.036617, 0.046132, 0.069081, 0.046245, 0.021193, 0.073296,
      0.045434, 0.083827, 0.02701, 0.024409, 0.011546, 0.025906, 0.036607, 0.014045, 0.004465,
      0.00437, 0.011578, 0.054224, 0.035251, 0.052681, 0.088063, 0.052332, 0.031421, 0.021655,
      0.020342,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:446, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SWE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.01669, 0.001815, 0.007682, 0.016285, 0.010683, 0.031535, 0.027924, 0.011935, 0.063961,
      0.041209, 0.057159, 0.028856, 0.017578, 0.007532, 0.02352, 0.057041, 0.017455, 0.004847,
      0.017463, 0.016453, 0.09151, 0.044062, 0.083265, 0.106154, 0.072881, 0.076687, 0.025179,
      0.02264,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2519, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  SWZ: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.125008, 0.001566, 0.008878, 0.062357, 0.007292, 0.161574, 0.036233, 0.003203, 0.00374,
        0.012175, 0.015081, 0.02477, 0.00244, 0.003803, 0.003636, 0.009146, 0.033504, 0.044424,
        0.099163, 0.036363, 0.006296, 0.00223, 0.14514,
      ]),
      2021,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1672, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.058644433,
          mfg_light: 0.083974711,
          mfg_process: 0.000783,
          mfg_metal: 0.007793856,
          mfg_elec_veh: 0.000783,
        },
        2021,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1672, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              'mfg_process mfg_elec_veh':
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.07830% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.15660% of all jobs for the missing counts in Chemicals, plastics and building materials, Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 15.19790% of employment.',
          ),
        },
      )
      .between(
        { mfg_process: { low: 0, high: 0.151979 }, mfg_elec_veh: { low: 0, high: 0.151979 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  TCD: joined(
    listWorkSurveys.of(
      row(columns22)([
        0.64515, 0.002772, 0.00145, 0.018403, 0.008343, 0.127538, 0.022015, 0.001192, 0.001349,
        0.000685, 0.000564, 0.003248, 0.0032, 0.016688, 0.013898, 0.00162, 0.038581,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15712, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns23)([
          0.057541203, 0.011403736, 0.002747227, 0.003682581, 0.000213253, 0.00015987, 0.00844613,
          0.000899965, 0.000024035, 0.007902, 0.000282,
        ]),
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:15712, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.02133% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 7.55880%',
              hotels:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2022, 2018. This gives an estimated 0.01599% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.86060%',
              food_service:
                'We reserved 0.01599% of all jobs for the missing counts in Hotels and accommodation. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.86060%',
              banking:
                'We reserved 0.00240% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.09240%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.00240% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.09240%',
              health:
                'We reserved 0.02820% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.81840%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.02820% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.81840%',
              rest: 'We reserved 0.02133% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 7.55880%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_elec_veh: { low: 0, high: 0.075588 },
          hotels: { low: 0, high: 0.008606 },
          insurance: { low: 0, high: 0.000924 },
          social_care: { low: 0, high: 0.008184 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  TGO: joined(
    listWorkSurveys.of(
      row(columns13)([
        0.378892, 0.002475, 0.005953, 0.033046, 0.01542, 0.174496, 0.036343, 0.001785, 0.001229,
        0.020259, 0.006059, 0.001708, 0.000824, 0.009102, 0.007544, 0.007941, 0.02316, 0.007975,
        0.001916, 0.002483, 0.112878,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16196, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns14)([
          0.072734887, 0.05405262, 0.005676064, 0.007410225, 0.001600204, 0.006624, 0.000412,
        ]),
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16196, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2022, 2017. This gives an estimated 0.16002% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 14.14740%',
              banking:
                'We reserved 0.04120% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.70360%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.04120% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.70360%',
              rest: 'We reserved 0.16002% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 14.14740%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.141474 }, insurance: { low: 0, high: 0.007036 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  THA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.283685, 0.0018, 0.043731, 0.040697, 0.024954, 0.0186, 0.032349, 0.004757, 0.05514, 0.029859,
      0.141629, 0.030282, 0.012527, 0.010362, 0.077062, 0.00477, 0.008781, 0.002395, 0.008078,
      0.00387, 0.00738, 0.01766, 0.04629, 0.028646, 0.018258, 0.002682, 0.007166, 0.03659,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:741, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  TJK: joined(
    listWorkSurveys.of(
      row(columns13)([
        0.419552, 0.004592, 0.009927, 0.112077, 0.008657, 0.109192, 0.039688, 0.011432, 0.00096,
        0.015116, 0.005953, 0.001015, 0.001774, 0.005612, 0.002717, 0.043995, 0.077556, 0.042096,
        0.002543, 0.005703, 0.013033,
      ]),
      2016,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:498, 2016) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns14)([
          0.0140868, 0.023578222, 0.008654908, 0.006662354, 0.000410716, 0.012936, 0.00048,
        ]),
        2016,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:498, 2016) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.04107% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 5.33930%',
              banking:
                'We reserved 0.04800% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.34160%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.04800% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.34160%',
              rest: 'We reserved 0.04107% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 5.33930%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.053393 }, insurance: { low: 0, high: 0.013416 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  TKM: listIloModel.of(
    row(INDUSTRIES)([
      0.208962, 0.003241, 0.033998, 0.04118, 0.018863, 0.029387, 0.017164, 0.017846, 0.084932,
      0.019258, 0.132081, 0.048941, 0.016933, 0.004336, 0.016742, 0.016147, 0.012512, 0.002289,
      0.006727, 0.007167, 0.011335, 0.012848, 0.051826, 0.089462, 0.047082, 0.008304, 0.012542,
      0.027894,
    ]),
    2025,
    { note: note.employmentBySector6 },
  ),
  TLS: joined(
    listWorkSurveys.of(
      row(columns25)([
        0.511283, 0.000797, 0.000345, 0.017188, 0.000599, 0.172503, 0.00123, 0.003736, 0.096114,
        0.104831, 0.027599, 0.002268, 0.010386,
      ]),
      2021,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:3050, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns26)([
          0.005233022, 0.004746143, 0.000898442, 0.000576324, 0.000082069, 0.013357086, 0.007145914,
          0.000393619, 0.003470381, 0.002915289, 0.000441711, 0.00029316, 0.00121184, 0.009800967,
          0.000557033,
        ]),
        2021,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:3050, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_process:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2021, 2016, 2015, 2013, 2010. This gives an estimated 0.08984% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.15360%',
              transport:
                'We reserved 0.71459% of all jobs for the missing counts in Warehousing, post and delivery. This industry keeps its proportion of the remaining jobs. The whole section still represents 2.05030%',
              logistics:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2021, 2016, 2015, 2013, 2010. This gives an estimated 0.71459% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 2.05030%',
              hotels:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2021, 2015, 2013, 2010. This gives an estimated 0.03936% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.38640%',
              food_service:
                'We reserved 0.03936% of all jobs for the missing counts in Hotels and accommodation. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.38640%',
              banking:
                'We reserved 0.04417% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.33570%',
              insurance:
                'The survey has no row for these activities. Earlier counts are available. We used the section shares in the surveys for 2021, 2016, 2015, 2013. This gives an estimated 0.04417% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.33570%',
              legal_account:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2021, 2016, 2015, 2013, 2010. This gives an estimated 0.02932% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.15050%',
              prof_other:
                'We reserved 0.02932% of all jobs for the missing counts in Legal and accounting firms. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.15050%',
              health:
                'We reserved 0.05570% of all jobs for the missing counts in Care homes and social work. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.03580%',
              social_care:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2021, 2013, 2010. This gives an estimated 0.05570% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 1.03580%',
              rest: 'We reserved 0.08984% of all jobs for the missing counts in Chemicals, plastics and building materials. This industry keeps its proportion of the remaining jobs. The whole section still represents 1.15360%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_process: { low: 0, high: 0.011536 },
          logistics: { low: 0, high: 0.020503 },
          hotels: { low: 0, high: 0.003864 },
          insurance: { low: 0, high: 0.003357 },
          legal_account: { low: 0, high: 0.001505 },
          social_care: { low: 0, high: 0.010358 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  TON: joined(
    listWorkSurveys.of(
      row(columns27)([
        0.219963, 0.004313, 0.014435, 0.087844, 0.012434, 0.093337, 0.016489, 0.010299, 0.005947,
        0.024742, 0.01423, 0.001614, 0.020127, 0.144119, 0.095414, 0.017189, 0.004054, 0.001995,
        0.046299,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16119, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns28)([
          0.012468808, 0.11501048, 0.001218254, 0.003459044, 0.000929414, 0.024382, 0.000469,
          0.001491989, 0.005726011,
        ]),
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BB:16119, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_process:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2023, 2021, 2018, 2016. This gives an estimated 0.12183% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 13.30860%',
              banking:
                'We reserved 0.04690% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 2.48510%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.04690% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 2.48510%',
              legal_account:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2023, 2021, 2018, 2016. This gives an estimated 0.14920% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.72180%',
              prof_other:
                'We reserved 0.14920% of all jobs for the missing counts in Legal and accounting firms. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.72180%',
              rest: 'We reserved 0.12183% of all jobs for the missing counts in Chemicals, plastics and building materials. This industry keeps its proportion of the remaining jobs. The whole section still represents 13.30860%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        {
          mfg_process: { low: 0, high: 0.133086 },
          insurance: { low: 0, high: 0.024851 },
          legal_account: { low: 0, high: 0.007218 },
        },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  TTO: listIloModel.of(
    row(INDUSTRIES)([
      0.049873, 0.014765, 0.025697, 0.021324, 0.008698, 0.009085, 0.001405, 0.058221, 0.104075,
      0.015794, 0.102001, 0.036074, 0.017853, 0.010934, 0.042979, 0.074134, 0.020441, 0.005781,
      0.006012, 0.008692, 0.009362, 0.028414, 0.076951, 0.08952, 0.029171, 0.008735, 0.010216,
      0.113793,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 7 surveyed countries (income+region); section G: median of 7 surveyed countries (income+region); section H: median of 7 surveyed countries (income+region); section I: median of 7 surveyed countries (income+region); section K: median of 7 surveyed countries (income+region); section M: median of 7 surveyed countries (income+region); section Q: median of 7 surveyed countries (income+region).',
    },
  ),
  TUN: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.126453, 0.004733, 0.030616, 0.081428, 0.02159, 0.016504, 0.039436, 0.011514, 0.124024,
      0.025564, 0.128251, 0.042831, 0.006329, 0.011552, 0.030836, 0.013008, 0.005172, 0.002596,
      0.002148, 0.007944, 0.006397, 0.017144, 0.0961, 0.083119, 0.024861, 0.002361, 0.007617,
      0.029874,
    ]),
    2023,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:743, 2023) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  TUR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.140033, 0.005301, 0.024975, 0.071855, 0.026288, 0.038971, 0.024224, 0.010363, 0.068295,
      0.030498, 0.113887, 0.034097, 0.019416, 0.013655, 0.04632, 0.011501, 0.010545, 0.000898,
      0.011192, 0.012761, 0.018663, 0.036025, 0.065852, 0.064687, 0.044235, 0.019335, 0.006361,
      0.029766,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:622, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  TWN: joined(
    listIloModel.of(
      row(columns8)([
        0.043268, 0.000272, 0.010249, 0.080172, 0.027789, 0.138305, 0.01054, 0.067116, 0.0264,
        0.034664, 0.003837, 0.010809, 0.006096, 0.033604, 0.028087, 0.034782, 0.05042, 0.028496,
        0.008773, 0.008662, 0.04627,
      ]),
      2025,
    ),
    listOecdTim2025.of(
      row(columns9)([0.013754, 0.040509, 0.038334, 0.063667, 0.10493, 0.021949, 0.018243]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (26.1%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (26.1%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (26.1%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (26.1%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (26.1%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.0%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (4.0%)',
        }),
      },
    ),
  ),
  TZA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.589805, 0.01052, 0.008025, 0.029322, 0.002728, 0.004699, 0.00645, 0.00258, 0.027206,
        0.012498, 0.130813, 0.034171, 0.004844, 0.002419, 0.037482, 0.001535, 0.000527, 0.000728,
        0.001236, 0.027404, 0.00504, 0.016651, 0.005368, 0.000908, 0.001717, 0.031063,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1743, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of({ banking: 0.004185321, insurance: 0.000078679 }, 2025, {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1743, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
        note: words(
          '',
          {
            banking:
              'We reserved 0.00787% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs.',
            insurance:
              'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2025, 2024, 2020, 2014. This gives an estimated 0.00787% of all jobs. The range allows any division of the section. It is not a confidence interval.',
          },
          ' The whole section still represents 0.42640% of employment.',
        ),
      })
      .between(
        { insurance: { low: 0, high: 0.004264 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  UGA: joined(
    listWorkSurveys.of(
      row(columns13)([
        0.629266, 0.003846, 0.001068, 0.027492, 0.010802, 0.111119, 0.03943, 0.000271, 0.002388,
        0.021868, 0.002134, 0.00173, 0.001282, 0.003221, 0.017059, 0.008496, 0.023174, 0.01202,
        0.002334, 0.00148, 0.032768,
      ]),
      2021,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13047, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        row(columns14)([
          0.016176234, 0.015378491, 0.008392256, 0.004542149, 0.00012587, 0.002076668, 0.000060332,
        ]),
        2021,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:13047, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.01259% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 4.46150%',
              banking:
                'We reserved 0.00603% of all jobs for the missing counts in Insurance and pensions. This industry keeps its proportion of the remaining jobs. The whole section still represents 0.21370%',
              insurance:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2021, 2019, 2017, 2014, 2012. This gives an estimated 0.00603% of all jobs. The range allows any division of the section. It is not a confidence interval. The whole section still represents 0.21370%',
              rest: 'We reserved 0.01259% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs. The whole section still represents 4.46150%',
            },
            ' of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.044615 }, insurance: { low: 0, high: 0.002137 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  UKR: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.141162, 0.019102, 0.033332, 0.033767, 0.017372, 0.032206, 0.015807, 0.030413, 0.070187,
      0.016815, 0.166186, 0.05418, 0.017871, 0.003616, 0.018763, 0.019211, 0.013208, 0.001165,
      0.004068, 0.007096, 0.013188, 0.017665, 0.060024, 0.092259, 0.058102, 0.008357, 0.010889,
      0.02399,
    ]),
    2021,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:475, 2021) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  URY: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.082342, 0.001327, 0.041899, 0.026673, 0.012946, 0.012785, 0.002029, 0.011162, 0.073484,
      0.038929, 0.132473, 0.032104, 0.015888, 0.006769, 0.032774, 0.02877, 0.012202, 0.003952,
      0.007022, 0.016438, 0.027764, 0.052606, 0.065097, 0.070372, 0.068239, 0.020762, 0.019352,
      0.08384,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:348, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  USA: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.015221, 0.002279, 0.008289, 0.022214, 0.020349, 0.023566, 0.022123, 0.01418, 0.076967,
      0.016012, 0.103407, 0.030082, 0.035176, 0.003892, 0.057011, 0.042404, 0.040295, 0.011397,
      0.01944, 0.019806, 0.042138, 0.04716, 0.04032, 0.088253, 0.101598, 0.046433, 0.018836,
      0.031155,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:453, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  UZB: listIloModel.of(
    row(INDUSTRIES)([
      0.236298, 0.00651, 0.033856, 0.059431, 0.009683, 0.013369, 0.000901, 0.008902, 0.114671,
      0.01015, 0.105791, 0.044487, 0.00434, 0.002705, 0.022559, 0.004646, 0.005684, 0.000539,
      0.00568, 0.003688, 0.005669, 0.008219, 0.045489, 0.076947, 0.044393, 0.004226, 0.004004,
      0.117166,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 36 surveyed countries (income); section G: median of 36 surveyed countries (income); section H: median of 36 surveyed countries (income); section I: median of 36 surveyed countries (income); section K: median of 36 surveyed countries (income); section M: median of 36 surveyed countries (income); section Q: median of 36 surveyed countries (income).',
    },
  ),
  VCT: listIloModel.of(
    row(INDUSTRIES)([
      0.109939, 0.004027, 0.01728, 0.019391, 0.006785, 0.008374, 0.001615, 0.017295, 0.166713,
      0.019122, 0.146404, 0.032862, 0.010457, 0.004689, 0.052271, 0.010684, 0.016625, 0.002765,
      0.003166, 0.015038, 0.018063, 0.030633, 0.075582, 0.060475, 0.035946, 0.006814, 0.01371,
      0.093273,
    ]),
    2025,
    { note: note.employmentBySector2 },
  ),
  VEN: listIloModel.of(
    row(INDUSTRIES)([
      0.07735, 0.009225, 0.029248, 0.051342, 0.008365, 0.01155, 0.000778, 0.00778, 0.072105,
      0.01676, 0.17468, 0.070521, 0.00688, 0.003421, 0.028525, 0.007568, 0.012385, 0.001174,
      0.050992, 0.000168, 0.000258, 0.018208, 0.091098, 0.085634, 0.047568, 0.004528, 0.015156,
      0.096736,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 36 surveyed countries (income); section G: median of 36 surveyed countries (income); section H: median of 36 surveyed countries (income); section I: median of 36 surveyed countries (income); section K: median of 36 surveyed countries (income); section M: median of 36 surveyed countries (income); section Q: median of 36 surveyed countries (income).',
    },
  ),
  VNM: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.254204, 0.00335, 0.027258, 0.143503, 0.017157, 0.022555, 0.028743, 0.006288, 0.09051,
      0.031845, 0.120441, 0.03408, 0.007057, 0.004489, 0.057847, 0.006642, 0.008406, 0.001765,
      0.007012, 0.001566, 0.006607, 0.008365, 0.025986, 0.038039, 0.012108, 0.000425, 0.005762,
      0.027991,
    ]),
    2022,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1788, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  VUT: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.469624, 0.000674, 0.006528, 0.052855, 0.064103, 0.086551, 0.029212, 0.003605, 0.021837,
        0.042414, 0.005854, 0.007797, 0.001094, 0.002044, 0.00216, 0.006908, 0.013652, 0.027027,
        0.044546, 0.011675, 0.001097, 0.009189, 0.038551,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:16938, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.019044733,
          mfg_light: 0.029798132,
          mfg_process: 0.000651781,
          mfg_metal: 0.001181354,
          mfg_elec_veh: 0.000328,
        },
        2025,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:16938, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes. This gives an estimated 0.03280% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 0.03280% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 5.10040% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.051004 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  WSM: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.263814, 0.001282, 0.015092, 0.066324, 0.021402, 0.170222, 0.031896, 0.008649, 0.023484,
        0.033507, 0.010362, 0.023753, 0.002495, 0.00148, 0.005165, 0.005395, 0.025887, 0.090477,
        0.060168, 0.013693, 0.002247, 0.006282, 0.046863,
      ]),
      2022,
      {
        at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1794, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      },
    ),
    listWorkSurveysMissingIndustryWorkers
      .of(
        {
          mfg_food: 0.03389528,
          mfg_light: 0.019322241,
          mfg_process: 0.002283046,
          mfg_metal: 0.002812399,
          mfg_elec_veh: 0.011748034,
        },
        2022,
        {
          at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1794, 2022) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
          note: words(
            '',
            {
              mfg_elec_veh:
                'The survey leaves the count blank with the ILO flag U for unreliable. Earlier counts are available. We used the section shares in the surveys for 2022, 2017, 2012. This gives an estimated 1.17480% of all jobs. The range allows any division of the section. It is not a confidence interval.',
              rest: 'We reserved 1.17480% of all jobs for the missing counts in Electronics, electrical equipment and vehicles. This industry keeps its proportion of the remaining jobs.',
            },
            ' The whole section still represents 7.00610% of employment.',
          ),
        },
      )
      .between(
        { mfg_elec_veh: { low: 0, high: 0.070061 } },
        'Possible shares of jobs when the section total is fixed and its split is unknown.',
      ),
  ),
  YEM: listIloModel.of(
    row(INDUSTRIES)([
      0.282548, 0.00202, 0.015686, 0.023055, 0.004317, 0.00438, 0.000147, 0.001535, 0.071012,
      0.020529, 0.217958, 0.081978, 0.01, 0.000902, 0.01157, 0.002316, 0.003641, 0.000097, 0.001264,
      0.001136, 0.003184, 0.012684, 0.148427, 0.048006, 0.016664, 0.001296, 0.001172, 0.012475,
    ]),
    2025,
    {
      note: 'Sections split with medians of similar countries: section C: median of 16 surveyed countries (income); section G: median of 16 surveyed countries (income); section H: median of 15 surveyed countries (income); section I: median of 16 surveyed countries (income); section K: median of 16 surveyed countries (income); section M: median of 16 surveyed countries (income); section Q: median of 15 surveyed countries (income).',
    },
  ),
  ZAF: joined(
    listIloModel.of(
      row(columns8)([
        0.053453, 0.02775, 0.006766, 0.075424, 0.010334, 0.143839, 0.009285, 0.026744, 0.006389,
        0.022162, 0.002194, 0.0083, 0.042011, 0.084966, 0.031518, 0.046094, 0.060521, 0.0829,
        0.005858, 0.012133, 0.093101,
      ]),
      2025,
      {
        note: 'Sections split with medians of similar countries: section C: median of 4 surveyed countries (income+region); section G: median of 4 surveyed countries (income+region); section H: median of 4 surveyed countries (income+region); section I: median of 4 surveyed countries (income+region); section K: median of 4 surveyed countries (income+region); section M: median of 4 surveyed countries (income+region); section Q: median of 4 surveyed countries (income+region).',
      },
    ),
    listOecdTim2025.of(
      row(columns9)([0.022338, 0.024573, 0.019818, 0.018649, 0.010764, 0.044547, 0.0075694]),
      2022,
      {
        at: words('OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ', {
          mfg_food: 'C10T12 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_light:
            'C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_process:
            'C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_metal: 'C24_25 + C28 over section C, 2022, times the ILO share of section C (9.6%)',
          mfg_elec_veh:
            'C26_27 + C29_30 over section C, 2022, times the ILO share of section C (9.6%)',
          transport:
            'H49 + H50 + H51 over section H, 2022, times the ILO share of section H (5.2%)',
          logistics: 'H52 + H53 over section H, 2022, times the ILO share of section H (5.2%)',
        }),
      },
    ),
  ),
  ZMB: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.594901, 0.012676, 0.016174, 0.011593, 0.004512, 0.004466, 0.000284, 0.003282, 0.026723,
      0.002337, 0.132642, 0.024366, 0.002416, 0.003921, 0.006317, 0.001867, 0.004548, 0.000541,
      0.003643, 0.001755, 0.001381, 0.007811, 0.043554, 0.033891, 0.012166, 0.000748, 0.002222,
      0.039263,
    ]),
    2024,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:2212, 2024) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
  ZWE: listWorkSurveys.of(
    row(INDUSTRIES)([
      0.592542, 0.042769, 0.011183, 0.014414, 0.003648, 0.009128, 0.000765, 0.002991, 0.022241,
      0.003288, 0.11738, 0.014893, 0.003974, 0.004752, 0.004328, 0.002492, 0.00352, 0.000476,
      0.001194, 0.002653, 0.003922, 0.015411, 0.023725, 0.039732, 0.004431, 0.001964, 0.002195,
      0.049987,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_EC2_NB_A (survey BA:1823, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
    },
  ),
} satisfies ByCountry;
