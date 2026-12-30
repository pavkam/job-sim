/** Written by scripts/world/convert.mjs. */
import { INDUSTRIES } from '../../kit/names';
import { estimated, joined, measured, modelled } from '../../kit/number';
import { list, table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Industries } from '../../kit/sections';

export const industries: Industries = {
  valueAdded: joined(
    measured(
      list('of GDP', {
        agri: 0.17373,
        mining: 0.018618,
        utilities: 0.022637,
        construction: 0.077791,
        info_comms: 0.065492,
        real_estate: 0.061619,
        admin_support: 0.00068567,
        public_admin: 0.055763,
        education: 0.044522,
        arts_sport: 0.0059979,
        personal_household: 0.0097588,
      }),
      from.oecdSupplyUse.at(
        'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
        2021,
        {
          real_estate:
            'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
          rest: '',
        },
      ),
    ),
    estimated(
      list('of GDP', {
        mfg_food: 0.023093,
        mfg_light: 0.066534,
        mfg_process: 0.022459,
        mfg_metal: 0.022212,
        mfg_elec_veh: 0.0094727,
        wholesale: 0.013429,
        retail: 0.078547,
        transport: 0.036428,
        logistics: 0.005584,
        hotels: 0.00061238,
        food_service: 0.0052656,
        banking: 0.045899,
        insurance: 0.0038196,
        legal_account: 0.014379,
        prof_other: 0.016241,
        health: 0.013354,
        social_care: 0.0029255,
      }),
      method.sectorSplit,
      from.oecdSupplyUse.at(
        'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A02 A03 A01 B C D E F G H I J K L68B L68A M N O P Q R S, over GDP from DF_TABLE1_OUTPUT',
        2021,
        note.sectorValueAdded3,
      ),
    ),
  ),
  paysEmployees: joined(
    measured(
      list('ratio', {
        agri: 0.1486,
        mining: 0.2422,
        mfg_food: 0.2531,
        mfg_light: 0.2532,
        mfg_process: 0.2531,
        mfg_metal: 0.2531,
        utilities: 0.3232,
        construction: 0.686,
        transport: 0.3113,
        info_comms: 0.3622,
        insurance: 0.3438,
        real_estate: 0.03583,
        legal_account: 0.3656,
        admin_support: 0.3656,
        public_admin: 0.8705,
        education: 0.6309,
        arts_sport: 0.6309,
        personal_household: 0.6309,
      }),
      from.oecdSupplyUse.at(
        {
          agri: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities A01 A02 A03, 2021',
          mining:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities B, 2021',
          mfg_food:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C10 C11 C12, 2021',
          mfg_light:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C13 C14 C15 C16 C17 C18 C31 C32, 2021',
          mfg_process:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C19 C20 C21 C22 C23, 2021',
          mfg_metal:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C24 C25 C28 C33, 2021',
          utilities:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities D E, 2021',
          construction:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities F, 2021',
          transport:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H49 H50 H51, 2021',
          info_comms:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities J, 2021',
          insurance:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K65, 2021',
          real_estate:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities L, 2021',
          legal_account:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M69, 2021',
          admin_support:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities N, 2021',
          public_admin:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities O, 2021',
          education:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities P, 2021',
          arts_sport:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities R, 2021',
          personal_household:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities S, 2021',
        },
        2021,
      ),
    ),
    estimated(
      list('ratio', {
        mfg_elec_veh: 0.2531,
        wholesale: 0.1496,
        retail: 0.1496,
        logistics: 0.3089,
        hotels: 0.3463,
        food_service: 0.3463,
        banking: 0.3438,
        prof_other: 0.3656,
        health: 0.6309,
        social_care: 0.6309,
      }),
      method.kindPayGroup,
      from.oecdSupplyUse.at(
        {
          mfg_elec_veh:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C, 2021',
          logistics:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H, 2021',
          hotels:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I, 2021',
          food_service:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I, 2021',
          banking:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K, 2021',
          prof_other:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M, 2021',
          health:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q, 2021',
          social_care:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q, 2021',
          rest: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G, 2021',
        },
        2021,
        {
          mfg_elec_veh: 'Published only for a wider group: C',
          logistics: 'Published only for a wider group: H',
          hotels: 'Published only for a wider group: I',
          food_service: 'Published only for a wider group: I',
          banking: 'Published only for a wider group: K',
          prof_other: 'Published only for a wider group: M',
          health: 'Published only for a wider group: Q',
          social_care: 'Published only for a wider group: Q',
          rest: 'Published only for a wider group: G',
        },
      ),
    ),
  ),
  workForThemselves: measured(
    list('share', {
      agri: 0.9851,
      mining: 0.399,
      mfg_food: 0.6593,
      mfg_light: 0.6488,
      mfg_process: 0.4299,
      mfg_metal: 0.3797,
      mfg_elec_veh: 0.07617,
      utilities: 0.2774,
      construction: 0.8937,
      wholesale: 0.6101,
      retail: 0.7235,
      transport: 0.6659,
      logistics: 0.2822,
      hotels: 0.1768,
      food_service: 0.6836,
      info_comms: 0.1201,
      banking: 0.1211,
      insurance: 0.326,
      real_estate: 0.7547,
      legal_account: 0.48,
      prof_other: 0.4285,
      admin_support: 0.2847,
      public_admin: 0.007683,
      education: 0.1254,
      health: 0.1479,
      social_care: 0.02933,
      arts_sport: 0.688,
      personal_household: 0.4191,
    }),
    from.ilostatStatusKind.at(
      {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
        mining:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
        mfg_food:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
        mfg_elec_veh:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
        utilities:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
        info_comms:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
        prof_other:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
        admin_support:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
      2025,
    ),
  ),
  workers: estimated(
    list('share', {
      agri: 0.415187,
      mining: 0.00294,
      mfg_food: 0.020066,
      mfg_light: 0.057812,
      mfg_process: 0.019515,
      mfg_metal: 0.0193,
      mfg_elec_veh: 0.008231,
      utilities: 0.007048,
      construction: 0.117952,
      wholesale: 0.01629,
      retail: 0.095278,
      transport: 0.039872,
      logistics: 0.006112,
      hotels: 0.002376,
      food_service: 0.02043,
      info_comms: 0.014156,
      banking: 0.011464,
      insurance: 0.000954,
      real_estate: 0.002528,
      legal_account: 0.004279,
      prof_other: 0.004833,
      admin_support: 0.011962,
      public_admin: 0.01498,
      education: 0.034223,
      health: 0.01347,
      social_care: 0.002951,
      arts_sport: 0.003161,
      personal_household: 0.03263,
    }),
    method.sectorSplitOwn,
    from.workSurveys.at(
      'EMP_TEMP_SEX_EC2_NB_A (survey BA:14121, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      2025,
      note.employmentBySector,
    ),
  ),
  buysFrom: modelled(
    table(
      'share',
      INDUSTRIES,
    )({
      agri: [
        0.1233, 0.0026, 0.01299, 0.002664, 0.02371, 0.002355, 0.001538, 0.00362, 0.001272, 0.01455,
        0.008817, 0.008944, 0.001604, 0.0001591, 0.0001591, 0.0004339, 0.005136, 0.00007403,
        0.00006858, 5.077e-7, 0.00003435, 0.002056, 0, 0.00004607, 0.0004993, 0.000006972,
        0.0000248, 0.0004816,
      ],
      mining: [
        0.001071, 0.08054, 0.002024, 0.006226, 0.05165, 0.01851, 0.004545, 0.04536, 0.01473,
        0.01041, 0.009766, 0.02034, 0.004586, 0.0008439, 0.0008439, 0.001848, 0.02139, 0.001689,
        0.0003006, 0.000005397, 0.0003128, 0.01529, 0.00005053, 0.001177, 0.0002755, 0.00001325,
        0.0001461, 0.006009,
      ],
      mfg_food: [
        0.5681, 0.0005539, 0.05331, 0.01322, 0.01886, 0.009297, 0.005899, 0.00686, 0.0004744,
        0.07246, 0.03352, 0.03899, 0.006378, 0.0003201, 0.0003201, 0.0009121, 0.005294, 0.0001937,
        0.0001858, 0.00000201, 0.0000637, 0.006941, 0, 0, 0.00132, 0.00002002, 0.00004789,
        0.0006293,
      ],
      mfg_light: [
        0.0976, 0.001033, 0.008562, 0.2167, 0.08788, 0.05558, 0.009441, 0.02336, 0.002471, 0.05111,
        0.02785, 0.03419, 0.00588, 0.0009386, 0.0009386, 0.002765, 0.01635, 0.001125, 0.0006946,
        0.000005194, 0.0001337, 0.01012, 0.00002963, 0.00002296, 0.001375, 0.00003114, 0.0001718,
        0.002417,
      ],
      mfg_process: [
        0.0206, 0.05179, 0.006893, 0.01794, 0.2662, 0.01534, 0.004178, 0.03073, 0.003716, 0.03262,
        0.0123, 0.0291, 0.005214, 0.0007401, 0.0007401, 0.002113, 0.0158, 0.0007963, 0.0003925,
        0.000005593, 0.0001868, 0.01509, 0, 0, 0.003071, 0.00003065, 0.000149, 0.001538,
      ],
      mfg_metal: [
        0.001897, 0.07313, 0.004659, 0.008899, 0.04919, 0.2971, 0.01241, 0.03449, 0.003048, 0.05135,
        0.003721, 0.04791, 0.005341, 0.0008133, 0.0008133, 0.001746, 0.01924, 0.0006065, 0.0003239,
        0.000004115, 0.00008911, 0.01032, 0, 0, 0.001119, 0.00006045, 0.0001033, 0.002198,
      ],
      mfg_elec_veh: [
        0.001037, 0.0003363, 0.005345, 0.02847, 0.0782, 0.2279, 0.158, 0.01619, 0.003359, 0.03988,
        0.01696, 0.02759, 0.004659, 0.001203, 0.001203, 0.004863, 0.02108, 0.001059, 0.0008512,
        0.00000906, 0.0005033, 0.02384, 0.0004362, 0.0004398, 0.002545, 0.00002379, 0.0002391,
        0.00261,
      ],
      utilities: [
        0.006092, 0.06074, 0.003262, 0.005986, 0.04658, 0.01179, 0.0064, 0.1619, 0.01678, 0.0182,
        0.005739, 0.02016, 0.00335, 0.001499, 0.001499, 0.00598, 0.02234, 0.001243, 0.0005917,
        0.000006767, 0.00008952, 0.01637, 0.0002474, 0.0006378, 0.002574, 0.00002194, 0.0001801,
        0.002233,
      ],
      construction: [
        0.008608, 0.007929, 0.003783, 0.02345, 0.1302, 0.1089, 0.01337, 0.005865, 0.1005, 0.03279,
        0.004813, 0.028, 0.003389, 0.001337, 0.001337, 0.00374, 0.02028, 0.001075, 0.0009552,
        0.000004339, 0.0003489, 0.0238, 0, 0.0003131, 0.001673, 0.00001979, 0.0001671, 0.002772,
      ],
      wholesale: [
        0.01844, 0.0003366, 0.009587, 0.01383, 0.02327, 0.008123, 0.00687, 0.006163, 0.003905,
        0.07334, 0.007505, 0.01739, 0.008305, 0.002013, 0.002013, 0.008101, 0.01902, 0.001199,
        0.001783, 0.000008204, 0.0002324, 0.02211, 0.0005619, 0.0005487, 0.003015, 0.00002844,
        0.0002764, 0.002759,
      ],
      retail: [
        0.01284, 0.0003505, 0.008142, 0.01389, 0.02333, 0.008886, 0.0121, 0.01646, 0.006961,
        0.02848, 0.01393, 0.01132, 0.005111, 0.001854, 0.001854, 0.008933, 0.02524, 0.001462,
        0.005255, 0.000009212, 0.0002473, 0.02558, 0.0009411, 0.0007743, 0.003515, 0.00004223,
        0.0003129, 0.003928,
      ],
      transport: [
        0.001408, 0.0003422, 0.004936, 0.006772, 0.1541, 0.004901, 0.01296, 0.01336, 0.007619,
        0.01432, 0.04909, 0.04658, 0.02469, 0.003221, 0.003221, 0.007883, 0.02288, 0.004243,
        0.001001, 0.000004401, 0.0004706, 0.03402, 0, 0.0008451, 0.005328, 0.00005306, 0.0002019,
        0.003823,
      ],
      logistics: [
        0.001305, 0.0004576, 0.0031, 0.01221, 0.04451, 0.007009, 0.008238, 0.02886, 0.02574,
        0.01433, 0.01793, 0.07796, 0.06713, 0.004351, 0.004351, 0.02166, 0.03645, 0.003081,
        0.003454, 0.00001194, 0.0001332, 0.05156, 0.0002681, 0.001728, 0.008376, 0.00007926,
        0.0005712, 0.008072,
      ],
      hotels: [
        0.1688, 0.0009852, 0.1744, 0.01932, 0.02487, 0.007046, 0.005822, 0.033, 0.006933, 0.03482,
        0.02823, 0.02495, 0.004338, 0.00441, 0.00441, 0.007995, 0.01733, 0.001458, 0.004854,
        0.00001107, 0.0002692, 0.0353, 0.000685, 0.0002108, 0.003105, 0.00004055, 0.001536,
        0.009198,
      ],
      food_service: [
        0.1688, 0.0009852, 0.1744, 0.01932, 0.02487, 0.007046, 0.005822, 0.033, 0.006933, 0.03482,
        0.02823, 0.02495, 0.004338, 0.00441, 0.00441, 0.007995, 0.01733, 0.001458, 0.004854,
        0.00001107, 0.0002692, 0.0353, 0.000685, 0.0002108, 0.003105, 0.00004055, 0.001536,
        0.009198,
      ],
      info_comms: [
        0.0004854, 0.00003879, 0.003127, 0.01564, 0.01085, 0.004771, 0.02116, 0.01099, 0.006899,
        0.03159, 0.00524, 0.004698, 0.004748, 0.00328, 0.00328, 0.1198, 0.02393, 0.001324, 0.002457,
        0.00001323, 0.0005094, 0.05047, 0.0005675, 0.002387, 0.006666, 0.00006364, 0.001286,
        0.007178,
      ],
      banking: [
        0.000417, 0, 0.0008752, 0.009704, 0.005925, 0.001307, 0.003349, 0.008657, 0.006573,
        0.003701, 0.003663, 0.004958, 0.005538, 0.004073, 0.004073, 0.03107, 0, 0.003615, 0.002265,
        0.00002266, 0.00006671, 0.03442, 0, 0.00253, 0.006704, 0.00007728, 0.0007685, 0.004594,
      ],
      insurance: [
        0.0004706, 0.00003094, 0.001239, 0.008515, 0.007362, 0.001376, 0.002413, 0.007185, 0.005735,
        0.01096, 0.002738, 0.003464, 0.004407, 0.001671, 0.001671, 0.01852, 0.06117, 0.04656,
        0.001523, 0.000009286, 0.0000435, 0.01964, 0, 0.002331, 0.02487, 0.0002188, 0.0003357,
        0.003274,
      ],
      real_estate: [
        0.0007103, 0, 0.0002524, 0.0009204, 0.00195, 0.0007065, 0.0004778, 0.007321, 0.02396,
        0.0008992, 0.0006055, 0.0004892, 0.0002398, 0.0008424, 0.0008424, 0.001647, 0.04422,
        0.0005045, 0.001023, 0.000002025, 0.00002727, 0.008774, 0, 0.0001005, 0.0005016,
        0.000005191, 0.00005928, 0.0004142,
      ],
      legal_account: [
        0.001457, 0.00009963, 0.001908, 0.008199, 0.009603, 0.002908, 0.003706, 0.00783, 0.003969,
        0.00897, 0.004154, 0.005618, 0.002897, 0.005713, 0.005713, 0.02349, 0.04298, 0.001669,
        0.002956, 0.0000493, 0.0005061, 0.04991, 0.001618, 0.003511, 0.006637, 0.00005941,
        0.0006623, 0.006235,
      ],
      prof_other: [
        0.005168, 0.0009396, 0.003242, 0.01452, 0.02503, 0.006429, 0.008205, 0.01069, 0.017,
        0.01847, 0.005874, 0.007468, 0.00333, 0.005281, 0.005281, 0.02764, 0.03448, 0.001573,
        0.002898, 0.00003315, 0.001335, 0.05253, 0.003217, 0.00363, 0.01031, 0.000109, 0.0008585,
        0.007156,
      ],
      admin_support: [
        0.02291, 0.000295, 0.006644, 0.01954, 0.03013, 0.005391, 0.006541, 0.01258, 0.007173,
        0.02174, 0.01081, 0.01158, 0.004412, 0.01522, 0.01522, 0.01676, 0.02434, 0.00148, 0.001955,
        0.00001686, 0.0003486, 0.1041, 0.001223, 0.002495, 0.008949, 0.00009057, 0.0009035,
        0.006084,
      ],
      public_admin: [
        0.007604, 0.0004518, 0.004048, 0.008246, 0.01828, 0.003327, 0.004913, 0.01461, 0.01571,
        0.003782, 0.001995, 0.005901, 0.002625, 0.002596, 0.002596, 0.01139, 0, 0, 0.001197,
        0.000004965, 0.00002783, 0.01832, 0.002812, 0, 0.00524, 0.000354, 0.0008753, 0.002447,
      ],
      education: [
        0.001271, 0.0003261, 0.00127, 0.01275, 0.008616, 0.003176, 0.00348, 0.02504, 0.009672,
        0.002653, 0.003121, 0.006105, 0.001313, 0.00383, 0.00383, 0.009275, 0.01324, 0.0008648,
        0.001995, 0.000003462, 0.00001926, 0.02228, 0, 0.009736, 0.00107, 0.00005639, 0.001145,
        0.003375,
      ],
      health: [
        0.003775, 0.0002269, 0.005739, 0.01738, 0.1528, 0.005342, 0.005999, 0.01168, 0.003969,
        0.009731, 0.006336, 0.005027, 0.0009841, 0.004658, 0.004658, 0.005055, 0.008116, 0.001173,
        0.001055, 0.000003235, 0.0001692, 0.01486, 0.0006827, 0.00114, 0.03558, 0.0007771,
        0.0002665, 0.006297,
      ],
      social_care: [
        0.01664, 0.001615, 0.01409, 0.01511, 0.04244, 0.003543, 0.003502, 0.02062, 0.007336,
        0.008015, 0.006122, 0.006982, 0.001722, 0.004488, 0.004488, 0.007309, 0.009411, 0.001059,
        0.001772, 0.000003414, 0.0001124, 0.01994, 0.001566, 0.001581, 0.07442, 0.006319, 0.001341,
        0.009052,
      ],
      arts_sport: [
        0.01672, 0.001316, 0.03612, 0.02214, 0.02263, 0.006773, 0.007436, 0.02802, 0.01263, 0.02807,
        0.01061, 0.01052, 0.003187, 0.004885, 0.004885, 0.02433, 0.02375, 0.001113, 0.003231,
        0.00000969, 0.0004401, 0.05727, 0.001929, 0.002003, 0.01261, 0.0001994, 0.03944, 0.01262,
      ],
      personal_household: [
        0.007536, 0.0006062, 0.005202, 0.01624, 0.02715, 0.00574, 0.006456, 0.0162, 0.006474,
        0.009581, 0.006782, 0.008435, 0.002759, 0.004782, 0.004782, 0.01236, 0.02114, 0.0008972,
        0.001993, 0.0000077, 0.0002876, 0.02201, 0.001297, 0.001926, 0.01286, 0.0003276, 0.003991,
        0.02116,
      ],
    }),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, IN: IN products of the seller bought by the buyer industry in IN over its output',
      2024,
      note.sectorInputs3,
    ),
    method.sutSplit,
  ),
  soldToHouseholds: joined(
    measured(
      list('share', {
        agri: 0.4901,
        mining: 0.00228,
        mfg_food: 0.6797,
        mfg_light: 0.257,
        mfg_process: 0.119,
        mfg_metal: 0.02651,
        mfg_elec_veh: 0.09657,
        utilities: 0.2693,
        construction: 0.001605,
        wholesale: 0.2017,
        retail: 0.335,
        transport: 0.3341,
        logistics: 0.1643,
        info_comms: 0.2209,
        banking: 0.4405,
        insurance: 0.6243,
        real_estate: 0.9527,
        admin_support: 0.006102,
        public_admin: 0.02278,
        education: 0.4445,
        health: 0.6558,
        social_care: 0.9147,
        arts_sport: 0.1866,
        personal_household: 0.4324,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: household final consumption (P3_S14) of IN products in IN over the output of the industries (all uses, all countries)',
        2024,
        {
          real_estate:
            'Only what households pay themselves. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
          rest: 'Only what households pay themselves',
        },
      ),
    ),
    modelled(
      list('share', {
        hotels: 0.4402,
        food_service: 0.4402,
        legal_account: 0.0475,
        prof_other: 0.02317,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: household final consumption (P3_S14) of IN products in IN over the output of the industries (all uses, all countries)',
        2024,
        note.sectorHouseholdShare4,
      ),
      method.sectorSharedCode,
    ),
  ),
  soldToTheState: joined(
    measured(
      list('share', {
        agri: 0.0008187,
        mining: 0.005398,
        mfg_food: 0.0000329,
        mfg_light: 0.0000382,
        mfg_process: 0.000005961,
        mfg_metal: 0.000006657,
        mfg_elec_veh: 0.000007002,
        utilities: 0.008497,
        construction: 0,
        wholesale: 0.0001088,
        retail: 0.00009893,
        transport: 0.00002311,
        logistics: 0.04624,
        info_comms: 0.003022,
        banking: 0,
        insurance: 0,
        real_estate: 0.0008987,
        admin_support: 0.01817,
        public_admin: 0.9696,
        education: 0.5194,
        health: 0.04201,
        social_care: 0.043,
        arts_sport: 0.4283,
        personal_household: 0.1564,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IN products in IN over the output of the industries',
        2024,
        note.sectorStateShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.03582,
        food_service: 0.03582,
        legal_account: 0.00001889,
        prof_other: 0.0001529,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of IN products in IN over the output of the industries',
        2024,
        note.sectorStateShare,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAsInvestment: joined(
    measured(
      list('share', {
        agri: 0.003518,
        mining: 0,
        mfg_food: 0.01359,
        mfg_light: 0.04893,
        mfg_process: 0.02703,
        mfg_metal: 0.1124,
        mfg_elec_veh: 0.3615,
        utilities: 0.000003247,
        construction: 0.8463,
        wholesale: 0.02002,
        retail: 0.04656,
        transport: 0.01659,
        logistics: 0.007324,
        info_comms: 0.0789,
        banking: 0,
        insurance: 0,
        real_estate: 0.009385,
        admin_support: 0.01145,
        public_admin: 0,
        education: 0,
        health: 0.01057,
        social_care: 0.002208,
        arts_sport: 0.0574,
        personal_household: 0.005405,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: gross fixed capital formation (P51G) of IN products in IN over the output of the industries',
        2024,
        {
          agri: 'Without changes in inventories, 0.5% of output here.',
          mfg_food: 'Without changes in inventories, 0.4% of output here.',
          mfg_light: 'Without changes in inventories, 1.7% of output here.',
          mfg_process: 'Without changes in inventories, 0.8% of output here.',
          mfg_metal: 'Without changes in inventories, 1.5% of output here.',
          mfg_elec_veh: 'Without changes in inventories, 8.4% of output here.',
          utilities: 'Without changes in inventories, 0.2% of output here.',
          wholesale: 'Without changes in inventories, 0.6% of output here.',
          retail: 'Without changes in inventories, 1.6% of output here.',
          transport: 'Without changes in inventories, 0.8% of output here.',
          logistics: 'Without changes in inventories, -0.4% of output here.',
          info_comms: 'Without changes in inventories, 0.3% of output here.',
          banking: 'Without changes in inventories, 0.1% of output here.',
          insurance: 'Without changes in inventories, 0.1% of output here.',
          admin_support: 'Without changes in inventories, 0.1% of output here.',
          rest: 'Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', { hotels: 0, food_service: 0, legal_account: 0.0008433, prof_other: 0.08287 }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, IN: gross fixed capital formation (P51G) of IN products in IN over the output of the industries',
        2024,
        {
          legal_account:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 1.3% of output here.',
          prof_other:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 1.0% of output here.',
          rest: 'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAbroad: joined(
    modelled(
      list('share', {
        agri: 0.014081,
        mining: 0.033189,
        mfg_food: 0.11529,
        mfg_light: 0.24686,
        mfg_process: 0.20998,
        mfg_metal: 0.11765,
        mfg_elec_veh: 0.15701,
        utilities: 0.0036714,
        construction: 0.00057156,
        transport: 0.11495,
        logistics: 0.18783,
        info_comms: 0.43704,
        real_estate: 0.01099,
        public_admin: 0.001107,
        education: 0.032228,
        arts_sport: 0.06159,
        personal_household: 0.01035,
      }),
      from.oecdTiva.at(
        {
          agri: 'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity A',
          mining:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity B',
          mfg_food:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity C10T12',
          mfg_light:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity C13T15+C16+C17_18+C31T33',
          mfg_process:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity C19+C20_21+C22+C23',
          mfg_metal:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity C24_25+C28',
          mfg_elec_veh:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity C26_27+C29_30',
          utilities:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity D_E',
          construction:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity F',
          transport:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity H49+H50+H51',
          logistics:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity H52+H53',
          info_comms:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity J',
          real_estate:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity L',
          public_admin:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity O',
          education:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity P',
          arts_sport:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity R',
          personal_household:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity S',
        },
        2024,
      ),
    ),
    modelled(
      list('share', {
        wholesale: 0.11059,
        retail: 0.11059,
        hotels: 0.096119,
        food_service: 0.096119,
        banking: 0.060067,
        insurance: 0.060067,
        legal_account: 0.2908,
        prof_other: 0.2908,
        admin_support: 0.2908,
        health: 0.0044846,
        social_care: 0.0044846,
      }),
      from.oecdTiva.at(
        {
          wholesale:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity G',
          retail:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity G',
          hotels:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity I',
          food_service:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity I',
          banking:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity K',
          insurance:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity K',
          health:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity Q',
          social_care:
            'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity Q',
          rest: 'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity M_N',
        },
        2024,
        note.sectorExportShare2,
      ),
      method.sectorSharedCode,
    ),
  ),
  groups: estimated(
    list('share', {
      agri: {
        executive: 0.000422,
        knowledge: 0.000351,
        office: 0.000379,
        services: 0.001648,
        care: 0.00088,
        farming: 0.99223,
        trades: 0.003773,
        factory: 0.000317,
      },
      mining: {
        executive: 0.046751,
        knowledge: 0.078716,
        office: 0.032688,
        services: 0.025034,
        care: 0.012656,
        factory: 0.346457,
        farming: 0.000783,
        trades: 0.456913,
      },
      mfg_food: {
        executive: 0.053254,
        knowledge: 0.027641,
        office: 0.01546,
        services: 0.062109,
        care: 0.032854,
        farming: 0.013703,
        factory: 0.592684,
        trades: 0.202294,
      },
      mfg_light: {
        executive: 0.030845,
        knowledge: 0.02023,
        office: 0.009906,
        services: 0.01189,
        care: 0.006186,
        farming: 0.00486,
        factory: 0.810983,
        trades: 0.1051,
      },
      mfg_process: {
        executive: 0.068717,
        knowledge: 0.113759,
        office: 0.026022,
        services: 0.022294,
        care: 0.011209,
        farming: 0.00353,
        factory: 0.30801,
        trades: 0.446458,
      },
      mfg_metal: {
        executive: 0.050238,
        knowledge: 0.070273,
        office: 0.013711,
        services: 0.01664,
        care: 0.008555,
        factory: 0.627562,
        farming: 0.000364,
        trades: 0.212656,
      },
      mfg_elec_veh: {
        executive: 0.084774,
        knowledge: 0.182573,
        office: 0.03887,
        services: 0.025461,
        care: 0.013141,
        factory: 0.362429,
        farming: 0.000501,
        trades: 0.29225,
      },
      utilities: {
        executive: 0.056235,
        knowledge: 0.139121,
        office: 0.084153,
        services: 0.049965,
        care: 0.026685,
        farming: 0.00137,
        trades: 0.64247,
      },
      construction: {
        executive: 0.018358,
        knowledge: 0.022114,
        office: 0.002437,
        services: 0.001948,
        care: 0.00104,
        farming: 0.003183,
        trades: 0.95092,
      },
      wholesale: {
        executive: 0.141265,
        knowledge: 0.109273,
        office: 0.048478,
        services: 0.638609,
        farming: 0.00617,
        trades: 0.049957,
        factory: 0.006248,
      },
      retail: {
        executive: 0.050928,
        knowledge: 0.020111,
        office: 0.010147,
        services: 0.832808,
        farming: 0.002651,
        trades: 0.058536,
        factory: 0.02482,
      },
      transport: {
        executive: 0.020129,
        knowledge: 0.010531,
        office: 0.011578,
        services: 0.018642,
        care: 0.009956,
        farming: 0.001238,
        trades: 0.927925,
      },
      logistics: {
        executive: 0.094525,
        knowledge: 0.081636,
        office: 0.197474,
        services: 0.084967,
        care: 0.045378,
        trades: 0.49602,
      },
      hotels: {
        executive: 0.22188,
        knowledge: 0.035688,
        office: 0.082196,
        services: 0.615727,
        farming: 0.003002,
        trades: 0.029038,
        factory: 0.01247,
      },
      food_service: {
        executive: 0.08043,
        knowledge: 0.005851,
        office: 0.008588,
        services: 0.809137,
        farming: 0.002116,
        trades: 0.072223,
        factory: 0.021656,
      },
      info_comms: {
        executive: 0.09597,
        knowledge: 0.708747,
        office: 0.120214,
        services: 0.01751,
        care: 0.009335,
        trades: 0.037987,
        factory: 0.010218,
        farming: 0.000019,
      },
      banking: {
        executive: 0.21355,
        knowledge: 0.335494,
        office: 0.359469,
        services: 0.041204,
        care: 0.021968,
        trades: 0.028004,
        factory: 0.000268,
        farming: 0.000042,
      },
      insurance: {
        executive: 0.161346,
        knowledge: 0.662598,
        office: 0.130582,
        services: 0.025755,
        care: 0.013745,
        farming: 0.00001,
        trades: 0.005964,
      },
      real_estate: {
        executive: 0.140169,
        knowledge: 0.735641,
        office: 0.038156,
        services: 0.046737,
        care: 0.024947,
        factory: 0.000169,
        trades: 0.014165,
        farming: 0.000016,
      },
      legal_account: {
        executive: 0.026675,
        knowledge: 0.78321,
        office: 0.176156,
        services: 0.003001,
        care: 0.001593,
        factory: 0.000097,
        trades: 0.009258,
        farming: 0.000011,
      },
      prof_other: {
        executive: 0.140933,
        knowledge: 0.658809,
        office: 0.058936,
        services: 0.017104,
        care: 0.009106,
        trades: 0.095939,
        factory: 0.019142,
        farming: 0.000032,
      },
      admin_support: {
        executive: 0.112473,
        knowledge: 0.119096,
        office: 0.171652,
        services: 0.49895,
        farming: 0.014779,
        trades: 0.068082,
        factory: 0.014967,
      },
      public_admin: {
        executive: 0.053465,
        care: 0.468701,
        knowledge: 0.027956,
        office: 0.258701,
        farming: 0.008872,
        trades: 0.176643,
        factory: 0.005255,
        services: 0.000406,
      },
      education: {
        executive: 0.019526,
        care: 0.833635,
        knowledge: 0.016285,
        office: 0.052381,
        farming: 0.002827,
        trades: 0.07364,
        factory: 0.001573,
        services: 0.000134,
      },
      health: {
        executive: 0.014121,
        care: 0.723952,
        knowledge: 0.071945,
        office: 0.08197,
        farming: 0.001115,
        trades: 0.104456,
        factory: 0.002194,
        services: 0.000247,
      },
      social_care: {
        executive: 0.019396,
        care: 0.800888,
        knowledge: 0.105455,
        office: 0.023366,
        factory: 0.000185,
        trades: 0.050502,
        services: 0.000132,
        farming: 0.000077,
      },
      arts_sport: {
        executive: 0.03062,
        knowledge: 0.479637,
        office: 0.035691,
        services: 0.197216,
        farming: 0.006057,
        trades: 0.175783,
        factory: 0.074996,
      },
      personal_household: {
        executive: 0.011166,
        knowledge: 0.121776,
        office: 0.006131,
        services: 0.666514,
        farming: 0.006125,
        trades: 0.144848,
        factory: 0.04344,
      },
    }),
    method.groupBySector,
    from.workSurveys.at(
      'EMP_TEMP_SEX_OCU_EC2_NB_A (survey BA:14121, 2025): ISCO major group x ISIC division',
      2025,
      note.groupBySector,
    ),
  ),
  buildsFor: estimated(
    list('share', { homes_new: 0.161, homes_renovation: 0.119, business: 0.508, state: 0.213 }),
    method.constructionShareFill,
    from.eurostatNamaA64P5.at(
      'Median of the 4 measured countries of upper-middle income, scaled so that the four add up to 1 (they added up to 0.983)',
      2023,
      note.constructionShareByBuyer2,
    ),
  ),
  capital: estimated(
    list('ratio', {
      agri: 3.6387,
      mining: 3.9722,
      mfg_food: 1.9083,
      mfg_light: 1.9083,
      mfg_process: 1.9083,
      mfg_metal: 1.9083,
      mfg_elec_veh: 1.9083,
      utilities: 5.9051,
      construction: 0.9526,
      wholesale: 0.9961,
      retail: 0.9961,
      transport: 3.8993,
      logistics: 3.8993,
      hotels: 1.3136,
      food_service: 1.3136,
      info_comms: 1.5089,
      banking: 0.8191,
      insurance: 0.8191,
      real_estate: 1.2931,
      legal_account: 0.9402,
      prof_other: 0.9402,
      admin_support: 1.2988,
      public_admin: 5.9259,
      education: 1.5478,
      health: 1.0873,
      social_care: 1.0873,
      arts_sport: 2.6843,
      personal_household: 1.0132,
    }),
    method.capitalFill,
    from.eurostatNfaIndustry.at(
      {
        agri: 'Median of 35 measured countries in Europe and the OECD for this kind (3.6387); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        mining:
          'Median of 34 measured countries in Europe and the OECD for this kind (3.9722); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        utilities:
          'Median of 30 measured countries in Europe and the OECD for this kind (5.9051); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        construction:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.9526); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        wholesale:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        retail:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        transport:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        logistics:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        hotels:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        food_service:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        info_comms:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5089); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        banking:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        insurance:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        real_estate:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.2931); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        legal_account:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        prof_other:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        admin_support:
          'Median of 33 measured countries in Europe and the OECD for this kind (1.2988); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        public_admin:
          'Median of 35 measured countries in Europe and the OECD for this kind (5.9259); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        education:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5478); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        health:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        social_care:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        arts_sport:
          'Median of 34 measured countries in Europe and the OECD for this kind (2.6843); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        personal_household:
          'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
        rest: 'Median of 35 measured countries in Europe and the OECD for this kind (1.9083); not scaled by the Penn World Table (3.8305): across the measured countries its capital per GDP does not follow what is measured here',
      },
      2023,
      note.capitalPerValueAdded,
    ),
  ),
  householdsBuy: joined(
    measured(
      list('share', {
        agri: 0.202,
        mining: 0.0004521,
        mfg_food: 0.1302,
        mfg_light: 0.06118,
        mfg_process: 0.05423,
        mfg_metal: 0.008718,
        mfg_elec_veh: 0.02277,
        utilities: 0.02659,
        construction: 0.0006504,
        wholesale: 0.03425,
        retail: 0.02879,
        transport: 0.05393,
        logistics: 0.005631,
        info_comms: 0.05402,
        banking: 0.05421,
        insurance: 0.01177,
        real_estate: 0.1344,
        admin_support: 0.0009162,
        public_admin: 0.003403,
        education: 0.04336,
        health: 0.02999,
        social_care: 0.006951,
        arts_sport: 0.002142,
        personal_household: 0.01194,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdBuys,
    ),
    modelled(
      list('share', {
        hotels: 0.00159,
        food_service: 0.01367,
        legal_account: 0.0003813,
        prof_other: 0.001831,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries I',
        },
        2024,
        note.householdBuysShare,
      ),
      method.householdBuys,
    ),
  ),
  householdsBuyAbroad: joined(
    measured(
      list('share', {
        agri: 0.0271,
        mining: 0.7084,
        mfg_food: 0.08309,
        mfg_light: 0.09113,
        mfg_process: 0.1618,
        mfg_metal: 0.125,
        mfg_elec_veh: 0.1965,
        utilities: 0.002268,
        construction: 0.04296,
        wholesale: 0.0802,
        retail: 0.07717,
        transport: 0.07288,
        logistics: 0.1468,
        info_comms: 0.1339,
        banking: 0.03795,
        insurance: 0.09679,
        real_estate: 0.0003189,
        admin_support: 0.4288,
        public_admin: 0.05728,
        education: 0.05943,
        health: 0.03748,
        social_care: 0.00779,
        arts_sport: 0.327,
        personal_household: 0.04243,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdImport,
    ),
    modelled(
      list('share', {
        hotels: 0.009931,
        food_service: 0.009931,
        legal_account: 0.2809,
        prof_other: 0.817,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest IN, P3_S14, industries I',
        },
        2024,
        note.householdImportShare,
      ),
      method.householdImport,
    ),
  ),
};
