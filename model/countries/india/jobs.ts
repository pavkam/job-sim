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
        farm_market: 0.298886,
        forest_fish: 0.004991,
        subsistence: 0.035824,
        farm_labour: 0.074559,
        metal_mach: 0.018274,
        craft_print: 0.013171,
        food_garment: 0.039018,
        plant_ops: 0.014733,
        assemblers: 0.00101,
        build_trades: 0.033381,
        elec_trades: 0.010867,
        drivers: 0.044879,
        labourers: 0.110825,
        refuse_other: 0.007141,
        personal_serv: 0.024784,
        sales: 0.097423,
        cleaners: 0.018755,
        fast_food: 0.001629,
        health_pro: 0.005711,
        teachers: 0.024884,
        health_assoc: 0.006889,
        care_personal: 0.002349,
        protect: 0.011217,
        clerks_gen: 0.01202,
        clerks_cust: 0.003816,
        clerks_num: 0.003402,
        clerks_other: 0.00395,
        sci_eng: 0.004935,
        bus_pro: 0.008481,
        ict_pro: 0.007527,
        legal_culture: 0.00982,
        tech_sci: 0.006335,
        bus_assoc: 0.008897,
        ict_tech: 0.001552,
        mgr_top: 0.013407,
        mgr_admin: 0.005998,
        mgr_prod: 0.004209,
        mgr_hosp: 0.00445,
      }),
      method.occupationSplitOwn,
      from.workSurveys.at(
        'EMP_TEMP_SEX_OC2_NB_A (survey BA:14121, 2025) inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation,
      ),
    ),
    measured(
      list('share', { doctors: 0.0017 }),
      from.worldBank.at(
        'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2020, x SP.POP.TOTL',
        2020,
        note.employmentByOccupation2,
      ),
      method.detailPublishedCount,
    ),
    measured(
      list('share', { primary_teach: 0.010796 }),
      from.worldBank.at(
        'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        2024,
        'The newest count of each, from two different years: 5,021,474 primary teachers in 2024 and 1,417,492 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      ),
      method.detailPublishedCount,
    ),
    estimated(
      list('share', { nurses: 0.003406 }),
      method.detailPublishedNurses,
      from.worldBank.at(
        'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2020, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
        2020,
        note.employmentByOccupation13,
      ),
    ),
    estimated(
      list('share', {
        software: 0.005592,
        accountants: 0.001943,
        lawyers: 0.001265,
        shop_assist: 0.029265,
        cashiers: 0.021843,
        fastfood: 0.000475,
        delivery: 0.011981,
        lorry: 0.019967,
        callcentre: 0.002147,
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
      list('ratio', { doctors: 4.0971, nurses: 1.9793 }),
      method.healthPayRelation,
      from.oecdHealthRemun.at(
        {
          doctors:
            "median over 34 measured countries (all income levels) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
          nurses:
            "median over 37 measured countries (all income levels) of pay of nurses divided by pay of the health professionals group x this country's health professionals pay",
        },
        2024,
        note.payByOccupation,
      ),
    ),
    estimated(
      list('ratio', {
        farm_market: 0.8366,
        forest_fish: 0.8145,
        subsistence: 0.5558,
        farm_labour: 0.6121,
        metal_mach: 1.1664,
        craft_print: 1.1397,
        food_garment: 0.8922,
        plant_ops: 0.9202,
        assemblers: 0.9003,
        build_trades: 1.0736,
        elec_trades: 1.165,
        drivers: 0.853,
        labourers: 0.6954,
        refuse_other: 0.7481,
        delivery: 0.7341,
        lorry: 0.9097,
        sales: 0.8801,
        personal_serv: 0.8924,
        fast_food: 0.7504,
        cleaners: 0.8347,
        shop_assist: 0.8257,
        cashiers: 0.727,
        fastfood: 0.7167,
        health_pro: 3.3389,
        health_assoc: 1.553,
        teachers: 1.7748,
        care_personal: 1.0091,
        protect: 1.378,
        primary_teach: 1.6828,
        clerks_gen: 1.4443,
        clerks_cust: 1.3945,
        clerks_num: 1.4872,
        clerks_other: 1.3341,
        callcentre: 1.3916,
        sci_eng: 2.2722,
        ict_pro: 2.7026,
        bus_pro: 2.0012,
        legal_culture: 1.6668,
        tech_sci: 1.7572,
        bus_assoc: 1.6043,
        ict_tech: 1.6616,
        software: 2.7683,
        accountants: 1.9088,
        lawyers: 3.7351,
        mgr_top: 3.0316,
        mgr_admin: 3.2589,
        mgr_prod: 2.8932,
        mgr_hosp: 2.4224,
      }),
      method.payByOccupationUsSpread,
      from.teamLabourGroups.at(
        'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        2025,
        {
          farm_market:
            "The country's pay for the group farming (0.77 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          forest_fish:
            "The country's pay for the group farming (0.77 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          subsistence:
            "The country's pay for the group farming (0.77 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          farm_labour:
            "The country's pay for the group farming (0.77 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          metal_mach:
            "The country's pay for the group factory (0.99 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          craft_print:
            "The country's pay for the group factory (0.99 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          food_garment:
            "The country's pay for the group factory (0.99 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          plant_ops:
            "The country's pay for the group factory (0.99 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          assemblers:
            "The country's pay for the group factory (0.99 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          build_trades:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          elec_trades:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          drivers:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          labourers:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          refuse_other:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          delivery:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          lorry:
            "The country's pay for the group trades (0.82 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          sales:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          personal_serv:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fast_food:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cleaners:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          shop_assist:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cashiers:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fastfood:
            "The country's pay for the group services (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_pro:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_assoc:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          teachers:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          care_personal:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          protect:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          primary_teach:
            "The country's pay for the group care (1.80 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_gen:
            "The country's pay for the group office (1.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_cust:
            "The country's pay for the group office (1.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_num:
            "The country's pay for the group office (1.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_other:
            "The country's pay for the group office (1.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          callcentre:
            "The country's pay for the group office (1.42 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_top:
            "The country's pay for the group executive (2.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_admin:
            "The country's pay for the group executive (2.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_prod:
            "The country's pay for the group executive (2.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_hosp:
            "The country's pay for the group executive (2.96 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          rest: "The country's pay for the group knowledge (1.95 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
        },
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 16_736_989,
      '2': 34_883_967,
      '3': 15_828_326,
      '4': 13_828_938,
      '5': 79_007_465,
      '7': 68_412_893,
      '8': 36_155_122,
      '96': 331_542_075,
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
      A: 247_615_677,
      B: 1_753_330,
      C: 74_503_692,
      D: 1_988_704,
      E: 2_214_577,
      F: 70_345_804,
      G: 66_539_083,
      H: 27_424_348,
      I: 13_601_720,
      J: 8_442_417,
      K: 7_406_215,
      L: 1_507_527,
      M: 5_434_502,
      N: 7_134_137,
      O: 8_917_013,
      P: 20_410_179,
      Q: 9_793_940,
      R: 1_885_366,
      S: 11_339_470,
      T: 8_120_894,
      U: 17_181,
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
      farming: 0.203052,
      factory: 0.100277,
      trades: 0.198193,
      services: 0.14612,
      care: 0.107486,
      office: 0.038669,
      knowledge: 0.108802,
      executive: 0.0974,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.188901,
      factory: 0.10129,
      trades: 0.169586,
      services: 0.088273,
      care: 0.097954,
      office: 0.053897,
      knowledge: 0.190247,
      executive: 0.109852,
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
      farming: 0.270965,
      factory: 0.091732,
      trades: 0.181304,
      services: 0.133668,
      care: 0.098327,
      office: 0.035374,
      knowledge: 0.09953,
      executive: 0.0891,
    }),
    method.consumptionShareByGroup,
    from.teamLabourGroups.at(
      'pay_share_by_group x spending share of the income band at the group pay level (income_share_by_band, consumption_share_by_band)',
      2025,
      {
        farming:
          "Share of all household spending made by workers of this group, assuming they spend like households of equal income. Lifted from 20.3% to 27.1%, what the poorest 41% of people spend in the country's own spending survey.",
        rest: 'Share of all household spending made by workers of this group, assuming they spend like households of equal income.',
      },
    ),
  ),
  investmentShare: estimated(
    list('share', {
      farming: 0.188901,
      factory: 0.10129,
      trades: 0.169586,
      services: 0.088273,
      care: 0.097954,
      office: 0.053897,
      knowledge: 0.190247,
      executive: 0.109852,
    }),
    method.investmentShareByGroup,
    from.teamLabourGroups.at('gdp_share_by_group', 2025, note.investmentShareByGroup),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      farming: [0.46299, 0.07351, 0.1463, 0.3172],
      factory: [0.61349, 0.08048, 0.12796, 0.17807],
      trades: [0.51999, 0.07681, 0.13579, 0.26742],
      services: [0.57024, 0.07971, 0.12652, 0.22353],
      care: [0.59198, 0.12149, 0.19363, 0.0929],
      office: [0.59198, 0.12149, 0.19363, 0.0929],
      knowledge: [0.59198, 0.12149, 0.19363, 0.0929],
      executive: [0.59198, 0.12149, 0.19363, 0.0929],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2025,
      {
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.99 times the average). Band figures: estimated for this country.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (0.99 times the average). Band figures: estimated for this country.",
        'factory.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.99 times the average). Band figures: estimated for this country.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (0.99 times the average). Band figures: estimated for this country.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'trades.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: estimated for this country.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'services.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.80 times the average). Band figures: estimated for this country.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.80 times the average). Band figures: estimated for this country.",
        'care.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.80 times the average). Band figures: estimated for this country.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.80 times the average). Band figures: estimated for this country.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.42 times the average). Band figures: estimated for this country.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (1.42 times the average). Band figures: estimated for this country.",
        'office.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.42 times the average). Band figures: estimated for this country.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (1.42 times the average). Band figures: estimated for this country.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.95 times the average). Band figures: estimated for this country.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.95 times the average). Band figures: estimated for this country.",
        'knowledge.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.95 times the average). Band figures: estimated for this country.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.95 times the average). Band figures: estimated for this country.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (2.96 times the average). Band figures: estimated for this country.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (2.96 times the average). Band figures: estimated for this country.",
        'executive.self_employment':
          "Sources of income of the income band whose level equals the group's pay (2.96 times the average). Band figures: estimated for this country.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (2.96 times the average). Band figures: estimated for this country.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.77 times the average). Band figures: estimated for this country.",
      },
    ),
  ),
};
