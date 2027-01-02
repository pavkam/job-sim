/** Share of all workers in this occupation. */
import { estimated, joined, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns2 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns3 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns4 = [
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns5 = [
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns6 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns7 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns8 = [
  'farm_market',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
] as const;
const columns9 = [
  'accountants',
  'shop_assist',
  'cashiers',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns10 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns11 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_hosp',
] as const;
const columns12 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns13 = [
  'doctors',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns14 = [
  'doctors',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns15 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
] as const;
const columns16 = [
  'farm_market',
  'metal_mach',
  'craft_print',
  'food_garment',
  'assemblers',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'legal_culture',
  'mgr_admin',
] as const;
const columns17 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
] as const;
const columns18 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns19 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'health_pro',
  'teachers',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_prod',
] as const;
const columns20 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'delivery',
  'lorry',
] as const;
const columns21 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns22 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns23 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns24 = [
  'doctors',
  'nurses',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns25 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
] as const;
const columns26 = [
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns27 = [
  'doctors',
  'nurses',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
] as const;
const columns28 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns29 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
] as const;
const columns30 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
] as const;
const columns31 = [
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const listWorkSurveys = guesses(
  'share',
  from.workSurveys,
  'EMP_TEMP_SEX_OC2_NB_A (survey BA:15715, {year}) inside each group; group totals as in employment_by_group',
  { error: noneKnown, note: note.employmentByOccupation, method: method.occupationSplitOwn },
);
const listWorldBank = guesses(
  'share',
  from.worldBank,
  'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), {year}, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
  { error: noneKnown, note: note.employmentByOccupation13, method: method.detailPublishedNurses },
);
const listTeamLabourGroups = guesses(
  'share',
  from.teamLabourGroups,
  'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS {year})',
  {
    error: noneKnown,
    note: words(
      "The country's own share of ",
      {
        software: 'ict_pro',
        accountants: 'bus_pro',
        lawyers: 'legal_culture',
        fastfood: 'fast_food',
        'delivery lorry': 'drivers',
        callcentre: 'clerks_cust',
        rest: 'sales',
      },
      ' is split by how its jobs divide in the United States.',
    ),
    method: method.detailSplitUs,
  },
);
const listIloModel = guesses(
  'share',
  from.iloModel,
  'EMP_TEMP_SEX_OC2_NB_A medians of similar countries inside each group; group totals as in employment_by_group',
  { error: noneKnown, note: note.employmentByOccupation3, method: method.occupationSplitCluster },
);
const listWorldBankDetailPublishedLowered = guesses(
  'share',
  from.worldBank,
  'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), {year}, x SP.POP.TOTL',
  {
    error: noneKnown,
    note: 'Lowered by us: the published count is 0.04% of all workers, we show 0.02%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    method: method.detailPublishedLowered,
  },
);

export const workers = {
  AFG: joined(
    listWorkSurveys.of(
      row(columns)([
        0.14211, 0, 0.363166, 0.014984, 0.017554, 0.02298, 0.040109, 0.001039, 0, 0.019678,
        0.002617, 0.049701, 0.115215, 0.003688, 0.099897, 0.015235, 0, 0.005133, 0.008829, 0.001376,
        0.03275, 0, 0, 0.00033, 0.001193, 0.003158, 0.001262, 0.009163, 0.0106, 0.001091, 0.012461,
        0.003201, 0.001481,
      ]),
      2021,
    ),
    listWorldBank.of({ nurses: 0.002338 }, 2023),
    listTeamLabourGroups.of(
      row(columns2)([
        0.000289, 0.00118, 0.030008, 0.022398, 0.013268, 0.022112, 0.000671, 0.009943,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  AGO: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.064579, 0.006176, 0.390957, 0.01275, 0.019522, 0.007088, 0.011544, 0.005209, 0.000362,
        0.027717, 0.005217, 0.041103, 0.002631, 0.006253, 0.20035, 0.038952, 0.001435, 0.024504,
        0.012567, 0.001792, 0.027205, 0.004914, 0.028317, 0.001568, 0.005707, 0.000568, 0.000759,
        0.005359, 0.001501, 0.005547, 0.006554, 0.005011, 0.012403, 0.002907, 0.001924, 0.001246,
        0.004097, 0.003706,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13951, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.003825 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001115, 0.001271, 0.000844, 0.060184, 0.044921, 0.000418, 0.010973, 0.018287, 0.003211,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  ALB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.236212, 0.001206, 0.128257, 0.001987, 0.017809, 0.00077, 0.013325, 0.044105, 0.002587,
        0.068297, 0.008283, 0.033387, 0.017195, 0.006296, 0.086357, 0.047686, 0.002988, 0.025135,
        0.020546, 0.01003, 0.041305, 0.00635, 0.025736, 0.000317, 0.005039, 0.00469, 0.007024,
        0.014389, 0.007357, 0.007384, 0.038006, 0.005242, 0.020567, 0.003514, 0.011176, 0.0009,
        0.003361, 0.025182,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:480, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.00935 }, 2020),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005466, 0.001692, 0.004895, 0.025941, 0.019362, 0.000871, 0.008913, 0.014854, 0.002835,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  ARE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.008374, 0.001229, 0.002531, 0.008291, 0.041268, 0.004437, 0.014598, 0.009571, 0.001351,
        0.084183, 0.025288, 0.07565, 0.024388, 0.010917, 0.049047, 0.048044, 0.011956, 0.128259,
        0.015045, 0.005126, 0.017162, 0.004669, 0.026051, 0.026339, 0.016055, 0.011661, 0.004475,
        0.055627, 0.010588, 0.036649, 0.021535, 0.024057, 0.076315, 0.004527, 0.031785, 0.046491,
        0.013119, 0.003344,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:716, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.006892 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.007866, 0.008397, 0.002774, 0.014733, 0.010997, 0.003485, 0.020196, 0.033657, 0.009033,
      ]),
      2025,
    ),
  ),
  ARG: joined(
    listIloModel.of(
      row(columns3)([
        0.034086, 0.001796, 0.000747, 0.026358, 0.033481, 0.010755, 0.043264, 0.018078, 0.000862,
        0.037508, 0.008401, 0.049418, 0.043595, 0.011628, 0.129113, 0.051614, 0.014937, 0.051859,
        0.019142, 0.013958, 0.045885, 0.015573, 0.036776, 0.024061, 0.041806, 0.038176, 0.011739,
        0.013684, 0.005603, 0.01923, 0.034124, 0.018587, 0.041952, 0.006257, 0.003696, 0.010567,
        0.020062, 0.011621,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.009662 }, 2023, {
      note: 'Lowered by us: the published count is 1.11% of all workers, we show 0.97%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.007566 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.87% of all workers, we show 0.76%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.004163, 0.004406, 0.004395, 0.038785, 0.028949, 0.004353, 0.013193, 0.021986, 0.023521,
        0.013931,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ARM: joined(
    listIloModel.of(
      row(columns3)([
        0.170515, 0.002945, 0.04797, 0.042255, 0.025999, 0.002692, 0.022173, 0.022042, 0.003999,
        0.033424, 0.013507, 0.051437, 0.021292, 0.01102, 0.08516, 0.043667, 0.00432, 0.028438,
        0.018471, 0.02107, 0.041579, 0.006405, 0.025367, 0.007676, 0.009577, 0.012404, 0.004686,
        0.024096, 0.012178, 0.023431, 0.038335, 0.017852, 0.038004, 0.003261, 0.010808, 0.005677,
        0.020339, 0.025926,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007593 }, 2022, {
      note: 'Lowered by us: the published count is 0.81% of all workers, we show 0.76%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.009031 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.96% of all workers, we show 0.90%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.009047, 0.005369, 0.004937, 0.025581, 0.019094, 0.001259, 0.013732, 0.022884, 0.005388,
      ]),
      2017,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  AUS: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.017387, 0.000509, 0.006528, 0.025797, 0.002596, 0.011307, 0.015734, 0.001954, 0.037902,
        0.018797, 0.040553, 0.027473, 0.00722, 0.061946, 0.039296, 0.013626, 0.015773, 0.057628,
        0.018481, 0.050867, 0.055148, 0.014446, 0.024849, 0.020585, 0.033677, 0.00575, 0.033771,
        0.027574, 0.05142, 0.061732, 0.01538, 0.063246, 0.006221, 0.009235, 0.031643, 0.042832,
        0.031116,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:518, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.020831 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.020485, 0.011781, 0.007951, 0.018608, 0.013889, 0.003971, 0.010826, 0.018042, 0.011582,
        0.015443,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  AUT: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.027185, 0.001165, 0.001843, 0.038281, 0.003612, 0.01485, 0.012153, 0.003028, 0.040676,
        0.017301, 0.034815, 0.027483, 0.004768, 0.067313, 0.057864, 0.008597, 0.03263, 0.041787,
        0.019305, 0.054477, 0.035237, 0.010322, 0.044516, 0.014775, 0.028557, 0.006252, 0.031792,
        0.030672, 0.036702, 0.05481, 0.049503, 0.083419, 0.009372, 0.009103, 0.0192, 0.018607,
        0.008031,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:103, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.019171 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.022787, 0.008409, 0.007059, 0.02022, 0.015092, 0.002506, 0.009294, 0.015489, 0.008313,
      ]),
      2025,
    ),
  ),
  AZE: joined(
    listIloModel.of(
      row(columns3)([
        0.21578, 0.003727, 0.060704, 0.053472, 0.018612, 0.001927, 0.015874, 0.01578, 0.002863,
        0.032328, 0.013064, 0.049751, 0.020594, 0.010659, 0.080658, 0.041358, 0.004092, 0.026935,
        0.017621, 0.0201, 0.039666, 0.00611, 0.0242, 0.010956, 0.013669, 0.017705, 0.006688,
        0.024825, 0.012546, 0.02414, 0.039495, 0.018392, 0.039154, 0.00336, 0.002273, 0.001194,
        0.004277, 0.005451,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.009351 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.009321, 0.005531, 0.005087, 0.024229, 0.018085, 0.001193, 0.013282, 0.022134, 0.007691,
      ]),
      2025,
    ),
  ),
  BDI: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.022041, 0.002125, 0.796344, 0.030118, 0.003675, 0.002547, 0.005439, 0, 0.010788, 0.000606,
        0.009307, 0.011955, 0.004843, 0.036508, 0.009786, 0.000709, 0.01987, 0.002396, 0.001526,
        0.015491, 0.000277, 0.001678, 0.000977, 0.000368, 0.000391, 0.000218, 0.000533, 0.000437,
        0.000831, 0.002345, 0.001498, 0.001336, 0.000208, 0.000874, 0.000341, 0.000796, 0.000818,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7040, 2020) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001465 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000325, 0.00019, 0.000302, 0.010967, 0.008186, 0.000207, 0.002485, 0.004141, 0.000207,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BEL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.009941, 0.000259, 0, 0.003797, 0.022697, 0.00224, 0.010653, 0.016023, 0.004435, 0.040646,
        0.011186, 0.032892, 0.018439, 0.007644, 0.05074, 0.038167, 0.00604, 0.051464, 0.048417,
        0.027834, 0.07308, 0.035479, 0.01202, 0.027416, 0.016434, 0.048637, 0.011612, 0.036412,
        0.034033, 0.054852, 0.058893, 0.032786, 0.068964, 0.00461, 0.009344, 0.03279, 0.027898,
        0.011227,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2257, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.024526 }, 2021),
    listTeamLabourGroups.of(
      row(columns4)([
        0.025284, 0.012568, 0.007585, 0.015242, 0.011377, 0.00176, 0.008781, 0.014634, 0.009246,
      ]),
      2025,
    ),
  ),
  BEN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.296394, 0.002048, 0.120993, 0.005614, 0.016297, 0.052565, 0.041975, 0.000718, 0.000566,
        0.027598, 0.007714, 0.03461, 0.004282, 0.005544, 0.229288, 0.071977, 0.009437, 0.006865,
        0.003338, 0.005753, 0.016577, 0.002211, 0.004422, 0.003953, 0.001817, 0.002084, 0.002499,
        0.001803, 0.001218, 0.002005, 0.004598, 0.001686, 0.003618, 0.001233, 0.000658, 0.000837,
        0.000702, 0.004504,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:426, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001119 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000905, 0.000459, 0.000592, 0.068876, 0.051409, 0.00275, 0.00924, 0.015398, 0.001022,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BFA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.093249, 0.001372, 0.302221, 0.004981, 0.024963, 0.015041, 0.0643, 0.012629, 0.001249,
        0.014904, 0.007632, 0.013026, 0.043843, 0.010903, 0.208764, 0.02394, 0.018991, 0.018306,
        0.006647, 0.008755, 0.018309, 0.00056, 0.010864, 0.003144, 0.001015, 0.004748, 0.001849,
        0.006834, 0.000361, 0.002747, 0.004068, 0.014242, 0.015584, 0.001314, 0.003274, 0.000343,
        0.001116, 0.013909,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:904, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001985 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000268, 0.000629, 0.000524, 0.062711, 0.046807, 0.005535, 0.003477, 0.005795, 0.000571,
      ]),
      2025,
    ),
  ),
  BGD: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.398429, 0.017164, 0.001671, 0.043122, 0.010407, 0.007715, 0.07419, 0.008445, 0.000558,
        0.048755, 0.007144, 0.079139, 0.040743, 0.005175, 0.125515, 0.01328, 0.000271, 0.013116,
        0.003974, 0.00248, 0.027043, 0.001899, 0.00827, 0.002906, 0.002619, 0.001611, 0.002788,
        0.00262, 0.000287, 0.006426, 0.006704, 0.00437, 0.015992, 0.001954, 0.001727, 0.002608,
        0.005764, 0.00312,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:673, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001339 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.000213, 0.001472, 0.000863, 0.037704, 0.028142, 0.000079, 0.021127, 0.035209, 0.001474,
        0.00821,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  BGR: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.016461, 0.002797, 0.010822, 0.033357, 0.003551, 0.026978, 0.044094, 0.009498, 0.03414,
        0.00802, 0.066051, 0.035857, 0.026896, 0.091679, 0.044501, 0.00531, 0.018146, 0.036628,
        0.006013, 0.042017, 0.025028, 0.034853, 0.012955, 0.018229, 0.022984, 0.008048, 0.025871,
        0.029705, 0.043913, 0.037301, 0.031952, 0.060661, 0.008368, 0.005821, 0.015211, 0.025213,
        0.031066,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2258, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.007275 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.022069, 0.010061, 0.004804, 0.02754, 0.020556, 0.001548, 0.017633, 0.029386, 0.010256,
      ]),
      2025,
    ),
  ),
  BHR: joined(
    listIloModel.of(
      row(columns3)([
        0.005943, 0.000458, 0, 0.00234, 0.068548, 0.009119, 0.036899, 0.041536, 0.010913, 0.08346,
        0.030489, 0.099967, 0.059175, 0.020309, 0.078325, 0.054977, 0.009237, 0.034705, 0.018569,
        0.007989, 0.028161, 0.014503, 0.008637, 0.012127, 0.007538, 0.010357, 0.003212, 0.016224,
        0.012557, 0.022654, 0.023712, 0.013772, 0.03055, 0.003862, 0.014809, 0.035061, 0.043389,
        0.025917,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.003429 }, 2020),
    listTeamLabourGroups.of(
      row(columns4)([
        0.009329, 0.005191, 0.003054, 0.023528, 0.017561, 0.002692, 0.026687, 0.044475, 0.004241,
      ]),
      2025,
    ),
  ),
  BHS: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.015551, 0.006757, 0.002811, 0.013124, 0.012978, 0.003058, 0.020627, 0.003387, 0, 0.062394,
        0.017285, 0.042283, 0.032342, 0.026944, 0.079517, 0.10466, 0.017993, 0.059312, 0.023706,
        0.014358, 0.035632, 0.016626, 0.067162, 0.03307, 0.038238, 0.01519, 0.007028, 0.006492,
        0.001706, 0.027149, 0.02894, 0.017476, 0.058411, 0.01069, 0.004288, 0.019866, 0.018868,
        0.034081,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:17, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.006167 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001267, 0.00622, 0.003727, 0.023886, 0.017829, 0.005244, 0.011288, 0.018812, 0.021514,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BIH: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.036329, 0.005539, 0.068138, 0.017931, 0.053411, 0.006868, 0.04562, 0.026575, 0.000883,
        0.047501, 0.018357, 0.072562, 0.030141, 0.018359, 0.099702, 0.055068, 0.001201, 0.020975,
        0.025137, 0.024051, 0.040269, 0.003577, 0.031073, 0.026839, 0.0138, 0.016476, 0.005847,
        0.023928, 0.013416, 0.019881, 0.050816, 0.027554, 0.024674, 0.001999, 0.002679, 0.001125,
        0.006511, 0.015191,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:493, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.014945 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.009967, 0.004555, 0.006545, 0.02995, 0.022354, 0.00035, 0.019371, 0.032283, 0.007764,
      ]),
      2025,
    ),
  ),
  BLR: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.027353, 0.004233, 0.007352, 0.049174, 0.004132, 0.032119, 0.031903, 0.004535, 0.044222,
        0.023867, 0.105045, 0.024597, 0.011635, 0.059526, 0.03434, 0.003268, 0.024633, 0.019565,
        0.032478, 0.064092, 0.022484, 0.030763, 0.004179, 0.004423, 0.018926, 0.004224, 0.049471,
        0.01597, 0.044242, 0.05228, 0.018077, 0.032886, 0.003928, 0.027844, 0.022406, 0.026382,
        0.013447,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13362, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.006007 }, 2023, {
      note: 'Lowered by us: the published count is 0.92% of all workers, we show 0.60%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.011601 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.78% of all workers, we show 1.16%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.011864, 0.010137, 0.006733, 0.017881, 0.013346, 0.000952, 0.028043, 0.046735, 0.002488,
      ]),
      2025,
    ),
  ),
  BLZ: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.051538, 0.012124, 0.008558, 0.077858, 0.021655, 0.008687, 0.032344, 0.006571, 0.042981,
        0.008825, 0.0445, 0.049955, 0.023711, 0.117455, 0.080881, 0.014644, 0.038731, 0.006095,
        0.006966, 0.029045, 0.04852, 0.052637, 0.010286, 0.025385, 0.021871, 0.006053, 0.006756,
        0.002002, 0.011574, 0.022433, 0.017869, 0.04272, 0.005715, 0.001722, 0.011094, 0.018067,
        0.012172,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:934, 2016) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002012 }, 2018, {
      note: 'Lowered by us: the published count is 0.25% of all workers, we show 0.20%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.003474 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.42% of all workers, we show 0.35%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001487, 0.002652, 0.002889, 0.035283, 0.026335, 0.004268, 0.01188, 0.019798, 0.014282,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BOL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.211265, 0.00319, 0, 0.006643, 0.031448, 0.007764, 0.091817, 0.014398, 0.000111, 0.067344,
        0.003165, 0.076456, 0.016428, 0.012202, 0.153535, 0.07095, 0.014734, 0.032991, 0.015319,
        0.009883, 0.034356, 0.010065, 0.006906, 0.004601, 0.011, 0.009033, 0.004325, 0.005362,
        0.001804, 0.005288, 0.023208, 0.013971, 0.015537, 0.003835, 0.000564, 0.002461, 0.003431,
        0.004611,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:74, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002377 }, 2021),
    listTeamLabourGroups.of(
      row(columns4)([
        0.00134, 0.001212, 0.002989, 0.046121, 0.034424, 0.004294, 0.020411, 0.034015, 0.006189,
      ]),
      2025,
    ),
  ),
  BRA: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.044294, 0.00095, 0.022225, 0.032917, 0.006478, 0.032663, 0.023115, 0.003704, 0.047877,
        0.012361, 0.068634, 0.042768, 0.008763, 0.124272, 0.060485, 0.008693, 0.071278, 0.024194,
        0.023934, 0.043426, 0.024475, 0.017018, 0.044968, 0.020678, 0.017515, 0.001929, 0.013101,
        0.008239, 0.021513, 0.037586, 0.016881, 0.028418, 0.007939, 0.002689, 0.013181, 0.011639,
        0.009198,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:6355, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.009556 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.006121, 0.004929, 0.004841, 0.03733, 0.027863, 0.002534, 0.018323, 0.030535, 0.011634,
      ]),
      2025,
    ),
  ),
  BRB: joined(
    listWorkSurveys.of(
      row(columns8)([
        0.040289, 0.003455, 0.031166, 0.00387, 0.001093, 0.015296, 0.057959, 0.013445, 0.042433,
        0.067944, 0.028362, 0.170515, 0.072691, 0.018532, 0.018288, 0.044646, 0.043049, 0.050867,
        0.020289, 0.018461, 0.046097, 0.030075, 0.055026, 0.004247, 0.062904, 0.039002,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:338, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.005992 }, 2023),
    listTeamLabourGroups.of(
      row(columns9)([0.010562, 0.00852, 0.006359, 0.011328, 0.018879, 0.028619]),
      2016,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  BRN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.006056, 0.003795, 0, 0.012036, 0.024439, 0.002665, 0.034094, 0.004014, 0, 0.033448,
        0.011115, 0.033566, 0.061622, 0.015866, 0.074325, 0.059173, 0.015156, 0.046414, 0.019518,
        0.014285, 0.071205, 0.007911, 0.058921, 0.049945, 0.015718, 0.02634, 0.012641, 0.024451,
        0.006116, 0.040375, 0.026705, 0.04947, 0.041531, 0.009799, 0.024827, 0.028496, 0.022215,
        0.011744,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:8230, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.011183 }, 2021),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004544, 0.009251, 0.003439, 0.022327, 0.016665, 0.004417, 0.008961, 0.014934, 0.008843,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BTN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.390013, 0.001115, 0.022483, 0.004635, 0.009694, 0.023294, 0.011723, 0.003146, 0, 0.037377,
        0.008751, 0.067656, 0.02726, 0.003243, 0.03087, 0.030826, 0.004223, 0.008895, 0.006676,
        0.005888, 0.040003, 0.001841, 0.025261, 0.008637, 0.009348, 0.006397, 0.002159, 0.014739,
        0.003236, 0.011063, 0.027059, 0.01885, 0.013756, 0.003425, 0.014348, 0.012501, 0.008206,
        0.081403,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:625, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.003399 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002404, 0.002535, 0.003485, 0.009273, 0.006921, 0.001231, 0.018062, 0.0301, 0.005259,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  BWA: joined(
    listWorkSurveys.of(
      row(columns10)([
        0.012005, 0.159465, 0.069407, 0.018957, 0.004918, 0.019993, 0.008445, 0.001568, 0.032664,
        0.006144, 0.03441, 0.033792, 0.065793, 0.079629, 0.038133, 0.003462, 0.086035, 0.008778,
        0.016508, 0.038094, 0.014399, 0.063721, 0.006634, 0.011212, 0.01573, 0.00382, 0.006287,
        0.003697, 0.018563, 0.017017, 0.009678, 0.033522, 0.001087, 0.014335, 0.004294, 0.030479,
        0.007326,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:15710, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001025 }, 2023, {
      note: 'Lowered by us: the published count is 0.10% of all workers, we show 0.10%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.006875 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.69% of all workers, we show 0.69%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.002747, 0.004253, 0.002192, 0.02392, 0.017854, 0.001009, 0.009186, 0.015309, 0.006308,
        0.011566,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  CAN: joined(
    listIloModel.of(
      row(columns3)([
        0.004941, 0.000652, 0.000613, 0.005027, 0.022437, 0.004944, 0.021788, 0.010872, 0.000757,
        0.036467, 0.011005, 0.044832, 0.032565, 0.012098, 0.063246, 0.038766, 0.006707, 0.037935,
        0.02858, 0.022353, 0.062933, 0.023452, 0.045654, 0.037281, 0.036274, 0.030444, 0.010252,
        0.032714, 0.015433, 0.045543, 0.051669, 0.025882, 0.078795, 0.012608, 0.007601, 0.018948,
        0.028738, 0.029194,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.018551 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.011466, 0.010435, 0.006655, 0.018999, 0.014181, 0.001955, 0.011968, 0.019946, 0.020409,
        0.019107,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  CHE: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.019002, 0.001243, 0.005019, 0.027788, 0.006639, 0.011354, 0.01306, 0.002356, 0.030651,
        0.014567, 0.021819, 0.019369, 0.002644, 0.036602, 0.058074, 0.006297, 0.026188, 0.052176,
        0.033771, 0.048457, 0.031129, 0.008737, 0.050548, 0.020529, 0.030641, 0.016373, 0.052579,
        0.041158, 0.044578, 0.063035, 0.054321, 0.051739, 0.007806, 0.028515, 0.029539, 0.025035,
        0.006659,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:253, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.028598 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.030577, 0.010214, 0.008118, 0.010995, 0.008207, 0.001835, 0.005825, 0.009707, 0.01155,
      ]),
      2025,
    ),
  ),
  CHL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.023633, 0.005277, 0.000534, 0.035819, 0.030211, 0.006798, 0.026545, 0.016999, 0.000437,
        0.045539, 0.013864, 0.063552, 0.030158, 0.009267, 0.12432, 0.049327, 0.010711, 0.058867,
        0.02707, 0.021417, 0.044261, 0.018361, 0.026781, 0.011676, 0.013074, 0.020655, 0.005495,
        0.04687, 0.014843, 0.029838, 0.040451, 0.022081, 0.050148, 0.006746, 0.001891, 0.005238,
        0.021479, 0.01977,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:138, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.009544 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.011027, 0.006837, 0.00521, 0.037345, 0.027874, 0.003122, 0.016966, 0.028274, 0.007356,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  CHN: joined(
    listIloModel.of(
      row(columns3)([
        0.127254, 0.009275, 0.028474, 0.052196, 0.027545, 0.011676, 0.034817, 0.018191, 0.001726,
        0.062756, 0.015245, 0.095862, 0.081862, 0.026898, 0.136688, 0.044032, 0.005958, 0.026752,
        0.009115, 0.006453, 0.032483, 0.004185, 0.013685, 0.017937, 0.011205, 0.011255, 0.003999,
        0.009396, 0.002077, 0.010676, 0.011372, 0.008789, 0.017781, 0.002266, 0.004439, 0.005275,
        0.00525, 0.005158,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004119 }, 2022, {
      note: 'Lowered by us: the published count is 0.60% of all workers, we show 0.41%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.004085 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.60% of all workers, we show 0.41%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001543, 0.002446, 0.001465, 0.04106, 0.030647, 0.001736, 0.025592, 0.042649, 0.006304,
      ]),
      2025,
    ),
  ),
  CIV: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.380868, 0.005339, 0.02632, 0.014336, 0.017956, 0.002095, 0.048346, 0.00322, 0.001057,
        0.014392, 0.003905, 0.027284, 0.00812, 0.012163, 0.274791, 0.030709, 0.001899, 0.028611,
        0.003115, 0.005663, 0.020761, 0.006683, 0.006637, 0.011177, 0.004222, 0.00988, 0, 0.001989,
        0.001942, 0.00153, 0.005411, 0.005666, 0.011287, 0.000778, 0.000579, 0.000095, 0, 0.001173,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14098, 2017) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001656 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001443, 0.000351, 0.000697, 0.082545, 0.061612, 0.000553, 0.007284, 0.012139, 0.002375,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  CMR: joined(
    listIloModel.of(
      row(columns3)([
        0.271345, 0.006888, 0.121802, 0.019286, 0.0207, 0.007927, 0.031864, 0.01284, 0.000725,
        0.03002, 0.006424, 0.03282, 0.012178, 0.007986, 0.070878, 0.017599, 0.001132, 0.00954,
        0.006239, 0.006409, 0.031404, 0.002123, 0.012249, 0.010205, 0.008467, 0.005016, 0.002542,
        0.00725, 0.001798, 0.006972, 0.010334, 0.007507, 0.013625, 0.001423, 0.037429, 0.034134,
        0.062971, 0.049951,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.001385 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001336, 0.001597, 0.001331, 0.021291, 0.015892, 0.00033, 0.008762, 0.014602, 0.004764,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  COD: joined(
    listWorkSurveys.of(
      row(columns11)([
        0.396034, 0.014697, 0.322782, 0.00059, 0.002298, 0.000995, 0.010452, 0.004274, 0.00033,
        0.005172, 0.001045, 0.011762, 0.004402, 0.004984, 0.085532, 0.012215, 0.000479, 0.006629,
        0.007855, 0.005978, 0.022178, 0.00103, 0.005034, 0.001581, 0.000489, 0.002313, 0, 0.007972,
        0.000817, 0.005143, 0.006095, 0.013167, 0.008057, 0.000722, 0.012233, 0.014663,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7091, 2020) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002752 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000607, 0.001178, 0.000785, 0.025693, 0.019177, 0.00014, 0.00314, 0.005233, 0.000275,
      ]),
      2016,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  COG: joined(
    listIloModel.of(
      row(columns3)([
        0.212095, 0.005384, 0.095205, 0.015075, 0.022042, 0.008441, 0.03393, 0.013672, 0.000772,
        0.022353, 0.004783, 0.024438, 0.009068, 0.005946, 0.218791, 0.054327, 0.003493, 0.029449,
        0.011304, 0.011612, 0.056902, 0.003848, 0.022195, 0.012421, 0.010305, 0.006105, 0.003094,
        0.012174, 0.003018, 0.011708, 0.017353, 0.012606, 0.02288, 0.002389, 0.000167, 0.000152,
        0.00028, 0.000222,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.002602 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.002242, 0.002683, 0.002235, 0.065723, 0.049056, 0.001018, 0.006524, 0.010873, 0.005798,
        0.017276,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  COL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.048166, 0.005916, 0, 0.075852, 0.024504, 0.012216, 0.031919, 0.023938, 0.000658, 0.024828,
        0.011829, 0.063852, 0.054119, 0.01671, 0.123581, 0.055807, 0.016406, 0.064704, 0.013599,
        0.004972, 0.028279, 0.021001, 0.026013, 0.019541, 0.017122, 0.019472, 0.003739, 0.018299,
        0.00978, 0.020962, 0.027899, 0.015911, 0.037029, 0.004037, 0.005768, 0.011229, 0.014645,
        0.025695,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:358, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002661 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.007266, 0.004803, 0.003593, 0.037123, 0.027708, 0.004782, 0.017046, 0.028408, 0.009633,
        0.008586,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  COM: joined(
    listIloModel.of(
      row(columns3)([
        0.217451, 0.00552, 0.09761, 0.015455, 0.012657, 0.004847, 0.019483, 0.007851, 0.000443,
        0.039202, 0.008388, 0.042858, 0.015902, 0.010428, 0.200709, 0.049837, 0.003205, 0.027016,
        0.009061, 0.009308, 0.045612, 0.003084, 0.017791, 0.029951, 0.024848, 0.01472, 0.00746,
        0.00731, 0.001812, 0.00703, 0.010419, 0.007569, 0.013737, 0.001435, 0.002026, 0.001848,
        0.003409, 0.002704,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.003917 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001346, 0.001611, 0.001342, 0.060291, 0.045001, 0.000934, 0.011441, 0.019068, 0.01398,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  CPV: joined(
    listIloModel.of(
      row(columns3)([
        0.040236, 0.007135, 0.032937, 0.020739, 0.034535, 0.00924, 0.036423, 0.015384, 0.002856,
        0.061599, 0.011603, 0.058417, 0.044192, 0.039584, 0.116793, 0.07764, 0.005863, 0.084222,
        0.008298, 0.017564, 0.045525, 0.013612, 0.049135, 0.018615, 0.012435, 0.01787, 0.005482,
        0.006985, 0.006958, 0.015561, 0.010495, 0.009998, 0.027276, 0.002693, 0.009054, 0.006227,
        0.008212, 0.008608,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.00403 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005169, 0.003565, 0.001352, 0.035084, 0.026186, 0.001709, 0.015595, 0.02599, 0.006996,
      ]),
      2015,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  CRI: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.024559, 0.002288, 0.057601, 0.028871, 0.010702, 0.034922, 0.015989, 0.001766, 0.025307,
        0.014951, 0.072576, 0.063257, 0.022741, 0.105853, 0.045089, 0.010617, 0.06664, 0.01886,
        0.01308, 0.045567, 0.016368, 0.035876, 0.024347, 0.031299, 0.022732, 0.001671, 0.016292,
        0.012133, 0.028311, 0.040502, 0.010947, 0.051545, 0.012072, 0.00146, 0.002816, 0.005215,
        0.005181,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:12883, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.005744 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.009014, 0.006487, 0.005216, 0.031797, 0.023734, 0.003094, 0.019375, 0.032289, 0.01761,
      ]),
      2025,
    ),
  ),
  CUB: joined(
    listIloModel.of(
      row(columns3)([
        0.083713, 0.004411, 0.001834, 0.064732, 0.021821, 0.007009, 0.028197, 0.011782, 0.000562,
        0.027293, 0.006113, 0.03596, 0.031722, 0.008462, 0.084354, 0.033721, 0.009759, 0.033881,
        0.023777, 0.017338, 0.056997, 0.019344, 0.045682, 0.013336, 0.023171, 0.021159, 0.006506,
        0.021414, 0.008767, 0.030092, 0.0534, 0.029086, 0.06565, 0.009792, 0.004759, 0.013606,
        0.025832, 0.014963,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.012782 }, 2021, {
      note: 'Lowered by us: the published count is 2.25% of all workers, we show 1.28%. It would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008617 }, 2020, {
      note: 'Lowered by us: worked out from the published count it is 1.52% of all workers, we show 0.86%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.006513, 0.006895, 0.006878, 0.025339, 0.018913, 0.002844, 0.0096, 0.015999, 0.013037,
        0.017305,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  CYP: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.015193, 0.000756, 0.010167, 0.019452, 0.002851, 0.010379, 0.006796, 0, 0.05221, 0.016496,
        0.041303, 0.019335, 0.009257, 0.070882, 0.066521, 0.014382, 0.075114, 0.035647, 0.007022,
        0.056092, 0.014573, 0.023352, 0.044467, 0.018606, 0.028068, 0.004803, 0.038304, 0.03041,
        0.04565, 0.039583, 0.020698, 0.110199, 0.006509, 0.005353, 0.012169, 0.016149, 0.011254,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:36, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.00589 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.022592, 0.010459, 0.005098, 0.021292, 0.015893, 0.004192, 0.011026, 0.018376, 0.010468,
      ]),
      2025,
    ),
  ),
  CZE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.010294, 0.003078, 0.000826, 0.00188, 0.061809, 0.003907, 0.021012, 0.033502, 0.020405,
        0.04741, 0.019631, 0.069757, 0.022831, 0.005499, 0.053323, 0.047168, 0.0019, 0.01876,
        0.027477, 0.020518, 0.053989, 0.032688, 0.020919, 0.01931, 0.011625, 0.033829, 0.006303,
        0.034761, 0.026234, 0.0415, 0.035565, 0.051563, 0.078138, 0.01078, 0.008234, 0.021601,
        0.017981, 0.003994,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:149, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.016026 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.01949, 0.009509, 0.004581, 0.016018, 0.011956, 0.000554, 0.018623, 0.031035, 0.006541,
        0.016391,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  DEU: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.012666, 0.000648, 0.003304, 0.04337, 0.00449, 0.015077, 0.022873, 0.008496, 0.023669,
        0.017226, 0.030294, 0.026928, 0.005818, 0.059073, 0.048434, 0.008619, 0.027413, 0.025925,
        0.064421, 0.061848, 0.020213, 0.012948, 0.063989, 0.013699, 0.036512, 0.010182, 0.043521,
        0.026997, 0.043758, 0.049349, 0.043875, 0.072133, 0.007678, 0.015334, 0.01171, 0.011843,
        0.005669,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2242, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007125 }, 2022, {
      note: 'Lowered by us: the published count is 0.89% of all workers, we show 0.71%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.016208 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 2.01% of all workers, we show 1.62%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.020057, 0.010026, 0.006356, 0.017745, 0.013245, 0.002512, 0.008087, 0.013478, 0.007707,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  DJI: joined(
    listIloModel.of(
      row(columns3)([
        0.061671, 0.001566, 0.027683, 0.004383, 0.016505, 0.00632, 0.025407, 0.010238, 0.000578,
        0.021079, 0.00451, 0.023045, 0.008551, 0.005607, 0.190477, 0.047296, 0.003041, 0.025638,
        0.018314, 0.018814, 0.092191, 0.006234, 0.03596, 0.056241, 0.046659, 0.027641, 0.014008,
        0.02278, 0.005648, 0.021908, 0.03247, 0.023588, 0.042812, 0.004471, 0.009468, 0.008634,
        0.015929, 0.012635,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.000782 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004196, 0.00502, 0.004182, 0.057218, 0.042707, 0.000886, 0.006152, 0.010253, 0.026252,
      ]),
      2017,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  DNK: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.013874, 0.000791, 0.005668, 0.022527, 0.00258, 0.005859, 0.014279, 0.004007, 0.027813,
        0.010697, 0.026123, 0.0403, 0.011472, 0.065598, 0.04002, 0.020679, 0.022669, 0.05059,
        0.011581, 0.070106, 0.077896, 0.00997, 0.033261, 0.01297, 0.022489, 0.00787, 0.037946,
        0.034201, 0.06751, 0.052538, 0.045023, 0.084071, 0.014701, 0.004677, 0.011668, 0.012221,
        0.003756,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2487, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.019446 }, 2021),
    listTeamLabourGroups.of(
      row(columns4)([
        0.025409, 0.015468, 0.006767, 0.019705, 0.014708, 0.006027, 0.006974, 0.011622, 0.007297,
      ]),
      2025,
    ),
  ),
  DOM: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.040975, 0.001725, 0.024699, 0.036732, 0.003138, 0.032722, 0.015274, 0.004465, 0.060707,
        0.019115, 0.07933, 0.033329, 0.008932, 0.140448, 0.073523, 0.024506, 0.08185, 0.013643,
        0.011251, 0.036985, 0.013152, 0.031932, 0.015455, 0.053772, 0.015511, 0.002525, 0.007059,
        0.003658, 0.013261, 0.027928, 0.010844, 0.029877, 0.003658, 0.001173, 0.00307, 0.006307,
        0.017469,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13413, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.003577 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002718, 0.003038, 0.003597, 0.042189, 0.03149, 0.007142, 0.021178, 0.035294, 0.030253,
      ]),
      2025,
    ),
  ),
  DZA: joined(
    listIloModel.of(
      row(columns3)([
        0.038367, 0.006804, 0.031407, 0.019775, 0.039538, 0.010579, 0.041699, 0.017613, 0.003269,
        0.053248, 0.01003, 0.050497, 0.038201, 0.034217, 0.105459, 0.070106, 0.005294, 0.076049,
        0.00999, 0.021145, 0.054804, 0.016386, 0.059151, 0.025133, 0.016788, 0.024126, 0.007401,
        0.007664, 0.007635, 0.017075, 0.011515, 0.01097, 0.029929, 0.002954, 0.007103, 0.004885,
        0.006441, 0.006752,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.003957 }, 2022, {
      note: 'Lowered by us: the published count is 0.62% of all workers, we show 0.40%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005034 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.78% of all workers, we show 0.50%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005672, 0.003912, 0.001483, 0.031679, 0.023645, 0.001543, 0.013481, 0.022466, 0.009445,
      ]),
      2025,
    ),
  ),
  ECU: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.158207, 0.021698, 0.035302, 0.110466, 0.02162, 0.006332, 0.039526, 0.011117, 0.000233,
        0.029677, 0.011294, 0.054501, 0.055783, 0.012333, 0.130135, 0.049279, 0.021766, 0.043962,
        0.010752, 0.00557, 0.031013, 0.006757, 0.020447, 0.003622, 0.007739, 0.01389, 0.003661,
        0.010423, 0.002951, 0.009305, 0.015858, 0.009994, 0.022096, 0.002914, 0.002022, 0.00126,
        0.004412, 0.002083,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:19, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004046 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002192, 0.002132, 0.002042, 0.039092, 0.029178, 0.006344, 0.01455, 0.024248, 0.004354,
      ]),
      2025,
    ),
  ),
  EGY: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.166011, 0.004474, 0.000142, 0.002059, 0.023015, 0.007348, 0.033513, 0.030712, 0.002551,
        0.120073, 0.013907, 0.089346, 0.007176, 0.018402, 0.122208, 0.047473, 0.002911, 0.015398,
        0.011414, 0.014262, 0.053282, 0.002812, 0.018315, 0.004833, 0.008038, 0.005381, 0.02867,
        0.015161, 0.001213, 0.02406, 0.025777, 0.022241, 0.020231, 0.001006, 0.004822, 0.008239,
        0.00658, 0.016945,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:582, 2023) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004385 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000901, 0.005513, 0.00332, 0.03671, 0.027401, 0.000848, 0.023852, 0.03975, 0.004522,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  ESP: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.018, 0.001453, 0.015007, 0.026225, 0.003652, 0.01353, 0.021121, 0.006972, 0.044352,
        0.016964, 0.04981, 0.034765, 0.007621, 0.096797, 0.04702, 0.010752, 0.054919, 0.037193,
        0.013736, 0.058296, 0.040723, 0.023069, 0.024297, 0.042979, 0.027892, 0.003315, 0.035264,
        0.011756, 0.027662, 0.047899, 0.023288, 0.051722, 0.019363, 0.002518, 0.012508, 0.012347,
        0.015214,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2244, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.011975 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.008734, 0.006338, 0.006169, 0.029077, 0.021703, 0.003134, 0.013297, 0.022161, 0.024181,
      ]),
      2025,
    ),
  ),
  EST: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.010117, 0.003833, 0.004527, 0.046096, 0.003049, 0.020758, 0.026709, 0.013314, 0.050387,
        0.019957, 0.058794, 0.022626, 0.024909, 0.048279, 0.04646, 0.010217, 0.027326, 0.030186,
        0.011063, 0.058132, 0.0266, 0.01073, 0.005799, 0.019429, 0.034216, 0.00761, 0.035878,
        0.039814, 0.056221, 0.044504, 0.029839, 0.069679, 0.008673, 0.00155, 0.009736, 0.044542,
        0.018443,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:42, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.011149 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.029579, 0.012881, 0.005732, 0.014503, 0.010825, 0.002978, 0.015696, 0.026158, 0.010931,
        0.017649,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ETH: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.10205, 0.004874, 0.400658, 0.119036, 0.001406, 0.008579, 0.010937, 0.003144, 0.003231,
        0.004013, 0.00066, 0.009774, 0.020524, 0.07812, 0.113353, 0.03442, 0.015024, 0.009293,
        0.003683, 0.00378, 0.009317, 0.000741, 0.00666, 0.002197, 0.001985, 0.000489, 0.001456,
        0.00351, 0.000613, 0.008821, 0.00456, 0.001969, 0.004445, 0.00083, 0.002023, 0.001425,
        0.001448, 0.000953,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1126, 2021) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.00239 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000455, 0.002021, 0.000587, 0.03405, 0.025415, 0.004379, 0.002609, 0.004348, 0.001117,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  FIN: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.02358, 0.003916, 0.002232, 0.037824, 0.002235, 0.007782, 0.021384, 0.006969, 0.037213,
        0.014723, 0.045346, 0.02397, 0.005149, 0.060364, 0.047803, 0.010826, 0.024402, 0.017444,
        0.041385, 0.054222, 0.079059, 0.008692, 0.011952, 0.014267, 0.014278, 0.008545, 0.058035,
        0.041611, 0.05895, 0.066987, 0.039824, 0.062085, 0.010522, 0.003907, 0.015206, 0.014644,
        0.002668,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2486, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.003678 }, 2021, {
      note: 'Lowered by us: the published count is 0.77% of all workers, we show 0.37%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.012021 }, 2021, {
      note: 'Lowered by us: worked out from the published count it is 2.52% of all workers, we show 1.20%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    estimated(
      share({ child_carers: 0.02285, health_carers: 0.056209 }),
      method.carersOwnCount,
      from.statfin115r.at(
        words(
          '115r, both sexes, all ages, 2024: ',
          { child_carers: '531', health_carers: '532' },
          ' over 53',
        ),
        2025,
        {
          child_carers:
            '61,362 of 212,305 carers aged 18 to 74 in the last week of 2024. Childcare workers and teaching aides',
          health_carers:
            '150,943 of 212,305 carers aged 18 to 74 in the last week of 2024. Health care assistants, home care and other personal care in health',
        },
      ),
    ).between(
      {
        child_carers: { low: 0.02285, high: 0.024633 },
        health_carers: { low: 0.054426, high: 0.056209 },
      },
      'The same division with the count of the end of 2023',
    ),
    listTeamLabourGroups.of(
      row(columns4)([
        0.030914, 0.013507, 0.008627, 0.018133, 0.013534, 0.003155, 0.012106, 0.020175, 0.008027,
      ]),
      2025,
    ),
  ),
  FJI: joined(
    listWorkSurveys.of(
      row(columns12)([
        0.168055, 0.001591, 0.068909, 0.027477, 0.024155, 0.002553, 0.006014, 0.017026, 0.051607,
        0.026145, 0.05945, 0.029781, 0.00044, 0.06702, 0.101104, 0.052519, 0.011511, 0.008873,
        0.044834, 0.029567, 0.032032, 0.001333, 0.01477, 0.033667, 0.000558, 0.019201, 0.046561,
        0.011237, 0.020901, 0.010982, 0.010124,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1135, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002083 }, 2015, {
      note: 'Lowered by us: the published count is 0.21% of all workers, we show 0.21%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008277 }, 2019, {
      note: 'Lowered by us: worked out from the published count it is 0.84% of all workers, we show 0.83%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns2)([
        0.007714, 0.000072, 0.020132, 0.015027, 0.015871, 0.026449, 0.018022, 0.013612,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  FRA: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.022974, 0.0016, 0.005612, 0.029194, 0.004054, 0.015853, 0.021016, 0.004208, 0.033458,
        0.0109, 0.037314, 0.023044, 0.007177, 0.04414, 0.035819, 0.0071, 0.040772, 0.032671,
        0.034257, 0.047543, 0.047332, 0.015463, 0.033394, 0.012169, 0.024482, 0.008964, 0.051454,
        0.030925, 0.063205, 0.069528, 0.033862, 0.067913, 0.00707, 0.009035, 0.023402, 0.025275,
        0.017821,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:148, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.018259 }, 2021),
    listTeamLabourGroups.of(
      row(columns5)([
        0.022975, 0.014482, 0.008955, 0.013259, 0.009897, 0.002069, 0.009961, 0.016601, 0.006847,
        0.014434,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GAB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.068234, 0.0121, 0.055857, 0.012034, 0.024811, 0.010201, 0.033576, 0.00539, 0.006015,
        0.042975, 0.009017, 0.040755, 0.0373, 0.027616, 0.196387, 0.092194, 0.006963, 0.057008,
        0.015405, 0.017741, 0.065191, 0.003285, 0.018668, 0.02727, 0.006374, 0.010781, 0.020969,
        0.011835, 0.00493, 0.004574, 0.006441, 0.008668, 0.005848, 0.005179, 0.007381, 0.004963,
        0.006062, 0.010003,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:583, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.007014 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.003663, 0.001048, 0.00083, 0.058993, 0.044032, 0.002029, 0.01088, 0.018132, 0.003586,
        0.019792,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GBR: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.009313, 0.001067, 0.010544, 0.016054, 0.003174, 0.006191, 0.00845, 0.002196, 0.02617,
        0.009663, 0.032674, 0.026495, 0.009816, 0.045107, 0.021083, 0.024881, 0.018392, 0.044891,
        0.015578, 0.052507, 0.065438, 0.018826, 0.006976, 0.036612, 0.019657, 0.025388, 0.035339,
        0.035403, 0.049244, 0.07041, 0.018845, 0.062451, 0.008282, 0.00654, 0.067128, 0.055553,
        0.033662,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:666, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.016113 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.026302, 0.011283, 0.009068, 0.01355, 0.010114, 0.007252, 0.008723, 0.014537, 0.020599,
      ]),
      2025,
    ),
  ),
  GEO: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.107869, 0.000068, 0.205214, 0.014775, 0.018654, 0.00211, 0.020249, 0.010168, 0.002452,
        0.044843, 0.010306, 0.046927, 0.022052, 0.020786, 0.070835, 0.026701, 0.004855, 0.026128,
        0.013233, 0.023683, 0.062909, 0.011513, 0.029075, 0.000392, 0.018766, 0.010481, 0.00748,
        0.012558, 0.005928, 0.023898, 0.027706, 0.015413, 0.0333, 0.001222, 0.00296, 0.003743,
        0.017903, 0.022846,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13950, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.0063 }, 2023, {
      note: 'Lowered by us: the published count is 1.17% of all workers, we show 0.63%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.00561 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.04% of all workers, we show 0.56%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.004404, 0.005476, 0.003568, 0.021278, 0.015882, 0.001415, 0.012528, 0.020878, 0.010558,
        0.019099,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GHA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.352476, 0.010827, 0.012795, 0.011074, 0.017143, 0.007837, 0.095858, 0.01028, 0.000549,
        0.034344, 0.008428, 0.034839, 0.019692, 0.005649, 0.208535, 0.042128, 0.004202, 0.007981,
        0.007534, 0.00268, 0.028253, 0.003087, 0.009365, 0.003557, 0.00961, 0.001767, 0.000471,
        0.005944, 0.000859, 0.002873, 0.008474, 0.004201, 0.005398, 0.000729, 0.001044, 0.004206,
        0.006488, 0.008823,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1163, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000484 }, 2023, {
      note: 'Lowered by us: the published count is 0.06% of all workers, we show 0.05%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.006297 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.82% of all workers, we show 0.63%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000638, 0.000658, 0.001091, 0.062642, 0.046756, 0.001225, 0.009301, 0.0155, 0.005407,
      ]),
      2025,
    ),
  ),
  GIN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.062833, 0.003504, 0.328086, 0.002678, 0.023953, 0.007107, 0.047153, 0.006622, 0.001208,
        0.021642, 0.006315, 0.024067, 0.013991, 0.013768, 0.280736, 0.054096, 0.001998, 0.008283,
        0.009603, 0.00519, 0.034538, 0.000278, 0.004759, 0.00565, 0.002919, 0.00091, 0.002916,
        0.004958, 0.003794, 0.001512, 0.003907, 0.001422, 0.002721, 0.000937, 0.003389, 0.001012,
        0.000393, 0.001156,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:15631, 2019) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001148 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.002819, 0.000346, 0.000503, 0.084331, 0.062945, 0.000582, 0.006425, 0.010707, 0.001642,
        0.010486,
      ]),
      2019,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GMB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.109553, 0.0159, 0.095451, 0.033767, 0.026486, 0.006072, 0.037882, 0.005872, 0.000151,
        0.078748, 0.015174, 0.048175, 0.027826, 0.007458, 0.283579, 0.031897, 0.001376, 0.024568,
        0.006348, 0.005305, 0.04053, 0.000849, 0.020507, 0.001714, 0.00507, 0.001967, 0.000776,
        0.002567, 0.001281, 0.005517, 0.010524, 0.00529, 0.015675, 0.001019, 0.005112, 0.002649,
        0.010208, 0.007156,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:7014, 2026) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001812 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000952, 0.001264, 0.001355, 0.085185, 0.063582, 0.000401, 0.012861, 0.021433, 0.002853,
      ]),
      2018,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  GNB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.007527, 0.009136, 0.379579, 0.230409, 0.012301, 0.011492, 0.016838, 0.00083, 0.003182,
        0.018784, 0.002796, 0.021948, 0.017557, 0.008957, 0.145998, 0.019887, 0.002407, 0.009913,
        0.006988, 0.002541, 0.029707, 0.000608, 0.010813, 0.004162, 0.002542, 0.001477, 0.005929,
        0.00124, 0.000871, 0.000616, 0.004211, 0.0007, 0.003847, 0.000911, 0.000997, 0.000631,
        0.000685, 0.000984,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:15952, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002009 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.000647, 0.000141, 0.000542, 0.043857, 0.032735, 0.000702, 0.005859, 0.009765, 0.00143,
        0.009019,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GRC: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.081017, 0.002065, 0.008303, 0.022275, 0.003914, 0.019232, 0.014998, 0.001243, 0.034037,
        0.018052, 0.054811, 0.016252, 0.011769, 0.132525, 0.064869, 0.010397, 0.025135, 0.038024,
        0.007107, 0.06881, 0.009312, 0.024805, 0.073569, 0.020409, 0.016463, 0.004941, 0.039525,
        0.014032, 0.032697, 0.048311, 0.012692, 0.03526, 0.002868, 0.00228, 0.006545, 0.008979,
        0.012478,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:317, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.008725 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.010425, 0.007492, 0.006222, 0.039809, 0.029714, 0.00303, 0.014633, 0.024385, 0.011483,
      ]),
      2025,
    ),
  ),
  GTM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.067979, 0.001329, 0.033506, 0.116864, 0.027871, 0.04955, 0.060077, 0.018326, 0.000172,
        0.044151, 0.007533, 0.045747, 0.060475, 0.013866, 0.177742, 0.030179, 0.008231, 0.054707,
        0.005423, 0.008961, 0.032081, 0.008856, 0.020145, 0.012069, 0.009911, 0.018623, 0.003545,
        0.004276, 0.002064, 0.008169, 0.013778, 0.006628, 0.016642, 0.00482, 0.000326, 0.000782,
        0.003693, 0.000903,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:660, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001907 }, 2020, {
      note: 'Lowered by us: the published count is 0.26% of all workers, we show 0.19%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.002974 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.40% of all workers, we show 0.30%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.001533, 0.001872, 0.001775, 0.053392, 0.039852, 0.002399, 0.012213, 0.020353, 0.005576,
        0.00974,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  GUM: joined(
    listIloModel.of(
      row(columns3)([
        0.002618, 0.000039, 0, 0.00109, 0.027315, 0.003541, 0.024481, 0.010425, 0.004924, 0.033014,
        0.011288, 0.058752, 0.062759, 0.022006, 0.077211, 0.054545, 0.016432, 0.032383, 0.037967,
        0.010655, 0.037334, 0.023427, 0.02235, 0.058053, 0.023523, 0.029187, 0.011293, 0.035539,
        0.014329, 0.047938, 0.044463, 0.020728, 0.054075, 0.005758, 0.009424, 0.035509, 0.024875,
        0.010752,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns13)([
        0.004806, 0.010645, 0.010984, 0.005727, 0.023194, 0.017312, 0.004789, 0.015685, 0.026139,
        0.013235, 0.011335,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            doctors: 'health_pro',
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
    listWorldBank.of({ nurses: 0.021499 }, 2018),
  ),
  GUY: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.048048, 0.015217, 0.004991, 0.026869, 0.033152, 0.0044, 0.014327, 0.030802, 0.002981,
        0.079023, 0.012381, 0.085063, 0.052864, 0.038986, 0.115705, 0.043811, 0.006214, 0.035869,
        0.019745, 0.015295, 0.059204, 0.010198, 0.054485, 0.026646, 0.012716, 0.020114, 0.011195,
        0.010512, 0.001359, 0.010495, 0.012316, 0.020468, 0.023908, 0.004189, 0.0035, 0.013478,
        0.012208, 0.007267,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1214, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.009043 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00101, 0.002405, 0.001586, 0.034757, 0.025942, 0.001811, 0.022709, 0.037845, 0.007154,
        0.017975,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  HKG: joined(
    listIloModel.of(
      row(columns3)([
        0.001971, 0.000029, 0, 0.00082, 0.016176, 0.002097, 0.014497, 0.006174, 0.002916, 0.027166,
        0.009288, 0.048345, 0.051642, 0.018108, 0.091866, 0.064898, 0.01955, 0.038529, 0.037543,
        0.010537, 0.036918, 0.023165, 0.022101, 0.05747, 0.023287, 0.028894, 0.011179, 0.034883,
        0.014064, 0.047054, 0.043643, 0.020345, 0.053077, 0.005651, 0.013583, 0.051182, 0.035854,
        0.015498,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns14)([
        0.004752, 0.010448, 0.010781, 0.005621, 0.027596, 0.020597, 0.005698, 0.012906, 0.021509,
        0.013102,
      ]),
      2016,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            doctors: 'health_pro',
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
    listWorldBank.of({ nurses: 0.014169 }, 2018),
  ),
  HND: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.07315, 0.002785, 0.143942, 0.032226, 0.006192, 0.055609, 0.024069, 0.004053, 0.050033,
        0.013215, 0.034956, 0.064174, 0.012407, 0.173596, 0.051966, 0.010526, 0.046816, 0.007617,
        0.008254, 0.025796, 0.013016, 0.021577, 0.002868, 0.010924, 0.015389, 0.003697, 0.006582,
        0.001344, 0.007742, 0.018993, 0.010764, 0.022965, 0.00103, 0.00266, 0.003336, 0.008074,
        0.007655,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:504, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001551 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000998, 0.001774, 0.002446, 0.052147, 0.038922, 0.003068, 0.009332, 0.015552, 0.006146,
      ]),
      2025,
    ),
  ),
  HRV: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.019693, 0.002571, 0, 0.011019, 0.047738, 0.004279, 0.01522, 0.031422, 0.005828, 0.027082,
        0.020798, 0.055959, 0.020737, 0.008908, 0.075504, 0.057703, 0.002916, 0.026237, 0.024466,
        0.02669, 0.056215, 0.017368, 0.023411, 0.02819, 0.017794, 0.043331, 0.003989, 0.032851,
        0.024053, 0.030657, 0.055385, 0.045395, 0.057451, 0.011524, 0.003519, 0.01119, 0.033128,
        0.019781,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2251, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.008087 }, 2022, {
      note: 'Lowered by us: the published count is 0.90% of all workers, we show 0.81%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.013933 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.55% of all workers, we show 1.39%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.01787, 0.007024, 0.007133, 0.022681, 0.016929, 0.00085, 0.014939, 0.024896, 0.010011,
      ]),
      2025,
    ),
  ),
  HTI: joined(
    listIloModel.of(
      row(columns3)([
        0.31696, 0.007442, 0.068794, 0.047748, 0.016376, 0.005433, 0.03, 0.007032, 0.000546,
        0.025833, 0.005309, 0.028602, 0.015351, 0.006086, 0.182506, 0.043098, 0.004163, 0.031563,
        0.008342, 0.006342, 0.042856, 0.002957, 0.017498, 0.004685, 0.004263, 0.002734, 0.001328,
        0.007495, 0.001902, 0.009677, 0.014024, 0.00938, 0.017218, 0.00185, 0.000903, 0.000889,
        0.001621, 0.001194,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.001567 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.001413, 0.002217, 0.001806, 0.054823, 0.04092, 0.001213, 0.007636, 0.012725, 0.002398,
        0.013011,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  HUN: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.023086, 0.002348, 0.011063, 0.04579, 0.005303, 0.023807, 0.036443, 0.026554, 0.040986,
        0.018228, 0.053504, 0.028394, 0.009826, 0.061465, 0.041427, 0.010125, 0.026578, 0.016496,
        0.026632, 0.050708, 0.017236, 0.024224, 0.025408, 0.012609, 0.026742, 0.006694, 0.036622,
        0.027285, 0.041805, 0.051004, 0.029656, 0.084167, 0.007092, 0.002698, 0.012986, 0.023756,
        0.011253,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:656, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.006238 }, 2022, {
      note: 'Lowered by us: the published count is 0.69% of all workers, we show 0.62%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008609 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.96% of all workers, we show 0.86%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.020271, 0.009578, 0.006569, 0.018464, 0.013781, 0.002951, 0.014284, 0.023804, 0.007094,
      ]),
      2025,
    ),
  ),
  IDN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.163963, 0.009661, 0.029659, 0.068082, 0.017726, 0.012575, 0.056974, 0.024547, 0.001789,
        0.023763, 0.00482, 0.040298, 0.067104, 0.023549, 0.205827, 0.03919, 0.007441, 0.028086,
        0.007713, 0.006591, 0.041513, 0.004675, 0.013076, 0.017982, 0.006223, 0.010623, 0.00789,
        0.003399, 0.001005, 0.004237, 0.008055, 0.009284, 0.008675, 0.001975, 0.002913, 0.004908,
        0.005951, 0.008255,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:510, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.005431 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000747, 0.000971, 0.001037, 0.061829, 0.046149, 0.002169, 0.010758, 0.017929, 0.003501,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  IND: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.298886, 0.004991, 0.035824, 0.074559, 0.018274, 0.013171, 0.039018, 0.014733, 0.00101,
        0.033381, 0.010867, 0.044879, 0.110825, 0.007141, 0.097423, 0.024784, 0.001629, 0.018755,
        0.005711, 0.006889, 0.024884, 0.002349, 0.011217, 0.01202, 0.003816, 0.003402, 0.00395,
        0.004935, 0.007527, 0.008481, 0.00982, 0.006335, 0.008897, 0.001552, 0.013407, 0.005998,
        0.004209, 0.00445,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14121, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.003406 }, 2020),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005592, 0.001943, 0.001265, 0.029265, 0.021843, 0.000475, 0.011981, 0.019967, 0.002147,
      ]),
      2025,
    ),
  ),
  IRL: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.028781, 0.001128, 0.008166, 0.022026, 0.002464, 0.013591, 0.012292, 0.011259, 0.026222,
        0.016454, 0.028082, 0.024268, 0.009221, 0.060402, 0.040921, 0.021651, 0.01806, 0.05426,
        0.012267, 0.050013, 0.052583, 0.008476, 0.013388, 0.018417, 0.023558, 0.027332, 0.043342,
        0.043257, 0.074901, 0.046248, 0.018629, 0.062161, 0.010144, 0.003158, 0.022888, 0.0389,
        0.03109,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:772, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.024362 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.032137, 0.017161, 0.005956, 0.018144, 0.013543, 0.00631, 0.007497, 0.012494, 0.010362,
        0.015184,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  IRN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.101129, 0.003654, 0.000362, 0.026344, 0.052914, 0.016081, 0.046972, 0.031549, 0.003461,
        0.054052, 0.018398, 0.107316, 0.0859, 0.009548, 0.126421, 0.034039, 0.001631, 0.011971,
        0.01426, 0.009464, 0.041458, 0.001986, 0.013094, 0.016257, 0.010107, 0.00666, 0.001777,
        0.020461, 0.003997, 0.033404, 0.02089, 0.008533, 0.031768, 0.002362, 0.006088, 0.003788,
        0.017503, 0.0044,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:675, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.005492 }, 2023, {
      note: 'Lowered by us: the published count is 0.60% of all workers, we show 0.55%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.007342 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.80% of all workers, we show 0.73%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.002969, 0.007654, 0.00269, 0.037976, 0.028345, 0.000475, 0.028649, 0.047745, 0.005686,
        0.012587,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  IRQ: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.057675, 0.007826, 0.021555, 0.004503, 0.025034, 0.003458, 0.023869, 0.004623, 0.00075,
        0.159841, 0.005817, 0.105977, 0.019424, 0.016504, 0.123761, 0.033235, 0.002496, 0.013485,
        0.021706, 0.005588, 0.088821, 0.00308, 0.096302, 0.009842, 0.004934, 0.003865, 0.000818,
        0.012915, 0.002005, 0.045944, 0.012335, 0.043061, 0.008811, 0.001258, 0.001549, 0.002957,
        0.003096, 0.001279,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16073, 2021) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.009289 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00149, 0.010527, 0.001589, 0.037177, 0.027749, 0.000727, 0.028292, 0.047149, 0.002776,
        0.026966,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ISL: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.016371, 0.013366, 0.004842, 0.02403, 0.002595, 0.009516, 0.012204, 0, 0.036428, 0.018238,
        0.037953, 0.022621, 0.005341, 0.078478, 0.052369, 0.008295, 0.014139, 0.03826, 0.017157,
        0.093385, 0.061194, 0.017301, 0.009038, 0.014769, 0.006028, 0.001724, 0.038238, 0.024313,
        0.033797, 0.068683, 0.02423, 0.056842, 0.012097, 0.053241, 0.028639, 0.029967, 0.01431,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2255, 2023) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.021317 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.018063, 0.007744, 0.008846, 0.023574, 0.017596, 0.002418, 0.010132, 0.016885, 0.008309,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  ISR: joined(
    listIloModel.of(
      row(columns3)([
        0.005685, 0.000408, 0, 0.001601, 0.025166, 0.002989, 0.011813, 0.014658, 0.004221, 0.026023,
        0.011161, 0.031243, 0.017661, 0.006265, 0.072426, 0.053149, 0.008634, 0.028624, 0.047349,
        0.020672, 0.072189, 0.040479, 0.019857, 0.0211, 0.012797, 0.024505, 0.006221, 0.045025,
        0.037092, 0.062914, 0.063595, 0.040252, 0.080871, 0.010552, 0.009232, 0.021124, 0.026498,
        0.015951,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.011548 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.027556, 0.014415, 0.008191, 0.021756, 0.016239, 0.002516, 0.008341, 0.0139, 0.0072,
        0.021917,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ITA: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.020799, 0.001158, 0.016182, 0.040174, 0.009668, 0.024658, 0.02686, 0.006845, 0.042804,
        0.016109, 0.029697, 0.021926, 0.020343, 0.077725, 0.058367, 0.004112, 0.040312, 0.015973,
        0.03526, 0.056847, 0.032381, 0.012634, 0.059019, 0.020974, 0.030781, 0.008725, 0.027989,
        0.009054, 0.026224, 0.035219, 0.039064, 0.074942, 0.016883, 0.004386, 0.002489, 0.014852,
        0.018566,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2238, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.006099 }, 2022, {
      note: 'Lowered by us: the published count is 1.02% of all workers, we show 0.61%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008277 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.38% of all workers, we show 0.83%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.006726, 0.006008, 0.004536, 0.023348, 0.017427, 0.001198, 0.007928, 0.013212, 0.0118,
      ]),
      2025,
    ),
  ),
  JAM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.128966, 0.007061, 0.001631, 0.01563, 0.029028, 0.002553, 0.020521, 0.007143, 0.000164,
        0.055456, 0.014777, 0.045079, 0.051892, 0.009407, 0.11707, 0.068073, 0.002686, 0.04498,
        0.01156, 0.007959, 0.032949, 0.020203, 0.040711, 0.012964, 0.06839, 0.013673, 0.003009,
        0.009207, 0.005395, 0.017577, 0.026266, 0.005901, 0.03129, 0.004556, 0.001772, 0.013881,
        0.01011, 0.040512,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:65, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002601 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004008, 0.004027, 0.003383, 0.035167, 0.026249, 0.000783, 0.012034, 0.020056, 0.038478,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  JOR: joined(
    listWorkSurveys.of(
      row(columns15)([
        0.019599, 0, 0.004346, 0.005161, 0.030403, 0.001758, 0.033526, 0.011395, 0.058307, 0.014641,
        0.051869, 0.006032, 0.037864, 0.070438, 0.206101, 0.001173, 0.076603, 0.024404, 0.005679,
        0.051654, 0.001601, 0.113116, 0.026525, 0.00439, 0.004587, 0.000107, 0.023534, 0.006361,
        0.065802, 0.014099, 0.005402, 0.020867, 0.000591, 0.000198, 0.000189, 0.001681,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:682, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.01098 }, 2022, {
      note: 'Lowered by us: the published count is 1.18% of all workers, we show 1.10%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.010983 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.18% of all workers, we show 1.10%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004726, 0.015077, 0.001816, 0.021159, 0.015793, 0.000342, 0.013847, 0.023077, 0.00247,
      ]),
      2025,
    ),
  ),
  JPN: joined(
    listWorkSurveys.of(
      row(columns16)([
        0.02021, 0.046, 0.006366, 0.048268, 0.020079, 0.028244, 0.061985, 0.019126, 0.111709,
        0.0874, 0.019408, 0.049828, 0.022999, 0.03748, 0.015721, 0.152991, 0.024323, 0.034754,
        0.086819, 0.087984, 0.018307,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:259, 2023) inside each group; group totals as in employment_by_group',
        note: words('Each labour group spread over its occupations with the survey of this ', {
          'sci_eng legal_culture':
            "country. Japan's survey does not tell software, finance and technicians apart: they are in these two, engineers and scientists, and legal, social and creative professionals.",
          rest: 'country.',
        }),
      },
    ),
    listWorldBank.of({ nurses: 0.02028 }, 2022),
    estimated(
      share({ child_carers: 0.006465, health_carers: 0.031015 }),
      method.carersSplit,
      from.japanWageStructure.at(
        words(
          'Table 1 by small occupation group, full-time (statInfId 000040247854) and part-time (000040247973), number of workers: ',
          {
            child_carers: '保育士',
            health_carers:
              '介護職員（医療・福祉施設等）, 訪問介護従事者, 看護助手, その他の保健医療サービス職業従事者',
          },
        ),
        2025,
        words(
          '',
          { child_carers: '17.2%', health_carers: '82.8%' },
          ' of all carers. The survey counts employees of firms from 10 workers',
        ),
      ),
    ).between(
      {
        child_carers: { low: 0.005732, high: 0.006855 },
        health_carers: { low: 0.030625, high: 0.031748 },
      },
      'The same division with full-time staff alone and with part-time staff alone',
    ),
    listTeamLabourGroups.of(
      {
        lawyers: 0.011332,
        shop_assist: 0.033556,
        cashiers: 0.025047,
        delivery: 0.00754,
        lorry: 0.012566,
      },
      2025,
      {
        note: words(
          "The country's own share of ",
          { lawyers: 'legal_culture', 'delivery lorry': 'drivers', rest: 'sales' },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  KAZ: joined(
    listIloModel.of(
      row(columns3)([
        0.070884, 0.001224, 0.019941, 0.017566, 0.02457, 0.002544, 0.020955, 0.020831, 0.00378,
        0.04567, 0.018456, 0.070283, 0.029093, 0.015058, 0.113364, 0.058128, 0.005751, 0.037857,
        0.021704, 0.024758, 0.048857, 0.007526, 0.029807, 0.009037, 0.011275, 0.014604, 0.005516,
        0.030121, 0.015223, 0.02929, 0.047921, 0.022316, 0.047507, 0.004077, 0.009388, 0.004931,
        0.017667, 0.02252,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007955 }, 2023, {
      note: 'Lowered by us: the published count is 0.80% of all workers, we show 0.80%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.011579 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.17% of all workers, we show 1.16%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.01131, 0.006711, 0.006172, 0.034054, 0.025418, 0.001676, 0.018763, 0.031269, 0.006344,
        0.014833,
      ]),
      2017,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  KEN: joined(
    listWorkSurveys.of(
      row(columns17)([
        0.268965, 0.001586, 0.230586, 0.013699, 0.00215, 0.001769, 0.010503, 0.020175, 0.02049,
        0.035223, 0.027399, 0.037832, 0.055155, 0.081394, 0.006209, 0.000792, 0.023239, 0.006426,
        0.002483, 0.009704, 0.022841, 0.022609, 0.009773, 0.007896, 0.011384, 0.069718,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:3465, 2019) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004493 }, 2023),
    listTeamLabourGroups.of(
      row(columns18)([0.005233, 0.002912, 0.011364, 0.008482, 0.009403, 0.015671, 0.001397]),
      2019,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  KGZ: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.12805, 0.000318, 0.018986, 0.003274, 0.026019, 0.001292, 0.052092, 0.011818, 0.007017,
        0.085752, 0.014927, 0.095841, 0.033029, 0.046784, 0.097534, 0.065729, 0.012034, 0.023834,
        0.01461, 0.015123, 0.064894, 0.010445, 0.029647, 0.002573, 0.010504, 0.005177, 0.002851,
        0.012284, 0.004441, 0.01605, 0.019424, 0.017548, 0.02177, 0.003967, 0.001798, 0.007801,
        0.009744, 0.005019,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:496, 2023) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.008772 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.003299, 0.003677, 0.002502, 0.029298, 0.021868, 0.003507, 0.025586, 0.04264, 0.00591,
        0.019702,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  KHM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.195768, 0.013385, 0.107176, 0.056285, 0.020579, 0.007104, 0.018332, 0.12233, 0.003532,
        0.052479, 0.005831, 0.035099, 0.030553, 0.00909, 0.157541, 0.027177, 0.00376, 0.012718,
        0.006225, 0.001463, 0.018188, 0.001808, 0.015751, 0.008855, 0.009153, 0.004071, 0.000706,
        0.002556, 0.00028, 0.005021, 0.0099, 0.007478, 0.013798, 0.001067, 0.008611, 0.001383,
        0.003619, 0.001324,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1321, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001398 }, 2019),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000208, 0.00115, 0.001275, 0.047324, 0.035323, 0.001096, 0.00937, 0.015616, 0.00515,
      ]),
      2025,
    ),
  ),
  KOR: joined(
    listIloModel.of(
      row(columns3)([
        0.054648, 0.000815, 0, 0.022743, 0.023908, 0.003099, 0.021427, 0.009125, 0.004309, 0.030863,
        0.010552, 0.054925, 0.058671, 0.020572, 0.04639, 0.032772, 0.009873, 0.019456, 0.041492,
        0.011645, 0.040801, 0.025602, 0.024425, 0.059579, 0.024142, 0.029954, 0.01159, 0.046601,
        0.018789, 0.062861, 0.058304, 0.02718, 0.070907, 0.00755, 0.001688, 0.00636, 0.004456,
        0.001926,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.013576 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.013959, 0.014403, 0.007509, 0.013935, 0.010401, 0.002877, 0.014663, 0.024436, 0.013583,
      ]),
      2025,
    ),
  ),
  KWT: joined(
    listIloModel.of(
      row(columns3)([
        0.013202, 0.001017, 0, 0.005198, 0.059908, 0.00797, 0.032248, 0.036301, 0.009538, 0.087519,
        0.031972, 0.104829, 0.062053, 0.021296, 0.08981, 0.063039, 0.010592, 0.039794, 0.020813,
        0.008955, 0.031564, 0.016255, 0.009681, 0.011389, 0.007079, 0.009726, 0.003017, 0.02048,
        0.01585, 0.028596, 0.029931, 0.017384, 0.038563, 0.004875, 0.006158, 0.014581, 0.018044,
        0.010778,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.005753 }, 2020),
    listTeamLabourGroups.of(
      row(columns4)([
        0.011775, 0.006552, 0.003855, 0.026978, 0.020137, 0.003087, 0.027985, 0.046639, 0.003983,
      ]),
      2025,
    ),
  ),
  LAO: joined(
    listWorkSurveys.of(
      row(columns19)([
        0.342033, 0.005325, 0.293544, 0.001154, 0.00325, 0.011794, 0.012852, 0.002554, 0, 0,
        0.003655, 0.01569, 0.080702, 0.116528, 0.004113, 0.003348, 0.01407, 0.009669, 0.000312, 0,
        0.003267, 0.002055, 0.000506, 0.000608, 0, 0.065594, 0.006194, 0.001182,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:6651, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001825 }, 2023),
    listTeamLabourGroups.of(
      row(columns20)([0.000116, 0.000078, 0.035004, 0.026127, 0.004189, 0.006981]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  LBN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.024634, 0.001272, 0, 0.012399, 0.038136, 0.006016, 0.04412, 0.007569, 0.000138, 0.055035,
        0.025172, 0.082874, 0.035833, 0.009452, 0.106756, 0.058229, 0.007887, 0.092028, 0.025855,
        0.007342, 0.065462, 0.013221, 0.039281, 0.016404, 0.018948, 0.004849, 0.002814, 0.024704,
        0.006897, 0.030355, 0.027542, 0.008205, 0.027763, 0.000785, 0.004555, 0.008793, 0.020788,
        0.037888,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14074, 2019) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.005248 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005124, 0.006955, 0.003547, 0.032069, 0.023936, 0.002299, 0.022124, 0.036871, 0.010661,
      ]),
      2019,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  LBR: joined(
    listIloModel.of(
      row(columns3)([
        0.103792, 0.007943, 0.263049, 0.030401, 0.008612, 0.004328, 0.014901, 0.002453, 0.000338,
        0.020207, 0.003008, 0.018884, 0.014935, 0.009636, 0.213851, 0.036918, 0.003104, 0.021062,
        0.011432, 0.007355, 0.054336, 0.00151, 0.024852, 0.003247, 0.002832, 0.002316, 0.00118,
        0.007242, 0.002216, 0.010479, 0.018201, 0.008262, 0.016673, 0.002203, 0.013437, 0.00879,
        0.012928, 0.013087,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.002933 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001646, 0.002401, 0.002344, 0.064239, 0.047948, 0.000905, 0.005041, 0.008402, 0.001593,
      ]),
      2017,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  LBY: joined(
    listIloModel.of(
      row(columns3)([
        0.036341, 0.006445, 0.029749, 0.018731, 0.041611, 0.011133, 0.043886, 0.018536, 0.003441,
        0.066677, 0.012559, 0.063232, 0.047835, 0.042847, 0.077069, 0.051233, 0.003869, 0.055576,
        0.007737, 0.016377, 0.042447, 0.012692, 0.045813, 0.025744, 0.017197, 0.024713, 0.007582,
        0.009498, 0.009462, 0.02116, 0.01427, 0.013595, 0.03709, 0.003661, 0.016977, 0.011676,
        0.015397, 0.01614,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001919 }, 2017, {
      note: 'Lowered by us: the published count is 0.64% of all workers, we show 0.19%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005045 }, 2017, {
      note: 'Lowered by us: worked out from the published count it is 1.68% of all workers, we show 0.50%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00703, 0.004848, 0.001838, 0.023151, 0.01728, 0.001128, 0.016881, 0.028132, 0.009675,
        0.012887,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  LCA: joined(
    listIloModel.of(
      row(columns3)([
        0.043798, 0.002308, 0.000959, 0.033867, 0.025347, 0.008142, 0.032752, 0.013686, 0.000653,
        0.035778, 0.008014, 0.047139, 0.041584, 0.011092, 0.161252, 0.064461, 0.018656, 0.064767,
        0.017268, 0.012591, 0.041393, 0.014048, 0.033175, 0.015395, 0.026749, 0.024426, 0.007511,
        0.012175, 0.004984, 0.017108, 0.030359, 0.016536, 0.037324, 0.005567, 0.005561, 0.015901,
        0.030188, 0.017486,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007513 }, 2020, {
      note: 'Lowered by us: the published count is 0.80% of all workers, we show 0.75%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008028 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.85% of all workers, we show 0.80%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.003703, 0.00392, 0.00391, 0.048439, 0.036155, 0.005437, 0.012584, 0.020972, 0.01505,
      ]),
      2025,
    ),
  ),
  LKA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.119484, 0.010441, 0.000374, 0.114315, 0.019974, 0.013632, 0.053825, 0.035799, 0.000745,
        0.043404, 0.010053, 0.064137, 0.056619, 0.028608, 0.092346, 0.019512, 0.002902, 0.044998,
        0.012338, 0.003537, 0.044693, 0.005485, 0.017325, 0.016552, 0.005822, 0.011287, 0.002521,
        0.006857, 0.003237, 0.004368, 0.013006, 0.02617, 0.048642, 0.003666, 0.003514, 0.012354,
        0.013452, 0.014007,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1359, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004883 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002405, 0.001001, 0.001675, 0.02774, 0.020705, 0.000846, 0.017122, 0.028535, 0.003276,
      ]),
      2025,
    ),
  ),
  LSO: joined(
    listWorkSurveys.of(
      row(columns21)([
        0.008597, 0.328446, 0.114501, 0.011037, 0.006523, 0.030813, 0.045127, 0.035018, 0.004934,
        0.028547, 0.0274, 0.009473, 0.086588, 0.024487, 0.003953, 0.106269, 0.002417, 0.01174,
        0.022743, 0.009173, 0.023199, 0.002545, 0.003446, 0.00264, 0.00031, 0.001966, 0.000964,
        0.003746, 0.006135, 0.006851, 0.013912, 0.000836, 0.006351, 0.002314, 0.004286, 0.002715,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000298 }, 2022, {
      note: 'Lowered by us: the published count is 0.06% of all workers, we show 0.03%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.001877 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.40% of all workers, we show 0.19%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000716, 0.000858, 0.00079, 0.02601, 0.019414, 0.001152, 0.007621, 0.012701, 0.001939,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  LTU: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.023218, 0.000569, 0.00075, 0.010597, 0.033202, 0.005741, 0.028577, 0.019504, 0.006584,
        0.045154, 0.010008, 0.049666, 0.035856, 0.022218, 0.056873, 0.036161, 0.005305, 0.03171,
        0.039998, 0.010345, 0.051131, 0.017296, 0.012792, 0.00814, 0.010378, 0.019472, 0.006796,
        0.037552, 0.03848, 0.110731, 0.046156, 0.020926, 0.04549, 0.003304, 0.029513, 0.035837,
        0.025926, 0.008044,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2245, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.013163 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.028588, 0.025371, 0.005945, 0.017084, 0.012752, 0.001546, 0.013259, 0.022096, 0.005839,
      ]),
      2025,
    ),
  ),
  LUX: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.015895, 0, 0.00255, 0.009792, 0.001772, 0.005244, 0.002917, 0, 0.0157, 0.008565, 0.027531,
        0.009021, 0.005075, 0.024385, 0.029356, 0.008663, 0.046169, 0.029559, 0.010581, 0.064804,
        0.024627, 0.013438, 0.021271, 0.012749, 0.017076, 0.006033, 0.046536, 0.054201, 0.223024,
        0.117654, 0.01585, 0.071859, 0.009188, 0.007246, 0.021116, 0.009453, 0.0111,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2261, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004995 }, 2017, {
      note: 'Lowered by us: the published count is 0.54% of all workers, we show 0.50%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.021608 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 2.36% of all workers, we show 2.16%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.040267, 0.0511, 0.015153, 0.007325, 0.005467, 0.002525, 0.00735, 0.012249, 0.007173,
      ]),
      2025,
    ),
  ),
  LVA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.019601, 0.004714, 0.003917, 0.012307, 0.030352, 0.003313, 0.033392, 0.016235, 0.003731,
        0.028743, 0.012468, 0.064373, 0.052693, 0.021049, 0.054285, 0.053926, 0.006475, 0.02658,
        0.033222, 0.008811, 0.048196, 0.027131, 0.013959, 0.010683, 0.020634, 0.019276, 0.00219,
        0.033383, 0.033839, 0.053309, 0.034958, 0.025825, 0.076925, 0.007213, 0.044809, 0.024243,
        0.027237, 0.006,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2246, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.007735 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.02514, 0.012214, 0.004502, 0.016307, 0.012171, 0.001887, 0.017185, 0.02864, 0.011609,
      ]),
      2025,
    ),
  ),
  MAC: joined(
    listIloModel.of(
      row(columns3)([
        0.005247, 0.000078, 0, 0.002183, 0.015126, 0.001961, 0.013556, 0.005773, 0.002726, 0.021918,
        0.007494, 0.039005, 0.041665, 0.01461, 0.084549, 0.059729, 0.017993, 0.03546, 0.027664,
        0.007764, 0.027203, 0.017069, 0.016285, 0.132386, 0.053644, 0.066559, 0.025752, 0.02281,
        0.009197, 0.030769, 0.028538, 0.013304, 0.034707, 0.003695, 0.013286, 0.050064, 0.035071,
        0.015159,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns14)([
        0.003502, 0.006833, 0.00705, 0.003676, 0.025398, 0.018957, 0.005244, 0.010413, 0.017353,
        0.030181,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            doctors: 'health_pro',
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
    listWorldBank.of({ nurses: 0.005045 }, 2018),
  ),
  MAR: joined(
    listIloModel.of(
      row(columns3)([
        0.179871, 0.004566, 0.080741, 0.012784, 0.039022, 0.014943, 0.060069, 0.024206, 0.001366,
        0.056291, 0.012045, 0.061542, 0.022834, 0.014974, 0.18156, 0.045082, 0.002899, 0.024438,
        0.008426, 0.008655, 0.042413, 0.002868, 0.016544, 0.009433, 0.007826, 0.004636, 0.002349,
        0.006498, 0.001611, 0.006249, 0.009262, 0.006728, 0.012211, 0.001275, 0.002796, 0.00255,
        0.004704, 0.003732,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.002395 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.001197, 0.001432, 0.001193, 0.054539, 0.040708, 0.000845, 0.016429, 0.02738, 0.004403,
        0.012877,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MDA: joined(
    listIloModel.of(
      row(columns3)([
        0.337983, 0.005838, 0.095082, 0.083755, 0.019852, 0.002056, 0.016931, 0.016831, 0.003054,
        0.025534, 0.010319, 0.039296, 0.016266, 0.008419, 0.052503, 0.026921, 0.002663, 0.017533,
        0.01067, 0.012172, 0.02402, 0.0037, 0.014654, 0.003513, 0.004383, 0.005677, 0.002144,
        0.013467, 0.006806, 0.013096, 0.021425, 0.009978, 0.02124, 0.001823, 0.00868, 0.004559,
        0.016335, 0.020821,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004132 }, 2023, {
      note: 'Lowered by us: the published count is 0.57% of all workers, we show 0.41%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005471 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.76% of all workers, we show 0.55%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.005056, 0.003001, 0.002759, 0.015771, 0.011772, 0.000776, 0.010491, 0.017483, 0.002466,
      ]),
      2025,
    ),
  ),
  MDG: joined(
    listWorkSurveys.of(
      row(columns22)([
        0.10396, 0.179861, 0.240561, 0.17482, 0.007124, 0.002082, 0, 0.000252, 0.003703, 0.033347,
        0.045812, 0.008984, 0.020183, 0, 0.057823, 0.009019, 0, 0.059451, 0.002648, 0.002394,
        0.020383, 0, 0.006524, 0.002389, 0, 0.000773, 0.001938, 0.00525, 0.000887, 0.004544,
        0.001836, 0.001292, 0.002158, 0,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:220, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000493 }, 2022),
    listTeamLabourGroups.of(
      row(columns18)([0.000444, 0.000676, 0.01737, 0.012965, 0.002398, 0.003997, 0.001344]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MDV: joined(
    listWorkSurveys.of(
      row(columns7)([
        0, 0.001587, 0.002542, 0, 0.018364, 0.002395, 0.02128, 0.002722, 0.060803, 0.021137,
        0.038228, 0.074017, 0.053265, 0.081487, 0.063211, 0.009673, 0.06181, 0.02384, 0.011876,
        0.044973, 0.002153, 0.027254, 0.026102, 0.018995, 0.022675, 0.010412, 0.01881, 0.006496,
        0.038151, 0.036408, 0.032723, 0.080971, 0.004013, 0.01324, 0.026585, 0.020376, 0.021425,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:17293, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.007204 }, 2020),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004826, 0.008741, 0.004689, 0.024478, 0.01827, 0.002819, 0.010205, 0.017008, 0.010687,
      ]),
      2025,
    ),
  ),
  MEX: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.046249, 0.00213, 0.017984, 0.039927, 0.024446, 0.009733, 0.047827, 0.029325, 0.014641,
        0.048066, 0.007874, 0.060451, 0.062358, 0.011824, 0.157703, 0.04431, 0.027914, 0.047621,
        0.017229, 0.007186, 0.034302, 0.007224, 0.012411, 0.012178, 0.017895, 0.016311, 0.016078,
        0.013725, 0.006492, 0.015928, 0.031075, 0.016752, 0.037992, 0.003878, 0.001144, 0.0128,
        0.014155, 0.00486,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:463, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.005431 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004823, 0.003649, 0.004002, 0.047373, 0.035359, 0.008136, 0.016138, 0.026895, 0.010068,
      ]),
      2025,
    ),
  ),
  MKD: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.055258, 0.001147, 0.03607, 0.023414, 0.004416, 0.031407, 0.070067, 0.011729, 0.043657,
        0.010279, 0.050692, 0.018369, 0.024385, 0.096724, 0.04595, 0.003907, 0.03051, 0.025954,
        0.025837, 0.053264, 0.007457, 0.029649, 0.00626, 0.01549, 0.024901, 0.0166, 0.027417,
        0.019569, 0.03826, 0.045219, 0.020611, 0.055651, 0.00559, 0.007604, 0.002321, 0.008067,
        0.006298,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:501, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.012228 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.014538, 0.008766, 0.005824, 0.029055, 0.021687, 0.001139, 0.013533, 0.022553, 0.008715,
        0.016171,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MLI: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.302491, 0.003146, 0.246577, 0.000664, 0.019148, 0.016897, 0.029146, 0.000719, 0.000615,
        0.014387, 0.003819, 0.014377, 0.010572, 0.009584, 0.167866, 0.057105, 0.000783, 0.014137,
        0.006327, 0.001766, 0.020584, 0.000535, 0.009414, 0.008763, 0.003416, 0.006897, 0.007846,
        0.001797, 0.001092, 0.006523, 0.005402, 0.000675, 0.003743, 0.001585, 0.000469, 0.000235,
        0.0004, 0.0005,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16232, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000652 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000811, 0.001495, 0.000696, 0.050426, 0.037638, 0.000228, 0.003838, 0.006396, 0.001922,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  MLT: joined(
    listIloModel.of(
      row(columns3)([
        0.004951, 0.000356, 0, 0.001395, 0.032511, 0.003861, 0.015261, 0.018936, 0.005453, 0.036075,
        0.015472, 0.043311, 0.024483, 0.008685, 0.077618, 0.056958, 0.009252, 0.030676, 0.035868,
        0.015659, 0.054684, 0.030664, 0.015042, 0.030586, 0.01855, 0.035522, 0.009017, 0.033683,
        0.027749, 0.047067, 0.047576, 0.030113, 0.060501, 0.007894, 0.014528, 0.033243, 0.041699,
        0.025102,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.012733 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.020615, 0.010784, 0.006127, 0.023316, 0.017403, 0.002696, 0.011562, 0.019269, 0.010437,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  MMR: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.317144, 0.016913, 0.025924, 0.074239, 0.013825, 0.010889, 0.052992, 0.006327, 0.001775,
        0.042929, 0.004207, 0.046733, 0.007951, 0.075071, 0.19497, 0.011702, 0.001029, 0.006407,
        0.002017, 0.001927, 0.028793, 0.000729, 0.006431, 0.023309, 0.002386, 0.004223, 0.001138,
        0.001756, 0, 0.002846, 0.003066, 0.000948, 0.008212, 0.000202, 0.000094, 0.000137, 0.000179,
        0.00058,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:7009, 2020) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001472 }, 2019, {
      note: 'Lowered by us: the published count is 0.16% of all workers, we show 0.15%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.000343 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.04% of all workers, we show 0.03%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns23)([
        0.000652, 0.000395, 0.058567, 0.043715, 0.0003, 0.012476, 0.020792, 0.001342,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MNE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.031195, 0.001689, 0, 0.006599, 0.018946, 0.000931, 0.019203, 0.00979, 0.009695, 0.026964,
        0.019817, 0.061336, 0.021635, 0.012395, 0.123566, 0.071128, 0.008758, 0.026772, 0.015354,
        0.032321, 0.03984, 0.003465, 0.039736, 0.045803, 0.027299, 0.020717, 0.009905, 0.040129,
        0.013745, 0.020531, 0.080918, 0.024081, 0.066419, 0.001929, 0.010356, 0, 0.00295, 0.03408,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14129, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004867 }, 2023, {
      note: 'Lowered by us: the published count is 0.59% of all workers, we show 0.49%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.008952 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.09% of all workers, we show 0.90%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.010211, 0.004704, 0.010422, 0.037118, 0.027705, 0.002553, 0.016374, 0.027288, 0.015359,
        0.012096,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MNG: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.220039, 0.000272, 0.012822, 0.000688, 0.02364, 0.004388, 0.029012, 0.011494, 0.000733,
        0.040345, 0.013009, 0.095731, 0.024974, 0.026792, 0.08601, 0.03627, 0.004106, 0.028816,
        0.03183, 0.005437, 0.04472, 0.007468, 0.014437, 0.00317, 0.005268, 0.0113, 0.007687,
        0.047052, 0.004769, 0.028382, 0.02904, 0.006382, 0.009759, 0.00295, 0.037666, 0.02037,
        0.011368, 0.011805,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:702, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.008143 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.003543, 0.006503, 0.00374, 0.025837, 0.019285, 0.001197, 0.025557, 0.042591, 0.002964,
      ]),
      2025,
    ),
  ),
  MOZ: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.003731, 0.019239, 0.706798, 0.005531, 0.009947, 0.003412, 0.010321, 0.011086, 0, 0.018845,
        0.002701, 0.012714, 0.010213, 0.001935, 0.085247, 0.007955, 0.000438, 0.021099, 0.001204,
        0.00441, 0.020086, 0.000746, 0.017396, 0.001309, 0.002029, 0.001003, 0.000236, 0.00147,
        0.000602, 0.002234, 0.006048, 0.001488, 0.004392, 0.0006, 0.000613, 0.000787, 0.001356,
        0.00078,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:8363, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000197 }, 2022),
    listWorldBank.of({ nurses: 0.000886 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.18% of all workers, we show 0.09%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.000447, 0.000512, 0.000779, 0.025608, 0.019113, 0.000128, 0.003394, 0.005656, 0.001142,
        0.006098,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  MRT: joined(
    listIloModel.of(
      row(columns3)([
        0.205236, 0.00521, 0.092127, 0.014587, 0.026738, 0.010239, 0.041159, 0.016586, 0.000936,
        0.049414, 0.010574, 0.054023, 0.020045, 0.013144, 0.170914, 0.042439, 0.002729, 0.023005,
        0.00754, 0.007746, 0.037958, 0.002567, 0.014806, 0.023126, 0.019186, 0.011366, 0.00576,
        0.006802, 0.001686, 0.006541, 0.009695, 0.007043, 0.012782, 0.001335, 0.005063, 0.004618,
        0.008519, 0.006757,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001096 }, 2022, {
      note: 'Lowered by us: the published count is 0.11% of all workers, we show 0.11%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.00569 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.59% of all workers, we show 0.57%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001253, 0.001499, 0.001249, 0.051341, 0.038321, 0.000795, 0.014422, 0.024035, 0.010795,
      ]),
      2025,
    ),
  ),
  MUS: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.03272, 0.009232, 0.01305, 0.026711, 0.007033, 0.02505, 0.015008, 0.000906, 0.078666,
        0.009721, 0.051912, 0.01905, 0.029982, 0.087231, 0.06455, 0.007063, 0.062904, 0.007575,
        0.0172, 0.04458, 0.013522, 0.048115, 0.032257, 0.021547, 0.030965, 0.008236, 0.016942,
        0.016877, 0.037745, 0.019126, 0.02425, 0.06616, 0.006531, 0.010147, 0.014985, 0.010962,
        0.011491,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:82, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002021 }, 2022, {
      note: 'Lowered by us: the published count is 0.30% of all workers, we show 0.20%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.004797 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.72% of all workers, we show 0.48%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.012538, 0.008648, 0.002463, 0.026204, 0.019558, 0.002059, 0.013859, 0.023096, 0.012123,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  MWI: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.052533, 0.005914, 0.195858, 0.112536, 0.008423, 0.007799, 0.017449, 0.00686, 0.000578,
        0.034091, 0.002092, 0.015421, 0.033921, 0.046319, 0.160854, 0.044807, 0.00501, 0.027942,
        0.00431, 0.002042, 0.019928, 0.003487, 0.010976, 0.001974, 0.001708, 0.001884, 0.000858,
        0.023506, 0.000459, 0.003243, 0.005358, 0.005577, 0.012915, 0.000542, 0.001197, 0.034611,
        0.072904, 0.014114,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1448, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000997 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000341, 0.000743, 0.00069, 0.048319, 0.036065, 0.00146, 0.004117, 0.006861, 0.000961,
      ]),
      2013,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  MYS: joined(
    listIloModel.of(
      row(columns3)([
        0.053906, 0.003929, 0.012062, 0.022111, 0.029393, 0.01246, 0.037152, 0.019411, 0.001842,
        0.039309, 0.009549, 0.060047, 0.051278, 0.016849, 0.150108, 0.048355, 0.006542, 0.029379,
        0.015058, 0.010661, 0.053663, 0.006914, 0.022609, 0.037266, 0.023279, 0.023383, 0.008308,
        0.022109, 0.004886, 0.025119, 0.026756, 0.020679, 0.041837, 0.005332, 0.01069, 0.012705,
        0.012644, 0.012423,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.006813 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.00363, 0.005755, 0.003446, 0.045091, 0.033656, 0.001907, 0.01603, 0.026715, 0.013097,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  NAM: joined(
    listIloModel.of(
      row(columns3)([
        0.130109, 0.003303, 0.058404, 0.009248, 0.020369, 0.0078, 0.031354, 0.012635, 0.000713,
        0.043327, 0.009271, 0.047368, 0.017576, 0.011525, 0.16296, 0.040464, 0.002602, 0.021935,
        0.013306, 0.013669, 0.066983, 0.004529, 0.026127, 0.019742, 0.016379, 0.009703, 0.004917,
        0.016082, 0.003987, 0.015466, 0.022923, 0.016653, 0.030223, 0.003156, 0.017284, 0.015762,
        0.029079, 0.023066,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001302 }, 2022, {
      note: 'Lowered by us: the published count is 0.17% of all workers, we show 0.13%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.010674 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.40% of all workers, we show 1.07%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002962, 0.003544, 0.002952, 0.048952, 0.036538, 0.000758, 0.012646, 0.021074, 0.009215,
      ]),
      2025,
    ),
  ),
  NCL: joined(
    listIloModel.of(
      row(columns3)([
        0.019518, 0.000291, 0, 0.008123, 0.019289, 0.0025, 0.017288, 0.007362, 0.003477, 0.028421,
        0.009717, 0.050578, 0.054027, 0.018944, 0.066017, 0.046637, 0.014049, 0.027688, 0.042419,
        0.011905, 0.041713, 0.026174, 0.024971, 0.02967, 0.012022, 0.014917, 0.005771, 0.052233,
        0.02106, 0.070457, 0.065349, 0.030464, 0.079476, 0.008462, 0.008073, 0.030419, 0.021309,
        0.009211,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns24)([
        0.005369, 0.025121, 0.015646, 0.016143, 0.008417, 0.019831, 0.014802, 0.004095, 0.013502,
        0.022502, 0.006764, 0.012664,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'shop_assist cashiers': 'sales',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'health_pro',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  NER: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.241796, 0.008157, 0.306974, 0.024823, 0.006612, 0.002278, 0.020581, 0.002145, 0.000348,
        0.017348, 0.007917, 0.026334, 0.020827, 0.032647, 0.194565, 0.038874, 0.004351, 0.009619,
        0.001731, 0.005831, 0.009357, 0.000812, 0.002101, 0.001053, 0, 0.004089, 0.000663, 0.000889,
        0, 0.001054, 0.00115, 0.000941, 0.003, 0.000135, 0.000288, 0.000023, 0.000043, 0.000646,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14071, 2017) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000781 }, 2023),
    listTeamLabourGroups.of(
      row(columns25)([0.000241, 0.000148, 0.058446, 0.043624, 0.001268, 0.00703, 0.011716]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  NGA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.283571, 0.006974, 0.063714, 0.027965, 0.022135, 0.010692, 0.058795, 0.018947, 0.000392,
        0.024581, 0.005682, 0.039736, 0.006151, 0.004954, 0.271822, 0.029477, 0.026538, 0.004776,
        0.004797, 0.004605, 0.029024, 0.001337, 0.006732, 0.00227, 0.005278, 0.000957, 0.000421,
        0.003126, 0.000458, 0.002275, 0.010706, 0.00368, 0.009524, 0.000485, 0.000683, 0.001318,
        0.002824, 0.002597,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:8313, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.00278 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00034, 0.000521, 0.001379, 0.081653, 0.060946, 0.007735, 0.010608, 0.017679, 0.00297,
        0.008812,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  NIC: joined(
    listIloModel.of(
      row(columns3)([
        0.20452, 0.004802, 0.044389, 0.030809, 0.01987, 0.006593, 0.036402, 0.008532, 0.000662,
        0.061281, 0.012595, 0.067849, 0.036415, 0.014436, 0.179509, 0.04239, 0.004095, 0.031045,
        0.008439, 0.006415, 0.043352, 0.002991, 0.017701, 0.009317, 0.008478, 0.005436, 0.002641,
        0.008874, 0.002252, 0.011458, 0.016606, 0.011107, 0.020388, 0.002191, 0.003166, 0.003118,
        0.005685, 0.004188,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.002271 }, 2017),
    listTeamLabourGroups.of(
      row(columns5)([
        0.001673, 0.002625, 0.002139, 0.053923, 0.040248, 0.001193, 0.018113, 0.030186, 0.00477,
        0.013162,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  NLD: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.013782, 0.000085, 0.001918, 0.017507, 0.002845, 0.008232, 0.007147, 0.002619, 0.025573,
        0.010164, 0.028133, 0.034845, 0.003495, 0.060961, 0.049199, 0.008594, 0.022971, 0.040779,
        0.029794, 0.04947, 0.04724, 0.009556, 0.01506, 0.019738, 0.038011, 0.009414, 0.043395,
        0.049579, 0.097795, 0.08577, 0.029544, 0.069012, 0.0074, 0.008536, 0.016963, 0.024043,
        0.010835,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2236, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.017047 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.036833, 0.022407, 0.011047, 0.018312, 0.013668, 0.002505, 0.00751, 0.012516, 0.011105,
      ]),
      2025,
    ),
  ),
  NOR: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.014874, 0.004636, 0.00059, 0.023225, 0.001163, 0.004321, 0.018676, 0.002976, 0.038528,
        0.017313, 0.037107, 0.005133, 0.004076, 0.066338, 0.044447, 0.006447, 0.021118, 0.061405,
        0.015736, 0.070377, 0.092838, 0.007598, 0.018981, 0.011242, 0.027944, 0.002195, 0.034572,
        0.033426, 0.060309, 0.057155, 0.047882, 0.062683, 0.008033, 0.010353, 0.020973, 0.028694,
        0.016636,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2250, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.025981 }, 2023),
    estimated(
      share({ child_carers: 0.034546, health_carers: 0.058292 }),
      method.carersOwnCount,
      from.ssbCare12542.at(
        words(
          'Statistics Norway, table 12542, fourth quarter 2025, both sexes, all hours (P000-100). Group ',
          { child_carers: '531 (5311 and 5312)', health_carers: '532 (5321, 5322 and 5329)' },
          ' within 53.',
        ),
        2025,
        'We split the model total by the national count of 105,748 childcare workers and teaching aides and 178,438 health carers among 284,186 workers. Statistics Norway masks counts of one and two. The health group gets the rounding remainder. We used the reading of 1 January 2027.',
      ),
    ).between(
      {
        child_carers: { low: 0.034457, high: 0.034546 },
        health_carers: { low: 0.058292, high: 0.058381 },
      },
      'The alternative uses the fourth quarter of 2024, when group 531 accounted for 105,563 out of 284,418.',
    ),
    listTeamLabourGroups.of(
      row(columns4)([
        0.024833, 0.013818, 0.007361, 0.019927, 0.014874, 0.001879, 0.009906, 0.016509, 0.006325,
      ]),
      2025,
    ),
  ),
  NPL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.0202, 0.000833, 0.0024, 0.092249, 0.028624, 0.018197, 0.050213, 0.007548, 0.002983,
        0.07879, 0.008071, 0.056733, 0.114118, 0.00876, 0.169132, 0.03365, 0.012168, 0.034244,
        0.004096, 0.014629, 0.064693, 0.002165, 0.012401, 0.007867, 0.015596, 0.005888, 0.00643,
        0.003347, 0.001764, 0.006858, 0.010475, 0.008172, 0.018324, 0.003656, 0.006405, 0.012162,
        0.024425, 0.031735,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7344, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000836 }, 2023, {
      note: 'Lowered by us: the published count is 0.38% of all workers, we show 0.08%. It would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.00285 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.30% of all workers, we show 0.29%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001311, 0.001571, 0.001349, 0.050806, 0.037921, 0.003546, 0.015146, 0.025241, 0.008775,
      ]),
      2017,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  NZL: joined(
    listIloModel.of(
      row(columns3)([
        0.063206, 0.000942, 0, 0.026305, 0.022331, 0.002895, 0.020014, 0.008523, 0.004025, 0.018056,
        0.006173, 0.032132, 0.034323, 0.012035, 0.042632, 0.030117, 0.009073, 0.01788, 0.040937,
        0.011489, 0.040255, 0.025259, 0.024098, 0.041849, 0.016957, 0.02104, 0.008141, 0.034409,
        0.013873, 0.046414, 0.04305, 0.020069, 0.052356, 0.005575, 0.023812, 0.089729, 0.062856,
        0.02717,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.018897 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.010307, 0.010634, 0.005545, 0.012806, 0.009559, 0.002644, 0.008578, 0.014296, 0.00954,
      ]),
      2025,
    ),
  ),
  OMN: joined(
    listIloModel.of(
      row(columns3)([
        0.04282, 0.003297, 0, 0.016859, 0.010301, 0.00137, 0.005545, 0.006242, 0.00164, 0.045712,
        0.016699, 0.054753, 0.032411, 0.011123, 0.143883, 0.100993, 0.016969, 0.063753, 0.035089,
        0.015097, 0.053215, 0.027405, 0.016321, 0.007814, 0.004857, 0.006674, 0.00207, 0.025621,
        0.019829, 0.035774, 0.037445, 0.021749, 0.048244, 0.006099, 0.007745, 0.018337, 0.022692,
        0.013554,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.006997 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.014731, 0.008197, 0.004823, 0.043221, 0.03226, 0.004946, 0.014617, 0.02436, 0.002733,
      ]),
      2025,
    ),
  ),
  PAK: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.264937, 0.001877, 0.028518, 0.049052, 0.02372, 0.007023, 0.062716, 0.026266, 0.000602,
        0.02496, 0.014, 0.054643, 0.095044, 0.009498, 0.130732, 0.0254, 0.001551, 0.017914,
        0.005507, 0.012356, 0.038757, 0.000434, 0.016457, 0.009898, 0.004781, 0.00231, 0.000534,
        0.001919, 0.002846, 0.003419, 0.011321, 0.005556, 0.020503, 0.001925, 0.001864, 0.002376,
        0.009381, 0.009405,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:538, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001259 }, 2021),
    listTeamLabourGroups.of(
      row(columns5)([
        0.002114, 0.000783, 0.001458, 0.039271, 0.029312, 0.000452, 0.014588, 0.024311, 0.00269,
        0.011767,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  PAN: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.016664, 0.006577, 0.073196, 0.045092, 0.029592, 0.01237, 0.037972, 0.003195, 0.000386,
        0.043142, 0.015183, 0.07098, 0.042256, 0.011912, 0.03507, 0.04661, 0.007075, 0.064796,
        0.016367, 0.012255, 0.040265, 0.027309, 0.106235, 0.018346, 0.012846, 0.015261, 0.012302,
        0.013963, 0.005623, 0.021985, 0.032024, 0.008624, 0.038186, 0.005495, 0.004277, 0.013071,
        0.016276, 0.017222,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:511, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.006259 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004177, 0.005037, 0.004124, 0.010535, 0.007863, 0.002062, 0.018949, 0.031579, 0.007227,
      ]),
      2025,
    ),
  ),
  PER: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.112672, 0.003316, 0.115941, 0.019087, 0.029954, 0.014837, 0.011121, 0.000098, 0.021613,
        0.008183, 0.071102, 0.049654, 0.036529, 0.152098, 0.044681, 0.03109, 0.039348, 0.014418,
        0.012352, 0.032149, 0.005636, 0.008297, 0.00943, 0.010149, 0.010923, 0.026794, 0.01382,
        0.003856, 0.010858, 0.024248, 0.015174, 0.029262, 0.004561, 0.002654, 0.000743, 0.002222,
        0.00113,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16208, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004271 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002865, 0.002488, 0.003123, 0.045689, 0.034102, 0.009061, 0.018982, 0.031633, 0.00571,
      ]),
      2025,
    ),
  ),
  PHL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.091376, 0.018461, 0.000705, 0.092259, 0.015112, 0.005996, 0.017044, 0.008245, 0.007268,
        0.025628, 0.008619, 0.073528, 0.09972, 0.017431, 0.178229, 0.038702, 0.008209, 0.042395,
        0.008465, 0.01279, 0.028717, 0.008448, 0.026009, 0.026213, 0.036935, 0.011398, 0.003384,
        0.007332, 0.004203, 0.006695, 0.007911, 0.006858, 0.016856, 0.003174, 0.009471, 0.007422,
        0.008312, 0.010481,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:629, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001251 }, 2021, {
      note: 'Lowered by us: the published count is 0.18% of all workers, we show 0.13%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.006367 }, 2021, {
      note: 'Lowered by us: worked out from the published count it is 0.91% of all workers, we show 0.64%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.003123, 0.001534, 0.001019, 0.053539, 0.039961, 0.002393, 0.019629, 0.032713, 0.020781,
      ]),
      2025,
    ),
  ),
  PNG: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.205753, 0.005969, 0.150041, 0.052352, 0.014483, 0.003188, 0.005477, 0.021038, 0, 0.028679,
        0.005325, 0.020714, 0.007468, 0.004821, 0.26129, 0.007612, 0, 0.008573, 0.008708, 0.007146,
        0.068853, 0.00421, 0.023421, 0.007414, 0.004803, 0.004286, 0.001569, 0.003258, 0.000533,
        0.008989, 0.014367, 0.002398, 0.013973, 0.001299, 0.006928, 0.008063, 0.005382, 0.001617,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:16221, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001154 }, 2021),
    listTeamLabourGroups.of(
      row(columns26)([0.000396, 0.00206, 0.00185, 0.078489, 0.058584, 0.00553, 0.009216, 0.002702]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  POL: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.05589, 0.000991, 0.005397, 0.002359, 0.041589, 0.004543, 0.028576, 0.027693, 0.008145,
        0.053625, 0.014097, 0.054929, 0.013435, 0.005581, 0.067642, 0.029232, 0.004789, 0.019839,
        0.036072, 0.012708, 0.052725, 0.013679, 0.01271, 0.036378, 0.008713, 0.030299, 0.003991,
        0.035068, 0.030289, 0.068085, 0.039473, 0.036654, 0.065273, 0.004935, 0.014039, 0.020417,
        0.02261, 0.017532,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:432, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.010534 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.022502, 0.0156, 0.005084, 0.020319, 0.015166, 0.001396, 0.014664, 0.024438, 0.004902,
      ]),
      2025,
    ),
  ),
  PRI: joined(
    listIloModel.of(
      row(columns3)([
        0.005247, 0.000692, 0.000651, 0.005337, 0.027223, 0.005999, 0.026435, 0.013191, 0.000918,
        0.033694, 0.010168, 0.041423, 0.030089, 0.011178, 0.074517, 0.045675, 0.007902, 0.044696,
        0.027326, 0.021372, 0.060172, 0.022422, 0.04365, 0.055017, 0.053531, 0.044927, 0.015129,
        0.024167, 0.011401, 0.033644, 0.03817, 0.01912, 0.058209, 0.009314, 0.006964, 0.017359,
        0.026328, 0.026745,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns27)([
        0.003459, 0.016183, 0.00847, 0.007709, 0.004916, 0.022384, 0.016708, 0.002303, 0.011058,
        0.018429, 0.030118,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'shop_assist cashiers': 'sales',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'health_pro',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  PRT: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.016576, 0.003074, 0.003235, 0.033953, 0.005232, 0.02861, 0.030358, 0.004344, 0.042946,
        0.015776, 0.040101, 0.017758, 0.012754, 0.074052, 0.046077, 0.008674, 0.04086, 0.041812,
        0.011982, 0.051796, 0.047235, 0.020991, 0.051742, 0.02037, 0.017976, 0.002376, 0.03944,
        0.03192, 0.042014, 0.044323, 0.02433, 0.056363, 0.010219, 0.006479, 0.012482, 0.020963,
        0.020806,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:199, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.014887 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.023714, 0.009626, 0.005709, 0.022245, 0.016603, 0.002528, 0.010705, 0.017841, 0.011461,
      ]),
      2025,
    ),
  ),
  PRY: joined(
    listIloModel.of(
      row(columns3)([
        0.070119, 0.003694, 0.001536, 0.05422, 0.032645, 0.010486, 0.042183, 0.017627, 0.00084,
        0.046133, 0.010333, 0.060782, 0.053619, 0.014302, 0.14645, 0.058544, 0.016943, 0.058822,
        0.014152, 0.010319, 0.033923, 0.011513, 0.027188, 0.010934, 0.018998, 0.017349, 0.005335,
        0.010857, 0.004445, 0.015256, 0.027073, 0.014746, 0.033283, 0.004964, 0.003249, 0.009288,
        0.017634, 0.010215,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004197 }, 2022, {
      note: 'Lowered by us: the published count is 0.75% of all workers, we show 0.42%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.00854 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.54% of all workers, we show 0.85%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.003302, 0.003495, 0.003487, 0.043992, 0.032836, 0.004938, 0.016227, 0.027042, 0.010689,
        0.010299,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  PSE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.028159, 0, 0.01442, 0.021548, 0.044597, 0.002584, 0.048819, 0.030578, 0.000979, 0.08105,
        0.02472, 0.075675, 0.076112, 0.021857, 0.141748, 0.043278, 0.011863, 0.026184, 0.033654,
        0.006608, 0.080764, 0.00284, 0.00975, 0.008667, 0.007935, 0.001867, 0.000397, 0.01243,
        0.006161, 0.027785, 0.025995, 0.006775, 0.026501, 0.001487, 0.010484, 0.011678, 0.019852,
        0.004197,
      ]),
      2023,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:592, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.007204 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.004577, 0.006366, 0.003348, 0.04258, 0.031782, 0.003457, 0.020202, 0.033668, 0.004464,
      ]),
      2025,
    ),
  ),
  PYF: joined(
    listIloModel.of(
      row(columns3)([
        0.024214, 0.000361, 0, 0.010077, 0.027182, 0.003523, 0.024362, 0.010374, 0.0049, 0.033474,
        0.011445, 0.059571, 0.063633, 0.022313, 0.077153, 0.054504, 0.016419, 0.032358, 0.038974,
        0.010938, 0.038325, 0.024048, 0.022943, 0.036758, 0.014895, 0.018481, 0.00715, 0.039166,
        0.015791, 0.052832, 0.049002, 0.022843, 0.059594, 0.006345, 0.007726, 0.029114, 0.020395,
        0.008816,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns24)([
        0.004933, 0.023081, 0.011731, 0.012105, 0.006311, 0.023176, 0.017299, 0.004785, 0.015903,
        0.026503, 0.00838, 0.011636,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'shop_assist cashiers': 'sales',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'health_pro',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  QAT: joined(
    listIloModel.of(
      row(columns3)([
        0.012257, 0.000944, 0, 0.004826, 0.069966, 0.009308, 0.037662, 0.042396, 0.011139, 0.077853,
        0.028441, 0.093251, 0.055199, 0.018944, 0.062038, 0.043545, 0.007316, 0.027488, 0.02414,
        0.010386, 0.03661, 0.018854, 0.011228, 0.031507, 0.019584, 0.026909, 0.008346, 0.023857,
        0.018464, 0.033311, 0.034866, 0.020251, 0.044922, 0.005679, 0.003543, 0.008388, 0.010381,
        0.0062,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.009398 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.013717, 0.007632, 0.004491, 0.018636, 0.01391, 0.002132, 0.024895, 0.041488, 0.011018,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  ROU: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.074376, 0.001321, 0.018933, 0.05646, 0.00259, 0.033236, 0.035795, 0.018471, 0.057242,
        0.020204, 0.085513, 0.042006, 0.013771, 0.09999, 0.037268, 0.001934, 0.017325, 0.029813,
        0.015132, 0.033829, 0.017601, 0.028934, 0.018077, 0.008565, 0.019541, 0.004627, 0.036295,
        0.016133, 0.047747, 0.026195, 0.014283, 0.03376, 0.005559, 0.008357, 0.005517, 0.009138,
        0.004462,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:436, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.017106 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.011986, 0.01094, 0.003374, 0.030036, 0.022419, 0.000564, 0.022829, 0.038045, 0.004819,
      ]),
      2025,
    ),
  ),
  RUS: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.011497, 0.001483, 0.007797, 0.003282, 0.052127, 0.004218, 0.022153, 0.025347, 0.005779,
        0.032048, 0.014872, 0.089923, 0.013721, 0.03287, 0.068906, 0.045059, 0.002054, 0.013655,
        0.027659, 0.040895, 0.066952, 0.009545, 0.029375, 0.007104, 0.007906, 0.014564, 0.00657,
        0.051546, 0.018602, 0.067756, 0.062122, 0.048504, 0.043319, 0.003527, 0.011389, 0.00911,
        0.015095, 0.01167,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:120, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.01178 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.01382, 0.015524, 0.008001, 0.020699, 0.01545, 0.000599, 0.024006, 0.040007, 0.004448,
        0.020327,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  RWA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.053806, 0.002631, 0.249654, 0.24042, 0.008104, 0.004749, 0.018785, 0.003418, 0, 0.028305,
        0.002919, 0.021349, 0.090589, 0.007904, 0.104523, 0.036211, 0.000765, 0.040059, 0.004288,
        0.001839, 0.02421, 0.000897, 0.013301, 0.001302, 0.003667, 0.001951, 0.000248, 0.002586,
        0.003209, 0.004787, 0.006645, 0.002975, 0.005028, 0.000842, 0.001158, 0.002342, 0.003193,
        0.001341,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1590, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002311 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002384, 0.001097, 0.000856, 0.031398, 0.023435, 0.000223, 0.005699, 0.009498, 0.002063,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  SAU: joined(
    listIloModel.of(
      row(columns3)([
        0.017662, 0.00136, 0, 0.006954, 0.036709, 0.004884, 0.01976, 0.022243, 0.005844, 0.058077,
        0.021216, 0.069563, 0.041177, 0.014132, 0.089544, 0.062852, 0.01056, 0.039676, 0.034456,
        0.014825, 0.052255, 0.026911, 0.016027, 0.020692, 0.012861, 0.017672, 0.005481, 0.030381,
        0.023513, 0.04242, 0.044401, 0.025789, 0.057207, 0.007232, 0.005674, 0.013434, 0.016625,
        0.00993,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.010805 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.017468, 0.009719, 0.005719, 0.026898, 0.020077, 0.003078, 0.018571, 0.030949, 0.007236,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  SDN: joined(
    listIloModel.of(
      row(columns3)([
        0.102589, 0.007851, 0.260001, 0.030049, 0.016301, 0.008191, 0.028205, 0.004644, 0.000639,
        0.046947, 0.006988, 0.043874, 0.034699, 0.022387, 0.209416, 0.036152, 0.00304, 0.020625,
        0.007432, 0.004781, 0.035321, 0.000982, 0.016155, 0.00222, 0.001936, 0.001584, 0.000807,
        0.003548, 0.001085, 0.005133, 0.008916, 0.004047, 0.008168, 0.001079, 0.003957, 0.002589,
        0.003807, 0.003854,
      ]),
      2022,
    ),
    listWorldBank.of({ nurses: 0.003983 }, 2018),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000806, 0.001176, 0.001148, 0.062907, 0.046954, 0.000886, 0.011713, 0.01952, 0.001089,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  SEN: joined(
    listIloModel.of(
      row(columns3)([
        0.175737, 0.004461, 0.078885, 0.012491, 0.049952, 0.019129, 0.076894, 0.030985, 0.001749,
        0.066119, 0.014148, 0.072286, 0.026821, 0.017588, 0.101608, 0.02523, 0.001622, 0.013677,
        0.009594, 0.009855, 0.048293, 0.003265, 0.018837, 0.021894, 0.018164, 0.01076, 0.005453,
        0.008313, 0.002061, 0.007995, 0.011849, 0.008608, 0.015623, 0.001632, 0.001709, 0.001559,
        0.002875, 0.002281,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.001295 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001531, 0.001832, 0.001526, 0.030522, 0.022782, 0.000473, 0.019298, 0.03216, 0.01022,
      ]),
      2025,
    ),
  ),
  SGP: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.000962, 0, 0.000441, 0.004778, 0.001557, 0.004471, 0.003655, 0.001646, 0.008795, 0.003183,
        0.051591, 0.01251, 0.009393, 0.048296, 0.032309, 0.015679, 0.035986, 0.027153, 0.007542,
        0.029419, 0.007578, 0.02039, 0.042874, 0.021157, 0.020532, 0.002571, 0.068136, 0.036286,
        0.09532, 0.036221, 0.046507, 0.114207, 0.009864, 0.023208, 0.083258, 0.053702, 0.018822,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:5873, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.009144 }, 2022),
    listTeamLabourGroups.of(
      row(columns5)([
        0.026958, 0.02184, 0.004665, 0.014508, 0.010829, 0.00457, 0.013773, 0.022953, 0.011903,
        0.008932,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  SLB: joined(
    listIloModel.of(
      row(columns3)([
        0.30795, 0.006661, 0.047806, 0.069887, 0.009231, 0.007154, 0.019763, 0.003903, 0.000234,
        0.021684, 0.003583, 0.022281, 0.023604, 0.002819, 0.193524, 0.033374, 0.002183, 0.021301,
        0.008866, 0.006008, 0.064852, 0.002445, 0.023249, 0.006816, 0.005714, 0.003446, 0.001703,
        0.004631, 0.000806, 0.011331, 0.014003, 0.009014, 0.023329, 0.002213, 0.003441, 0.003243,
        0.004667, 0.003282,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.003049 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000599, 0.002596, 0.001803, 0.058133, 0.04339, 0.000636, 0.005948, 0.009913, 0.003215,
      ]),
      2025,
    ),
  ),
  SLE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.200873, 0.010641, 0.345083, 0.007757, 0.009588, 0.002284, 0.019573, 0.004121, 0, 0.022665,
        0.004553, 0.029082, 0.012788, 0.000436, 0.229946, 0.022249, 0.000513, 0.002583, 0.005908,
        0.003287, 0.024709, 0.000682, 0.011481, 0.002101, 0.001493, 0.000271, 0.000964, 0.003072,
        0.000798, 0.003842, 0.001785, 0.002821, 0.001734, 0.00179, 0.000895, 0.001366, 0.003468,
        0.002799,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:15953, 2018) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002283 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000593, 0.00088, 0.00023, 0.069074, 0.051557, 0.00015, 0.007764, 0.012939, 0.00084,
      ]),
      2018,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  SLV: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.07292, 0.003196, 0.000093, 0.064179, 0.032733, 0.010465, 0.047688, 0.026315, 0.001584,
        0.039599, 0.010391, 0.047595, 0.07121, 0.016485, 0.194877, 0.054378, 0.004296, 0.066764,
        0.014556, 0.010631, 0.022386, 0.00939, 0.030097, 0.008324, 0.024636, 0.019853, 0.004056,
        0.007002, 0.003926, 0.013122, 0.020378, 0.010176, 0.017416, 0.003934, 0.00169, 0.003908,
        0.006213, 0.003534,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:461, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.004095 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002917, 0.003007, 0.002625, 0.05854, 0.043694, 0.001252, 0.012706, 0.021175, 0.013861,
      ]),
      2025,
    ),
  ),
  SOM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.041247, 0.003365, 0.020162, 0.057255, 0.012087, 0.003142, 0.017181, 0.002124, 0.007621,
        0.021792, 0.009601, 0.044169, 0.006284, 0.277525, 0.048301, 0.012616, 0.012217, 0.026886,
        0.049325, 0.005817, 0.079267, 0.00323, 0.005246, 0, 0.007952, 0.005628, 0.001681, 0.002103,
        0.007548, 0.067483, 0.010612, 0.005024, 0.013516, 0.003335, 0.033801, 0.042078, 0.025377,
        0.007401,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:15656, 2019) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000968 }, 2014),
    listTeamLabourGroups.of(
      row(columns5)([
        0.005608, 0.015462, 0.001367, 0.014509, 0.01083, 0.003561, 0.011791, 0.019651, 0.004474,
        0.024066,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  SRB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.097022, 0.001481, 0.064848, 0.010003, 0.032715, 0.003975, 0.028218, 0.04138, 0.0236,
        0.026551, 0.016428, 0.049121, 0.020042, 0.006563, 0.075554, 0.038568, 0.003969, 0.026766,
        0.019844, 0.031601, 0.045368, 0.005124, 0.023265, 0.026885, 0.017991, 0.025917, 0.004309,
        0.028802, 0.022247, 0.024014, 0.0437, 0.023941, 0.0462, 0.006412, 0.003199, 0.006593,
        0.015939, 0.011844,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:467, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.006339 }, 2022, {
      note: 'Lowered by us: the published count is 0.66% of all workers, we show 0.63%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.01152 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.20% of all workers, we show 1.15%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.016528, 0.005502, 0.005628, 0.022696, 0.01694, 0.001157, 0.013113, 0.021854, 0.010122,
      ]),
      2025,
    ),
  ),
  STP: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.113741, 0.04462, 0.103653, 0.009246, 0.015785, 0.007834, 0.031043, 0.013851, 0, 0.055878,
        0.00994, 0.043487, 0.002549, 0.025135, 0.174013, 0.073288, 0.015783, 0.013557, 0.004186,
        0.005243, 0.04235, 0.040172, 0.050595, 0.002077, 0.004463, 0.004674, 0.005047, 0.011615,
        0.009094, 0.006655, 0.009466, 0.011657, 0.032222, 0.003679, 0.000795, 0.000684, 0.001924, 0,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16233, 2017) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000764 }, 2022, {
      note: 'Lowered by us: the published count is 0.24% of all workers, we show 0.08%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.003003 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.94% of all workers, we show 0.30%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.006756, 0.001525, 0.001219, 0.052272, 0.039016, 0.0046, 0.011609, 0.019347, 0.002511,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ primary_teach: 0.038115 }, 2020, {
      at: 'SE.PRM.TCHR 2020 + SE.PRE.TCHR 2015 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
      note: 'Lowered by us: the published count is 4.45% of all workers, we show 3.81%. It would be more than 90% of the occupation above, as the ILO counts it. The newest count of each, from two different years: 1,287 primary teachers in 2020 and 662 pre-primary teachers in 2015, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
    }),
  ),
  SUR: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.053752, 0.007002, 0.021426, 0.046814, 0.008329, 0.003053, 0.00774, 0.004792, 0.00898,
        0.056164, 0.007237, 0.043157, 0.011205, 0.010017, 0.118648, 0.039053, 0.005893, 0.07764,
        0.010381, 0.024592, 0.081199, 0.013948, 0.070461, 0.007425, 0.031557, 0.025389, 0.048704,
        0.015559, 0.004136, 0.0101, 0.020339, 0.022152, 0.043016, 0.004615, 0.005801, 0.011672,
        0.014126, 0.003926,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:15691, 2016) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.003779 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.003073, 0.002314, 0.00262, 0.035641, 0.026602, 0.001718, 0.011521, 0.019201, 0.017755,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  SVK: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.004706, 0.002634, 0.000704, 0.002458, 0.044366, 0.004167, 0.025456, 0.036444, 0.028754,
        0.037936, 0.017766, 0.053748, 0.025045, 0.008172, 0.07503, 0.054888, 0.006111, 0.018008,
        0.018598, 0.030517, 0.057106, 0.024527, 0.016839, 0.040148, 0.010719, 0.042815, 0.005603,
        0.029302, 0.026018, 0.041542, 0.032241, 0.051937, 0.05863, 0.010546, 0.009723, 0.016358,
        0.019668, 0.01077,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:398, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007064 }, 2022, {
      note: 'Lowered by us: the published count is 0.76% of all workers, we show 0.71%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.009674 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.04% of all workers, we show 0.97%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.019329, 0.009518, 0.004152, 0.022538, 0.016823, 0.001781, 0.014349, 0.023913, 0.006031,
      ]),
      2025,
    ),
  ),
  SVN: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.026313, 0.001899, 0.007757, 0.052127, 0.006711, 0.024169, 0.035547, 0.01619, 0.035749,
        0.014285, 0.040494, 0.043114, 0.016422, 0.055181, 0.043575, 0.009586, 0.029567, 0.032749,
        0.020108, 0.05932, 0.021759, 0.014175, 0.027649, 0.012071, 0.03268, 0.008876, 0.045641,
        0.023268, 0.040225, 0.046152, 0.036702, 0.074683, 0.008812, 0.00381, 0.011713, 0.015577,
        0.005345,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:446, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.018703 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.017286, 0.009216, 0.005944, 0.016576, 0.012372, 0.002794, 0.01081, 0.018016, 0.006791,
      ]),
      2025,
    ),
  ),
  SWE: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.013117, 0.003187, 0.000908, 0.026197, 0.002941, 0.005289, 0.011736, 0.006942, 0.035373,
        0.015292, 0.036189, 0.008826, 0.00474, 0.03897, 0.033602, 0.012656, 0.016312, 0.049701,
        0.012368, 0.066274, 0.080821, 0.009263, 0.007853, 0.011861, 0.030906, 0.005172, 0.040868,
        0.054246, 0.078597, 0.066469, 0.050217, 0.088147, 0.011379, 0.00271, 0.0227, 0.029738,
        0.008434,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2519, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.018982 }, 2021),
    listTeamLabourGroups.of(
      row(columns4)([
        0.040301, 0.018008, 0.008561, 0.011706, 0.008738, 0.003689, 0.009661, 0.016101, 0.006673,
      ]),
      2025,
    ),
  ),
  SWZ: joined(
    listWorkSurveys.of(
      row(columns28)([
        0.084715, 0, 0.077811, 0.017276, 0.01426, 0.016371, 0.043505, 0.040804, 0.008414, 0.052891,
        0.017811, 0.018349, 0.168688, 0.053445, 0, 0.097471, 0.012861, 0.015281, 0.06863, 0.005422,
        0.051688, 0.008254, 0.009425, 0.009522, 0.010384, 0.009809, 0, 0.009379, 0.018949, 0.006332,
        0.012832, 0.0027, 0, 0.018964, 0.011517, 0.006239,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1672, 2023) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001556 }, 2023, {
      note: 'Lowered by us: the published count is 0.24% of all workers, we show 0.16%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.010019 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 1.53% of all workers, we show 1.00%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns2)([
        0.002149, 0.002441, 0.050673, 0.037822, 0.01412, 0.023531, 0.005303, 0.020836,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  TCD: joined(
    listIloModel.of(
      row(columns3)([
        0.166399, 0.012734, 0.421722, 0.048739, 0.010782, 0.005418, 0.018655, 0.003071, 0.000423,
        0.020767, 0.003091, 0.019408, 0.015349, 0.009903, 0.147414, 0.025449, 0.00214, 0.014519,
        0.003093, 0.00199, 0.014702, 0.000409, 0.006725, 0.003708, 0.003235, 0.002645, 0.001348,
        0.001501, 0.000459, 0.002172, 0.003772, 0.001712, 0.003456, 0.000457, 0.000734, 0.00048,
        0.000706, 0.000714,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.000467 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000341, 0.000498, 0.000486, 0.044282, 0.033052, 0.000624, 0.005181, 0.008635, 0.00182,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  TGO: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.190219, 0.00096, 0.201037, 0.000586, 0.014866, 0.009544, 0.071809, 0.001044, 0, 0.023353,
        0.010619, 0.033059, 0.005757, 0.028392, 0.272543, 0.036585, 0, 0.008624, 0.003914, 0.006424,
        0.025006, 0, 0.008175, 0.005471, 0.001552, 0.001008, 0.005074, 0.005171, 0.002554, 0.003806,
        0.004255, 0.002539, 0.006576, 0.001034, 0.001677, 0.001087, 0.001391, 0.004287,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16196, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.000824 }, 2022),
    listTeamLabourGroups.of(
      row(columns26)([
        0.001897, 0.000872, 0.000548, 0.08187, 0.061108, 0.008826, 0.014708, 0.000873,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  THA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.239784, 0.008896, 0.008027, 0.028656, 0.024934, 0.00886, 0.029793, 0.038386, 0.019347,
        0.028372, 0.012197, 0.053114, 0.040885, 0.021541, 0.152344, 0.056008, 0.004008, 0.021247,
        0.007613, 0.00539, 0.022021, 0.005422, 0.014563, 0.020045, 0.007584, 0.014538, 0.004752,
        0.008584, 0.00222, 0.009815, 0.009303, 0.01039, 0.025955, 0.002283, 0.007272, 0.006548,
        0.011661, 0.007643,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:741, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.00534 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.001649, 0.002249, 0.001198, 0.045763, 0.034157, 0.001168, 0.014179, 0.023631, 0.004267,
        0.006686,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  TJK: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.005538, 0.000899, 0.015874, 0.114981, 0.016679, 0.001739, 0.030491, 0.004731, 0.005636,
        0.13974, 0.004605, 0.069577, 0.044053, 0.111138, 0.106187, 0.015245, 0.004042, 0.024401,
        0.020788, 0.015558, 0.063689, 0.001535, 0.023159, 0.00198, 0.003065, 0.004201, 0.002732,
        0.025329, 0.002985, 0.015353, 0.02708, 0.030286, 0.006703, 0, 0.007604, 0.002424, 0.026621,
        0.003352,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:498, 2016) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.004791 }, 2023, {
      note: 'Lowered by us: the published count is 0.76% of all workers, we show 0.48%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.013919 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 2.21% of all workers, we show 1.39%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002218, 0.003518, 0.003488, 0.031898, 0.023808, 0.001178, 0.018574, 0.030955, 0.001724,
      ]),
      2025,
    ),
  ),
  TKM: joined(
    listIloModel.of(
      row(columns3)([
        0.131292, 0.002268, 0.036935, 0.032536, 0.030067, 0.003114, 0.025643, 0.025491, 0.004625,
        0.044461, 0.017968, 0.068423, 0.028324, 0.01466, 0.078827, 0.040419, 0.003999, 0.026323,
        0.017263, 0.019693, 0.038861, 0.005986, 0.023709, 0.012583, 0.0157, 0.020335, 0.007681,
        0.024376, 0.012319, 0.023703, 0.03878, 0.01806, 0.038445, 0.003299, 0.010995, 0.005775,
        0.02069, 0.026373,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.006161 }, 2023, {
      note: 'Lowered by us: the published count is 0.63% of all workers, we show 0.62%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.009375 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.96% of all workers, we show 0.94%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.009152, 0.005431, 0.004995, 0.023679, 0.017674, 0.001166, 0.018266, 0.030442, 0.008833,
        0.011798,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  TLS: joined(
    listWorkSurveys.of(
      row(columns29)([
        0.218017, 0.005392, 0.162668, 0.005297, 0.007614, 0.007654, 0.008965, 0.000457, 0.024036,
        0.008318, 0.031713, 0.026164, 0.000398, 0.217116, 0.007438, 0, 0.020648, 0.008078, 0.006991,
        0.091682, 0.001295, 0.037559, 0, 0.002882, 0.002117, 0.000885, 0, 0.068514, 0.007181,
        0.012828, 0.004454, 0.002629, 0.000718, 0.000178, 0.000115,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:3050, 2021) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002468 }, 2020, {
      note: 'Lowered by us: the published count is 0.30% of all workers, we show 0.25%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.004802 }, 2020, {
      note: 'Lowered by us: worked out from the published count it is 0.59% of all workers, we show 0.48%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns18)([0.015698, 0.000925, 0.06522, 0.04868, 0.008466, 0.014109, 0.001621]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  TON: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.067058, 0.028567, 0.115386, 0.078473, 0.006024, 0.104586, 0.026505, 0.025042, 0.058057,
        0.006569, 0.025443, 0.030119, 0.006167, 0.082904, 0.026784, 0.016432, 0.017005, 0.007886,
        0.008145, 0.044709, 0.005219, 0.024692, 0.015108, 0.014105, 0.007597, 0.002035, 0.022859,
        0.001807, 0.014971, 0.035105, 0.01087, 0.020937, 0.006453, 0.013944, 0.00921, 0.010874,
        0.002353,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16119, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001582 }, 2021, {
      note: 'Lowered by us: the published count is 0.31% of all workers, we show 0.16%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005515 }, 2021, {
      note: 'Lowered by us: worked out from the published count it is 1.09% of all workers, we show 0.55%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001342, 0.00343, 0.004521, 0.024904, 0.018588, 0.004789, 0.006792, 0.01132, 0.007936,
      ]),
      2023,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  TTO: joined(
    listIloModel.of(
      row(columns3)([
        0.022679, 0.002993, 0.002814, 0.023071, 0.02978, 0.006562, 0.028919, 0.01443, 0.001005,
        0.052976, 0.015987, 0.065128, 0.047307, 0.017575, 0.088831, 0.054449, 0.00942, 0.053282,
        0.015483, 0.01211, 0.034094, 0.012705, 0.024733, 0.033511, 0.032606, 0.027365, 0.009215,
        0.01862, 0.008784, 0.025922, 0.029409, 0.014731, 0.044848, 0.007176, 0.010031, 0.025003,
        0.037922, 0.038523,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007606 }, 2021, {
      note: 'Lowered by us: the published count is 0.88% of all workers, we show 0.76%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.006328 }, 2023, {
      note: 'Lowered by us: worked out from the published count it is 0.74% of all workers, we show 0.63%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.006526, 0.005939, 0.003788, 0.026684, 0.019917, 0.002745, 0.017387, 0.028976, 0.018345,
      ]),
      2025,
    ),
  ),
  TUN: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.048925, 0.018621, 0.055019, 0.028578, 0.008575, 0.053063, 0.077827, 0.008497, 0.057055,
        0.007885, 0.05095, 0.104783, 0.016247, 0.090261, 0.039729, 0.00264, 0.040248, 0.00523,
        0.014515, 0.063466, 0.003956, 0.04824, 0.015777, 0.013345, 0.008099, 0.004008, 0.010504,
        0.003807, 0.012838, 0.01071, 0.015144, 0.017154, 0.005141, 0.011357, 0.004432, 0.014431,
        0.008945,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16926, 2021) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.001975 }, 2021, {
      note: 'Lowered by us: the published count is 0.44% of all workers, we show 0.20%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.002732 }, 2021, {
      note: 'Lowered by us: worked out from the published count it is 0.61% of all workers, we show 0.27%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.002828, 0.002941, 0.001379, 0.027114, 0.020238, 0.000769, 0.013602, 0.022668, 0.007508,
      ]),
      2019,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  TUR: joined(
    listWorkSurveys.of(
      row(columns6)([
        0.107394, 0.001261, 0.031176, 0.035813, 0.011335, 0.031986, 0.031822, 0.005982, 0.035745,
        0.015297, 0.05596, 0.04288, 0.01134, 0.091037, 0.049897, 0.016483, 0.038075, 0.022324,
        0.010191, 0.044464, 0.023312, 0.031863, 0.018428, 0.01453, 0.031375, 0.007466, 0.020566,
        0.005707, 0.020859, 0.025918, 0.021055, 0.029154, 0.002778, 0.00642, 0.012751, 0.019887,
        0.017468,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:622, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.0073 }, 2022),
    listTeamLabourGroups.of(
      row(columns4)([
        0.00424, 0.004779, 0.003338, 0.027347, 0.020412, 0.004804, 0.014939, 0.024897, 0.008175,
      ]),
      2025,
    ),
  ),
  TWN: joined(
    listIloModel.of(
      row(columns3)([
        0.010415, 0.000155, 0, 0.004335, 0.024303, 0.00315, 0.021782, 0.009276, 0.004381, 0.042685,
        0.014594, 0.075963, 0.081143, 0.028452, 0.059191, 0.041815, 0.012597, 0.024825, 0.040039,
        0.011237, 0.039373, 0.024705, 0.02357, 0.05931, 0.024033, 0.029819, 0.011537, 0.038987,
        0.015719, 0.05259, 0.048777, 0.022739, 0.059321, 0.006316, 0.003844, 0.014486, 0.010148,
        0.004386,
      ]),
      2025,
    ),
    listTeamLabourGroups.of(
      row(columns24)([
        0.005068, 0.023712, 0.011678, 0.01205, 0.006282, 0.017781, 0.013271, 0.003671, 0.020279,
        0.033796, 0.013522, 0.011954,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'shop_assist cashiers': 'sales',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'health_pro',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  TZA: joined(
    listWorkSurveys.of(
      row(columns30)([
        0.551146, 0.011861, 0.021864, 0.010655, 0.00458, 0.001206, 0.003211, 0.032875, 0.020659,
        0.03483, 0.014891, 0.005575, 0.042522, 0.106698, 0.00285, 0.0032, 0.006263, 0.100512,
        0.002973, 0.000852, 0.001954, 0.002753, 0.002422, 0.001592, 0.008986, 0.001184, 0.000525,
        0.001361,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1743, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.001156 }, 2023),
    listTeamLabourGroups.of(
      row(columns18)([0.000631, 0.000312, 0.001675, 0.00125, 0.009298, 0.015496, 0.000479]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
    listWorldBankDetailPublishedLowered.of({ primary_teach: 0.005637 }, 2024, {
      at: 'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
      note: 'Lowered by us: the published count is 0.72% of all workers, we show 0.56%. It would be more than 90% of the occupation above, as the ILO counts it. The newest count of each, from two different years: 229,840 primary teachers in 2024 and 12,333 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
    }),
  ),
  UGA: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.134701, 0.014086, 0.451171, 0.039455, 0.009865, 0.009151, 0.02327, 0.002487, 0, 0.020781,
        0.002718, 0.033956, 0.013911, 0.00545, 0.123119, 0.026514, 0.002841, 0.016037, 0.002549,
        0.00947, 0.019076, 0.0006, 0.011023, 0.00152, 0.001213, 0.000888, 0.000455, 0.001952,
        0.000383, 0.003007, 0.005206, 0.002077, 0.003952, 0.000586, 0.002116, 0.001295, 0.001932,
        0.001187,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13047, 2021) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000209 }, 2022),
    listWorldBank.of({ nurses: 0.002085 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.40% of all workers, we show 0.21%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000285, 0.000689, 0.00067, 0.036984, 0.027605, 0.000828, 0.009065, 0.015107, 0.000682,
      ]),
      2021,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  UKR: joined(
    listIloModel.of(
      row(columns3)([
        0.088693, 0.001532, 0.024951, 0.021979, 0.035313, 0.003657, 0.030117, 0.029939, 0.005432,
        0.04052, 0.016375, 0.062358, 0.025813, 0.01336, 0.082468, 0.042286, 0.004183, 0.027539,
        0.021861, 0.024937, 0.049211, 0.00758, 0.030023, 0.007012, 0.008748, 0.011331, 0.00428,
        0.030331, 0.015329, 0.029494, 0.048255, 0.022472, 0.047838, 0.004105, 0.013895, 0.007298,
        0.026149, 0.033331,
      ]),
      2021,
    ),
    listWorldBank.of({ nurses: 0.009415 }, 2023),
    listTeamLabourGroups.of(
      row(columns5)([
        0.011388, 0.006758, 0.006215, 0.024773, 0.01849, 0.001219, 0.016647, 0.027743, 0.004922,
        0.014941,
      ]),
      2016,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  URY: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.037, 0.00439, 0.003428, 0.035051, 0.027764, 0.009428, 0.033566, 0.015568, 0.00042,
        0.044133, 0.015034, 0.058966, 0.042826, 0.008767, 0.105074, 0.052145, 0.007098, 0.075971,
        0.019967, 0.020018, 0.050662, 0.032557, 0.030062, 0.048121, 0.015345, 0.033226, 0.003873,
        0.017283, 0.01368, 0.016854, 0.04145, 0.012445, 0.029532, 0.009821, 0.009274, 0.004133,
        0.009856, 0.005212,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:348, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.007711 }, 2022, {
      note: 'Lowered by us: the published count is 0.95% of all workers, we show 0.77%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.010259 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.26% of all workers, we show 1.03%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.010163, 0.003862, 0.005338, 0.031563, 0.023559, 0.002069, 0.015742, 0.026234, 0.008633,
        0.015381,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  USA: listWorkSurveys.of(
    row(columns3)([
      0.002492, 0.000245, 0.001249, 0.008548, 0.022228, 0.002853, 0.012331, 0.009514, 0.006187,
      0.031976, 0.012097, 0.040436, 0.048794, 0.017256, 0.05818, 0.054432, 0.014663, 0.013773,
      0.037604, 0.057291, 0.048695, 0.020865, 0.014433, 0.020274, 0.034605, 0.014603, 0.013243,
      0.032037, 0.033845, 0.049333, 0.051043, 0.020431, 0.073445, 0.004019, 0.013687, 0.019299,
      0.03865, 0.045342,
    ]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:453, 2025) inside each group; group totals as in employment_by_group',
      note: words('Each labour group spread over its occupations with the survey of this ', {
        care_personal:
          'country. The census of 2025 (B24114) has jobs that make 4.1% of all at work, about twice this. The survey behind our number has 2.1% itself, so our scaling is not the reason. Which jobs each list counts as care is not known, and child care would be 19.7% to 53.1% of them by where the line is drawn. So they are not divided',
        rest: 'country.',
      }),
    },
  ),
  UZB: joined(
    listIloModel.of(
      row(columns3)([
        0.169062, 0.00397, 0.036694, 0.025468, 0.02774, 0.009204, 0.050819, 0.011911, 0.000924,
        0.061736, 0.012688, 0.068353, 0.036685, 0.014544, 0.126481, 0.029868, 0.002885, 0.021874,
        0.010875, 0.008267, 0.055867, 0.003855, 0.022811, 0.023662, 0.021532, 0.013806, 0.006709,
        0.010427, 0.002646, 0.013463, 0.019512, 0.01305, 0.023955, 0.002575, 0.007071, 0.006964,
        0.012695, 0.009352,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002297 }, 2021, {
      note: 'Lowered by us: the published count is 0.68% of all workers, we show 0.23%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.007491 }, 2020, {
      note: 'Lowered by us: worked out from the published count it is 2.22% of all workers, we show 0.75%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001966, 0.003085, 0.002513, 0.037994, 0.028359, 0.000841, 0.018248, 0.03041, 0.012114,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  VCT: joined(
    listIloModel.of(
      row(columns3)([
        0.060317, 0.003178, 0.001321, 0.046641, 0.02868, 0.009213, 0.03706, 0.015486, 0.000738,
        0.043734, 0.009796, 0.057621, 0.050831, 0.013559, 0.114551, 0.045793, 0.013253, 0.04601,
        0.016708, 0.012184, 0.040052, 0.013593, 0.032101, 0.020403, 0.03545, 0.032372, 0.009954,
        0.011726, 0.004801, 0.016478, 0.02924, 0.015926, 0.035948, 0.005362, 0.005625, 0.016082,
        0.030531, 0.017685,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.009408 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.003567, 0.003775, 0.003766, 0.03441, 0.025684, 0.003863, 0.015383, 0.025636, 0.019945,
      ]),
      2025,
    ),
  ),
  VEN: joined(
    listIloModel.of(
      row(columns3)([
        0.055341, 0.001299, 0.012011, 0.008337, 0.026591, 0.008822, 0.048712, 0.011417, 0.000886,
        0.080457, 0.016536, 0.08908, 0.04781, 0.018954, 0.23526, 0.055555, 0.005367, 0.040686,
        0.009508, 0.007228, 0.048846, 0.00337, 0.019944, 0.022398, 0.020382, 0.013069, 0.00635,
        0.005886, 0.001494, 0.0076, 0.011014, 0.007367, 0.013522, 0.001453, 0.007339, 0.007227,
        0.013176, 0.009706,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.004148 }, 2018),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00111, 0.001741, 0.001419, 0.07067, 0.052748, 0.001564, 0.023781, 0.039632, 0.011467,
        0.01483,
      ]),
      2025,
      {
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  VNM: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.093555, 0.013337, 0.043266, 0.141291, 0.022916, 0.008731, 0.042751, 0.088716, 0.016055,
        0.052186, 0.008102, 0.038574, 0.061531, 0.016198, 0.151493, 0.038734, 0.003341, 0.011359,
        0.00531, 0.006107, 0.023042, 0.002578, 0.006877, 0.00682, 0.004108, 0.005457, 0.007926,
        0.010753, 0.002348, 0.027955, 0.005717, 0.005691, 0.010306, 0.006236, 0.000849, 0.000021,
        0.000093, 0.009671,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1788, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002024 }, 2016),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001744, 0.006405, 0.000736, 0.045507, 0.033967, 0.000974, 0.010298, 0.017162, 0.002311,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  VUT: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.12271, 0.005089, 0.348324, 0.041542, 0.005929, 0.023446, 0.021376, 0.002782, 0, 0.034627,
        0.00201, 0.027731, 0.032146, 0.005247, 0.105559, 0.036784, 0.002772, 0.033439, 0.005497,
        0.001676, 0.039242, 0.005193, 0.011621, 0.001635, 0.006037, 0.001842, 0.001683, 0.004566,
        0.000669, 0.012104, 0.01456, 0.009201, 0.007876, 0.002566, 0.003889, 0.009647, 0.005275,
        0.00371,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16938, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBank.of({ nurses: 0.002545 }, 2019),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000497, 0.002773, 0.001875, 0.031709, 0.023668, 0.000808, 0.007403, 0.012338, 0.003397,
      ]),
      2025,
    ),
  ),
  WSM: joined(
    listWorkSurveys.of(
      row(columns7)([
        0.086919, 0.008061, 0.171981, 0.03924, 0.020962, 0.014252, 0.043201, 0.005009, 0.046512,
        0.003939, 0.053672, 0.022548, 0.003706, 0.09888, 0.035154, 0.016329, 0.012517, 0.013202,
        0.004447, 0.055779, 0.008323, 0.034687, 0.010009, 0.016438, 0.009643, 0.003426, 0.020617,
        0.001255, 0.017644, 0.02776, 0.013224, 0.028069, 0.003745, 0.012269, 0.013895, 0.010704,
        0.011981,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1794, 2022) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.002141 }, 2021, {
      note: 'Lowered by us: the published count is 0.22% of all workers, we show 0.21%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.009741 }, 2020, {
      note: 'Lowered by us: worked out from the published count it is 0.99% of all workers, we show 0.97%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns4)([
        0.000932, 0.004043, 0.003575, 0.029703, 0.02217, 0.004759, 0.014328, 0.023879, 0.009248,
      ]),
      2022,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
      },
    ),
  ),
  YEM: joined(
    listIloModel.of(
      row(columns3)([
        0.073329, 0.005085, 0.188757, 0.017287, 0.018581, 0.010897, 0.035529, 0.005339, 0.000735,
        0.050318, 0.00746, 0.048812, 0.038084, 0.023749, 0.219376, 0.037636, 0.002259, 0.020806,
        0.010536, 0.006292, 0.046872, 0.001265, 0.021236, 0.018155, 0.017053, 0.013173, 0.006727,
        0.006309, 0.001634, 0.008187, 0.01494, 0.006557, 0.014182, 0.001757, 0.000314, 0.000211,
        0.000287, 0.000273,
      ]),
      2025,
    ),
    listWorldBank.of({ nurses: 0.00265 }, 2023),
    listTeamLabourGroups.of(
      row(columns4)([
        0.001214, 0.001876, 0.001924, 0.065899, 0.049187, 0.000658, 0.013031, 0.021717, 0.009594,
      ]),
      2025,
    ),
  ),
  ZAF: joined(
    listIloModel.of(
      row(columns3)([
        0.023406, 0.004151, 0.01916, 0.012064, 0.028389, 0.007596, 0.029941, 0.012646, 0.002347,
        0.063153, 0.011896, 0.059891, 0.045307, 0.040583, 0.101603, 0.067543, 0.005101, 0.073268,
        0.006343, 0.013426, 0.034798, 0.010404, 0.037557, 0.036962, 0.02469, 0.035482, 0.010885,
        0.008215, 0.008184, 0.018302, 0.012343, 0.011759, 0.032081, 0.003167, 0.02464, 0.016946,
        0.022347, 0.023425,
      ]),
      2025,
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000734 }, 2022, {
      note: 'Lowered by us: the published count is 0.27% of all workers, we show 0.07%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.004975 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 1.85% of all workers, we show 0.50%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.00608, 0.004193, 0.00159, 0.030521, 0.022781, 0.001487, 0.015989, 0.026646, 0.013891,
        0.010565,
      ]),
      2020,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ZMB: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.068218, 0.01849, 0.473204, 0.035709, 0.011281, 0.003089, 0.008298, 0.006385, 0.000381,
        0.027539, 0.002928, 0.028297, 0.008862, 0.010464, 0.126092, 0.022259, 0.005456, 0.03471,
        0.006445, 0.0049, 0.028371, 0, 0.02513, 0.003367, 0.004891, 0.002197, 0.00054, 0.002487,
        0.001068, 0.002992, 0.005527, 0.005163, 0.009702, 0, 0.000448, 0.00185, 0.002064, 0.001195,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2212, 2024) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000672 }, 2022, {
      note: 'Lowered by us: the published count is 0.08% of all workers, we show 0.07%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005128 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.64% of all workers, we show 0.51%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns5)([
        0.000793, 0.000686, 0.000712, 0.037877, 0.028271, 0.00159, 0.007554, 0.012589, 0.002752,
        0.008614,
      ]),
      2024,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            software: 'ict_pro',
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
  ZWE: joined(
    listWorkSurveys.of(
      row(columns3)([
        0.052999, 0, 0.467858, 0.045446, 0.015259, 0.001794, 0.021991, 0.015619, 0.000445, 0.02499,
        0.002401, 0.015272, 0.030105, 0.012829, 0.104102, 0.035143, 0.000877, 0.022585, 0.006147,
        0.002515, 0.032337, 0.001793, 0.028207, 0.002983, 0.00167, 0.003839, 0.000633, 0.004263, 0,
        0.004607, 0.005577, 0.006315, 0.007766, 0.00079, 0.005068, 0.005435, 0.004698, 0.005642,
      ]),
      2025,
      {
        at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1823, 2025) inside each group; group totals as in employment_by_group',
      },
    ),
    listWorldBankDetailPublishedLowered.of({ doctors: 0.000281 }, 2023, {
      note: 'Lowered by us: the published count is 0.04% of all workers, we show 0.03%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
    }),
    listWorldBank.of({ nurses: 0.005251 }, 2022, {
      note: 'Lowered by us: worked out from the published count it is 0.72% of all workers, we show 0.53%. It would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
    }),
    listTeamLabourGroups.of(
      row(columns31)([
        0.001056, 0.000718, 0.031271, 0.023341, 0.000256, 0.004077, 0.006795, 0.00094, 0.009818,
      ]),
      2014,
      {
        at: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        note: words(
          "The country's own share of ",
          {
            accountants: 'bus_pro',
            lawyers: 'legal_culture',
            fastfood: 'fast_food',
            'delivery lorry': 'drivers',
            callcentre: 'clerks_cust',
            primary_teach: 'teachers',
            rest: 'sales',
          },
          ' is split by how its jobs divide in the United States.',
        ),
      },
    ),
  ),
} satisfies ByCountry;
