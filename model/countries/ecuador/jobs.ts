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
        farm_market: 0.158207,
        forest_fish: 0.021698,
        subsistence: 0.035302,
        farm_labour: 0.110466,
        metal_mach: 0.02162,
        craft_print: 0.006332,
        food_garment: 0.039526,
        plant_ops: 0.011117,
        assemblers: 0.000233,
        build_trades: 0.029677,
        elec_trades: 0.011294,
        drivers: 0.054501,
        labourers: 0.055783,
        refuse_other: 0.012333,
        personal_serv: 0.049279,
        sales: 0.130135,
        cleaners: 0.043962,
        fast_food: 0.021766,
        health_pro: 0.010752,
        teachers: 0.031013,
        health_assoc: 0.00557,
        care_personal: 0.006757,
        protect: 0.020447,
        clerks_gen: 0.003622,
        clerks_cust: 0.007739,
        clerks_num: 0.01389,
        clerks_other: 0.003661,
        sci_eng: 0.010423,
        bus_pro: 0.009305,
        ict_pro: 0.002951,
        legal_culture: 0.015858,
        tech_sci: 0.009994,
        bus_assoc: 0.022096,
        ict_tech: 0.002914,
        mgr_top: 0.002022,
        mgr_admin: 0.00126,
        mgr_prod: 0.004412,
        mgr_hosp: 0.002083,
      }),
      method.occupationSplitOwn,
      from.workSurveys.at(
        'EMP_TEMP_SEX_OC2_NB_A (survey BA:19, 2025) inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation,
      ),
    ),
    measured(
      list('share', { doctors: 0.004555 }),
      from.worldBank.at(
        'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2020, x SP.POP.TOTL',
        2020,
        note.employmentByOccupation2,
      ),
      method.detailPublishedCount,
    ),
    measured(
      list('share', { primary_teach: 0.0124 }),
      from.worldBank.at(
        'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        2024,
        'The newest count of each, from two different years: 77,432 primary teachers in 2024 and 33,045 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      ),
      method.detailPublishedCount,
    ),
    estimated(
      list('share', { nurses: 0.004046 }),
      method.detailPublishedNurses,
      from.worldBank.at(
        'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2018, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
        2018,
        note.employmentByOccupation13,
      ),
    ),
    estimated(
      list('share', {
        software: 0.002192,
        accountants: 0.002132,
        lawyers: 0.002042,
        shop_assist: 0.039092,
        cashiers: 0.029178,
        fastfood: 0.006344,
        delivery: 0.01455,
        lorry: 0.024248,
        callcentre: 0.004354,
      }),
      method.detailSplitUs,
      from.teamLabourGroups.at(
        'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)',
        2025,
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
      list('ratio', { doctors: 3.0183, nurses: 1.745 }),
      method.healthPayRelation,
      from.oecdHealthRemun.at(
        {
          doctors:
            "median over 3 measured countries (Upper-middle income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
          nurses:
            "median over 37 measured countries (all income levels) of pay of nurses divided by pay of the health professionals group x this country's health professionals pay",
        },
        2024,
        note.payByOccupation,
      ),
    ),
    estimated(
      list('ratio', {
        farm_market: 0.757,
        forest_fish: 0.737,
        subsistence: 0.5029,
        farm_labour: 0.5538,
        metal_mach: 1.1772,
        craft_print: 1.1502,
        food_garment: 0.9004,
        plant_ops: 0.9287,
        assemblers: 0.9086,
        build_trades: 1.2304,
        elec_trades: 1.3352,
        drivers: 0.9776,
        labourers: 0.797,
        refuse_other: 0.8574,
        delivery: 0.8413,
        lorry: 1.0425,
        sales: 0.9719,
        personal_serv: 0.9855,
        fast_food: 0.8287,
        cleaners: 0.9217,
        shop_assist: 0.9118,
        cashiers: 0.8028,
        fastfood: 0.7915,
        health_pro: 2.9436,
        health_assoc: 1.3691,
        teachers: 1.5647,
        care_personal: 0.8897,
        protect: 1.2148,
        primary_teach: 1.4835,
        clerks_gen: 1.3188,
        clerks_cust: 1.2734,
        clerks_num: 1.358,
        clerks_other: 1.2182,
        callcentre: 1.2707,
        sci_eng: 2.1622,
        ict_pro: 2.5719,
        bus_pro: 1.9044,
        legal_culture: 1.5861,
        tech_sci: 1.6721,
        bus_assoc: 1.5267,
        ict_tech: 1.5812,
        software: 2.6344,
        accountants: 1.8164,
        lawyers: 3.5543,
        mgr_top: 3.0575,
        mgr_admin: 3.2868,
        mgr_prod: 2.918,
        mgr_hosp: 2.4431,
      }),
      method.payByOccupationUsSpread,
      from.teamLabourGroups.at(
        'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        2025,
        {
          farm_market:
            "The country's pay for the group farming (0.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          forest_fish:
            "The country's pay for the group farming (0.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          subsistence:
            "The country's pay for the group farming (0.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          farm_labour:
            "The country's pay for the group farming (0.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          metal_mach:
            "The country's pay for the group factory (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          craft_print:
            "The country's pay for the group factory (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          food_garment:
            "The country's pay for the group factory (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          plant_ops:
            "The country's pay for the group factory (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          assemblers:
            "The country's pay for the group factory (1.00 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          build_trades:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          elec_trades:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          drivers:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          labourers:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          refuse_other:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          delivery:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          lorry:
            "The country's pay for the group trades (0.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          sales:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          personal_serv:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fast_food:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cleaners:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          shop_assist:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cashiers:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fastfood:
            "The country's pay for the group services (0.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_pro:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_assoc:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          teachers:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          care_personal:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          protect:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          primary_teach:
            "The country's pay for the group care (1.59 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_gen:
            "The country's pay for the group office (1.31 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_cust:
            "The country's pay for the group office (1.31 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_num:
            "The country's pay for the group office (1.31 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_other:
            "The country's pay for the group office (1.31 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          callcentre:
            "The country's pay for the group office (1.31 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_top:
            "The country's pay for the group executive (2.89 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_admin:
            "The country's pay for the group executive (2.89 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_prod:
            "The country's pay for the group executive (2.89 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_hosp:
            "The country's pay for the group executive (2.89 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          rest: "The country's pay for the group knowledge (1.74 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
        },
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 87_108,
      '2': 670_939,
      '3': 406_006,
      '4': 257_594,
      '5': 1_693_589,
      '7': 966_220,
      '8': 586_700,
      '96': 4_241_288,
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
      A: 2_880_768,
      B: 43_772,
      C: 878_702,
      D: 17_923,
      E: 37_335,
      F: 551_252,
      G: 1_439_982,
      H: 512_404,
      I: 576_798,
      J: 76_120,
      K: 62_718,
      L: 26_677,
      M: 171_711,
      N: 311_681,
      O: 270_256,
      P: 327_077,
      Q: 206_401,
      R: 54_132,
      S: 241_215,
      T: 220_631,
      U: 1887,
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
      farming: 0.110673,
      factory: 0.089304,
      trades: 0.181083,
      services: 0.264548,
      care: 0.134367,
      office: 0.04298,
      knowledge: 0.145012,
      executive: 0.032033,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.105073,
      factory: 0.107343,
      trades: 0.165684,
      services: 0.160959,
      care: 0.157024,
      office: 0.061694,
      knowledge: 0.202598,
      executive: 0.039626,
    }),
    method.gdpShareByGroup,
    from.teamLabourGroups.at(
      'sector_value_added x group_by_sector (fitted to employment_by_sector and employment_by_group) x pay_by_group',
      2025,
      note.gdpShareByGroup,
    ),
  ),
  spendingShare: estimated(
    list('share', {
      farming: 0.119154,
      factory: 0.089726,
      trades: 0.181804,
      services: 0.265385,
      care: 0.132114,
      office: 0.04299,
      knowledge: 0.140647,
      executive: 0.028179,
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
      farming: 0.105073,
      factory: 0.111327,
      trades: 0.196233,
      services: 0.252906,
      care: 0.103531,
      office: 0.04672,
      knowledge: 0.154995,
      executive: 0.029213,
    }),
    method.investmentShareByGroup,
    from.teamLabourGroups.at('gdp_share_by_group', 2025, note.investmentShareByGroup),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      farming: [0.57024, 0.07971, 0.12652, 0.22353],
      factory: [0.64447, 0.08102, 0.12899, 0.14552],
      trades: [0.64447, 0.08102, 0.12899, 0.14552],
      services: [0.64447, 0.08102, 0.12899, 0.14552],
      care: [0.5966, 0.11793, 0.18794, 0.09753],
      office: [0.62708, 0.09443, 0.15041, 0.12809],
      knowledge: [0.59198, 0.12149, 0.19363, 0.0929],
      executive: [0.59198, 0.12149, 0.19363, 0.0929],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2025,
      {
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.00 times the average). Band figures: estimated for this country.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (1.00 times the average). Band figures: estimated for this country.",
        'factory.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.00 times the average). Band figures: estimated for this country.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (1.00 times the average). Band figures: estimated for this country.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.98 times the average). Band figures: estimated for this country.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.98 times the average). Band figures: estimated for this country.",
        'trades.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.98 times the average). Band figures: estimated for this country.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.98 times the average). Band figures: estimated for this country.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.95 times the average). Band figures: estimated for this country.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.95 times the average). Band figures: estimated for this country.",
        'services.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.95 times the average). Band figures: estimated for this country.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.95 times the average). Band figures: estimated for this country.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.59 times the average). Band figures: estimated for this country.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.59 times the average). Band figures: estimated for this country.",
        'care.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.59 times the average). Band figures: estimated for this country.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.59 times the average). Band figures: estimated for this country.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.31 times the average). Band figures: estimated for this country.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (1.31 times the average). Band figures: estimated for this country.",
        'office.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.31 times the average). Band figures: estimated for this country.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (1.31 times the average). Band figures: estimated for this country.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.74 times the average). Band figures: estimated for this country.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.74 times the average). Band figures: estimated for this country.",
        'knowledge.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.74 times the average). Band figures: estimated for this country.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.74 times the average). Band figures: estimated for this country.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (2.89 times the average). Band figures: estimated for this country.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (2.89 times the average). Band figures: estimated for this country.",
        'executive.self_employment':
          "Sources of income of the income band whose level equals the group's pay (2.89 times the average). Band figures: estimated for this country.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (2.89 times the average). Band figures: estimated for this country.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.66 times the average). Band figures: estimated for this country.",
      },
    ),
  ),
};
