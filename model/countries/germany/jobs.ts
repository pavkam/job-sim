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
        farm_market: 0.012666,
        forest_fish: 0.000648,
        farm_labour: 0.003304,
        metal_mach: 0.04337,
        craft_print: 0.00449,
        food_garment: 0.015077,
        plant_ops: 0.022873,
        assemblers: 0.008496,
        build_trades: 0.023669,
        elec_trades: 0.017226,
        drivers: 0.030294,
        labourers: 0.026928,
        refuse_other: 0.005818,
        personal_serv: 0.048434,
        sales: 0.059073,
        cleaners: 0.027413,
        fast_food: 0.008619,
        health_pro: 0.025925,
        teachers: 0.061848,
        health_assoc: 0.064421,
        care_personal: 0.020213,
        protect: 0.012948,
        clerks_gen: 0.063989,
        clerks_cust: 0.013699,
        clerks_num: 0.036512,
        clerks_other: 0.010182,
        sci_eng: 0.043521,
        bus_pro: 0.043758,
        ict_pro: 0.026997,
        legal_culture: 0.049349,
        tech_sci: 0.043875,
        bus_assoc: 0.072133,
        ict_tech: 0.007678,
        mgr_top: 0.015334,
        mgr_admin: 0.01171,
        mgr_prod: 0.011843,
        mgr_hosp: 0.005669,
      }),
      method.occupationSplitOwn,
      from.workSurveys.at(
        'EMP_TEMP_SEX_OC2_NB_A (survey BA:2242, 2024) inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation,
      ),
    ),
    estimated(
      list('share', { doctors: 0.007125 }),
      method.detailPublishedLowered,
      from.worldBank.at(
        'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2022, x SP.POP.TOTL',
        2022,
        'Lowered by us: the published count is 0.89% of all workers, we show 0.71%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.',
      ),
    ),
    measured(
      list('share', { primary_teach: 0.014214 }),
      from.worldBank.at(
        'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2018 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
        2024,
        'The newest count of each, from two different years: 294,248 primary teachers in 2024 and 311,040 pre-primary teachers in 2018, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
      ),
      method.detailPublishedCount,
    ),
    estimated(
      list('share', { nurses: 0.016208 }),
      method.detailPublishedNurses,
      from.worldBank.at(
        'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2022, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
        2022,
        'Lowered by us: worked out from the published count it is 2.01% of all workers, we show 1.62%. Doctors and nurses together would be more than 90% of the occupation above, as the ILO counts it. The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.',
      ),
    ),
    estimated(
      list('share', {
        software: 0.020057,
        accountants: 0.010026,
        lawyers: 0.006356,
        shop_assist: 0.017745,
        cashiers: 0.013245,
        fastfood: 0.002512,
        delivery: 0.008087,
        lorry: 0.013478,
        callcentre: 0.007707,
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
    measured(
      list('ratio', { doctors: 3.12 }),
      from.oecdHealthRemun.at(
        'OECD DF_REMUN, factor of average annual wage, employees: specialists',
        2024,
        note.payByOccupation2,
      ),
      method.healthPayOecd,
    ),
    measured(
      list('ratio', { nurses: 1.17 }),
      from.oecdHealthRemun.at(
        'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses',
        2022,
        note.payByOccupation3,
      ),
      method.healthPayOecd,
    ),
    estimated(
      list('ratio', {
        farm_market: 0.7488,
        forest_fish: 0.7291,
        farm_labour: 0.5478,
        metal_mach: 0.9748,
        craft_print: 0.9525,
        food_garment: 0.7456,
        plant_ops: 0.769,
        assemblers: 0.7523,
        build_trades: 0.8921,
        elec_trades: 0.9681,
        drivers: 0.7088,
        labourers: 0.5779,
        refuse_other: 0.6217,
        delivery: 0.61,
        lorry: 0.7559,
        sales: 0.6077,
        personal_serv: 0.6162,
        fast_food: 0.5181,
        cleaners: 0.5763,
        shop_assist: 0.5701,
        cashiers: 0.5019,
        fastfood: 0.4949,
        health_pro: 2.0437,
        health_assoc: 0.9506,
        teachers: 1.0863,
        care_personal: 0.6177,
        protect: 0.8434,
        primary_teach: 1.03,
        clerks_gen: 0.8563,
        clerks_cust: 0.8267,
        clerks_num: 0.8817,
        clerks_other: 0.7909,
        callcentre: 0.825,
        sci_eng: 1.4229,
        ict_pro: 1.6924,
        bus_pro: 1.2532,
        legal_culture: 1.0438,
        tech_sci: 1.1004,
        bus_assoc: 1.0047,
        ict_tech: 1.0405,
        software: 1.7336,
        accountants: 1.1953,
        lawyers: 2.3389,
        mgr_top: 2.0145,
        mgr_admin: 2.1655,
        mgr_prod: 1.9225,
        mgr_hosp: 1.6097,
      }),
      method.payByOccupationUsSpread,
      from.teamLabourGroups.at(
        'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        2022,
        {
          farm_market:
            "The country's pay for the group farming (0.71 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          forest_fish:
            "The country's pay for the group farming (0.71 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          farm_labour:
            "The country's pay for the group farming (0.71 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          metal_mach:
            "The country's pay for the group factory (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          craft_print:
            "The country's pay for the group factory (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          food_garment:
            "The country's pay for the group factory (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          plant_ops:
            "The country's pay for the group factory (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          assemblers:
            "The country's pay for the group factory (0.87 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          build_trades:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          elec_trades:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          drivers:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          labourers:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          refuse_other:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          delivery:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          lorry:
            "The country's pay for the group trades (0.75 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          sales:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          personal_serv:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fast_food:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cleaners:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          shop_assist:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          cashiers:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          fastfood:
            "The country's pay for the group services (0.60 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_pro:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          health_assoc:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          teachers:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          care_personal:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          protect:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          primary_teach:
            "The country's pay for the group care (1.10 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_gen:
            "The country's pay for the group office (0.86 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_cust:
            "The country's pay for the group office (0.86 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_num:
            "The country's pay for the group office (0.86 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          clerks_other:
            "The country's pay for the group office (0.86 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          callcentre:
            "The country's pay for the group office (0.86 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_top:
            "The country's pay for the group executive (1.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_admin:
            "The country's pay for the group executive (1.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_prod:
            "The country's pay for the group executive (1.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          mgr_hosp:
            "The country's pay for the group executive (1.98 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
          rest: "The country's pay for the group knowledge (1.19 times the average) is kept; how far this occupation lies above or below its group is taken from the United States.",
        },
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 1_897_322,
      '2': 10_139_314,
      '3': 8_562_796,
      '4': 5_296_575,
      '5': 6_006_679,
      '7': 4_646_635,
      '8': 2_368_092,
      '96': 3_665_730,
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
      A: 465_251,
      B: 55_244,
      C: 7_616_976,
      D: 422_445,
      E: 285_842,
      F: 2_693_425,
      G: 5_299_059,
      H: 2_064_401,
      I: 1_571_658,
      J: 1_684_462,
      K: 1_321_351,
      L: 392_320,
      M: 2_378_663,
      N: 1_962_540,
      O: 3_099_488,
      P: 2_939_344,
      Q: 6_345_942,
      R: 572_848,
      S: 1_291_900,
      T: 109_887,
      U: 10_098,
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
      farming: 0.011767,
      factory: 0.081775,
      trades: 0.078443,
      services: 0.086006,
      care: 0.204813,
      office: 0.10636,
      knowledge: 0.342695,
      executive: 0.088142,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.009705,
      factory: 0.084381,
      trades: 0.079443,
      services: 0.0728,
      care: 0.124804,
      office: 0.116985,
      knowledge: 0.414064,
      executive: 0.097817,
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
      farming: 0.013387,
      factory: 0.089384,
      trades: 0.08817,
      services: 0.099429,
      care: 0.200252,
      office: 0.116597,
      knowledge: 0.331916,
      executive: 0.060865,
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
      farming: 0.009705,
      factory: 0.084381,
      trades: 0.079443,
      services: 0.0728,
      care: 0.124804,
      office: 0.116985,
      knowledge: 0.414064,
      executive: 0.097817,
    }),
    method.investmentShareByGroup,
    from.teamLabourGroups.at('gdp_share_by_group', 2025, note.investmentShareByGroup),
  ),
  incomeFrom: estimated(
    table(
      'share',
      INCOME_KINDS,
    )({
      farming: [0.47169, 0.0577, 0.13547, 0.33514],
      factory: [0.56349, 0.0626, 0.12483, 0.24908],
      trades: [0.52174, 0.06037, 0.12967, 0.28822],
      services: [0.45596, 0.05685, 0.13729, 0.3499],
      care: [0.64041, 0.0677, 0.11968, 0.17221],
      office: [0.56349, 0.0626, 0.12483, 0.24908],
      knowledge: [0.64041, 0.0677, 0.11968, 0.17221],
      executive: [0.59625, 0.12236, 0.17575, 0.10564],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2022,
      {
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'factory.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (0.87 times the average). Band figures: estimated for this country.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.75 times the average). Band figures: estimated for this country.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.75 times the average). Band figures: estimated for this country.",
        'trades.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.75 times the average). Band figures: estimated for this country.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.75 times the average). Band figures: estimated for this country.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.60 times the average). Band figures: estimated for this country.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.60 times the average). Band figures: estimated for this country.",
        'services.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.60 times the average). Band figures: estimated for this country.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.60 times the average). Band figures: estimated for this country.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: estimated for this country.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: estimated for this country.",
        'care.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: estimated for this country.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: estimated for this country.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.86 times the average). Band figures: estimated for this country.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (0.86 times the average). Band figures: estimated for this country.",
        'office.self_employment':
          "Sources of income of the income band whose level equals the group's pay (0.86 times the average). Band figures: estimated for this country.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (0.86 times the average). Band figures: estimated for this country.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.19 times the average). Band figures: estimated for this country.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.19 times the average). Band figures: estimated for this country.",
        'knowledge.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.19 times the average). Band figures: estimated for this country.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.19 times the average). Band figures: estimated for this country.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.98 times the average). Band figures: estimated for this country.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (1.98 times the average). Band figures: estimated for this country.",
        'executive.self_employment':
          "Sources of income of the income band whose level equals the group's pay (1.98 times the average). Band figures: estimated for this country.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (1.98 times the average). Band figures: estimated for this country.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.71 times the average). Band figures: estimated for this country.",
      },
    ),
  ),
};
