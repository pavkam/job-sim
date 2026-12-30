/** Written by scripts/world/convert.mjs. */
import { INCOME_KINDS } from '../../kit/names';
import { estimated, joined, measured, modelled } from '../../kit/number';
import { list, table } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { Jobs } from '../../kit/sections';

export const jobs: Jobs = {
  workers: joined(
    estimated(
      list('share', {
        farm_market: 0.017662,
        forest_fish: 0.00136,
        subsistence: 0,
        farm_labour: 0.006954,
        metal_mach: 0.036709,
        craft_print: 0.004884,
        food_garment: 0.01976,
        plant_ops: 0.022243,
        assemblers: 0.005844,
        build_trades: 0.058077,
        elec_trades: 0.021216,
        drivers: 0.069563,
        labourers: 0.041177,
        refuse_other: 0.014132,
        sales: 0.089544,
        personal_serv: 0.062852,
        fast_food: 0.01056,
        cleaners: 0.039676,
        health_pro: 0.034456,
        health_assoc: 0.014825,
        teachers: 0.052255,
        care_personal: 0.026911,
        protect: 0.016027,
        clerks_gen: 0.020692,
        clerks_cust: 0.012861,
        clerks_num: 0.017672,
        clerks_other: 0.005481,
        sci_eng: 0.030381,
        ict_pro: 0.023513,
        bus_pro: 0.04242,
        legal_culture: 0.044401,
        tech_sci: 0.025789,
        bus_assoc: 0.057207,
        ict_tech: 0.007232,
        mgr_top: 0.005674,
        mgr_admin: 0.013434,
        mgr_prod: 0.016625,
        mgr_hosp: 0.00993,
      }),
      method.occupationSplitCluster,
      from.iloModel.at(
        'EMP_TEMP_SEX_OC2_NB_A medians of similar countries inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation3,
      ),
    ),
    measured(
      list('share', { doctors: 0.006666 }),
      from.worldBank.at(
        'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL',
        2023,
        note.employmentByOccupation2,
      ),
      method.detailPublishedCount,
    ),
    measured(
      list('share', { primary_teach: 0.015571 }),
      from.worldBank.at(
        'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        2024,
        'The newest count of each, from two different years: 244,652 primary teachers in 2024 and 23,483 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      ),
      method.detailPublishedCount,
    ),
    estimated(
      list('share', { nurses: 0.010805 }),
      method.detailPublishedNurses,
      from.worldBank.at(
        'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
        2023,
        note.employmentByOccupation13,
      ),
    ),
    estimated(
      list('share', {
        software: 0.017468,
        accountants: 0.009719,
        lawyers: 0.005719,
        shop_assist: 0.026898,
        cashiers: 0.020077,
        fastfood: 0.003078,
        delivery: 0.018571,
        lorry: 0.030949,
        callcentre: 0.007236,
      }),
      method.detailSplitUs,
      from.teamLabourGroups.at(
        'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        2022,
        {
          software:
            "The country's own share of ict_pro is split by how its jobs divide in the United States.",
          accountants:
            "The country's own share of bus_pro is split by how its jobs divide in the United States.",
          lawyers:
            "The country's own share of legal_culture is split by how its jobs divide in the United States.",
          fastfood:
            "The country's own share of fast_food is split by how its jobs divide in the United States.",
          delivery:
            "The country's own share of drivers is split by how its jobs divide in the United States.",
          lorry:
            "The country's own share of drivers is split by how its jobs divide in the United States.",
          callcentre:
            "The country's own share of clerks_cust is split by how its jobs divide in the United States.",
          rest: "The country's own share of sales is split by how its jobs divide in the United States.",
        },
      ),
    ),
  ),
  pay: joined(
    estimated(
      list('ratio', { doctors: 3.0033, nurses: 1.4224 }),
      method.healthPayRelation,
      from.oecdHealthRemun.at(
        {
          doctors:
            "median over 31 measured countries (High income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
          nurses:
            "median over 35 measured countries (High income) of pay of nurses divided by pay of the health professionals group x this country's health professionals pay",
        },
        2024,
        note.payByOccupation,
      ),
    ),
    estimated(
      list('ratio', {
        farm_market: 0.3268,
        forest_fish: 0.3182,
        farm_labour: 0.2391,
        metal_mach: 0.4931,
        craft_print: 0.4818,
        food_garment: 0.3772,
        plant_ops: 0.389,
        assemblers: 0.3806,
        build_trades: 0.4844,
        elec_trades: 0.5257,
        drivers: 0.3849,
        labourers: 0.3138,
        refuse_other: 0.3375,
        delivery: 0.3312,
        lorry: 0.4104,
        sales: 0.5466,
        personal_serv: 0.5543,
        fast_food: 0.4661,
        cleaners: 0.5184,
        shop_assist: 0.5128,
        cashiers: 0.4515,
        fastfood: 0.4451,
        health_pro: 2.3994,
        health_assoc: 1.116,
        teachers: 1.2754,
        care_personal: 0.7252,
        protect: 0.9902,
        primary_teach: 1.2093,
        clerks_gen: 1.0691,
        clerks_cust: 1.0322,
        clerks_num: 1.1008,
        clerks_other: 0.9875,
        callcentre: 1.03,
        sci_eng: 1.9656,
        ict_pro: 2.338,
        bus_pro: 1.7312,
        legal_culture: 1.4419,
        tech_sci: 1.5201,
        bus_assoc: 1.3879,
        ict_tech: 1.4374,
        software: 2.3948,
        accountants: 1.6513,
        lawyers: 3.2311,
        mgr_top: 2.6793,
        mgr_admin: 2.8802,
        mgr_prod: 2.557,
        mgr_hosp: 2.1409,
      }),
      method.payByOccupationUsSpread,
      from.teamLabourGroups.at(
        'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        2022,
        {
          farm_market:
            "The country's pay for the group farming (0.30 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          forest_fish:
            "The country's pay for the group farming (0.30 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          farm_labour:
            "The country's pay for the group farming (0.30 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          metal_mach:
            "The country's pay for the group factory (0.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          craft_print:
            "The country's pay for the group factory (0.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          food_garment:
            "The country's pay for the group factory (0.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          plant_ops:
            "The country's pay for the group factory (0.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          assemblers:
            "The country's pay for the group factory (0.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          build_trades:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          elec_trades:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          drivers:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          labourers:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          refuse_other:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          delivery:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          lorry:
            "The country's pay for the group trades (0.41 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          sales:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          personal_serv:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fast_food:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cleaners:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          shop_assist:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cashiers:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fastfood:
            "The country's pay for the group services (0.54 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_pro:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_assoc:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          teachers:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          care_personal:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          protect:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          primary_teach:
            "The country's pay for the group care (1.39 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_gen:
            "The country's pay for the group office (1.06 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_cust:
            "The country's pay for the group office (1.06 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_num:
            "The country's pay for the group office (1.06 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_other:
            "The country's pay for the group office (1.06 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          callcentre:
            "The country's pay for the group office (1.06 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_top:
            "The country's pay for the group executive (2.58 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_admin:
            "The country's pay for the group executive (2.58 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_prod:
            "The country's pay for the group executive (2.58 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_hosp:
            "The country's pay for the group executive (2.58 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          rest: "The country's pay for the group knowledge (1.65 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
        },
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 786_346,
      '2': 3_394_352,
      '3': 2_164_597,
      '4': 976_470,
      '5': 3_145_022,
      '7': 1_261_650,
      '8': 2_654_428,
      '96': 2_837_272,
    }),
    from.iloModel.at(
      {
        '1': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_1',
        '2': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_2',
        '3': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_3',
        '4': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_4',
        '5': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_5',
        '7': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_7',
        '8': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_8',
        '96': 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; classif1=OCU_ISCO08_96',
      },
      2025,
      { '96': 'ILO publishes ISCO major groups 6 and 9 together.', rest: '' },
    ),
  ),
  byIsic: modelled(
    list('people', {
      A: 434_114,
      B: 154_026,
      C: 1_568_125,
      D: 63_367,
      E: 83_362,
      F: 2_063_261,
      G: 2_688_089,
      H: 693_098,
      I: 1_031_036,
      J: 200_604,
      K: 198_402,
      L: 136_836,
      M: 442_215,
      N: 595_581,
      O: 1_693_300,
      P: 1_096_232,
      Q: 793_445,
      R: 52_587,
      S: 502_411,
      T: 2_582_621,
      U: 147_425,
    }),
    from.iloModel.at(
      {
        A: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_A',
        B: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_B',
        C: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_C',
        D: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_D',
        E: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_E',
        F: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_F',
        G: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_G',
        H: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_H',
        I: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_I',
        J: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_J',
        K: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_K',
        L: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_L',
        M: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_M',
        N: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_N',
        O: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_O',
        P: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_P',
        Q: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_Q',
        R: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_R',
        S: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_S',
        T: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_T',
        U: 'EMP_2EMP_SEX_ECO_NB_A; sex=SEX_T; classif1=ECO_ISIC4_U',
      },
      2025,
    ),
  ),
  payShare: estimated(
    list('share', {
      farming: 0.007868,
      factory: 0.038786,
      trades: 0.083749,
      services: 0.109273,
      care: 0.201252,
      office: 0.060261,
      knowledge: 0.381147,
      executive: 0.117666,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.014895,
      factory: 0.086291,
      trades: 0.095535,
      services: 0.043906,
      care: 0.116582,
      office: 0.055832,
      knowledge: 0.470714,
      executive: 0.116244,
    }),
    method.gdpShareByGroup,
    from.teamLabourGroups.at(
      'sector_value_added x group_by_sector (fitted to employment_by_sector and employment_by_group) x pay_by_group',
      2024,
      note.gdpShareByGroup,
    ),
  ),
  spendingShare: estimated(
    list('share', {
      farming: 0.013646,
      factory: 0.066401,
      trades: 0.143667,
      services: 0.150706,
      care: 0.17713,
      office: 0.060967,
      knowledge: 0.300041,
      executive: 0.087442,
    }),
    method.consumptionShareByGroup,
    from.teamLabourGroups.at(
      'pay_share_by_group x spending share of the income band at the group pay level (income_share_by_band, consumption_share_by_band)',
      2025,
      note.consumptionShareByGroup,
    ),
  ),
  investmentShare: estimated(
    list('share', {
      farming: 0.014895,
      factory: 0.086291,
      trades: 0.095535,
      services: 0.043906,
      care: 0.116582,
      office: 0.055832,
      knowledge: 0.470714,
      executive: 0.116244,
    }),
    method.investmentShareByGroup,
    from.teamLabourGroups.at('gdp_share_by_group', 2025, note.investmentShareByGroup),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      farming: [0.33926, 0.06257, 0.15521, 0.44296],
      factory: [0.33926, 0.06257, 0.15521, 0.44296],
      trades: [0.33926, 0.06257, 0.15521, 0.44296],
      services: [0.41942, 0.06837, 0.14566, 0.36656],
      care: [0.6212, 0.09532, 0.16706, 0.11643],
      office: [0.64549, 0.07783, 0.12616, 0.15052],
      knowledge: [0.60684, 0.10565, 0.19123, 0.09628],
      executive: [0.60684, 0.10565, 0.19123, 0.09628],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2022,
      {
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.43 times the average). Band figures: estimated for this country.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (0.43 times the average). Band figures: estimated for this country.",
        'factory.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.43 times the average). Band figures: estimated for this country.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (0.43 times the average). Band figures: estimated for this country.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.41 times the average). Band figures: estimated for this country.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.41 times the average). Band figures: estimated for this country.",
        'trades.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.41 times the average). Band figures: estimated for this country.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.41 times the average). Band figures: estimated for this country.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.54 times the average). Band figures: estimated for this country.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.54 times the average). Band figures: estimated for this country.",
        'services.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.54 times the average). Band figures: estimated for this country.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.54 times the average). Band figures: estimated for this country.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.39 times the average). Band figures: estimated for this country.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.39 times the average). Band figures: estimated for this country.",
        'care.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.39 times the average). Band figures: estimated for this country.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.39 times the average). Band figures: estimated for this country.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.06 times the average). Band figures: estimated for this country.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (1.06 times the average). Band figures: estimated for this country.",
        'office.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.06 times the average). Band figures: estimated for this country.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (1.06 times the average). Band figures: estimated for this country.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.65 times the average). Band figures: estimated for this country.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.65 times the average). Band figures: estimated for this country.",
        'knowledge.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.65 times the average). Band figures: estimated for this country.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.65 times the average). Band figures: estimated for this country.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (2.58 times the average). Band figures: estimated for this country.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (2.58 times the average). Band figures: estimated for this country.",
        'executive.self_employment':
          "Sources of income of the income band whose level equals the group's pay (2.58 times the average). Band figures: estimated for this country.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (2.58 times the average). Band figures: estimated for this country.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.30 times the average). Band figures: estimated for this country.",
      },
    ),
  ),
};
