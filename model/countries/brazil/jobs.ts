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
        farm_market: 0.044294,
        forest_fish: 0.00095,
        farm_labour: 0.022225,
        metal_mach: 0.032917,
        craft_print: 0.006478,
        food_garment: 0.032663,
        plant_ops: 0.023115,
        assemblers: 0.003704,
        build_trades: 0.047877,
        elec_trades: 0.012361,
        drivers: 0.068634,
        labourers: 0.042768,
        refuse_other: 0.008763,
        personal_serv: 0.060485,
        sales: 0.124272,
        cleaners: 0.071278,
        fast_food: 0.008693,
        health_pro: 0.024194,
        teachers: 0.043426,
        health_assoc: 0.023934,
        care_personal: 0.024475,
        protect: 0.017018,
        clerks_gen: 0.044968,
        clerks_cust: 0.020678,
        clerks_num: 0.017515,
        clerks_other: 0.001929,
        sci_eng: 0.013101,
        bus_pro: 0.021513,
        ict_pro: 0.008239,
        legal_culture: 0.037586,
        tech_sci: 0.016881,
        bus_assoc: 0.028418,
        ict_tech: 0.007939,
        mgr_top: 0.002689,
        mgr_admin: 0.013181,
        mgr_prod: 0.011639,
        mgr_hosp: 0.009198,
      }),
      method.occupationSplitOwn,
      from.workSurveys.at(
        'EMP_TEMP_SEX_OC2_NB_A (survey BX:6355, 2025) inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation,
      ),
    ),
    measured(
      list('share', { doctors: 0.004862 }),
      from.worldBank.at(
        'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL',
        2023,
        note.employmentByOccupation2,
      ),
      method.detailPublishedCount,
    ),
    measured(
      list('share', { primary_teach: 0.009918 }),
      from.worldBank.at(
        'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        2024,
        'The newest count of each, from two different years: 696,748 primary teachers in 2024 and 318,381 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      ),
      method.detailPublishedCount,
    ),
    estimated(
      list('share', { nurses: 0.009556 }),
      method.detailPublishedNurses,
      from.worldBank.at(
        'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2023, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
        2023,
        note.employmentByOccupation13,
      ),
    ),
    estimated(
      list('share', {
        software: 0.006121,
        accountants: 0.004929,
        lawyers: 0.004841,
        shop_assist: 0.03733,
        cashiers: 0.027863,
        fastfood: 0.002534,
        delivery: 0.018323,
        lorry: 0.030535,
        callcentre: 0.011634,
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
      list('ratio', { doctors: 2.7501, nurses: 1.5899 }),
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
        farm_market: 0.6615,
        forest_fish: 0.644,
        farm_labour: 0.484,
        metal_mach: 0.9473,
        craft_print: 0.9256,
        food_garment: 0.7246,
        plant_ops: 0.7474,
        assemblers: 0.7311,
        build_trades: 0.8856,
        elec_trades: 0.9611,
        drivers: 0.7037,
        labourers: 0.5737,
        refuse_other: 0.6171,
        delivery: 0.6056,
        lorry: 0.7504,
        sales: 0.646,
        personal_serv: 0.655,
        fast_food: 0.5508,
        cleaners: 0.6126,
        shop_assist: 0.606,
        cashiers: 0.5335,
        fastfood: 0.526,
        health_pro: 2.682,
        health_assoc: 1.2474,
        teachers: 1.4256,
        care_personal: 0.8106,
        protect: 1.1069,
        primary_teach: 1.3517,
        clerks_gen: 0.8436,
        clerks_cust: 0.8146,
        clerks_num: 0.8687,
        clerks_other: 0.7792,
        callcentre: 0.8128,
        sci_eng: 2.0443,
        ict_pro: 2.4316,
        bus_pro: 1.8006,
        legal_culture: 1.4997,
        tech_sci: 1.581,
        bus_assoc: 1.4435,
        ict_tech: 1.495,
        software: 2.4907,
        accountants: 1.7174,
        lawyers: 3.3605,
        mgr_top: 2.5291,
        mgr_admin: 2.7187,
        mgr_prod: 2.4137,
        mgr_hosp: 2.0209,
      }),
      method.payByOccupationUsSpread,
      from.teamLabourGroups.at(
        'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        2025,
        {
          farm_market:
            "The country's pay for the group farming (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          forest_fish:
            "The country's pay for the group farming (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          farm_labour:
            "The country's pay for the group farming (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          metal_mach:
            "The country's pay for the group factory (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          craft_print:
            "The country's pay for the group factory (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          food_garment:
            "The country's pay for the group factory (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          plant_ops:
            "The country's pay for the group factory (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          assemblers:
            "The country's pay for the group factory (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          build_trades:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          elec_trades:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          drivers:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          labourers:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          refuse_other:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          delivery:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          lorry:
            "The country's pay for the group trades (0.73 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          sales:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          personal_serv:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fast_food:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cleaners:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          shop_assist:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cashiers:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fastfood:
            "The country's pay for the group services (0.64 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_pro:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_assoc:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          teachers:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          care_personal:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          protect:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          primary_teach:
            "The country's pay for the group care (1.47 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_gen:
            "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_cust:
            "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_num:
            "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_other:
            "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          callcentre:
            "The country's pay for the group office (0.84 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_top:
            "The country's pay for the group executive (2.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_admin:
            "The country's pay for the group executive (2.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_prod:
            "The country's pay for the group executive (2.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_hosp:
            "The country's pay for the group executive (2.43 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          rest: "The country's pay for the group knowledge (1.66 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
        },
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 3_757_137,
      '2': 13_800_993,
      '3': 9_253_091,
      '4': 8_709_649,
      '5': 22_885_421,
      '7': 13_541_411,
      '8': 9_770_358,
      '96': 20_639_145,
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
      A: 7_725_458,
      B: 597_723,
      C: 11_901_504,
      D: 255_614,
      E: 515_051,
      F: 7_456_499,
      G: 19_468_848,
      H: 5_963_702,
      I: 5_456_857,
      J: 1_784_506,
      K: 1_648_974,
      L: 775_351,
      M: 4_319_777,
      N: 4_307_596,
      O: 5_269_694,
      P: 6_679_048,
      Q: 7_038_060,
      R: 1_207_916,
      S: 4_305_080,
      T: 5_675_225,
      U: 4722,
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
      farming: 0.040668,
      factory: 0.08083,
      trades: 0.132521,
      services: 0.168343,
      care: 0.195328,
      office: 0.071499,
      knowledge: 0.221497,
      executive: 0.089314,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.061361,
      factory: 0.09013,
      trades: 0.116704,
      services: 0.101094,
      care: 0.164252,
      office: 0.076992,
      knowledge: 0.284067,
      executive: 0.1054,
    }),
    method.gdpShareByGroup,
    from.teamLabourGroups.at(
      'sector_value_added x group_by_sector (fitted to employment_by_sector and employment_by_group) x pay_by_group',
      2021,
      note.gdpShareByGroup,
    ),
  ),
  spendingShare: estimated(
    list('share', {
      farming: 0.045336,
      factory: 0.084492,
      trades: 0.142419,
      services: 0.185987,
      care: 0.186542,
      office: 0.074198,
      knowledge: 0.206607,
      executive: 0.074418,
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
      farming: 0.061361,
      factory: 0.09013,
      trades: 0.116704,
      services: 0.101094,
      care: 0.164252,
      office: 0.076992,
      knowledge: 0.284067,
      executive: 0.1054,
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
      factory: [0.62384, 0.08066, 0.1283, 0.1672],
      trades: [0.58398, 0.07996, 0.12698, 0.20909],
      services: [0.57024, 0.07971, 0.12652, 0.22353],
      care: [0.60502, 0.11144, 0.17757, 0.10598],
      office: [0.63408, 0.08084, 0.12864, 0.15643],
      knowledge: [0.59198, 0.12149, 0.19363, 0.0929],
      executive: [0.59198, 0.12149, 0.19363, 0.0929],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2025,
      {
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'factory.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.73 times the average). Band figures: estimated for this country.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.73 times the average). Band figures: estimated for this country.",
        'trades.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.73 times the average). Band figures: estimated for this country.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.73 times the average). Band figures: estimated for this country.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.64 times the average). Band figures: estimated for this country.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.64 times the average). Band figures: estimated for this country.",
        'services.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.64 times the average). Band figures: estimated for this country.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.64 times the average). Band figures: estimated for this country.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.47 times the average). Band figures: estimated for this country.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.47 times the average). Band figures: estimated for this country.",
        'care.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.47 times the average). Band figures: estimated for this country.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.47 times the average). Band figures: estimated for this country.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.84 times the average). Band figures: estimated for this country.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (0.84 times the average). Band figures: estimated for this country.",
        'office.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.84 times the average). Band figures: estimated for this country.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (0.84 times the average). Band figures: estimated for this country.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.66 times the average). Band figures: estimated for this country.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.66 times the average). Band figures: estimated for this country.",
        'knowledge.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.66 times the average). Band figures: estimated for this country.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.66 times the average). Band figures: estimated for this country.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (2.43 times the average). Band figures: estimated for this country.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (2.43 times the average). Band figures: estimated for this country.",
        'executive.self_employment':
          "Sources of income of the income band whose level equals the group's pay (2.43 times the average). Band figures: estimated for this country.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (2.43 times the average). Band figures: estimated for this country.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.60 times the average). Band figures: estimated for this country.",
      },
    ),
  ),
};
