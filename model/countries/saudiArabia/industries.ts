/** Written by scripts/world/convert.mjs. */
import { GROUPS } from '../../kit/names';
import { estimated, joined, measured, modelled } from '../../kit/number';
import { list, table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Industries } from '../../kit/sections';
import { worldSupply } from '../../work/supply';

export const industries: Industries = {
  valueAdded: joined(
    measured(
      list('of GDP', {
        agri: 0.025067,
        construction: 0.077103,
        info_comms: 0.026336,
        real_estate: 0.056161,
      }),
      from.oecdNamain10.at(
        {
          agri: 'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group A, current prices, divided by GDP',
          construction:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group F, current prices, divided by GDP',
          info_comms:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group J, current prices, divided by GDP',
          real_estate:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group L, current prices, divided by GDP',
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
        mfg_food: 0.030402,
        mfg_light: 0.035051,
        mfg_process: 0.026987,
        mfg_metal: 0.04303,
        mfg_elec_veh: 0.025574,
        wholesale: 0.022162,
        retail: 0.067226,
        transport: 0.014113,
        logistics: 0.0089353,
        hotels: 0.0083232,
        food_service: 0.025963,
        banking: 0.033392,
        insurance: 0.0079701,
        legal_account: 0.0032116,
        prof_other: 0.0071807,
        admin_support: 0.013996,
        public_admin: 0.075302,
        education: 0.044846,
        health: 0.020509,
        social_care: 0.01195,
        arts_sport: 0.00033676,
        personal_household: 0.019755,
      }),
      method.sectorSplit,
      from.oecdNamain10.at(
        {
          mfg_food:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
          mfg_light:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
          mfg_process:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
          mfg_metal:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
          mfg_elec_veh:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group C, current prices, divided by GDP',
          banking:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group K, current prices, divided by GDP',
          insurance:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group K, current prices, divided by GDP',
          legal_account:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group M_N, current prices, divided by GDP',
          prof_other:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group M_N, current prices, divided by GDP',
          admin_support:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group M_N, current prices, divided by GDP',
          public_admin:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group OTQ, current prices, divided by GDP',
          education:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group OTQ, current prices, divided by GDP',
          health:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group OTQ, current prices, divided by GDP',
          social_care:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group OTQ, current prices, divided by GDP',
          arts_sport:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group RTU, current prices, divided by GDP',
          personal_household:
            'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group RTU, current prices, divided by GDP',
          rest: 'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group GTI, current prices, divided by GDP',
        },
        2024,
        'Group value added is measured; the split between the kinds of business inside the group follows employment',
      ),
    ),
    estimated(
      list('of GDP', { mining: 0.20068, utilities: 0.013873 }),
      method.sectorUn,
      from.unAmaBranches.at(
        'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 C-E less D, over GDP, 2024',
        2024,
        'Mining and utilities together are 21.5% of GDP. What the ground earns is 22.8% of GDP (World Bank, mean of 2019 to 2021); utilities of this size would usually add 1.6%. The branch is too small for both, so each was cut to 88%.',
      ),
    ),
  ),
  paysEmployees: estimated(
    list('ratio', {
      agri: 0.2649,
      mining: 0.04969,
      mfg_food: 0.2178,
      mfg_light: 0.2178,
      mfg_process: 0.2178,
      mfg_metal: 0.2178,
      mfg_elec_veh: 0.2178,
      utilities: 0.1175,
      construction: 0.3897,
      wholesale: 0.2984,
      retail: 0.2984,
      transport: 0.41,
      logistics: 0.41,
      hotels: 0.3804,
      food_service: 0.3804,
      info_comms: 0.2949,
      banking: 0.1817,
      insurance: 0.1817,
      real_estate: 0.07081,
      legal_account: 0.4054,
      prof_other: 0.4054,
      admin_support: 0.4545,
      public_admin: 0.7643,
      education: 0.7374,
      health: 0.7677,
      social_care: 0.7677,
      arts_sport: 0.6144,
      personal_household: 0.5778,
    }),
    method.fillMedian,
    from.ourFill.at('Median of 4 countries: Arab States, High income', 2026),
  ),
  workForThemselves: estimated(
    list('share', {
      agri: 0.4619,
      mining: 0,
      mfg_food: 0.07007,
      mfg_light: 0.0829,
      mfg_process: 0.06243,
      mfg_metal: 0.07007,
      mfg_elec_veh: 0.05673,
      utilities: 0.002834,
      construction: 0.2305,
      wholesale: 0.107,
      retail: 0.128,
      transport: 0.1227,
      logistics: 0.08623,
      hotels: 0.09325,
      food_service: 0.1281,
      info_comms: 0.1084,
      banking: 0.03795,
      insurance: 0.01175,
      real_estate: 0.2446,
      legal_account: 0.2499,
      prof_other: 0.2491,
      admin_support: 0.1198,
      public_admin: 0,
      education: 0.03823,
      health: 0.06405,
      social_care: 0.05302,
      arts_sport: 0.205,
      personal_household: 0.3165,
    }),
    method.fillMedian,
    from.ourFill.at(
      {
        mining: 'Median of 52 countries: High income',
        utilities: 'Median of 52 countries: High income',
        real_estate: 'Median of 51 countries: High income',
        legal_account: 'Median of 52 countries: High income',
        prof_other: 'Median of 52 countries: High income',
        admin_support: 'Median of 52 countries: High income',
        health: 'Median of 52 countries: High income',
        social_care: 'Median of 52 countries: High income',
        arts_sport: 'Median of 52 countries: High income',
        rest: 'Median of 53 countries: High income',
      },
      2026,
    ),
  ),
  workers: joined(
    estimated(
      list('share', {
        mfg_food: 0.013479,
        mfg_light: 0.028615,
        mfg_process: 0.025845,
        mfg_metal: 0.019736,
        mfg_elec_veh: 0.0033883,
        transport: 0.022899,
        logistics: 0.01735,
      }),
      method.timSplit,
      from.oecdTim2025.at(
        {
          mfg_food:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY C10T12 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_light:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY C13T15 + C16T18 + C31T33 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_process:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY C19 + C20_21 + C22 + C23 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_metal:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY C24_25 + C28 over section C, 2022, times the ILO share of section C (9.1%)',
          mfg_elec_veh:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY C26_27 + C29_30 over section C, 2022, times the ILO share of section C (9.1%)',
          transport:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY H49 + H50 + H51 over section H, 2022, times the ILO share of section H (4.0%)',
          logistics:
            'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY H52 + H53 over section H, 2022, times the ILO share of section H (4.0%)',
        },
        2022,
        {
          transport:
            'The size of section H is the one we had from the ILO; how it divides inside comes from the OECD.',
          logistics:
            'The size of section H is the one we had from the ILO; how it divides inside comes from the OECD.',
          rest: 'The size of section C is the one we had from the ILO; how it divides inside comes from the OECD.',
        },
      ),
    ),
    estimated(
      list('share', {
        agri: 0.02521,
        mining: 0.008945,
        utilities: 0.008521,
        construction: 0.119817,
        wholesale: 0.038702,
        retail: 0.117399,
        hotels: 0.014535,
        food_service: 0.045339,
        info_comms: 0.011649,
        banking: 0.009301,
        insurance: 0.00222,
        real_estate: 0.007946,
        legal_account: 0.007936,
        prof_other: 0.017744,
        admin_support: 0.034586,
        public_admin: 0.106894,
        education: 0.06366,
        health: 0.029113,
        social_care: 0.016964,
        arts_sport: 0.003054,
        personal_household: 0.179153,
      }),
      method.sectorSplitCluster,
      from.iloModel.at(
        'split by cluster medians of EMP_TEMP_SEX_EC2_NB_A; EMP_2EMP_SEX_ECO_NB_A for the sections',
        2025,
        note.employmentBySector5,
      ),
    ),
  ),
  soldToHouseholds: estimated(
    list('share', {
      agri: 0.17952,
      mining: 0.006641,
      mfg_food: 0.39947,
      mfg_light: 0.099361,
      mfg_process: 0.060646,
      mfg_metal: 0.010149,
      mfg_elec_veh: 0.049085,
      utilities: 0.255,
      construction: 0.0056038,
      wholesale: 0.17899,
      retail: 0.70073,
      transport: 0.1482,
      logistics: 0.039782,
      hotels: 0.72653,
      food_service: 0.80582,
      info_comms: 0.1348,
      banking: 0.24301,
      insurance: 0.58286,
      real_estate: 0.69245,
      legal_account: 0.02387,
      prof_other: 0.020264,
      admin_support: 0.095626,
      public_admin: 0.013705,
      education: 0.12665,
      health: 0.18598,
      social_care: 0.21384,
      arts_sport: 0.47691,
      personal_household: 0.49433,
    }),
    method.fillMedian,
    from.ourFill.at(
      {
        mining: 'Median of 37 countries: High income',
        mfg_light: 'Median of 37 countries: High income',
        mfg_process: 'Median of 37 countries: High income',
        mfg_elec_veh: 'Median of 37 countries: High income',
        utilities: 'Median of 37 countries: High income',
        retail: 'Median of 37 countries: High income',
        transport: 'Median of 37 countries: High income',
        logistics: 'Median of 37 countries: High income',
        real_estate: 'Median of 37 countries: High income',
        personal_household: 'Median of 37 countries: High income',
        rest: 'Median of 38 countries: High income',
      },
      2020,
      note.sectorHouseholdShare,
    ),
  ),
  soldToTheState: joined(
    measured(
      list('share', {
        agri: 0.0003614,
        mining: 0.004118,
        mfg_food: 0.02844,
        mfg_light: 0.01433,
        mfg_process: 0.01282,
        mfg_metal: 0.01271,
        mfg_elec_veh: 0.006531,
        utilities: 0.249,
        construction: 0.006277,
        wholesale: 0.01525,
        retail: 0.01883,
        transport: 0.1784,
        logistics: 0.31,
        info_comms: 0.06354,
        banking: 0.0001698,
        insurance: 0,
        real_estate: 0.09244,
        admin_support: 0.3641,
        public_admin: 0.9722,
        education: 0.8117,
        health: 0.1251,
        social_care: 0.2367,
        arts_sport: 0.7331,
        personal_household: 0.09957,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, SA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SA products in SA over the output of the industries',
        2024,
        note.sectorStateShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.2497,
        food_service: 0.2497,
        legal_account: 0.07228,
        prof_other: 0.2196,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, SA: final consumption of the state and of non-profits serving households (P3_S13 + P3_S15) of SA products in SA over the output of the industries',
        2024,
        note.sectorStateShare,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAsInvestment: joined(
    measured(
      list('share', {
        agri: 0,
        mining: 0.0002886,
        mfg_food: 0.000773,
        mfg_light: 0.2438,
        mfg_process: 0.04336,
        mfg_metal: 0.4655,
        mfg_elec_veh: 0.6168,
        utilities: 0.0004922,
        construction: 0.9378,
        wholesale: 0.4045,
        retail: 0.2496,
        transport: 0.1842,
        logistics: 0.1081,
        info_comms: 0.02511,
        banking: 0.0000463,
        insurance: 0,
        real_estate: 0.2107,
        admin_support: 0.07625,
        public_admin: 0.00007838,
        education: 0.000005932,
        health: 0.04063,
        social_care: 0.0508,
        arts_sport: 0.0276,
        personal_household: 0.03054,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, SA: gross fixed capital formation (P51G) of SA products in SA over the output of the industries',
        2024,
        {
          mining: 'Without changes in inventories, -0.2% of output here.',
          mfg_light: 'Without changes in inventories, 2.4% of output here.',
          mfg_process: 'Without changes in inventories, 0.7% of output here.',
          mfg_metal: 'Without changes in inventories, 2.5% of output here.',
          mfg_elec_veh: 'Without changes in inventories, 4.6% of output here.',
          utilities: 'Without changes in inventories, 0.1% of output here.',
          wholesale: 'Without changes in inventories, 2.8% of output here.',
          retail: 'Without changes in inventories, 1.9% of output here.',
          transport: 'Without changes in inventories, 1.6% of output here.',
          logistics: 'Without changes in inventories, -3.0% of output here.',
          info_comms: 'Without changes in inventories, 0.1% of output here.',
          admin_support: 'Without changes in inventories, 0.1% of output here.',
          arts_sport: 'Without changes in inventories, 0.1% of output here.',
          rest: 'Without changes in inventories, 0.0% of output here.',
        },
      ),
      method.sectorFinalUseFigaro,
    ),
    modelled(
      list('share', {
        hotels: 0.007015,
        food_service: 0.007015,
        legal_account: 0.6741,
        prof_other: 0.4025,
      }),
      from.figaro.at(
        'FIGARO naio_10_fcp_ii4, 2024, SA: gross fixed capital formation (P51G) of SA products in SA over the output of the industries',
        2024,
        note.sectorInvestmentShare2,
      ),
      method.sectorFinalUseFigaro,
    ),
  ),
  soldAbroad: joined(
    modelled(
      list('share', {
        agri: 0.017445,
        mining: 0.59083,
        mfg_food: 0.097577,
        mfg_light: 0.066935,
        mfg_process: 0.24514,
        mfg_metal: 0.2233,
        mfg_elec_veh: 0.12272,
        utilities: 0.0015246,
        construction: 0.0027638,
        transport: 0.18483,
        logistics: 0.1479,
        info_comms: 0.012946,
        real_estate: 0.0073722,
        public_admin: 0.000095186,
        education: 0.0013249,
        arts_sport: 0.022015,
        personal_household: 0.013503,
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
        wholesale: 0.098509,
        retail: 0.098509,
        hotels: 0.073041,
        food_service: 0.073041,
        banking: 0.042677,
        insurance: 0.042677,
        legal_account: 0.013152,
        prof_other: 0.013152,
        admin_support: 0.013152,
        health: 0.0026769,
        social_care: 0.0026769,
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
      agri: [0.832324, 0.016178, 0.046101, 0.004149, 0.005257, 0.020602, 0.053317, 0.022072],
      mining: [0, 0.52506, 0.096908, 0, 0, 0.049431, 0.285977, 0.042625],
      mfg_food: [0.014437, 0.462402, 0.120049, 0.03817, 0.084046, 0.066624, 0.159985, 0.054286],
      mfg_light: [0.002953, 0.66193, 0.062721, 0.01757, 0.003897, 0.061179, 0.150438, 0.039312],
      mfg_process: [0.001713, 0.408132, 0.069441, 0.011505, 0.005326, 0.082302, 0.3458, 0.07578],
      mfg_metal: [0.001715, 0.599137, 0.03525, 0.010215, 0.002545, 0.069781, 0.229001, 0.052356],
      mfg_elec_veh: [0.000884, 0.441966, 0.038128, 0.01106, 0.001532, 0.074047, 0.375641, 0.056742],
      utilities: [0, 0, 0.407008, 0, 0.00106, 0.10938, 0.416856, 0.065697],
      construction: [0, 0, 0.723154, 0.000421, 0.002105, 0.047482, 0.176411, 0.050427],
      wholesale: [0.003014, 0.035673, 0.132159, 0.183978, 0.000006, 0.152314, 0.362144, 0.130712],
      retail: [0.002051, 0.079554, 0.08235, 0.589762, 0.000084, 0.074959, 0.112541, 0.0587],
      transport: [0, 0, 0.697481, 0.012054, 0.028598, 0.094006, 0.13178, 0.036081],
      logistics: [0, 0, 0.410428, 0.007797, 0.019025, 0.326828, 0.170768, 0.065154],
      hotels: [0.00485, 0.015102, 0.029916, 0.543982, 0.000068, 0.183123, 0.107333, 0.115626],
      food_service: [
        0.001354, 0.015007, 0.033311, 0.794042, 0.000089, 0.016335, 0.051669, 0.088193,
      ],
      info_comms: [0.000205, 0.018237, 0.019765, 0.003641, 0.003149, 0.085165, 0.784569, 0.085269],
      banking: [0.00042, 0.000169, 0.007253, 0.004191, 0.01451, 0.2241, 0.642278, 0.107079],
      insurance: [0, 0, 0, 0, 0, 0.283168, 0.630057, 0.086775],
      real_estate: [0.005545, 0.004654, 0.058244, 0.018164, 0.031637, 0.119197, 0.662803, 0.099756],
      legal_account: [0, 0, 0.000782, 0, 0, 0.156569, 0.815155, 0.027495],
      prof_other: [0.00154, 0.022259, 0.024465, 0.004972, 0.004325, 0.069634, 0.801237, 0.071568],
      admin_support: [0.044622, 0.030799, 0.055222, 0.515339, 0, 0.145105, 0.151927, 0.056986],
      public_admin: [0.009461, 0.012545, 0.07067, 0, 0.542274, 0.155217, 0.15324, 0.056593],
      education: [0.004611, 0.001856, 0.037523, 0.000915, 0.687497, 0.049925, 0.174703, 0.04297],
      health: [0.002776, 0.003027, 0.037351, 0.000768, 0.626604, 0.07922, 0.229458, 0.020797],
      social_care: [0.002707, 0.001758, 0.059286, 0, 0.745715, 0.040984, 0.114289, 0.035261],
      arts_sport: [0.007399, 0.013587, 0.014351, 0.207555, 0.000026, 0.131039, 0.5672, 0.058843],
      personal_household: [
        0.006303, 0.036143, 0.053711, 0.740635, 0.000036, 0.037779, 0.103811, 0.021581,
      ],
    }),
    method.groupBySectorCluster,
    from.iloModel.at(
      {
        'agri.farming':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.factory':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.trades':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.services':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.care':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.office':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.knowledge':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'agri.executive':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.farming':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.factory':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.trades':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.services':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.care':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.office':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.knowledge':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mining.executive':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.farming':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.factory':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.trades':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.services':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.care':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.office':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.knowledge':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'mfg_elec_veh.executive':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.farming':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.factory':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.trades':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.services':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.care':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.office':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.knowledge':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'wholesale.executive':
          'median of the same shares in 20 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.farming':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.factory':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.trades':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.services':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.care':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.office':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.knowledge':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'insurance.executive':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.farming':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.factory':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.trades':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.services':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.care':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.office':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.knowledge':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'real_estate.executive':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.farming':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.factory':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.trades':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.services':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.care':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.office':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.knowledge':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        'legal_account.executive':
          'median of the same shares in 21 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
        rest: 'median of the same shares in 22 surveyed countries (income level) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A',
      },
      2025,
      note.groupBySector2,
    ),
  ),
  buildsFor: estimated(
    list('share', { homes_new: 0.239, homes_renovation: 0.177, business: 0.409, state: 0.176 }),
    method.constructionShareFill,
    from.eurostatNamaA64P5.at(
      'Median of the 31 measured countries of high income, scaled so that the four add up to 1 (they added up to 0.922)',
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
        agri: 'Median of 35 measured countries in Europe and the OECD for this kind (3.6387); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        mining:
          'Median of 34 measured countries in Europe and the OECD for this kind (3.9722); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        utilities:
          'Median of 30 measured countries in Europe and the OECD for this kind (5.9051); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        construction:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.9526); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        wholesale:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        retail:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9961); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        transport:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        logistics:
          'Median of 35 measured countries in Europe and the OECD for this kind (3.8993); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        hotels:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        food_service:
          'Median of 34 measured countries in Europe and the OECD for this kind (1.3136); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        info_comms:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5089); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        banking:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        insurance:
          'Median of 35 measured countries in Europe and the OECD for this kind (0.8191); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        real_estate:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.2931); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        legal_account:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        prof_other:
          'Median of 34 measured countries in Europe and the OECD for this kind (0.9402); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        admin_support:
          'Median of 33 measured countries in Europe and the OECD for this kind (1.2988); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        public_admin:
          'Median of 35 measured countries in Europe and the OECD for this kind (5.9259); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        education:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.5478); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        health:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        social_care:
          'Median of 35 measured countries in Europe and the OECD for this kind (1.0873); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        arts_sport:
          'Median of 34 measured countries in Europe and the OECD for this kind (2.6843); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        personal_household:
          'Median of 24 measured countries in Europe and the OECD for this kind (1.0132); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
        rest: 'Median of 35 measured countries in Europe and the OECD for this kind (1.9083); not scaled by the Penn World Table (4.3031): across the measured countries its capital per GDP does not follow what is measured here',
      },
      2023,
      note.capitalPerValueAdded,
    ),
  ),
  householdsBuy: joined(
    measured(
      list('share', {
        agri: 0.07114,
        mining: 0.01266,
        mfg_food: 0.1147,
        mfg_light: 0.05292,
        mfg_process: 0.1116,
        mfg_metal: 0.005731,
        mfg_elec_veh: 0.02569,
        utilities: 0.02951,
        construction: 0.01188,
        wholesale: 0.01988,
        retail: 0.1044,
        transport: 0.03624,
        logistics: 0.008806,
        info_comms: 0.05649,
        banking: 0.007918,
        insurance: 0.0228,
        real_estate: 0.08934,
        admin_support: 0.009799,
        public_admin: 0.006734,
        education: 0.02109,
        health: 0.08093,
        social_care: 0.002405,
        arts_sport: 0.004906,
        personal_household: 0.03554,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdBuys,
    ),
    modelled(
      list('share', {
        hotels: 0.01231,
        food_service: 0.03841,
        legal_account: 0.0008778,
        prof_other: 0.005369,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries I',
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
        agri: 0.2452,
        mining: 0.01552,
        mfg_food: 0.3019,
        mfg_light: 0.4919,
        mfg_process: 0.2666,
        mfg_metal: 0.5163,
        mfg_elec_veh: 0.8223,
        utilities: 0.04546,
        construction: 0.01616,
        wholesale: 0.1044,
        retail: 0.0906,
        transport: 0.3965,
        logistics: 0.2231,
        info_comms: 0.1402,
        banking: 0.531,
        insurance: 0.1535,
        real_estate: 0.01515,
        admin_support: 0.3271,
        public_admin: 0.0705,
        education: 0.1086,
        health: 0.01951,
        social_care: 0.04301,
        arts_sport: 0.1498,
        personal_household: 0.03746,
      }),
      from.figaro.at(
        {
          agri: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries A01 + A02 + A03',
          mining: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries B',
          mfg_food: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C10-12',
          mfg_light:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C13-15 + C16 + C17 + C18 + C31_32',
          mfg_process:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C19 + C20 + C21 + C22 + C23',
          mfg_metal:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C24 + C25 + C28 + C33',
          mfg_elec_veh:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries C26 + C27 + C29 + C30',
          utilities:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries D35 + E36 + E37-39',
          construction: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries F',
          wholesale: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries G46',
          retail: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries G45 + G47',
          transport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries H49 + H50 + H51',
          logistics: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries H52 + H53',
          info_comms:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries J58 + J59_60 + J61 + J62_63',
          banking: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries K64 + K66',
          insurance: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries K65',
          real_estate: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries L',
          admin_support:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries N77 + N78 + N79 + N80-82',
          public_admin: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries O84 + U',
          education: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries P85',
          health: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries Q86',
          social_care: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries Q87_88',
          arts_sport: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries R90-92 + R93',
          personal_household:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries S94 + S95 + S96 + T',
        },
        2024,
      ),
      method.householdImport,
    ),
    modelled(
      list('share', {
        hotels: 0.2461,
        food_service: 0.2461,
        legal_account: 0.6926,
        prof_other: 0.604,
      }),
      from.figaro.at(
        {
          legal_account: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries M69_70',
          prof_other:
            'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries M69_70 + M71 + M72 + M73 + M74_75',
          rest: 'FIGARO naio_10_fcp_ii4, 2024, c_dest SA, P3_S14, industries I',
        },
        2024,
        note.householdImportShare,
      ),
      method.householdImport,
    ),
  ),
  buysFrom: worldSupply,
};
