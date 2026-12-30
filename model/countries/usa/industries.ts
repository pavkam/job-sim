/** Written by scripts/world/convert.mjs. */
import { INDUSTRIES } from '../../kit/names';
import { estimated, joined, measured, modelled } from '../../kit/number';
import { list, table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Industries } from '../../kit/sections';

export const industries: Industries = {
  valueAdded: measured(
    list('of GDP', {
      agri: 0.0093868,
      mining: 0.013025,
      mfg_food: 0.011768,
      mfg_light: 0.011722,
      mfg_process: 0.031343,
      mfg_metal: 0.018116,
      mfg_elec_veh: 0.025602,
      utilities: 0.017039,
      construction: 0.044328,
      wholesale: 0.044114,
      retail: 0.059317,
      transport: 0.021022,
      logistics: 0.013914,
      hotels: 0.0074357,
      food_service: 0.021107,
      info_comms: 0.070168,
      banking: 0.058526,
      insurance: 0.015829,
      real_estate: 0.12636,
      legal_account: 0.01889,
      prof_other: 0.060874,
      admin_support: 0.039521,
      public_admin: 0.075236,
      education: 0.047501,
      health: 0.060007,
      social_care: 0.014713,
      arts_sport: 0.010096,
      personal_household: 0.01583,
    }),
    from.oecdSupplyUse.at(
      'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities A01 A02 A03 B06 B07 B08 B09 B05 C14 C33 C21 C10 C24 C31 C29 C16 C18 C23 C15 C11 C26 C19 C28 C17 C27 C20 C32 C13 C25 C30 C12 C22 D E39 E38 E36 E37 F G47 G45 G46 H52 H50 H49 H53 H51 I55 I56 J61 J62 J59 J63 J58 J60 K65 K66 K64 L68B L68A M74 M70 M71 M72 M73 M69 M75 N77 N78 N80 N82 N79 N81 O P Q87 Q86 Q88 R91 R93 R92 R90 S95 S94 S96 T, over GDP from DF_TABLE1_OUTPUT',
      2024,
      {
        real_estate:
          'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
        rest: '',
      },
    ),
  ),
  paysEmployees: measured(
    list('ratio', {
      agri: 0.2904,
      mining: 0.2416,
      mfg_food: 0.4638,
      mfg_light: 0.5934,
      mfg_process: 0.2834,
      mfg_metal: 0.6153,
      mfg_elec_veh: 0.5759,
      utilities: 0.3055,
      construction: 0.6137,
      wholesale: 0.5339,
      retail: 0.546,
      transport: 0.5022,
      logistics: 0.8133,
      hotels: 0.4951,
      food_service: 0.7397,
      info_comms: 0.5037,
      banking: 0.5307,
      insurance: 0.4362,
      real_estate: 0.04635,
      legal_account: 0.5851,
      prof_other: 0.7376,
      admin_support: 0.5507,
      public_admin: 0.7111,
      education: 0.8714,
      health: 0.7816,
      social_care: 0.9102,
      arts_sport: 0.5737,
      personal_household: 0.7439,
    }),
    from.oecdSupplyUse.at(
      {
        agri: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities A01 A02 A03, 2024',
        mining:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities B05 B06 B07 B08 B09, 2024',
        mfg_food:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C10 C11 C12, 2024',
        mfg_light:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C13 C14 C15 C16 C17 C18 C31 C32, 2024',
        mfg_process:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C19 C20 C21 C22 C23, 2024',
        mfg_metal:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C24 C25 C28 C33, 2024',
        mfg_elec_veh:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C26 C27 C29 C30, 2024',
        utilities:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities D E36 E37 E38 E39, 2024',
        construction:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities F, 2024',
        wholesale:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G46, 2024',
        retail:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G45 G47, 2024',
        transport:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H49 H50 H51, 2024',
        logistics:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H52 H53, 2024',
        hotels:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I55, 2024',
        food_service:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities I56, 2024',
        info_comms:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities J58 J59 J60 J61 J62 J63, 2024',
        banking:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K64 K66, 2024',
        insurance:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K65, 2024',
        real_estate:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities L, 2024',
        legal_account:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M69, 2024',
        prof_other:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities M70 M71 M72 M73 M74 M75, 2024',
        admin_support:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities N77 N78 N79 N80 N81 N82, 2024',
        public_admin:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities O, 2024',
        education:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities P, 2024',
        health:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q86, 2024',
        social_care:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q87 Q88, 2024',
        arts_sport:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities R90 R91 R92 R93, 2024',
        personal_household:
          'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities S94 S95 S96 T, 2024',
      },
      2024,
    ),
  ),
  workForThemselves: measured(
    list('share', {
      agri: 0.2839,
      mining: 0.006834,
      mfg_food: 0.03249,
      mfg_light: 0.05663,
      mfg_process: 0.01283,
      mfg_metal: 0.03498,
      mfg_elec_veh: 0.02513,
      utilities: 0.01254,
      construction: 0.1281,
      wholesale: 0.03347,
      retail: 0.0409,
      transport: 0.1016,
      logistics: 0.05256,
      hotels: 0.01929,
      food_service: 0.0222,
      info_comms: 0.04982,
      banking: 0.03247,
      insurance: 0.03903,
      real_estate: 0.1565,
      legal_account: 0.1028,
      prof_other: 0.09763,
      admin_support: 0.1296,
      public_admin: 0.004649,
      education: 0.01397,
      health: 0.02713,
      social_care: 0.06062,
      arts_sport: 0.08088,
      personal_household: 0.1345,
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
      agri: 0.015221,
      mining: 0.002279,
      mfg_food: 0.008289,
      mfg_light: 0.022214,
      mfg_process: 0.020349,
      mfg_metal: 0.023566,
      mfg_elec_veh: 0.022123,
      utilities: 0.01418,
      construction: 0.076967,
      wholesale: 0.016012,
      retail: 0.103407,
      transport: 0.030082,
      logistics: 0.035176,
      hotels: 0.003892,
      food_service: 0.057011,
      info_comms: 0.042404,
      banking: 0.040295,
      insurance: 0.011397,
      real_estate: 0.01944,
      legal_account: 0.019806,
      prof_other: 0.042138,
      admin_support: 0.04716,
      public_admin: 0.04032,
      education: 0.088253,
      health: 0.101598,
      social_care: 0.046433,
      arts_sport: 0.018836,
      personal_household: 0.031155,
    }),
    method.sectorSplitOwn,
    from.workSurveys.at(
      'EMP_TEMP_SEX_EC2_NB_A (survey BA:453, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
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
        0.2448, 0.001861, 0.06418, 0.002318, 0.05027, 0.002373, 0.0018, 0.01847, 0.003364, 0.07398,
        0.003557, 0.02648, 0.001858, 0.000002235, 0.0008023, 0.001565, 0.01223, 0.01647, 0.004764,
        0.003101, 0.003126, 0.005333, 0, 0.000003485, 0, 0, 0.0003866, 0.0004079,
      ],
      mining: [
        0.0002046, 0.08397, 0, 0.001185, 0.02637, 0.0393, 0.002416, 0.01834, 0.008668, 0.02614,
        0.002134, 0.02343, 0.001063, 0.000207, 0.0005377, 0.01112, 0.02721, 0.007914, 0.005706,
        0.003954, 0.0776, 0.01758, 0, 0, 0, 0, 0.00009607, 0.0005893,
      ],
      mfg_food: [
        0.2276, 0.0006084, 0.1489, 0.02051, 0.02719, 0.01906, 0.00299, 0.0109, 0.002317, 0.08502,
        0.00323, 0.04121, 0.003886, 0.0003051, 0.0005185, 0.003992, 0.006892, 0.001031, 0.005366,
        0.002422, 0.03533, 0.007293, 0, 0, 0, 0, 0.000226, 0.000333,
      ],
      mfg_light: [
        0.0283, 0.001338, 0.001465, 0.1381, 0.05966, 0.03497, 0.0086, 0.01625, 0.00344, 0.06309,
        0.006536, 0.0223, 0.01246, 0.0008136, 0.001146, 0.009813, 0.01368, 0.0005595, 0.01242,
        0.007692, 0.02609, 0.01746, 0, 0.000001363, 0, 0, 0.0005058, 0.0005676,
      ],
      mfg_process: [
        0.005335, 0.09973, 0.002967, 0.00807, 0.1306, 0.01329, 0.003336, 0.01398, 0.00464, 0.05015,
        0.003755, 0.02512, 0.004955, 0.0003089, 0.0004356, 0.002702, 0.006331, 0.0005525, 0.005761,
        0.004339, 0.01786, 0.007451, 0, 0, 0, 0, 0.000205, 0.0003689,
      ],
      mfg_metal: [
        0, 0.008649, 0.000004394, 0.008101, 0.02183, 0.2068, 0.02048, 0.01214, 0.003449, 0.0658,
        0.007059, 0.02144, 0.001485, 0.0005732, 0.0008579, 0.009263, 0.01396, 0.0007314, 0.01016,
        0.005966, 0.0261, 0.01798, 0.00001265, 0, 0, 0, 0.0003721, 0.0008223,
      ],
      mfg_elec_veh: [
        0, 0.00007634, 0, 0.009721, 0.02719, 0.09566, 0.1233, 0.005298, 0.001212, 0.04875, 0.03126,
        0.009925, 0.0005242, 0.0001373, 0.0001998, 0.003969, 0.01116, 0.001199, 0.007591, 0.006855,
        0.0235, 0.01263, 0, 0, 0, 0, 0.00006064, 0.0001663,
      ],
      utilities: [
        0, 0.02633, 0, 0.001038, 0.01993, 0.01041, 0.003053, 0.06465, 0.006675, 0.0118, 0.00494,
        0.02788, 0.01289, 0.002057, 0.003464, 0.01586, 0.01527, 0.00281, 0.01637, 0.01241, 0.0289,
        0.02398, 0.00007521, 0.000001953, 0, 0, 0.0008268, 0.004565,
      ],
      construction: [
        0.0008836, 0.009011, 0, 0.03536, 0.0745, 0.06229, 0.01293, 0.006657, 0.000246, 0.04834,
        0.03977, 0.01843, 0.000004608, 0.0002682, 0.0003529, 0.008569, 0.007463, 0.0002678, 0.01493,
        0.007452, 0.04282, 0.02007, 0, 0, 0, 0, 0.0005066, 0.002357,
      ],
      wholesale: [
        0.0004067, 0.00003125, 0.001317, 0.009509, 0.008077, 0.005044, 0.008431, 0.007221, 0.001905,
        0.02844, 0.003166, 0.006266, 0.05819, 0.001226, 0.004302, 0.01652, 0.02048, 0.01676,
        0.04989, 0.01777, 0.1094, 0.046, 0.00003708, 0.0006165, 0, 0, 0.003252, 0.004784,
      ],
      retail: [
        0.000473, 0.00006249, 0.001894, 0.006275, 0.006564, 0.003772, 0.008019, 0.0149, 0.004301,
        0.0144, 0.008802, 0.006954, 0.03949, 0.0006507, 0.003196, 0.02049, 0.01444, 0.00559,
        0.09507, 0.008629, 0.07835, 0.02397, 0.00003331, 0.001201, 0, 0, 0.001735, 0.002994,
      ],
      transport: [
        0.00002457, 0.0001247, 0.0004418, 0.004637, 0.04067, 0.007045, 0.00774, 0.01102, 0.006146,
        0.008752, 0.02199, 0.0246, 0.0967, 0.00002459, 0.01032, 0.007239, 0.0441, 0.02122, 0.01721,
        0.004796, 0.0228, 0.08834, 0, 0.0001024, 0, 0, 0.0002433, 0.003079,
      ],
      logistics: [
        0, 0.0008185, 0, 0.003538, 0.01692, 0.004691, 0.007158, 0.009089, 0.003243, 0.006583,
        0.00602, 0.02228, 0.09668, 0.0006578, 0.004122, 0.007201, 0.01665, 0.006031, 0.03434,
        0.004137, 0.02058, 0.0307, 0, 0, 0, 0, 0.0006687, 0.002958,
      ],
      hotels: [
        0.0002111, 0.0005108, 0.0166, 0.01092, 0.002262, 0.005647, 0.001288, 0.0228, 0.008832,
        0.0104, 0.006399, 0.003273, 0.00489, 0.001966, 0.03316, 0.02319, 0.04697, 0.004458, 0.01349,
        0.007287, 0.08361, 0.02924, 0.000116, 0, 0, 0, 0.002737, 0.002448,
      ],
      food_service: [
        0.001989, 0.0005884, 0.05768, 0.006418, 0.01189, 0.006782, 0.0009946, 0.02472, 0.003444,
        0.02335, 0.00996, 0.00825, 0.01066, 0.003475, 0.00976, 0.03534, 0.02008, 0.009657, 0.07923,
        0.006303, 0.0893, 0.04137, 0, 0, 0, 0, 0.006932, 0.005518,
      ],
      info_comms: [
        5.344e-8, 0.0006585, 0.00009411, 0.003871, 0.004137, 0.006104, 0.004022, 0.006055, 0.001881,
        0.01317, 0.000916, 0.004847, 0.004748, 0.003235, 0.003989, 0.1057, 0.01553, 0.001564,
        0.02945, 0.01316, 0.06435, 0.05188, 0.00005412, 0.000001324, 0, 0, 0.01539, 0.001754,
      ],
      banking: [
        4.729e-8, 0, 0, 0.002498, 0.003497, 0.001396, 0.0001226, 0.002917, 0.003737, 0.00162,
        0.0007966, 0.004533, 0.003756, 0.003969, 0.005638, 0.02724, 0.1873, 0.006299, 0.03317,
        0.01583, 0.052, 0.02385, 0.0003403, 0.00001646, 0, 0, 0.002679, 0.002846,
      ],
      insurance: [
        0, 0, 0, 0.0009288, 0.0002951, 0.0006012, 0.00008206, 0.004566, 0.0005951, 0.0005795,
        0.0002783, 0.001968, 0.0000501, 0.0008246, 0.003862, 0.01579, 0.3868, 0.01411, 0.02223,
        0.02305, 0.02788, 0.007927, 0.00001843, 0, 0, 0, 0.0009686, 0.003779,
      ],
      real_estate: [
        2.577e-7, 0.00003068, 0, 0.001837, 0.002212, 0.0006009, 0.000009124, 0.02108, 0.0272,
        0.001062, 0.001811, 0.003894, 0.0003978, 0.003233, 0.01054, 0.005698, 0.05176, 0.01864,
        0.04575, 0.004562, 0.02692, 0.0468, 0.0002711, 0, 0, 0, 0.001862, 0.005805,
      ],
      legal_account: [
        0.000005201, 0.00001788, 0, 0.001678, 0.0002235, 0.0005842, 0.0005064, 0.002905, 0.0005679,
        0.002403, 0.0002884, 0.00392, 0.003617, 0.00299, 0.006859, 0.02583, 0.01381, 0.006723,
        0.05008, 0.01492, 0.0302, 0.02638, 0.0003531, 0, 0, 0, 0.003114, 0.002216,
      ],
      prof_other: [
        0.0004158, 0.0004546, 0.001621, 0.003962, 0.01145, 0.004759, 0.00432, 0.005353, 0.001499,
        0.01851, 0.001596, 0.005374, 0.004317, 0.002585, 0.008153, 0.02329, 0.02597, 0.002717,
        0.0465, 0.01836, 0.07704, 0.05191, 0.0002041, 0, 0.00005217, 0, 0.005824, 0.003946,
      ],
      admin_support: [
        0.0004833, 0.000535, 3.843e-7, 0.006687, 0.01194, 0.00851, 0.007811, 0.00661, 0.001556,
        0.016, 0.008327, 0.007612, 0.01431, 0.004016, 0.01018, 0.04273, 0.02694, 0.01235, 0.03091,
        0.01079, 0.05891, 0.08143, 0.001486, 0.0001678, 0.00005418, 0, 0.003172, 0.009529,
      ],
      public_admin: [
        0.00227, 0.005888, 0.01684, 0.005602, 0.03333, 0.01142, 0.02197, 0.02076, 0.03104, 0.02044,
        0.001859, 0.01567, 0.004513, 0.003109, 0.005197, 0.05138, 0.02268, 0.00283, 0.00931,
        0.009324, 0.0536, 0.02352, 0.0002091, 0.001956, 0.006163, 0.002043, 0.002447, 0.01344,
      ],
      education: [
        0.0005315, 0.001229, 0.02436, 0.0111, 0.02586, 0.002928, 0.003113, 0.01735, 0.01033,
        0.01367, 0.002515, 0.01581, 0.002486, 0.00165, 0.007869, 0.02862, 0.006186, 0.001386,
        0.03327, 0.004894, 0.02358, 0.01292, 0.0003078, 0.004488, 0, 0, 0.002306, 0.005737,
      ],
      health: [
        0, 0.0002161, 0.002236, 0.01244, 0.0296, 0.003334, 0.002835, 0.00804, 0.001595, 0.02188,
        0.001493, 0.007026, 0.007022, 0.002019, 0.02382, 0.0112, 0.01437, 0.01453, 0.06935, 0.01749,
        0.05051, 0.03934, 0.0001934, 0.000002191, 0.0138, 0, 0.002482, 0.00469,
      ],
      social_care: [
        0, 0.0003317, 0.03136, 0.007793, 0.01334, 0.004634, 0.004412, 0.0128, 0.002689, 0.01428,
        0.001669, 0.006283, 0.005476, 0.001431, 0.02462, 0.01607, 0.01199, 0.02233, 0.08896,
        0.01211, 0.03529, 0.02782, 0.0001194, 0, 0.0002127, 0, 0.003971, 0.003337,
      ],
      arts_sport: [
        0.000504, 0.002822, 0.01403, 0.003987, 0.004843, 0.004057, 0.002153, 0.01454, 0.002554,
        0.007902, 0.002683, 0.01118, 0.005535, 0.001135, 0.00639, 0.01647, 0.0169, 0.009453,
        0.09977, 0.02311, 0.05049, 0.03531, 0.000003514, 0.01302, 0.0003976, 0, 0.07665, 0.00454,
      ],
      personal_household: [
        0.00001601, 0.00184, 0.001556, 0.007136, 0.007182, 0.006316, 0.005893, 0.01316, 0.008338,
        0.01051, 0.003152, 0.003787, 0.003782, 0.001206, 0.003073, 0.02955, 0.02501, 0.004018,
        0.1372, 0.02073, 0.05806, 0.02271, 0.0001688, 0.005764, 0.0001055, 0, 0.004287, 0.006889,
      ],
    }),
    from.oecdNasuUse.at(
      'OECD DF_USEBP_T1611: flow of the seller products into the buyer industry (P2), products made in the country only, at current basic prices, over the output of the buyer (P1 of DF_USEVA_T1600)',
      2024,
      note.sectorInputs4,
    ),
    method.sutSplit,
  ),
  soldToHouseholds: measured(
    list('share', {
      agri: 0.14785,
      mining: 0.00014984,
      mfg_food: 0.55516,
      mfg_light: 0.18394,
      mfg_process: 0.22556,
      mfg_metal: 0.025688,
      mfg_elec_veh: 0.14918,
      utilities: 0.40006,
      construction: 0,
      wholesale: 0.28735,
      retail: 0.82074,
      transport: 0.38557,
      logistics: 0.040091,
      hotels: 0.66617,
      food_service: 0.76709,
      info_comms: 0.23844,
      banking: 0.25798,
      insurance: 0.65326,
      real_estate: 0.60611,
      legal_account: 0.22455,
      prof_other: 0.024453,
      admin_support: 0.099426,
      public_admin: 0.0046419,
      education: 0.27322,
      health: 0.94556,
      social_care: 0.98829,
      arts_sport: 0.6831,
      personal_household: 0.75912,
    }),
    from.oecdNasuUse.at(
      'OECD DF_USEBP_T1611 (domestic use at basic prices): P3S14DC over TU for the products of this kind of business',
      2024,
      {
        real_estate:
          'Only what households pay themselves; care and schooling paid by the state do not count. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
        rest: 'Only what households pay themselves; care and schooling paid by the state do not count',
      },
    ),
  ),
  soldToTheState: joined(
    measured(
      list('share', {
        agri: 0,
        mining: 0,
        mfg_food: 0,
        mfg_light: 0,
        mfg_process: 0,
        mfg_metal: 0,
        mfg_elec_veh: 0,
        utilities: 0.007282,
        construction: 0,
        wholesale: 0,
        retail: 0.0003595,
        transport: 0.0001207,
        logistics: 0,
        info_comms: 0.003786,
        banking: 0,
        insurance: 0,
        real_estate: 0,
        admin_support: 0.00009794,
        public_admin: 0.6959,
        education: 0.601,
        health: 0.1966,
        social_care: 0.0008704,
        arts_sport: 0.003064,
        personal_household: 0.00004303,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, US: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of US products in US over the output of the industries',
        2024,
        note.sectorStateShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', { hotels: 0, food_service: 0, legal_account: 0, prof_other: 0 }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, US: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of US products in US over the output of the industries',
        2024,
        note.sectorStateShare,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAsInvestment: joined(
    measured(
      list('share', {
        agri: 0.0003524,
        mining: 0.1719,
        mfg_food: 0.003335,
        mfg_light: 0.09509,
        mfg_process: 0.03884,
        mfg_metal: 0.1867,
        mfg_elec_veh: 0.3328,
        utilities: 0.004029,
        construction: 0.8449,
        wholesale: 0.0431,
        retail: 0.07557,
        transport: 0.04727,
        logistics: 0.006156,
        info_comms: 0.2743,
        banking: 0.003198,
        insurance: 0.006819,
        real_estate: 0.05748,
        admin_support: 0.00342,
        public_admin: 0.0238,
        education: 0.06287,
        health: 0.004305,
        social_care: 0.0004848,
        arts_sport: 0.01506,
        personal_household: 0.001711,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, US: gross fixed capital formation (P51G) of US products in US over the output of the industries',
        2024,
        {
          agri: 'Without changes in inventories, -0.4% of output here.',
          mining: 'Without changes in inventories, -0.0% of output here.',
          mfg_food: 'Without changes in inventories, 0.2% of output here.',
          mfg_light: 'Without changes in inventories, 1.2% of output here.',
          mfg_process: 'Without changes in inventories, -0.2% of output here.',
          mfg_metal: 'Without changes in inventories, -0.2% of output here.',
          mfg_elec_veh: 'Without changes in inventories, -0.3% of output here.',
          retail: 'Without changes in inventories, -0.1% of output here.',
          transport: 'Without changes in inventories, 0.1% of output here.',
          info_comms: 'Without changes in inventories, 0.4% of output here.',
          arts_sport: 'Without changes in inventories, -0.0% of output here.',
          rest: 'Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.002065,
        food_service: 0.002065,
        legal_account: 0.03854,
        prof_other: 0.1733,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, US: gross fixed capital formation (P51G) of US products in US over the output of the industries',
        2024,
        {
          legal_account:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.',
          prof_other:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.',
          rest: 'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, -0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAbroad: joined(
    modelled(
      list('share', {
        agri: 0.093705,
        mining: 0.23606,
        mfg_food: 0.058057,
        mfg_light: 0.11618,
        mfg_process: 0.15535,
        mfg_metal: 0.15256,
        mfg_elec_veh: 0.18068,
        utilities: 0.0052886,
        construction: 0.0000037636,
        transport: 0.11179,
        logistics: 0.042582,
        info_comms: 0.06141,
        real_estate: 0.0031921,
        public_admin: 0.0027878,
        education: 0.022518,
        arts_sport: 0.017953,
        personal_household: 0.0064873,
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
        wholesale: 0.084527,
        retail: 0.084527,
        hotels: 0.037623,
        food_service: 0.037623,
        banking: 0.068535,
        insurance: 0.068535,
        legal_account: 0.070931,
        prof_other: 0.070931,
        admin_support: 0.070931,
        health: 0.0013844,
        social_care: 0.0013844,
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
        executive: 0.358028,
        knowledge: 0.086068,
        office: 0.03488,
        services: 0.028403,
        care: 0.002899,
        farming: 0.310331,
        trades: 0.138776,
        factory: 0.040615,
      },
      mining: {
        executive: 0.118796,
        knowledge: 0.289613,
        office: 0.052817,
        services: 0.008693,
        care: 0.000887,
        factory: 0.377948,
        farming: 0.022332,
        trades: 0.128914,
      },
      mfg_food: {
        executive: 0.102633,
        knowledge: 0.162379,
        office: 0.041039,
        services: 0.072152,
        care: 0.007365,
        farming: 0.023757,
        factory: 0.461114,
        trades: 0.129559,
      },
      mfg_light: {
        executive: 0.148537,
        knowledge: 0.322705,
        office: 0.060747,
        services: 0.01734,
        care: 0.00177,
        factory: 0.296886,
        farming: 0.022446,
        trades: 0.129569,
      },
      mfg_process: {
        executive: 0.152308,
        knowledge: 0.371206,
        office: 0.051091,
        services: 0.01422,
        care: 0.001452,
        factory: 0.257359,
        farming: 0.022498,
        trades: 0.129867,
      },
      mfg_metal: {
        executive: 0.121403,
        knowledge: 0.319702,
        office: 0.053789,
        services: 0.032306,
        care: 0.003298,
        factory: 0.359408,
        farming: 0.016256,
        trades: 0.093838,
      },
      mfg_elec_veh: {
        executive: 0.129317,
        knowledge: 0.354904,
        office: 0.05624,
        services: 0.010341,
        care: 0.001056,
        factory: 0.360558,
        farming: 0.012932,
        trades: 0.074652,
      },
      utilities: {
        executive: 0.134828,
        knowledge: 0.34718,
        office: 0.076328,
        services: 0.018479,
        care: 0.001886,
        trades: 0.421299,
      },
      construction: {
        executive: 0.139689,
        knowledge: 0.152469,
        office: 0.037509,
        services: 0.00574,
        care: 0.000586,
        farming: 0.000241,
        trades: 0.663765,
      },
      wholesale: {
        executive: 0.104042,
        knowledge: 0.456324,
        office: 0.12977,
        services: 0.097577,
        farming: 0.009072,
        trades: 0.154413,
        factory: 0.048801,
      },
      retail: {
        executive: 0.039336,
        knowledge: 0.130193,
        office: 0.079205,
        services: 0.542407,
        farming: 0.011836,
        trades: 0.133288,
        factory: 0.063736,
      },
      transport: {
        executive: 0.072858,
        knowledge: 0.165817,
        office: 0.072579,
        services: 0.069718,
        care: 0.007117,
        trades: 0.61191,
      },
      logistics: {
        executive: 0.078463,
        knowledge: 0.180506,
        office: 0.190539,
        services: 0.112042,
        care: 0.011437,
        farming: 0.000342,
        trades: 0.426672,
      },
      hotels: {
        executive: 0.195842,
        knowledge: 0.135522,
        office: 0.14573,
        services: 0.2539,
        trades: 0.118367,
        factory: 0.147399,
        farming: 0.00324,
      },
      food_service: {
        executive: 0.141959,
        knowledge: 0.080306,
        office: 0.029568,
        services: 0.642757,
        trades: 0.085751,
        factory: 0.008227,
        farming: 0.011432,
      },
      info_comms: {
        executive: 0.195132,
        knowledge: 0.659056,
        office: 0.061852,
        services: 0.022708,
        care: 0.002318,
        trades: 0.030235,
        factory: 0.026707,
        farming: 0.001991,
      },
      banking: {
        executive: 0.239966,
        knowledge: 0.55546,
        office: 0.177181,
        services: 0.011942,
        care: 0.001219,
        trades: 0.010192,
        factory: 0.003099,
        farming: 0.00094,
      },
      insurance: {
        executive: 0.137044,
        knowledge: 0.708238,
        office: 0.145238,
        services: 0.003123,
        care: 0.000319,
        trades: 0.003712,
        factory: 0.002003,
        farming: 0.000324,
      },
      real_estate: {
        executive: 0.086793,
        knowledge: 0.72418,
        office: 0.064214,
        services: 0.030687,
        care: 0.003133,
        trades: 0.062752,
        factory: 0.019798,
        farming: 0.008442,
      },
      legal_account: {
        executive: 0.081307,
        knowledge: 0.774274,
        office: 0.135051,
        services: 0.004192,
        care: 0.000428,
        trades: 0.003482,
        factory: 0.000985,
        farming: 0.000281,
      },
      prof_other: {
        executive: 0.169527,
        knowledge: 0.626525,
        office: 0.072653,
        services: 0.033406,
        care: 0.00341,
        trades: 0.046791,
        factory: 0.044841,
        farming: 0.002848,
      },
      admin_support: {
        executive: 0.089901,
        knowledge: 0.241218,
        office: 0.082324,
        services: 0.334047,
        farming: 0.040262,
        trades: 0.145929,
        factory: 0.066319,
      },
      public_admin: {
        executive: 0.12498,
        care: 0.573892,
        knowledge: 0.098975,
        office: 0.1292,
        farming: 0.005279,
        trades: 0.048683,
        factory: 0.018992,
      },
      education: {
        executive: 0.097004,
        care: 0.652263,
        knowledge: 0.132953,
        office: 0.058118,
        farming: 0.005096,
        trades: 0.046565,
        factory: 0.008,
      },
      health: {
        executive: 0.070223,
        care: 0.653477,
        knowledge: 0.139325,
        office: 0.102667,
        trades: 0.023431,
        factory: 0.008245,
        farming: 0.002632,
      },
      social_care: {
        executive: 0.102613,
        care: 0.656008,
        knowledge: 0.117472,
        office: 0.068286,
        trades: 0.042699,
        factory: 0.007553,
        farming: 0.005369,
      },
      arts_sport: {
        executive: 0.127711,
        knowledge: 0.367913,
        office: 0.134947,
        services: 0.283728,
        farming: 0.008846,
        trades: 0.063103,
        factory: 0.013752,
      },
      personal_household: {
        executive: 0.128684,
        knowledge: 0.290218,
        office: 0.086253,
        services: 0.373908,
        trades: 0.06791,
        factory: 0.048617,
        farming: 0.00441,
      },
    }),
    method.groupBySector,
    from.workSurveys.at(
      'EMP_TEMP_SEX_OCU_EC2_NB_A (survey BA:453, 2025): ISCO major group x ISIC division',
      2025,
      note.groupBySector,
    ),
  ),
  buildsFor: measured(
    list('share', { homes_new: 0.24, homes_renovation: 0.171, business: 0.349, state: 0.239 }),
    from.censusC30.at(
      {
        homes_new:
          'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of 2025: private new single family + new multifamily, over all private and public construction',
        homes_renovation:
          'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of 2025: private residential less new single family and new multifamily (improvements), over all private and public construction',
        business:
          'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of 2025: private nonresidential, over all private and public construction',
        state:
          'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of 2025: total public construction, over all private and public construction',
      },
      2025,
      'Census C30 leaves out maintenance and small repairs, and counts improvements with homes',
    ),
    method.constructionShare,
  ),
  capital: joined(
    measured(
      list('ratio', {
        agri: 3.2309,
        mining: 5.0988,
        mfg_food: 2.0201,
        mfg_light: 2.0201,
        mfg_process: 2.0201,
        mfg_metal: 2.0201,
        mfg_elec_veh: 2.0201,
        utilities: 7.5878,
        construction: 0.4019,
        wholesale: 1.1162,
        retail: 1.1162,
        transport: 2.0551,
        logistics: 2.0551,
        hotels: 1.2952,
        food_service: 1.2952,
        info_comms: 1.9749,
        banking: 0.9604,
        insurance: 0.9604,
        real_estate: 0.661,
        legal_account: 0.7169,
        prof_other: 0.7169,
        admin_support: 0.8613,
        public_admin: 9.7839,
        education: 0.6866,
        health: 1.2026,
        social_care: 1.2026,
        arts_sport: 2.5799,
      }),
      from.oecdFixedAssets.at(
        {
          agri: 'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC A, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          mining:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC B, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          utilities:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC D+E, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          construction:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC F, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          wholesale:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC G, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          retail:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC G, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          transport:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC H, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          logistics:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC H, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          hotels:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC I, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          food_service:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC I, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          info_comms:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC J, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          banking:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC K, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          insurance:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC K, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          real_estate:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC L, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          legal_account:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC M, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          prof_other:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC M, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          admin_support:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC N, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          public_admin:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC O, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          education:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC P, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          health:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC Q, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          social_care:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC Q, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          arts_sport:
            'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC R, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
          rest: 'OECD DSD_NAMAIN10@DF_TABLE9A, USA, S1, ISIC C, N11N less N111N, current prices, 2023, over DF_TABLE6 B1G of the same',
        },
        2023,
        {
          mfg_food:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it',
          mfg_light:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it',
          mfg_process:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it',
          mfg_metal:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it',
          mfg_elec_veh:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section C, shared by the kinds of business in it',
          wholesale:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section G, shared by the kinds of business in it',
          retail:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section G, shared by the kinds of business in it',
          transport:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section H, shared by the kinds of business in it',
          logistics:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section H, shared by the kinds of business in it',
          hotels:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section I, shared by the kinds of business in it',
          food_service:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section I, shared by the kinds of business in it',
          banking:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section K, shared by the kinds of business in it',
          insurance:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section K, shared by the kinds of business in it',
          legal_account:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section M, shared by the kinds of business in it',
          prof_other:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section M, shared by the kinds of business in it',
          health:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section Q, shared by the kinds of business in it',
          social_care:
            'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of ISIC section Q, shared by the kinds of business in it',
          rest: 'Machines, buildings other than homes, roads and software, as years of what this kind of business adds',
        },
      ),
      method.capitalPerValueAdded,
    ),
    estimated(
      list('ratio', { personal_household: 1.0132 }),
      method.capitalFill,
      from.eurostatNfaIndustry.at(
        'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (3.2359): across the measured countries its capital per GDP does not follow what is measured here',
        2023,
        note.capitalPerValueAdded,
      ),
    ),
  ),
  householdsBuy: joined(
    measured(
      list('share', {
        agri: 0.007394,
        mining: 0.0007853,
        mfg_food: 0.0425,
        mfg_light: 0.02132,
        mfg_process: 0.03253,
        mfg_metal: 0.00397,
        mfg_elec_veh: 0.03201,
        utilities: 0.01582,
        construction: 0.00001867,
        wholesale: 0.04491,
        retail: 0.1115,
        transport: 0.02448,
        logistics: 0.002253,
        info_comms: 0.03855,
        banking: 0.04521,
        insurance: 0.03924,
        real_estate: 0.164,
        admin_support: 0.01211,
        public_admin: 0.03963,
        education: 0.02985,
        health: 0.1239,
        social_care: 0.03657,
        arts_sport: 0.01683,
        personal_household: 0.03137,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdBuys,
    ),
    modelled(
      list('share', {
        hotels: 0.01785,
        food_service: 0.05067,
        legal_account: 0.00235,
        prof_other: 0.01228,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries I',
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
        agri: 0.2845,
        mining: 0.08183,
        mfg_food: 0.1162,
        mfg_light: 0.6052,
        mfg_process: 0.2805,
        mfg_metal: 0.5151,
        mfg_elec_veh: 0.4306,
        utilities: 0.00806,
        construction: 0.8052,
        wholesale: 0.0168,
        retail: 0.0009495,
        transport: 0.1063,
        logistics: 0.03119,
        info_comms: 0.04016,
        banking: 0.04618,
        insurance: 0.00188,
        real_estate: 0.00008886,
        admin_support: 0.02803,
        public_admin: 0.0005077,
        education: 0.003084,
        health: 0.0007666,
        social_care: 0.00004408,
        arts_sport: 0.01533,
        personal_household: 0.0007877,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdImport,
    ),
    modelled(
      list('share', {
        hotels: 0.0004655,
        food_service: 0.0004655,
        legal_account: 0.02251,
        prof_other: 0.01794,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest US, P3_S14, industries I',
        },
        2024,
        note.householdImportShare,
      ),
      method.householdImport,
    ),
  ),
};
