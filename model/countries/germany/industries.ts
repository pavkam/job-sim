/** Written by scripts/world/convert.mjs. */
import { GROUPS } from '../../kit/names';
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
        agri: 0.0088043,
        mining: 0.0013406,
        mfg_food: 0.014649,
        mfg_light: 0.016911,
        mfg_process: 0.032257,
        mfg_metal: 0.053763,
        mfg_elec_veh: 0.063219,
        utilities: 0.030064,
        construction: 0.045911,
        wholesale: 0.043207,
        retail: 0.045824,
        transport: 0.020281,
        logistics: 0.022129,
        info_comms: 0.042808,
        banking: 0.025832,
        insurance: 0.0088328,
        real_estate: 0.099276,
        admin_support: 0.044933,
        public_admin: 0.056979,
        education: 0.043042,
        health: 0.048589,
        social_care: 0.02888,
        arts_sport: 0.010018,
        personal_household: 0.020588,
      }),
      from.eurostatNama.at(
        {
          agri: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE A',
          mining: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE B',
          mfg_food:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE C10-C12',
          mfg_light:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE C13-C15 + C16 + C17 + C18 + C31_C32',
          mfg_process:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE C19 + C20 + C21 + C22_C23',
          mfg_metal:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE C24_C25 + C28 + C33',
          mfg_elec_veh:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE C26 + C27 + C29_C30',
          utilities:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE D + E',
          construction:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE F',
          wholesale: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE G46',
          retail:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE G45 + G47',
          transport:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE H49 + H50 + H51',
          logistics:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE H52 + H53',
          info_comms: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE J',
          banking:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE K64 + K66',
          insurance: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE K65',
          real_estate: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE L',
          admin_support:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE N',
          public_admin:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE O84 + U99',
          education: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE P85',
          health: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE Q86',
          social_care:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE Q87_Q88',
          arts_sport:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE R90-R92 + R93',
          personal_household:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE S + T',
        },
        2024,
        {
          real_estate:
            'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)',
          rest: '',
        },
      ),
    ),
    estimated(
      list('of GDP', {
        prof_other: 0.054106,
        hotels: 0.003612,
        food_service: 0.012407,
        legal_account: 0.0088936,
      }),
      method.sectorSplit,
      from.eurostatNama.at(
        {
          prof_other:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE M71 + M72 + M73 + M74_M75 + part of M69_M70',
          legal_account:
            'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE M69_M70',
          rest: 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE I',
        },
        2024,
        note.sectorValueAdded,
      ),
    ),
  ),
  paysEmployees: joined(
    measured(
      list('ratio', {
        agri: 0.2753,
        mining: 0.5639,
        utilities: 0.3862,
        construction: 0.5499,
        info_comms: 0.6931,
        real_estate: 0.05887,
        admin_support: 0.5807,
        public_admin: 0.7932,
        education: 0.7933,
        arts_sport: 0.5584,
        personal_household: 0.6676,
      }),
      from.eurostatNamaPay.at(
        {
          agri: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE A, 2025',
          mining: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE B, 2025',
          utilities: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE D E, 2025',
          construction: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE F, 2025',
          info_comms: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE J, 2025',
          real_estate: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE L, 2025',
          admin_support: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE N, 2025',
          public_admin: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE O, 2025',
          education: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE P, 2025',
          arts_sport: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE R, 2025',
          personal_household: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE S T, 2025',
        },
        2025,
      ),
    ),
    measured(
      list('ratio', {
        mfg_food: 0.7317,
        mfg_light: 0.6562,
        mfg_process: 0.5661,
        mfg_metal: 0.6992,
        mfg_elec_veh: 0.5523,
        wholesale: 0.5144,
        retail: 0.6468,
        transport: 0.5908,
        logistics: 0.6729,
        banking: 0.6436,
        insurance: 0.4039,
        health: 0.7678,
        social_care: 0.821,
      }),
      from.oecdSupplyUse.at(
        {
          mfg_food:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C10T12, 2023',
          mfg_light:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C13T15 C16 C17 C18 C31_32, 2023',
          mfg_process:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C19 C20 C21 C22 C23, 2023',
          mfg_metal:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C24 C25 C28 C33, 2023',
          mfg_elec_veh:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities C26 C27 C29 C30, 2023',
          wholesale:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G46, 2023',
          retail:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities G45 G47, 2023',
          transport:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H49 H50 H51, 2023',
          logistics:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities H52 H53, 2023',
          banking:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K64 K66, 2023',
          insurance:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities K65, 2023',
          health:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q86, 2023',
          social_care:
            'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities Q87_88, 2023',
        },
        2023,
      ),
    ),
    estimated(
      list('ratio', {
        hotels: 0.6828,
        food_service: 0.6828,
        legal_account: 0.7536,
        prof_other: 0.7536,
      }),
      method.kindPayGroup,
      from.eurostatNamaPay.at(
        {
          legal_account: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE M, 2025',
          prof_other: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE M, 2025',
          rest: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE I, 2025',
        },
        2025,
        {
          legal_account: 'Published only for a wider group: M',
          prof_other: 'Published only for a wider group: M',
          rest: 'Published only for a wider group: I',
        },
      ),
    ),
  ),
  workForThemselves: joined(
    measured(
      list('share', {
        agri: 0.4034,
        mining: 0,
        utilities: 0,
        construction: 0.147,
        info_comms: 0.09628,
        real_estate: 0.1955,
        admin_support: 0.1044,
        public_admin: 0,
        education: 0.05651,
        arts_sport: 0.2464,
        personal_household: 0.1867,
      }),
      from.ilostatStatusKind.at(
        {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O, 2025',
          education:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2025',
        },
        2025,
      ),
    ),
    estimated(
      list('share', {
        mfg_food: 0.03064,
        mfg_light: 0.03064,
        mfg_process: 0.03064,
        mfg_metal: 0.03064,
        mfg_elec_veh: 0.03064,
        wholesale: 0.07752,
        retail: 0.07752,
        transport: 0.04126,
        logistics: 0.04126,
        hotels: 0.1202,
        food_service: 0.1202,
        banking: 0.09398,
        insurance: 0.09398,
        legal_account: 0.2004,
        prof_other: 0.2004,
        health: 0.07362,
        social_care: 0.07362,
      }),
      method.kindPayGroup,
      from.ilostatStatusKind.at(
        {
          wholesale:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G, 2025',
          retail:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G, 2025',
          transport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I, 2025',
          banking:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M, 2025',
          health:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q, 2025',
          rest: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C, 2025',
        },
        2025,
        {
          wholesale: 'Published only for a wider group: G',
          retail: 'Published only for a wider group: G',
          transport: 'Published only for a wider group: H',
          logistics: 'Published only for a wider group: H',
          hotels: 'Published only for a wider group: I',
          food_service: 'Published only for a wider group: I',
          banking: 'Published only for a wider group: K',
          insurance: 'Published only for a wider group: K',
          legal_account: 'Published only for a wider group: M',
          prof_other: 'Published only for a wider group: M',
          health: 'Published only for a wider group: Q',
          social_care: 'Published only for a wider group: Q',
          rest: 'Published only for a wider group: C',
        },
      ),
    ),
  ),
  workers: estimated(
    list('share', {
      agri: 0.010926,
      mining: 0.001297,
      mfg_food: 0.015535,
      mfg_light: 0.026642,
      mfg_process: 0.026608,
      mfg_metal: 0.061766,
      mfg_elec_veh: 0.048323,
      utilities: 0.016633,
      construction: 0.063251,
      wholesale: 0.026948,
      retail: 0.097493,
      transport: 0.018445,
      logistics: 0.030034,
      hotels: 0.008322,
      food_service: 0.028586,
      info_comms: 0.039557,
      banking: 0.023501,
      insurance: 0.007529,
      real_estate: 0.009213,
      legal_account: 0.015981,
      prof_other: 0.039878,
      admin_support: 0.046087,
      public_admin: 0.073024,
      education: 0.069026,
      health: 0.080643,
      social_care: 0.068382,
      arts_sport: 0.013452,
      personal_household: 0.032919,
    }),
    method.sectorSplitOwn,
    from.workSurveys.at(
      'EMP_TEMP_SEX_EC2_NB_A (survey BA:2242, 2025) for the split inside ISIC sections; EMP_2EMP_SEX_ECO_NB_A for the sections',
      2025,
      note.employmentBySector,
    ),
  ),
  buysFrom: joined(
    measured(
      table('share', [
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
      ])({
        agri: [
          0.05863, 0.001906, 0.04105, 0.002009, 0.05809, 0.01894, 0.001816, 0.03148, 0.01584,
          0.07342, 0.007752, 0.001725, 0.002614, 0.001906, 0.0117, 0.005331, 0.005009, 0.05142,
          0.004816, 0.001339, 0.0002318, 0, 0, 0.001069,
        ],
        mining: [
          0.00007955, 0.05346, 0.0001591, 0.01424, 0.03636, 0.03938, 0.0007955, 0.06388, 0.01066,
          0.0206, 0.004853, 0.02235, 0.003182, 0.01193, 0.009944, 0.00541, 0.001909, 0.03978,
          0.01718, 0.0008751, 0.00007955, 0, 0, 0.004296,
        ],
        mfg_food: [
          0.1691, 0.001864, 0.113, 0.01671, 0.01447, 0.01256, 0.0002845, 0.0351, 0.01238, 0.08107,
          0.009205, 0.01059, 0.04129, 0.009447, 0.005087, 0.002, 0.0112, 0.02358, 0.006288,
          0.001388, 0.00005944, 0, 0.001002, 0.001737,
        ],
        mfg_light: [
          0.01759, 0.002037, 0.0008366, 0.1195, 0.03968, 0.03081, 0.006471, 0.05963, 0.006067,
          0.06335, 0.01229, 0.0138, 0.006158, 0.01085, 0.005725, 0.002982, 0.01378, 0.02971,
          0.004513, 0.001588, 0.00002276, 0, 0.0001081, 0.001508,
        ],
        mfg_process: [
          0.001206, 0.04216, 0.002553, 0.006531, 0.1252, 0.02457, 0.002339, 0.0622, 0.01152,
          0.02817, 0.004134, 0.02162, 0.007794, 0.009325, 0.00534, 0.002236, 0.005001, 0.02944,
          0.004625, 0.0007388, 0.0001059, 0, 0.00006738, 0.001473,
        ],
        mfg_metal: [
          0.000006215, 0.0008949, 0, 0.002954, 0.02045, 0.2183, 0.02263, 0.02933, 0.006101, 0.04802,
          0.008081, 0.01068, 0.007627, 0.01113, 0.004938, 0.001422, 0.01, 0.02665, 0.002433,
          0.001473, 0.00003418, 0, 0.00003884, 0.0006059,
        ],
        mfg_elec_veh: [
          0.00006964, 0.0001362, 0, 0.003325, 0.02806, 0.0731, 0.1345, 0.009539, 0.003242, 0.04656,
          0.04751, 0.01128, 0.01427, 0.01171, 0.004967, 0.0004844, 0.005862, 0.02759, 0.002753,
          0.001071, 0.0001192, 0, 0.0001671, 0.0006453,
        ],
        utilities: [
          0.00003322, 0.01073, 0, 0.0007043, 0.01019, 0.02007, 0.0154, 0.1721, 0.0336, 0.02041,
          0.002987, 0.00802, 0.003146, 0.01504, 0.005877, 0.00709, 0.008818, 0.04338, 0.04876,
          0.0005615, 0.00001329, 0, 0.00001661, 0.001877,
        ],
        construction: [
          0, 0.005096, 0, 0.01239, 0.105, 0.04703, 0.01779, 0.002931, 0.09642, 0.06452, 0.01307,
          0.001558, 0.001723, 0.007014, 0.008445, 0.00244, 0.04997, 0.0385, 0.01105, 0.002607,
          0.000006167, 0, 0, 0.00191,
        ],
        wholesale: [
          0, 0.003378, 0, 0.00952, 0.01178, 0.003781, 0.002267, 0.005843, 0.003867, 0.02087,
          0.002894, 0.04696, 0.1325, 0.01812, 0.005638, 0.0008289, 0.02457, 0.05271, 0.003299,
          0.0009422, 0.00005301, 0, 0.00000241, 0.001007,
        ],
        retail: [
          0.00002826, 0.0002803, 0.0003015, 0.01087, 0.01318, 0.01151, 0.01209, 0.01741, 0.01009,
          0.021, 0.01747, 0.008806, 0.04179, 0.02416, 0.01237, 0.005452, 0.08174, 0.05046, 0.004282,
          0.004729, 0.0002614, 0, 0.00006124, 0.005893,
        ],
        transport: [
          0.0001706, 0.0001327, 0.001952, 0.0009431, 0.03894, 0.03255, 0.01081, 0.0169, 0.006947,
          0.01277, 0.009886, 0.06553, 0.1181, 0.01746, 0.005493, 0.01634, 0.005402, 0.03631,
          0.01611, 0.0009146, 0.000009478, 0, 0.00003317, 0.001194,
        ],
        logistics: [
          0, 0.00008376, 0, 0.003179, 0.01831, 0.003693, 0.002812, 0.009624, 0.01864, 0.008388,
          0.01417, 0.0878, 0.2402, 0.02902, 0.005703, 0.008372, 0.01402, 0.04217, 0.01227, 0.004347,
          0, 0, 0.0001077, 0.001819,
        ],
        info_comms: [
          0.000002401, 0.00008643, 0.0001753, 0.008228, 0.0007515, 0.003004, 0.001642, 0.01297,
          0.008869, 0.005985, 0.001119, 0.002756, 0.002603, 0.2867, 0.005981, 0.001308, 0.0167,
          0.03406, 0.003037, 0.002226, 0.00001441, 0, 0.007119, 0.001496,
        ],
        banking: [
          0, 0.00003385, 0, 0.002017, 0.0003288, 0, 0.0002128, 0.002384, 0.004376, 0.000972,
          0.0001064, 0.00205, 0.003772, 0.03292, 0.1652, 0.01561, 0.03041, 0.05095, 0.00191,
          0.001635, 0.00001934, 0, 0.0008221, 0.001596,
        ],
        insurance: [
          0, 0.00002662, 0, 0.001224, 0.0005678, 0.00002662, 0.0001242, 0.00275, 0.003771, 0.001357,
          0.0003283, 0.00299, 0.005802, 0.02951, 0.242, 0.09207, 0.02486, 0.03328, 0.001437,
          0.000763, 0.0001065, 0, 0.0004968, 0.00165,
        ],
        real_estate: [
          0, 0.00001524, 0, 0.0003642, 0.0003269, 0.0009723, 0.000105, 0.002359, 0.1009, 0.0005759,
          0.0002761, 0.0003218, 0.00106, 0.004702, 0.01004, 0.001668, 0.04117, 0.01581, 0.005688,
          0.00083, 0.000003388, 0, 0.000003388, 0.0001186,
        ],
        admin_support: [
          0.00257, 0.0003482, 0.00001857, 0.005724, 0.006168, 0.005346, 0.001887, 0.008668, 0.0107,
          0.009968, 0.006191, 0.02355, 0.005012, 0.02915, 0.008898, 0.01041, 0.03082, 0.1128,
          0.008759, 0.001507, 0.0001254, 0, 0.0001091, 0.001509,
        ],
        public_admin: [
          0.0007532, 0.001283, 0.007433, 0.002834, 0.003912, 0.006192, 0.01069, 0.0217, 0.03214,
          0.01213, 0.002815, 0.003189, 0.00647, 0.0354, 0.0088, 0.006571, 0.02614, 0.03892, 0.02207,
          0.01736, 0.001197, 0, 0.00675, 0.001091,
        ],
        education: [
          0.0001823, 0.0004536, 0.003755, 0.00192, 0.00111, 0.0004374, 0.0003078, 0.01421, 0.01851,
          0.007222, 0.001499, 0.0106, 0.0006035, 0.01678, 0.002054, 0.008372, 0.005675, 0.01529,
          0.01135, 0.0894, 0.002135, 0, 0.00147, 0.0008749,
        ],
        health: [
          0.0002187, 0.0002916, 0.009522, 0.01179, 0.01043, 0.002014, 0.0005964, 0.01208, 0.007746,
          0.04277, 0.005788, 0.0002286, 0.001246, 0.01097, 0.008121, 0.001286, 0.013, 0.02958,
          0.001889, 0.005188, 0.09818, 0, 0.0001126, 0.004045,
        ],
        social_care: [
          0.0008575, 0.0002401, 0.01938, 0.007209, 0.007575, 0.001841, 0.001458, 0.01307, 0.01179,
          0.02416, 0.003333, 0.0005259, 0.002578, 0.01577, 0.009192, 0.002984, 0.02941, 0.04308,
          0.002978, 0.009387, 0.02649, 0.003321, 0.0001143, 0.006128,
        ],
        arts_sport: [
          0.001378, 0.00003901, 0.006579, 0.007567, 0.006592, 0.002613, 0.001768, 0.01824, 0.01954,
          0.02858, 0.004057, 0.00234, 0.00641, 0.03534, 0.005981, 0.00195, 0.015, 0.04315, 0.003719,
          0.00247, 0.007411, 0, 0.08565, 0.01208,
        ],
        personal_household: [
          0.0004408, 0.0001624, 0.001075, 0.007695, 0.0129, 0.001353, 0.001438, 0.02035, 0.01237,
          0.01972, 0.003348, 0.001933, 0.001779, 0.01706, 0.01591, 0.002823, 0.05972, 0.03364,
          0.006055, 0.003696, 0, 0, 0.002799, 0.03633,
        ],
      }),
      from.eurostatNaio.at(
        'Eurostat naio_10_cp1700, stk_flow DOM: flow from the products of the seller made in the country into the buyer, share of the output (P1) of the buyer',
        2023,
        note.sectorInputs,
      ),
    ),
    modelled(
      list('share', {
        agri: {
          hotels: 0.00001288,
          food_service: 0.00001288,
          legal_account: 0.0007275,
          prof_other: 0.02786,
        },
        mining: { hotels: 0, food_service: 0, legal_account: 0.003819, prof_other: 0.03262 },
        mfg_food: {
          hotels: 0.00003397,
          food_service: 0.00003397,
          legal_account: 0.0102,
          prof_other: 0.02736,
        },
        mfg_light: {
          hotels: 0.00001423,
          food_service: 0.00001423,
          legal_account: 0.004655,
          prof_other: 0.02587,
        },
        mfg_process: {
          hotels: 0.00009987,
          food_service: 0.00009987,
          legal_account: 0.006875,
          prof_other: 0.02925,
        },
        mfg_metal: {
          hotels: 0.0002307,
          food_service: 0.0002307,
          legal_account: 0.008348,
          prof_other: 0.02611,
        },
        mfg_elec_veh: {
          hotels: 0.000106,
          food_service: 0.000106,
          legal_account: 0.006767,
          prof_other: 0.03048,
        },
        utilities: { hotels: 0, food_service: 0, legal_account: 0.002023, prof_other: 0.04733 },
        construction: {
          hotels: 0.0004337,
          food_service: 0.0004337,
          legal_account: 0.00366,
          prof_other: 0.02119,
        },
        wholesale: {
          hotels: 0.0006831,
          food_service: 0.0006831,
          legal_account: 0.008549,
          prof_other: 0.01541,
        },
        retail: {
          hotels: 0.0002638,
          food_service: 0.0002638,
          legal_account: 0.01363,
          prof_other: 0.03242,
        },
        transport: {
          hotels: 0.001668,
          food_service: 0.001668,
          legal_account: 0.003263,
          prof_other: 0.02274,
        },
        logistics: {
          hotels: 0.000678,
          food_service: 0.000678,
          legal_account: 0.001631,
          prof_other: 0.0154,
        },
        hotels: {
          agri: 0.003875,
          mining: 0.0009317,
          mfg_food: 0.07905,
          mfg_light: 0.001323,
          mfg_process: 0.004111,
          mfg_metal: 0.001668,
          mfg_elec_veh: 0.002174,
          utilities: 0.04101,
          construction: 0.01697,
          wholesale: 0.07436,
          retail: 0.009512,
          transport: 0.0008574,
          logistics: 0.008486,
          hotels: 0.0008203,
          food_service: 0.0008203,
          info_comms: 0.01695,
          banking: 0.01049,
          insurance: 0.0021,
          real_estate: 0.07491,
          legal_account: 0.002653,
          prof_other: 0.009134,
          admin_support: 0.03827,
          public_admin: 0.005225,
          education: 0.003274,
          health: 0.0007156,
          social_care: 0,
          arts_sport: 0.0001148,
          personal_household: 0.007035,
        },
        food_service: {
          agri: 0.003875,
          mining: 0.0009317,
          mfg_food: 0.07905,
          mfg_light: 0.001323,
          mfg_process: 0.004111,
          mfg_metal: 0.001668,
          mfg_elec_veh: 0.002174,
          utilities: 0.04101,
          construction: 0.01697,
          wholesale: 0.07436,
          retail: 0.009512,
          transport: 0.0008574,
          logistics: 0.008486,
          hotels: 0.0008203,
          food_service: 0.0008203,
          info_comms: 0.01695,
          banking: 0.01049,
          insurance: 0.0021,
          real_estate: 0.07491,
          legal_account: 0.002653,
          prof_other: 0.009134,
          admin_support: 0.03827,
          public_admin: 0.005225,
          education: 0.003274,
          health: 0.0007156,
          social_care: 0,
          arts_sport: 0.0001148,
          personal_household: 0.007035,
        },
        info_comms: {
          hotels: 0.0003337,
          food_service: 0.0003337,
          legal_account: 0.007252,
          prof_other: 0.02465,
        },
        banking: {
          hotels: 0.0001838,
          food_service: 0.0001838,
          legal_account: 0.03084,
          prof_other: 0.05173,
        },
        insurance: {
          hotels: 0.0001819,
          food_service: 0.0001819,
          legal_account: 0.02215,
          prof_other: 0.05218,
        },
        real_estate: {
          hotels: 0.00002202,
          food_service: 0.00002202,
          legal_account: 0.01769,
          prof_other: 0.02615,
        },
        legal_account: {
          agri: 0,
          mining: 0.00008636,
          mfg_food: 0,
          mfg_light: 0.004394,
          mfg_process: 0.001979,
          mfg_metal: 0.00003239,
          mfg_elec_veh: 0.00001439,
          utilities: 0.006038,
          construction: 0.008424,
          wholesale: 0.001929,
          retail: 0.0008564,
          transport: 0.003627,
          logistics: 0.003393,
          hotels: 0.0002393,
          food_service: 0.0002393,
          info_comms: 0.03498,
          banking: 0.009255,
          insurance: 0.001576,
          real_estate: 0.03865,
          legal_account: 0.1395,
          prof_other: 0.1639,
          admin_support: 0.03316,
          public_admin: 0.01909,
          education: 0.002044,
          health: 0.00002879,
          social_care: 0,
          arts_sport: 0.00008636,
          personal_household: 0.007136,
        },
        prof_other: {
          agri: 0.00006942,
          mining: 0.0001286,
          mfg_food: 0.0003635,
          mfg_light: 0.005192,
          mfg_process: 0.005086,
          mfg_metal: 0.004699,
          mfg_elec_veh: 0.004051,
          utilities: 0.007675,
          construction: 0.008934,
          wholesale: 0.009499,
          retail: 0.002634,
          transport: 0.00398,
          logistics: 0.005969,
          hotels: 0.0002394,
          food_service: 0.0002394,
          info_comms: 0.04796,
          banking: 0.009401,
          insurance: 0.001848,
          real_estate: 0.03093,
          legal_account: 0.06994,
          prof_other: 0.1109,
          admin_support: 0.03732,
          public_admin: 0.01574,
          education: 0.006256,
          health: 0.001785,
          social_care: 0,
          arts_sport: 0.000392,
          personal_household: 0.00461,
        },
        admin_support: {
          hotels: 0.00146,
          food_service: 0.00146,
          legal_account: 0.03181,
          prof_other: 0.05267,
        },
        public_admin: {
          hotels: 0.0006441,
          food_service: 0.0006441,
          legal_account: 0.006962,
          prof_other: 0.02178,
        },
        education: {
          hotels: 0.00212,
          food_service: 0.00212,
          legal_account: 0.0005266,
          prof_other: 0.003317,
        },
        health: {
          hotels: 0.001266,
          food_service: 0.001266,
          legal_account: 0.002387,
          prof_other: 0.004624,
        },
        social_care: {
          hotels: 0.004733,
          food_service: 0.004733,
          legal_account: 0.003562,
          prof_other: 0.007529,
        },
        arts_sport: {
          hotels: 0.01742,
          food_service: 0.01742,
          legal_account: 0.00392,
          prof_other: 0.02745,
        },
        personal_household: {
          hotels: 0.0004369,
          food_service: 0.0004369,
          legal_account: 0.005634,
          prof_other: 0.01432,
        },
      }),
      from.eurostatNaio.at(
        'Eurostat naio_10_cp1700, stk_flow DOM: flow from the products of the seller made in the country into the buyer, share of the output (P1) of the buyer',
        2023,
        note.sectorInputs2,
      ),
      method.naioSplit,
    ),
  ),
  soldToHouseholds: joined(
    measured(
      list('share', {
        agri: 0.24092,
        mining: 0.42872,
        mfg_food: 0.43624,
        mfg_light: 0.25471,
        mfg_process: 0.13257,
        mfg_metal: 0.013133,
        mfg_elec_veh: 0.09035,
        utilities: 0.31255,
        construction: 0.012069,
        wholesale: 0.14616,
        retail: 0.63911,
        transport: 0.19304,
        logistics: 0.019324,
        info_comms: 0.10295,
        banking: 0.24192,
        insurance: 0.44738,
        real_estate: 0.63187,
        admin_support: 0.12453,
        public_admin: 0.020116,
        education: 0.11354,
        health: 0.18184,
        social_care: 0.40898,
        arts_sport: 0.48571,
        personal_household: 0.53967,
      }),
      from.eurostatNaio.at(
        {
          agri: 'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_A01 + CPA_A02 + CPA_A03',
          mining:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_B',
          mfg_food:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_C10-12',
          mfg_light:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_C13-15 + CPA_C16 + CPA_C17 + CPA_C18 + CPA_C31_32',
          mfg_process:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_C19 + CPA_C20 + CPA_C21 + CPA_C22 + CPA_C23',
          mfg_metal:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_C24 + CPA_C25 + CPA_C28 + CPA_C33',
          mfg_elec_veh:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_C26 + CPA_C27 + CPA_C29 + CPA_C30',
          utilities:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_D + CPA_E36 + CPA_E37-39',
          construction:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_F',
          wholesale:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_G46',
          retail:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_G45 + CPA_G47',
          transport:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_H49 + CPA_H50 + CPA_H51',
          logistics:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_H52 + CPA_H53',
          info_comms:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_J58 + CPA_J59_60 + CPA_J61 + CPA_J62_63',
          banking:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_K64 + CPA_K66',
          insurance:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_K65',
          real_estate:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_L68A + CPA_L68B',
          admin_support:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_N77 + CPA_N78 + CPA_N79 + CPA_N80-82',
          public_admin:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_O + CPA_U',
          education:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_P',
          health:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_Q86',
          social_care:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_Q87_88',
          arts_sport:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_R90-92 + CPA_R93',
          personal_household:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_S94 + CPA_S95 + CPA_S96 + CPA_T',
        },
        2023,
        {
          real_estate:
            'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government spending. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on',
          rest: 'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government spending',
        },
      ),
    ),
    modelled(
      list('share', {
        hotels: 0.82367,
        food_service: 0.82367,
        legal_account: 0.0076036,
        prof_other: 0.016973,
      }),
      from.eurostatNaio.at(
        {
          legal_account:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_M69_70',
          prof_other:
            'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_M71 + CPA_M72 + CPA_M73 + CPA_M74_75 + CPA_M69_70',
          rest: 'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products CPA_I',
        },
        2023,
        note.sectorHouseholdShare2,
      ),
      method.sectorSharedCode,
    ),
  ),
  soldToTheState: joined(
    measured(
      list('share', {
        agri: 0.0003151,
        mining: 0.0008467,
        mfg_food: 0.003333,
        mfg_light: 0.008025,
        mfg_process: 0.02796,
        mfg_metal: 0.001831,
        mfg_elec_veh: 0.006918,
        utilities: 0.005983,
        construction: 0.0001598,
        wholesale: 0.01351,
        retail: 0.02359,
        transport: 0.002856,
        logistics: 0.01455,
        info_comms: 0.02429,
        banking: 0.0001024,
        insurance: 0.00007936,
        real_estate: 0.001035,
        admin_support: 0.0003992,
        public_admin: 0.7639,
        education: 0.7308,
        health: 0.7091,
        social_care: 0.7036,
        arts_sport: 0.3322,
        personal_household: 0.2636,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, DE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DE products in DE over the output of the industries',
        2024,
        note.sectorStateShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.0008775,
        food_service: 0.0008775,
        legal_account: 0.0001298,
        prof_other: 0.03565,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, DE: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of DE products in DE over the output of the industries',
        2024,
        note.sectorStateShare,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAsInvestment: joined(
    measured(
      list('share', {
        agri: 0.009172,
        mining: 0.01619,
        mfg_food: 0.002732,
        mfg_light: 0.08585,
        mfg_process: 0.03777,
        mfg_metal: 0.1353,
        mfg_elec_veh: 0.1023,
        utilities: 0.03844,
        construction: 0.5826,
        wholesale: 0.04112,
        retail: 0.03046,
        transport: 0.003257,
        logistics: 0.00608,
        info_comms: 0.09039,
        banking: 0.001492,
        insurance: 0.001372,
        real_estate: 0.01234,
        admin_support: 0.0349,
        public_admin: 0.01137,
        education: 0.04419,
        health: 0.01032,
        social_care: 0.0007271,
        arts_sport: 0.02628,
        personal_household: 0.002229,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, DE: gross fixed capital formation (P51G) of DE products in DE over the output of the industries',
        2024,
        {
          agri: 'Without changes in inventories, 1.4% of output here.',
          mining: 'Without changes in inventories, -3.9% of output here.',
          mfg_food: 'Without changes in inventories, 4.9% of output here.',
          mfg_light: 'Without changes in inventories, -7.1% of output here.',
          mfg_process: 'Without changes in inventories, -12.5% of output here.',
          mfg_metal: 'Without changes in inventories, 1.0% of output here.',
          mfg_elec_veh: 'Without changes in inventories, 3.6% of output here.',
          utilities: 'Without changes in inventories, 0.4% of output here.',
          construction: 'Without changes in inventories, 1.6% of output here.',
          wholesale: 'Without changes in inventories, -0.1% of output here.',
          transport: 'Without changes in inventories, -2.7% of output here.',
          logistics: 'Without changes in inventories, -0.0% of output here.',
          education: 'Without changes in inventories, -0.0% of output here.',
          arts_sport: 'Without changes in inventories, 1.6% of output here.',
          rest: 'Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.000279,
        food_service: 0.000279,
        legal_account: 0.00995,
        prof_other: 0.1546,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, DE: gross fixed capital formation (P51G) of DE products in DE over the output of the industries',
        2024,
        {
          legal_account:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, -0.0% of output here.',
          prof_other:
            'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, 0.0% of output here.',
          rest: 'FIGARO gives this kind of business together with another; both get the figure of the group. Without changes in inventories, -0.5% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAbroad: joined(
    modelled(
      list('share', {
        agri: 0.079784,
        mining: 0.12993,
        mfg_food: 0.19474,
        mfg_light: 0.29805,
        mfg_process: 0.40721,
        mfg_metal: 0.31428,
        mfg_elec_veh: 0.44388,
        utilities: 0.052693,
        construction: 0.0064491,
        transport: 0.40333,
        logistics: 0.080442,
        info_comms: 0.14254,
        real_estate: 0.0065957,
        public_admin: 6.8293e-9,
        education: 0.020594,
        arts_sport: 0.053923,
        personal_household: 0.0058232,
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
        wholesale: 0.24073,
        retail: 0.24073,
        hotels: 0.090324,
        food_service: 0.090324,
        banking: 0.21908,
        insurance: 0.21908,
        legal_account: 0.15096,
        prof_other: 0.15096,
        admin_support: 0.15096,
        health: 0.0018858,
        social_care: 0.0018858,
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
    table(
      'share',
      GROUPS,
    )({
      agri: [0.79707, 0.013476, 0.039977, 0.005715, 0.004605, 0.020016, 0.078157, 0.040984],
      mining: [0, 0.646221, 0.035506, 0, 0, 0, 0.291183, 0.02709],
      mfg_food: [0.014027, 0.478611, 0.106528, 0.058943, 0.038612, 0.068825, 0.174714, 0.059741],
      mfg_light: [0.004386, 0.577164, 0.059911, 0.020466, 0, 0.085823, 0.19666, 0.055589],
      mfg_process: [0.002139, 0.362208, 0.071692, 0.017618, 0.005632, 0.089198, 0.370296, 0.081216],
      mfg_metal: [0.002397, 0.53342, 0.03398, 0.014882, 0.002234, 0.079166, 0.268814, 0.065107],
      mfg_elec_veh: [
        0.001319, 0.397812, 0.058347, 0.023939, 0.000788, 0.075629, 0.390522, 0.051644,
      ],
      utilities: [0, 0, 0.37843, 0.007282, 0, 0.134706, 0.412535, 0.067047],
      construction: [0, 0, 0.688115, 0.003515, 0, 0.051269, 0.196224, 0.060878],
      wholesale: [0.00209, 0.021071, 0.107387, 0.170083, 0, 0.19386, 0.37016, 0.135349],
      retail: [0.000852, 0.072183, 0.081689, 0.589824, 0, 0.074049, 0.12065, 0.060753],
      transport: [0, 0, 0.657628, 0.029514, 0.027312, 0.112485, 0.131339, 0.041722],
      logistics: [0, 0, 0.375391, 0.029227, 0.019086, 0.35185, 0.168359, 0.056087],
      hotels: [0.009753, 0.013605, 0.01642, 0.569496, 0, 0.178413, 0.101113, 0.1112],
      food_service: [0, 0.01445, 0.021575, 0.806357, 0, 0.013754, 0.046303, 0.097561],
      info_comms: [0.000161, 0.011699, 0.00751, 0.007171, 0.003641, 0.064683, 0.834069, 0.071067],
      banking: [0.000175, 0, 0.004697, 0.013436, 0, 0.197901, 0.682017, 0.101774],
      insurance: [0, 0, 0, 0, 0, 0.292278, 0.620668, 0.087054],
      real_estate: [0.004498, 0.003004, 0.04171, 0.038835, 0, 0.136945, 0.669278, 0.10573],
      legal_account: [0.000272, 0, 0.001641, 0.000745, 0, 0.16223, 0.807665, 0.027447],
      prof_other: [0.000289, 0.019739, 0.022338, 0.007385, 0.004838, 0.069506, 0.801953, 0.073951],
      admin_support: [0.05516, 0.019612, 0.043965, 0.494403, 0, 0.155405, 0.172622, 0.058833],
      public_admin: [0.008925, 0.01154, 0.080576, 0.021261, 0.514103, 0.148274, 0.151176, 0.064146],
      education: [0.001497, 0.001018, 0.036739, 0.011536, 0.717595, 0.045214, 0.14566, 0.040739],
      health: [0.002272, 0.003356, 0.036315, 0.013817, 0.64369, 0.050288, 0.231222, 0.01904],
      social_care: [0.005372, 0.004897, 0.071598, 0.028571, 0.702492, 0.040625, 0.108392, 0.038051],
      arts_sport: [0.009104, 0.014481, 0.015625, 0.179819, 0, 0.147968, 0.575525, 0.05748],
      personal_household: [0.006745, 0.033569, 0.040829, 0.678215, 0, 0.039664, 0.16228, 0.038698],
    }),
    method.groupBySectorCluster,
    from.iloModel.at(
      'median of the same shares in 11 surveyed countries (income level and region) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
      2025,
      note.groupBySector2,
    ),
  ),
  buildsFor: joined(
    estimated(
      list('share', { homes_new: 0.351, homes_renovation: 0.26 }),
      method.constructionShareSplit,
      from.eurostatNamaA64P5.at(
        {
          homes_new:
            'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, 2023: dwellings (N111G), all industries, times 1 - 0.426, the share of repairs and improvements in homes in the US and the UK, over N111G + N112G',
          homes_renovation:
            'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, 2023: dwellings (N111G), all industries, times 0.426, the share of repairs and improvements in homes in the US and the UK, over N111G + N112G',
        },
        2023,
        note.constructionShareByBuyer3,
      ),
    ),
    measured(
      list('share', { business: 0.228, state: 0.161 }),
      from.eurostatNamaA64P5.at(
        {
          business:
            'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, 2023: other buildings and structures (N112G) of all industries less O, P and Q, over N111G + N112G',
          state:
            'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, 2023: other buildings and structures (N112G) of public administration, education and health (O, P, Q), over N111G + N112G',
        },
        2023,
        note.constructionShareByBuyer4,
      ),
      method.constructionShare,
    ),
  ),
  capital: measured(
    list('ratio', {
      agri: 5.2888,
      mining: 2.2599,
      mfg_food: 1.3107,
      mfg_light: 1.3107,
      mfg_process: 1.3107,
      mfg_metal: 1.3107,
      mfg_elec_veh: 1.3107,
      utilities: 5.2054,
      construction: 0.4831,
      wholesale: 0.8263,
      retail: 0.8263,
      transport: 4.2425,
      logistics: 4.2425,
      hotels: 1.1363,
      food_service: 1.1363,
      info_comms: 1.1611,
      banking: 1.6001,
      insurance: 1.6001,
      real_estate: 1.3942,
      legal_account: 0.9411,
      prof_other: 0.9411,
      admin_support: 1.6458,
      public_admin: 4.122,
      education: 2.4214,
      health: 2.281,
      social_care: 2.281,
      arts_sport: 5.3294,
      personal_household: 0.9325,
    }),
    from.eurostatNfaIndustry.at(
      {
        agri: 'Eurostat nama_10_nfa_st, NACE A, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        mining:
          'Eurostat nama_10_nfa_st, NACE B, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        utilities:
          'Eurostat nama_10_nfa_st, NACE D+E, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        construction:
          'Eurostat nama_10_nfa_st, NACE F, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        wholesale:
          'Eurostat nama_10_nfa_st, NACE G, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        retail:
          'Eurostat nama_10_nfa_st, NACE G, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        transport:
          'Eurostat nama_10_nfa_st, NACE H, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        logistics:
          'Eurostat nama_10_nfa_st, NACE H, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        hotels:
          'Eurostat nama_10_nfa_st, NACE I, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        food_service:
          'Eurostat nama_10_nfa_st, NACE I, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        info_comms:
          'Eurostat nama_10_nfa_st, NACE J, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        banking:
          'Eurostat nama_10_nfa_st, NACE K, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        insurance:
          'Eurostat nama_10_nfa_st, NACE K, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        real_estate:
          'Eurostat nama_10_nfa_st, NACE L, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        legal_account:
          'Eurostat nama_10_nfa_st, NACE M, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        prof_other:
          'Eurostat nama_10_nfa_st, NACE M, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        admin_support:
          'Eurostat nama_10_nfa_st, NACE N, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        public_admin:
          'Eurostat nama_10_nfa_st, NACE O, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        education:
          'Eurostat nama_10_nfa_st, NACE P, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        health:
          'Eurostat nama_10_nfa_st, NACE Q, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        social_care:
          'Eurostat nama_10_nfa_st, NACE Q, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        arts_sport:
          'Eurostat nama_10_nfa_st, NACE R, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        personal_household:
          'Eurostat nama_10_nfa_st, NACE S+T, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
        rest: 'Eurostat nama_10_nfa_st, NACE C, N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), 2023, over nama_10_a64 B1G CP_MNAC of the same',
      },
      2023,
      {
        mfg_food:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it',
        mfg_light:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it',
        mfg_process:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it',
        mfg_metal:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it',
        mfg_elec_veh:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section C, shared by the kinds of business in it',
        wholesale:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section G, shared by the kinds of business in it',
        retail:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section G, shared by the kinds of business in it',
        transport:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section H, shared by the kinds of business in it',
        logistics:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section H, shared by the kinds of business in it',
        hotels:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section I, shared by the kinds of business in it',
        food_service:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section I, shared by the kinds of business in it',
        banking:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section K, shared by the kinds of business in it',
        insurance:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section K, shared by the kinds of business in it',
        legal_account:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section M, shared by the kinds of business in it',
        prof_other:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section M, shared by the kinds of business in it',
        health:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section Q, shared by the kinds of business in it',
        social_care:
          'Machines, buildings other than homes, roads and software, as years of what this kind of business adds; the ratio of NACE section Q, shared by the kinds of business in it',
        rest: 'Machines, buildings other than homes, roads and software, as years of what this kind of business adds',
      },
    ),
    method.capitalPerValueAdded,
  ),
  householdsBuy: joined(
    measured(
      list('share', {
        agri: 0.01704,
        mining: 0.003196,
        mfg_food: 0.07914,
        mfg_light: 0.03829,
        mfg_process: 0.04956,
        mfg_metal: 0.01433,
        mfg_elec_veh: 0.07703,
        utilities: 0.04941,
        construction: 0.004991,
        wholesale: 0.0444,
        retail: 0.1015,
        transport: 0.02528,
        logistics: 0.006528,
        info_comms: 0.02934,
        banking: 0.0299,
        insurance: 0.03031,
        real_estate: 0.1706,
        admin_support: 0.03348,
        public_admin: 0.007478,
        education: 0.01197,
        health: 0.03479,
        social_care: 0.0277,
        arts_sport: 0.01667,
        personal_household: 0.03331,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdBuys,
    ),
    modelled(
      list('share', {
        hotels: 0.01187,
        food_service: 0.04077,
        legal_account: 0.0003235,
        prof_other: 0.01074,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries I',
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
        agri: 0.3806,
        mining: 0.6818,
        mfg_food: 0.2507,
        mfg_light: 0.3433,
        mfg_process: 0.1916,
        mfg_metal: 0.1512,
        mfg_elec_veh: 0.2641,
        utilities: 0.02162,
        construction: 0.02546,
        wholesale: 0.0178,
        retail: 0.02924,
        transport: 0.1225,
        logistics: 0.04123,
        info_comms: 0.2196,
        banking: 0.2703,
        insurance: 0.0002428,
        real_estate: 0.0001406,
        admin_support: 0.2118,
        public_admin: 0.02516,
        education: 0.0157,
        health: 0.002787,
        social_care: 0.0003227,
        arts_sport: 0.06295,
        personal_household: 0.002363,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdImport,
    ),
    modelled(
      list('share', {
        hotels: 0.0009709,
        food_service: 0.0009709,
        legal_account: 0.1233,
        prof_other: 0.05518,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest DE, P3_S14, industries I',
        },
        2024,
        note.householdImportShare,
      ),
      method.householdImport,
    ),
  ),
};
