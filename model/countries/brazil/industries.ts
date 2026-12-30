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
        agri: 0.065588,
        mining: 0.047144,
        mfg_food: 0.020701,
        mfg_light: 0.018493,
        mfg_process: 0.03661,
        mfg_metal: 0.030327,
        mfg_elec_veh: 0.012913,
        utilities: 0.02452,
        construction: 0.030527,
        hotels: 0.0018214,
        food_service: 0.013394,
        info_comms: 0.029353,
        real_estate: 0.077614,
        admin_support: 0.033259,
        public_admin: 0.079886,
        education: 0.04894,
        arts_sport: 0.00254,
        personal_household: 0.016382,
      }),
      from.oecdSupplyUse.at(
        'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C17 C13 C16 C20 C33 C11 C23 C27 C25 C19 C12 C29 C22 C18 C15 C21 C26 C24 C30 C10 C28 C14 C31_32 D E F G H I55 I56 J61 J58 J59_60 J62_63 K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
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
        wholesale: 0.03042,
        retail: 0.076735,
        transport: 0.025634,
        logistics: 0.008103,
        banking: 0.043151,
        insurance: 0.0064539,
        legal_account: 0.016157,
        prof_other: 0.017023,
        health: 0.035683,
        social_care: 0.0065834,
      }),
      method.sectorSplit,
      from.oecdSupplyUse.at(
        'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A B C17 C13 C16 C20 C33 C11 C23 C27 C25 C19 C12 C29 C22 C18 C15 C21 C26 C24 C30 C10 C28 C14 C31_32 D E F G H I55 I56 J61 J58 J59_60 J62_63 K L M N O P Q R S T, over GDP from DF_TABLE1_OUTPUT',
        2021,
        note.sectorValueAdded3,
      ),
    ),
  ),
  paysEmployees: joined(
    measured(
      list('ratio', {
        agri: 0.1116,
        mining: 0.08292,
        mfg_food: 0.5479,
        mfg_light: 0.556,
        mfg_process: 0.3658,
        mfg_metal: 0.3788,
        mfg_elec_veh: 0.6933,
        utilities: 0.2049,
        construction: 0.4731,
        wholesale: 0.4898,
        transport: 0.5457,
        hotels: 0.6694,
        food_service: 0.4761,
        info_comms: 0.4665,
        real_estate: 0.01379,
        admin_support: 0.6436,
        public_admin: 0.8389,
        education: 0.931,
        arts_sport: 0.5904,
        personal_household: 0.7154,
      }),
      from.oecdSupplyUse.at(
        {
          agri: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities A, 2021',
          mining:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities B, 2021',
          mfg_food:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C10 C11 C12, 2021',
          mfg_light:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C13 C14 C15 C16 C17 C18 C31_32, 2021',
          mfg_process:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C19 C20 C21 C22 C23, 2021',
          mfg_metal:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C24 C25 C28 C33, 2021',
          mfg_elec_veh:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C26 C27 C29 C30, 2021',
          utilities:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities D E, 2021',
          construction:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities F, 2021',
          wholesale:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G46, 2021',
          transport:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H49 H50 H51, 2021',
          hotels:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I55, 2021',
          food_service:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I56, 2021',
          info_comms:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities J58 J59_60 J61 J62_63, 2021',
          real_estate:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities L, 2021',
          admin_support:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities N, 2021',
          public_admin:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities O, 2021',
          education:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities P, 2021',
          arts_sport:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities R, 2021',
          personal_household:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities S T, 2021',
        },
        2021,
      ),
    ),
    estimated(
      list('ratio', {
        retail: 0.4885,
        logistics: 0.5207,
        banking: 0.45,
        insurance: 0.45,
        legal_account: 0.4107,
        prof_other: 0.424,
        health: 0.7142,
        social_care: 0.7142,
      }),
      method.kindPayGroup,
      from.oecdSupplyUse.at(
        {
          retail:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G, 2021',
          logistics:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H, 2021',
          legal_account:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M69_70, 2021',
          prof_other:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M, 2021',
          health:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q, 2021',
          social_care:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q, 2021',
          rest: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K, 2021',
        },
        2021,
        {
          retail: 'Published only for a wider group: G',
          logistics: 'Published only for a wider group: H',
          legal_account: 'Published only for a wider group: M69_70',
          prof_other: 'Published only for a wider group: M',
          health: 'Published only for a wider group: Q',
          social_care: 'Published only for a wider group: Q',
          rest: 'Published only for a wider group: K',
        },
      ),
    ),
  ),
  workForThemselves: measured(
    list('share', {
      agri: 0.5401,
      mining: 0.04802,
      mfg_food: 0.1521,
      mfg_light: 0.3579,
      mfg_process: 0.07653,
      mfg_metal: 0.2089,
      mfg_elec_veh: 0.01775,
      utilities: 0.03534,
      construction: 0.529,
      wholesale: 0.3832,
      retail: 0.3189,
      transport: 0.5148,
      logistics: 0.4164,
      hotels: 0.06901,
      food_service: 0.4533,
      info_comms: 0.2067,
      banking: 0.1301,
      insurance: 0.06806,
      real_estate: 0.4875,
      legal_account: 0.4344,
      prof_other: 0.5026,
      admin_support: 0.1379,
      public_admin: 0,
      education: 0.05551,
      health: 0.1778,
      social_care: 0.06981,
      arts_sport: 0.4531,
      personal_household: 0.3139,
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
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
      agri: 0.075475,
      mining: 0.00584,
      mfg_food: 0.021969,
      mfg_light: 0.043503,
      mfg_process: 0.018436,
      mfg_metal: 0.02119,
      mfg_elec_veh: 0.011176,
      utilities: 0.007529,
      construction: 0.072848,
      wholesale: 0.053997,
      retail: 0.136208,
      transport: 0.04427,
      logistics: 0.013994,
      hotels: 0.004337,
      food_service: 0.048974,
      info_comms: 0.017434,
      banking: 0.014014,
      insurance: 0.002096,
      real_estate: 0.007575,
      legal_account: 0.020551,
      prof_other: 0.021652,
      admin_support: 0.042084,
      public_admin: 0.05153,
      education: 0.065252,
      health: 0.05805,
      social_care: 0.01071,
      arts_sport: 0.011801,
      personal_household: 0.097505,
    }),
    method.sectorSplitOwn,
    from.workSurveys.at(
      'EMP_TEMP_SEX_EC2_NB_A (survey BX:6355, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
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
        0.04017, 0.001476, 0.04088, 0.004416, 0.1794, 0.004923, 0.0006163, 0.02066, 0.0003986,
        0.0187, 0.02795, 0.01396, 0.001758, 0.000006904, 0.000006904, 0.0002001, 0.01111, 0.002437,
        0.00002685, 0.00005692, 0.002001, 0.0004671, 0.0006429, 0.00001495, 2.264e-8, 4.529e-9,
        0.00001316, 0.0001742,
      ],
      mining: [
        0.0001432, 0.06475, 0.002211, 0.001948, 0.04731, 0.04466, 0.002639, 0.007732, 0.007255,
        0.008528, 0.01283, 0.0373, 0.01617, 0.0004928, 0.0004928, 0.002491, 0.01413, 0.00245,
        0.0008583, 0.01826, 0.02577, 0.02069, 0.001728, 0.0005491, 0.000006905, 0.000001183,
        0.00001927, 0.001258,
      ],
      mfg_food: [
        0.322, 0.001626, 0.1483, 0.01369, 0.05256, 0.02219, 0.001115, 0.009376, 0.00004394, 0.03916,
        0.03692, 0.05268, 0.0137, 0.0002952, 0.0002952, 0.005001, 0.01759, 0.001308, 0.001505,
        0.01059, 0.02923, 0.007248, 0.002389, 0.000132, 0.000009258, 0.000001585, 0.0001753,
        0.0005045,
      ],
      mfg_light: [
        0.0323, 0.001966, 0.01717, 0.1853, 0.08248, 0.03558, 0.002741, 0.02012, 0.0002123, 0.04385,
        0.04953, 0.03524, 0.007466, 0.0002529, 0.0002529, 0.006219, 0.0178, 0.002652, 0.002901,
        0.005599, 0.0165, 0.008915, 0.001473, 0.0002465, 0.00001004, 0.000001712, 0.00009074,
        0.0009841,
      ],
      mfg_process: [
        0.02501, 0.1273, 0.0186, 0.008401, 0.2851, 0.01327, 0.000993, 0.01373, 0.0001242, 0.02004,
        0.02215, 0.02383, 0.004455, 0.0003062, 0.0003062, 0.002736, 0.01259, 0.001373, 0.00121,
        0.009246, 0.01719, 0.006217, 0.001538, 0.0001595, 0.00001148, 0.000001968, 0.00005063,
        0.0004241,
      ],
      mfg_metal: [
        0.00143, 0.0519, 0.002677, 0.006588, 0.03691, 0.2333, 0.01491, 0.02857, 0.002868, 0.05146,
        0.02954, 0.03066, 0.007975, 0.0005182, 0.0005182, 0.003167, 0.01479, 0.001172, 0.001255,
        0.005186, 0.01264, 0.01091, 0.002064, 0.0008186, 0.00001298, 0.000002228, 0.00003305,
        0.0007126,
      ],
      mfg_elec_veh: [
        0.00004333, 0.00109, 0.002368, 0.01148, 0.05838, 0.1187, 0.1568, 0.006698, 0.0007397,
        0.03344, 0.05078, 0.02374, 0.01326, 0.0005592, 0.0005592, 0.009802, 0.01448, 0.001582,
        0.001129, 0.009485, 0.03117, 0.01057, 0.002128, 0.0004556, 0.00003048, 0.000005219,
        0.0001708, 0.001177,
      ],
      utilities: [
        0.0002762, 0.02303, 0.0007598, 0.004021, 0.04198, 0.02069, 0.01996, 0.2594, 0.009858,
        0.01034, 0.008261, 0.01373, 0.001698, 0.0004817, 0.0004817, 0.006868, 0.01835, 0.002363,
        0.003508, 0.003074, 0.02314, 0.01538, 0.001923, 0.0004516, 0.00001033, 0.000001771,
        0.0001185, 0.001303,
      ],
      construction: [
        0.001887, 0.02245, 0.002435, 0.01369, 0.1532, 0.09504, 0.01731, 0.001075, 0.07569, 0.04027,
        0.02029, 0.009765, 0.0009638, 0.0004731, 0.0004731, 0.002232, 0.01367, 0.001631, 0.001517,
        0.003378, 0.01172, 0.006882, 0.0007239, 0.00002903, 0.000001811, 3.091e-7, 0.00004051,
        0.0001829,
      ],
      wholesale: [
        0.01709, 0.0003421, 0.005056, 0.01321, 0.03129, 0.007658, 0.002473, 0.01208, 0.0007759,
        0.05169, 0.005166, 0.04254, 0.0204, 0.001127, 0.001127, 0.0168, 0.02118, 0.002949, 0.01768,
        0.01121, 0.03062, 0.03498, 0.002618, 0.0008662, 0.00001602, 0.000002744, 0.0002075,
        0.002081,
      ],
      retail: [
        0.009231, 0.0002897, 0.005997, 0.01325, 0.0337, 0.01058, 0.02106, 0.02655, 0.001173,
        0.01757, 0.005304, 0.03359, 0.01031, 0.0009318, 0.0009318, 0.01442, 0.02585, 0.003446,
        0.04371, 0.01425, 0.03642, 0.03658, 0.00288, 0.000822, 0.0000246, 0.000004216, 0.0002506,
        0.002067,
      ],
      transport: [
        0.00002404, 0.001295, 0.001118, 0.002536, 0.2487, 0.008967, 0.03041, 0.004189, 0.0007872,
        0.01948, 0.03631, 0.08861, 0.03241, 0.0008276, 0.0008276, 0.005904, 0.01935, 0.007967,
        0.00273, 0.003283, 0.006512, 0.02149, 0.001603, 0.002842, 0.000001433, 2.495e-7, 0.0000291,
        0.0008232,
      ],
      logistics: [
        0.0001416, 0.0008828, 0.0005695, 0.006264, 0.02384, 0.02507, 0.002067, 0.01551, 0.01017,
        0.007783, 0.00704, 0.04303, 0.04168, 0.0006058, 0.0006058, 0.01803, 0.02468, 0.004636,
        0.01975, 0.007813, 0.05386, 0.05827, 0.003662, 0.002494, 0.00001067, 0.000001828, 0.0001232,
        0.006674,
      ],
      hotels: [
        0.02886, 0.0002367, 0.2431, 0.008966, 0.01626, 0.004728, 0.0005916, 0.01578, 0.002166,
        0.02299, 0.04591, 0.01682, 0.001054, 0.0004145, 0.0004145, 0.003491, 0.01238, 0.002121,
        0.01847, 0.002216, 0.006432, 0.01342, 0.001021, 0.00003289, 0.000009648, 0.000001644,
        0.0001126, 0.0009025,
      ],
      food_service: [
        0.02886, 0.0002367, 0.2431, 0.008966, 0.01626, 0.004728, 0.0005916, 0.01578, 0.002166,
        0.02299, 0.04591, 0.01682, 0.001054, 0.0004145, 0.0004145, 0.003491, 0.01238, 0.002121,
        0.01847, 0.002216, 0.006432, 0.01342, 0.001021, 0.00003289, 0.000009648, 0.000001644,
        0.0001126, 0.0009025,
      ],
      info_comms: [
        0.0001552, 0.0008219, 0.0005223, 0.009601, 0.003012, 0.006171, 0.009148, 0.007573, 0.0122,
        0.02516, 0.005882, 0.007112, 0.0021, 0.001395, 0.001395, 0.1121, 0.02728, 0.003402, 0.01181,
        0.01222, 0.0359, 0.07649, 0.002855, 0.0003253, 0.00001939, 0.00000331, 0.00594, 0.0101,
      ],
      banking: [
        0.00006682, 0.0002027, 0.0008914, 0.006439, 0.00204, 0.0008503, 0.0007315, 0.005279,
        0.002859, 0.00353, 0.003268, 0.006492, 0.008639, 0.002985, 0.002985, 0.05405, 0.1467,
        0.004853, 0.01051, 0.01547, 0.04096, 0.05584, 0.002779, 0.003874, 0.000005945, 0.000001017,
        0.0002755, 0.003419,
      ],
      insurance: [
        0.00001192, 0.00004323, 0.0001842, 0.001328, 0.0005382, 0.0001554, 0.0001222, 0.00111,
        0.0006029, 0.002164, 0.000603, 0.001125, 0.001663, 0.0002988, 0.0002988, 0.007285, 0.03502,
        0.01344, 0.001668, 0.001572, 0.006205, 0.007589, 0.0004404, 0.0008709, 9.208e-7, 1.493e-7,
        0.00004977, 0.0007116,
      ],
      real_estate: [
        0.00002671, 0.0009991, 0.0002643, 0.001507, 0.006893, 0.0008227, 0.0007923, 0.001194,
        0.002024, 0.001679, 0.001165, 0.0004397, 0.0002731, 0.00005897, 0.00005897, 0.001219,
        0.03207, 0.002664, 0.002144, 0.001578, 0.002994, 0.002028, 0.0002294, 0.000003343,
        0.00000112, 1.917e-7, 0.00001646, 0.0001325,
      ],
      legal_account: [
        0.00004945, 0.0001037, 0.0005259, 0.008142, 0.007537, 0.004285, 0.003665, 0.007401,
        0.001151, 0.01003, 0.002695, 0.006909, 0.00254, 0.002788, 0.002788, 0.0236, 0.01907,
        0.001667, 0.01989, 0.03596, 0.059, 0.02379, 0.003391, 0.01388, 0.00001039, 0.000001781,
        0.0002667, 0.001694,
      ],
      prof_other: [
        0.0001277, 0.0005985, 0.001023, 0.01883, 0.008438, 0.003564, 0.004936, 0.005115, 0.002706,
        0.02455, 0.007793, 0.01008, 0.003013, 0.001878, 0.001878, 0.1535, 0.01636, 0.001683,
        0.01413, 0.02237, 0.05251, 0.01824, 0.003637, 0.009538, 0.00006902, 0.00001181, 0.0004855,
        0.002562,
      ],
      admin_support: [
        0.0007112, 0.0006092, 0.001439, 0.01146, 0.0218, 0.0145, 0.005597, 0.03805, 0.008279,
        0.0179, 0.006014, 0.005756, 0.003067, 0.002018, 0.002018, 0.01024, 0.022, 0.003107, 0.01093,
        0.009647, 0.01947, 0.02869, 0.00264, 0.006023, 0.000008984, 0.000001546, 0.0001627,
        0.003029,
      ],
      public_admin: [
        0.001582, 0.0009862, 0.004992, 0.003439, 0.005469, 0.003115, 0.002458, 0.01493, 0.01276,
        0.002983, 0.004471, 0.00586, 0.003939, 0.005773, 0.005773, 0.02026, 0.06581, 0.006224,
        0.003863, 0.002428, 0.01221, 0.04362, 0.001606, 0.0006537, 0.00006516, 0.00002227,
        0.0006758, 0.0005891,
      ],
      education: [
        0.002061, 0.0002906, 0.0108, 0.006622, 0.005939, 0.0009531, 0.002036, 0.01135, 0.003104,
        0.005192, 0.008366, 0.01128, 0.00158, 0.002288, 0.002288, 0.01411, 0.006164, 0.0009583,
        0.01013, 0.002476, 0.01439, 0.04801, 0.001322, 0.001342, 0.00002099, 9.352e-7, 0.0002553,
        0.001061,
      ],
      health: [
        0.002119, 0.000578, 0.01334, 0.02666, 0.03856, 0.006653, 0.001218, 0.01894, 0.008152,
        0.02838, 0.03091, 0.007603, 0.001873, 0.009593, 0.009593, 0.01254, 0.01154, 0.003745,
        0.005866, 0.003603, 0.01126, 0.04831, 0.002067, 0.001776, 0.05834, 0.009988, 0.0001439,
        0.009296,
      ],
      social_care: [
        0.001491, 0.0001601, 0.006908, 0.002193, 0.002907, 0.0008976, 0.000254, 0.003792, 0.002223,
        0.004486, 0.004442, 0.001498, 0.0004951, 0.001363, 0.001363, 0.002059, 0.001966, 0.0005059,
        0.001462, 0.0005599, 0.002053, 0.009319, 0.0003813, 0.0003713, 0.02187, 0.01741, 0.0002146,
        0.001969,
      ],
      arts_sport: [
        0.0001627, 0.0002706, 0.002885, 0.01288, 0.01097, 0.01467, 0.002381, 0.02557, 0.003041,
        0.01383, 0.005384, 0.008153, 0.001554, 0.001433, 0.001433, 0.01119, 0.02111, 0.002467,
        0.09476, 0.01397, 0.05876, 0.03878, 0.004246, 0.00009476, 0.00004945, 0.000008483, 0.01991,
        0.0003536,
      ],
      personal_household: [
        0.001921, 0.0001454, 0.00747, 0.0147, 0.01661, 0.003835, 0.006456, 0.02538, 0.001641,
        0.01197, 0.008677, 0.03628, 0.007699, 0.02584, 0.02584, 0.01593, 0.01314, 0.001333, 0.01415,
        0.00846, 0.01774, 0.03252, 0.00262, 0.002279, 0.000007378, 0.000001275, 0.005469, 0.002045,
      ],
    }),
    from.figaro.at(
      'FIGARO naio_10_fcp_ii4, 2024, BR: BR products of the seller bought by the buyer industry in BR over its output',
      2024,
      note.sectorInputs3,
    ),
    method.sutSplit,
  ),
  soldToHouseholds: joined(
    measured(
      list('share', {
        agri: 0.1762,
        mining: 0.002104,
        mfg_food: 0.4942,
        mfg_light: 0.3761,
        mfg_process: 0.1937,
        mfg_metal: 0.04325,
        mfg_elec_veh: 0.278,
        utilities: 0.3169,
        construction: 0.004018,
        wholesale: 0.2873,
        retail: 0.5985,
        transport: 0.2416,
        logistics: 0.2031,
        info_comms: 0.2191,
        banking: 0.3958,
        insurance: 0.6605,
        real_estate: 0.8192,
        admin_support: 0.0539,
        public_admin: 0.01241,
        education: 0.262,
        health: 0.4195,
        social_care: 0.3784,
        arts_sport: 0.4965,
        personal_household: 0.6249,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: household final consumption (P3_S14) of BR products in BR over the output of the industries (all uses, all countries)',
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
        hotels: 0.7563,
        food_service: 0.7563,
        legal_account: 0.06604,
        prof_other: 0.03552,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: household final consumption (P3_S14) of BR products in BR over the output of the industries (all uses, all countries)',
        2024,
        note.sectorHouseholdShare4,
      ),
      method.sectorSharedCode,
    ),
  ),
  soldToTheState: joined(
    measured(
      list('share', {
        agri: 0.00007449,
        mining: 1.653e-7,
        mfg_food: 0.0003569,
        mfg_light: 0.0001039,
        mfg_process: 0.003222,
        mfg_metal: 0.00001085,
        mfg_elec_veh: 0.00002046,
        utilities: 0.00000167,
        construction: 0,
        wholesale: 0.003304,
        retail: 0.003039,
        transport: 0.0001428,
        logistics: 0.000001235,
        info_comms: 0.00002235,
        banking: 0.004502,
        insurance: 0.0007581,
        real_estate: 0,
        admin_support: 0.12,
        public_admin: 0.9439,
        education: 0.676,
        health: 0.5146,
        social_care: 0.5421,
        arts_sport: 0.2617,
        personal_household: 0.2586,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BR products in BR over the output of the industries',
        2024,
        note.sectorStateShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0,
        food_service: 0,
        legal_account: 8.405e-7,
        prof_other: 0.00000196,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of BR products in BR over the output of the industries',
        2024,
        note.sectorStateShare,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAsInvestment: joined(
    measured(
      list('share', {
        agri: 0.03076,
        mining: 0.08556,
        mfg_food: 0.001781,
        mfg_light: 0.02722,
        mfg_process: 0.003927,
        mfg_metal: 0.155,
        mfg_elec_veh: 0.2474,
        utilities: 0.0007511,
        construction: 0.8343,
        wholesale: 0.06235,
        retail: 0.04646,
        transport: 0.009846,
        logistics: 0.0001739,
        info_comms: 0.2292,
        banking: 0.0009333,
        insurance: 0.0009333,
        real_estate: 0.000001108,
        admin_support: 0.001758,
        public_admin: 0.01017,
        education: 0.02466,
        health: 0.002712,
        social_care: 0.002716,
        arts_sport: 0.00009042,
        personal_household: 0.0004322,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: gross fixed capital formation (P51G) of BR products in BR over the output of the industries',
        2024,
        {
          agri: 'Without changes in inventories, -0.3% of output here.',
          mining: 'Without changes in inventories, 2.9% of output here.',
          mfg_food: 'Without changes in inventories, -0.2% of output here.',
          mfg_light: 'Without changes in inventories, -1.0% of output here.',
          mfg_process: 'Without changes in inventories, -0.2% of output here.',
          mfg_metal: 'Without changes in inventories, -0.2% of output here.',
          mfg_elec_veh: 'Without changes in inventories, -0.2% of output here.',
          utilities: 'Without changes in inventories, 0.2% of output here.',
          construction: 'Without changes in inventories, -0.0% of output here.',
          retail: 'Without changes in inventories, -0.0% of output here.',
          transport: 'Without changes in inventories, -0.0% of output here.',
          logistics: 'Without changes in inventories, -0.0% of output here.',
          admin_support: 'Without changes in inventories, -0.0% of output here.',
          rest: 'Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', { hotels: 0, food_service: 0, legal_account: 0.00001566, prof_other: 0.0229 }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, BR: gross fixed capital formation (P51G) of BR products in BR over the output of the industries',
        2024,
        {
          prof_other:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, -0.0% of output here.',
          rest: 'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAbroad: joined(
    modelled(
      list('share', {
        agri: 0.23462,
        mining: 0.45532,
        mfg_food: 0.18665,
        mfg_light: 0.1186,
        mfg_process: 0.061359,
        mfg_metal: 0.12866,
        mfg_elec_veh: 0.12113,
        utilities: 0.00064114,
        construction: 0.00017436,
        transport: 0.076209,
        logistics: 0.12692,
        info_comms: 0.040686,
        real_estate: 0.00645,
        public_admin: 0.0047144,
        education: 0.0027357,
        arts_sport: 0.019538,
        personal_household: 0.0020368,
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
        wholesale: 0.096365,
        retail: 0.096365,
        hotels: 0.02576,
        food_service: 0.02576,
        banking: 0.018247,
        insurance: 0.018247,
        legal_account: 0.084317,
        prof_other: 0.084317,
        admin_support: 0.084317,
        health: 0.00072057,
        social_care: 0.00072057,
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
        executive: 0.009882,
        knowledge: 0.009934,
        office: 0.008807,
        care: 0.009853,
        farming: 0.874576,
        trades: 0.0764,
        factory: 0.010548,
      },
      mining: {
        executive: 0.042154,
        knowledge: 0.334944,
        office: 0.073899,
        care: 0.033641,
        farming: 0.000783,
        factory: 0.37755,
        trades: 0.137028,
      },
      mfg_food: {
        executive: 0.038553,
        knowledge: 0.107232,
        office: 0.082976,
        care: 0.072822,
        farming: 0.001191,
        factory: 0.505672,
        trades: 0.191554,
      },
      mfg_light: {
        executive: 0.037959,
        knowledge: 0.07714,
        office: 0.059335,
        care: 0.034031,
        farming: 0.000761,
        factory: 0.706145,
        trades: 0.084629,
      },
      mfg_process: {
        executive: 0.065035,
        knowledge: 0.217393,
        office: 0.105938,
        care: 0.0643,
        farming: 0.001144,
        factory: 0.414716,
        trades: 0.131475,
      },
      mfg_metal: {
        executive: 0.048652,
        knowledge: 0.178204,
        office: 0.068897,
        care: 0.028209,
        farming: 0.001268,
        factory: 0.608843,
        trades: 0.065928,
      },
      mfg_elec_veh: {
        executive: 0.066932,
        knowledge: 0.265774,
        office: 0.095706,
        care: 0.025146,
        factory: 0.4148,
        trades: 0.131641,
      },
      utilities: {
        executive: 0.033598,
        knowledge: 0.311499,
        office: 0.12776,
        care: 0.026993,
        farming: 0.002369,
        trades: 0.497781,
      },
      construction: {
        executive: 0.014025,
        knowledge: 0.078685,
        office: 0.021312,
        care: 0.00848,
        farming: 0.000536,
        trades: 0.876962,
      },
      wholesale: {
        executive: 0.053563,
        knowledge: 0.095389,
        office: 0.079552,
        services: 0.641577,
        care: 0.02116,
        farming: 0.001294,
        trades: 0.071947,
        factory: 0.035518,
      },
      retail: {
        executive: 0.046906,
        knowledge: 0.043565,
        office: 0.074939,
        services: 0.597229,
        care: 0.018553,
        farming: 0.000776,
        trades: 0.103034,
        factory: 0.114998,
      },
      transport: {
        executive: 0.024418,
        knowledge: 0.035992,
        office: 0.071943,
        care: 0.032196,
        farming: 0.000281,
        trades: 0.835169,
      },
      logistics: {
        executive: 0.036284,
        knowledge: 0.090071,
        office: 0.223951,
        care: 0.032243,
        farming: 0.000905,
        trades: 0.616546,
      },
      hotels: {
        executive: 0.09107,
        knowledge: 0.064463,
        office: 0.262936,
        services: 0.512135,
        care: 0.007329,
        farming: 0.007635,
        trades: 0.03408,
        factory: 0.020353,
      },
      food_service: {
        executive: 0.049536,
        knowledge: 0.023049,
        office: 0.022109,
        services: 0.749914,
        care: 0.023976,
        farming: 0.000396,
        trades: 0.063512,
        factory: 0.067507,
      },
      info_comms: {
        executive: 0.091322,
        knowledge: 0.68304,
        office: 0.104194,
        care: 0.045541,
        trades: 0.034076,
        factory: 0.041826,
      },
      banking: {
        executive: 0.25193,
        knowledge: 0.457698,
        office: 0.223155,
        care: 0.050193,
        trades: 0.014695,
        factory: 0.002328,
      },
      insurance: {
        executive: 0.141014,
        knowledge: 0.51342,
        office: 0.28353,
        care: 0.0259,
        trades: 0.030044,
        factory: 0.006092,
      },
      real_estate: {
        executive: 0.072106,
        knowledge: 0.622834,
        office: 0.133669,
        care: 0.105526,
        farming: 0.001916,
        trades: 0.056769,
        factory: 0.00718,
      },
      legal_account: {
        executive: 0.02278,
        knowledge: 0.74101,
        office: 0.2152,
        care: 0.004503,
        trades: 0.015622,
        factory: 0.000886,
      },
      prof_other: {
        executive: 0.047202,
        knowledge: 0.779725,
        office: 0.079139,
        care: 0.034038,
        farming: 0.000295,
        trades: 0.038235,
        factory: 0.021366,
      },
      admin_support: {
        executive: 0.019801,
        knowledge: 0.097811,
        office: 0.18039,
        services: 0.580432,
        care: 0.012821,
        farming: 0.028693,
        trades: 0.050726,
        factory: 0.029327,
      },
      public_admin: {
        executive: 0.04112,
        care: 0.543006,
        knowledge: 0.074605,
        office: 0.182221,
        farming: 0.001103,
        trades: 0.145987,
        factory: 0.011958,
      },
      education: {
        executive: 0.029908,
        care: 0.737165,
        knowledge: 0.078603,
        office: 0.086358,
        farming: 0.000585,
        trades: 0.065166,
        factory: 0.002216,
      },
      health: {
        executive: 0.018943,
        care: 0.632473,
        knowledge: 0.13455,
        office: 0.145622,
        farming: 0.00045,
        trades: 0.064594,
        factory: 0.003367,
      },
      social_care: {
        executive: 0.033464,
        care: 0.75191,
        knowledge: 0.058049,
        office: 0.057262,
        farming: 0.001492,
        trades: 0.096014,
        factory: 0.001809,
      },
      arts_sport: {
        executive: 0.037612,
        knowledge: 0.677373,
        office: 0.116387,
        services: 0.134816,
        care: 0.003057,
        farming: 0.002147,
        trades: 0.016283,
        factory: 0.012325,
      },
      personal_household: {
        executive: 0.006474,
        knowledge: 0.039122,
        office: 0.022129,
        services: 0.83322,
        care: 0.016258,
        farming: 0.012566,
        trades: 0.035546,
        factory: 0.034685,
      },
    }),
    method.groupBySector,
    from.workSurveys.at(
      'EMP_TEMP_SEX_OCU_EC2_NB_A (survey BX:6355, 2025): ISCO major group x ISIC division',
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
      note.constructionShareByBuyer,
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
        agri: 'Median of 35 measured countries in Europe and the OECD for this kind (3.6387); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        mining:
          'Median of 34 measured countries in Europe and the OECD for this kind (3.9722); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        utilities:
          'Median of 30 measured countries in Europe and the OECD for this kind (5.9051); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        construction:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.9526); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        wholesale:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        retail:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        transport:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        logistics:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        hotels:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        food_service:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        info_comms:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5089); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        banking:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        insurance:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        real_estate:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.2931); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        legal_account:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        prof_other:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        admin_support:
          'Median of 33 measured countries in Europe and the OECD for this kind (1.2988); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        public_admin:
          'Median of 35 measured countries in Europe and the OECD for this kind (5.9259); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        education:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5478); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        health:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        social_care:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        arts_sport:
          'Median of 34 measured countries in Europe and the OECD for this kind (2.6843); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        personal_household:
          'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
        rest: 'Median of 35 measured countries in Europe and the OECD for this kind (1.9083); not scaled by the Penn World Table (4.373): across the measured countries its capital per GDP does not follow what is measured here',
      },
      2023,
      note.capitalPerValueAdded,
    ),
  ),
  householdsBuy: joined(
    measured(
      list('share', {
        agri: 0.03634,
        mining: 0.0003633,
        mfg_food: 0.1292,
        mfg_light: 0.05038,
        mfg_process: 0.07937,
        mfg_metal: 0.009654,
        mfg_elec_veh: 0.04957,
        utilities: 0.03369,
        construction: 0.000583,
        wholesale: 0.03566,
        retail: 0.1189,
        transport: 0.03246,
        logistics: 0.007496,
        info_comms: 0.02488,
        banking: 0.05913,
        insurance: 0.02388,
        real_estate: 0.1225,
        admin_support: 0.005448,
        public_admin: 0.00269,
        education: 0.03105,
        health: 0.04954,
        social_care: 0.007571,
        arts_sport: 0.005127,
        personal_household: 0.0312,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdBuys,
    ),
    modelled(
      list('share', {
        hotels: 0.005766,
        food_service: 0.0424,
        legal_account: 0.002081,
        prof_other: 0.00313,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries I',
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
        agri: 0.0408,
        mining: 0.1838,
        mfg_food: 0.03523,
        mfg_light: 0.1326,
        mfg_process: 0.11,
        mfg_metal: 0.1136,
        mfg_elec_veh: 0.1719,
        utilities: 0.0007822,
        construction: 0.02137,
        wholesale: 0.00591,
        retail: 0.000585,
        transport: 0.1717,
        logistics: 0.01717,
        info_comms: 0.07068,
        banking: 0.0034,
        insurance: 0.004152,
        real_estate: 0.00005317,
        admin_support: 0.03706,
        public_admin: 0.0583,
        education: 0.03823,
        health: 0.01712,
        social_care: 0.007833,
        arts_sport: 0.1613,
        personal_household: 0.0003103,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdImport,
    ),
    modelled(
      list('share', {
        hotels: 0.03333,
        food_service: 0.03333,
        legal_account: 0.02812,
        prof_other: 0.04654,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest BR, P3_S14, industries I',
        },
        2024,
        note.householdImportShare,
      ),
      method.householdImport,
    ),
  ),
};
