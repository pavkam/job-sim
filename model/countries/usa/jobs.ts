/** Written by scripts/world/convert.mjs. */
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
        farm_market: 0.002492,
        forest_fish: 0.000245,
        subsistence: 0.001249,
        farm_labour: 0.008548,
        metal_mach: 0.022228,
        craft_print: 0.002853,
        food_garment: 0.012331,
        plant_ops: 0.009514,
        assemblers: 0.006187,
        build_trades: 0.031976,
        elec_trades: 0.012097,
        drivers: 0.040436,
        labourers: 0.048794,
        refuse_other: 0.017256,
        personal_serv: 0.054432,
        sales: 0.05818,
        cleaners: 0.013773,
        fast_food: 0.014663,
        health_pro: 0.037604,
        teachers: 0.048695,
        health_assoc: 0.057291,
        care_personal: 0.020865,
        protect: 0.014433,
        clerks_gen: 0.020274,
        clerks_cust: 0.034605,
        clerks_num: 0.014603,
        clerks_other: 0.013243,
        sci_eng: 0.032037,
        bus_pro: 0.049333,
        ict_pro: 0.033845,
        legal_culture: 0.051043,
        tech_sci: 0.020431,
        bus_assoc: 0.073445,
        ict_tech: 0.004019,
        mgr_top: 0.013687,
        mgr_admin: 0.019299,
        mgr_prod: 0.03865,
        mgr_hosp: 0.045342,
      }),
      method.occupationSplitOwn,
      from.workSurveys.at(
        'EMP_TEMP_SEX_OC2_NB_A (survey BA:453, 2025) inside each group; group totals as in employment_by_group',
        2025,
        note.employmentByOccupation,
      ),
    ),
    measured(
      list('share', {
        doctors: 0.004735,
        nurses: 0.022154,
        software: 0.01659,
        accountants: 0.009263,
        lawyers: 0.004735,
        shop_assist: 0.024541,
        cashiers: 0.018317,
        fastfood: 0.004183,
        delivery: 0.009886,
        lorry: 0.016476,
        callcentre: 0.01707,
        primary_teach: 0.015286,
      }),
      from.blsOews2025.at(
        'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks',
        2025,
        {
          doctors:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 29-1211 38760, 29-1212 17290, 29-1213 11370, 29-1214 32880, 29-1215 107510, 29-1216 67150, 29-1217 10590, 29-1218 21260, 29-1221 39390, 29-1222 11110, 29-1223 27980, 29-1224 26770, 29-1229 342720, 29-1241 8950, 29-1242 14100, 29-1243 1190, 29-1249 25140. Its count equals that of lawyers to six decimals by coincidence: they are made of different SOC codes whose totals differ by less than 0.01%.',
          nurses:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 29-1141 3379720, 29-1151 51840, 29-1161 7920, 29-1171 323040.',
          software:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 13-1082 96970, 15-1211 519530, 15-1221 37200, 15-1243 22380, 15-1251 92230, 15-1252 1687890, 15-1253 124493, 15-1254 35095, 15-1255 56665, 15-1299 145123.',
          accountants:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 13-2011 1449500, 13-2031 47160, 13-2082 76480.',
          lawyers:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 23-1011 754500, 23-1021 16370, 23-1022 9210, 23-1023 24030. Its count equals that of doctors to six decimals by coincidence: they are made of different SOC codes whose totals differ by less than 0.01%.',
          shop_assist:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 41-2022 270070, 41-2031 3897860.',
          cashiers:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 41-2011 3089410, 41-2012 21530.',
          fastfood:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 35-2011 641070, 35-2015 69325.',
          delivery:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 43-5021 17160, 53-1047 44546, 53-3011 12630, 53-3031 409180, 53-3033 983300, 53-3053 124265, 53-3054 41050, 53-3099 46880.',
          lorry:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 53-1047 44546, 53-3032 2062040, 53-3051 402930, 53-3052 159240, 53-3053 124265, 53-4041 5100.',
          callcentre:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 43-4051 2595750, 43-4171 303393.',
          primary_teach:
            'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): 25-2011 478780, 25-2012 108870, 25-2021 1388390, 25-2022 620090.',
        },
      ),
      method.oewsIscoMap,
    ),
  ),
  pay: joined(
    measured(
      list('ratio', {
        farm_market: 0.8157,
        forest_fish: 0.7942,
        subsistence: 0.5419,
        farm_labour: 0.5968,
        metal_mach: 0.8827,
        craft_print: 0.8625,
        food_garment: 0.6752,
        plant_ops: 0.6964,
        assemblers: 0.6813,
        build_trades: 0.9707,
        elec_trades: 1.0533,
        drivers: 0.7712,
        labourers: 0.6288,
        refuse_other: 0.6764,
        sales: 0.5765,
        personal_serv: 0.5845,
        fast_food: 0.4915,
        cleaners: 0.5467,
        health_pro: 1.9026,
        health_assoc: 0.8849,
        teachers: 1.0114,
        care_personal: 0.575,
        protect: 0.7852,
        clerks_gen: 0.682,
        clerks_cust: 0.6585,
        clerks_num: 0.7022,
        clerks_other: 0.6299,
        sci_eng: 1.5893,
        ict_pro: 1.8904,
        bus_pro: 1.3998,
        legal_culture: 1.1659,
        tech_sci: 1.2291,
        bus_assoc: 1.1222,
        ict_tech: 1.1623,
        mgr_top: 2.1318,
        mgr_admin: 2.2917,
        mgr_prod: 2.0345,
        mgr_hosp: 1.7034,
        doctors: 4.0506,
        nurses: 1.5279,
        software: 1.9364,
        accountants: 1.3352,
        lawyers: 2.6126,
        shop_assist: 0.5408,
        cashiers: 0.4761,
        fastfood: 0.4695,
        delivery: 0.6637,
        lorry: 0.8225,
        callcentre: 0.6571,
        primary_teach: 0.9589,
      }),
      from.blsOews2025.at(
        'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks',
        2025,
        {
          farm_market:
            'Mean yearly pay 56908 US dollars of 163 thousand jobs, divided by the mean of all occupations (69770).',
          forest_fish:
            'Mean yearly pay 55409 US dollars of 32 thousand jobs, divided by the mean of all occupations (69770).',
          subsistence:
            'Mean yearly pay 37809 US dollars of 119 thousand jobs, divided by the mean of all occupations (69770).',
          farm_labour:
            'Mean yearly pay 41636 US dollars of 1144 thousand jobs, divided by the mean of all occupations (69770).',
          metal_mach:
            'Mean yearly pay 61587 US dollars of 4109 thousand jobs, divided by the mean of all occupations (69770).',
          craft_print:
            'Mean yearly pay 60178 US dollars of 465 thousand jobs, divided by the mean of all occupations (69770).',
          food_garment:
            'Mean yearly pay 47108 US dollars of 1982 thousand jobs, divided by the mean of all occupations (69770).',
          plant_ops:
            'Mean yearly pay 48588 US dollars of 2216 thousand jobs, divided by the mean of all occupations (69770).',
          assemblers:
            'Mean yearly pay 47534 US dollars of 1737 thousand jobs, divided by the mean of all occupations (69770).',
          build_trades:
            'Mean yearly pay 67724 US dollars of 2988 thousand jobs, divided by the mean of all occupations (69770).',
          elec_trades:
            'Mean yearly pay 73491 US dollars of 1843 thousand jobs, divided by the mean of all occupations (69770).',
          drivers:
            'Mean yearly pay 53809 US dollars of 6289 thousand jobs, divided by the mean of all occupations (69770).',
          labourers:
            'Mean yearly pay 43870 US dollars of 6077 thousand jobs, divided by the mean of all occupations (69770).',
          refuse_other:
            'Mean yearly pay 47192 US dollars of 3443 thousand jobs, divided by the mean of all occupations (69770).',
          sales:
            'Mean yearly pay 40221 US dollars of 13875 thousand jobs, divided by the mean of all occupations (69770).',
          personal_serv:
            'Mean yearly pay 40783 US dollars of 10524 thousand jobs, divided by the mean of all occupations (69770).',
          fast_food:
            'Mean yearly pay 34294 US dollars of 2437 thousand jobs, divided by the mean of all occupations (69770).',
          cleaners:
            'Mean yearly pay 38144 US dollars of 2780 thousand jobs, divided by the mean of all occupations (69770).',
          health_pro:
            'Mean yearly pay 132746 US dollars of 6353 thousand jobs, divided by the mean of all occupations (69770).',
          health_assoc:
            'Mean yearly pay 61742 US dollars of 5228 thousand jobs, divided by the mean of all occupations (69770).',
          teachers:
            'Mean yearly pay 70562 US dollars of 8551 thousand jobs, divided by the mean of all occupations (69770).',
          care_personal:
            'Mean yearly pay 40121 US dollars of 4851 thousand jobs, divided by the mean of all occupations (69770).',
          protect:
            'Mean yearly pay 54784 US dollars of 3186 thousand jobs, divided by the mean of all occupations (69770).',
          clerks_gen:
            'Mean yearly pay 47582 US dollars of 4390 thousand jobs, divided by the mean of all occupations (69770).',
          clerks_cust:
            'Mean yearly pay 45942 US dollars of 5153 thousand jobs, divided by the mean of all occupations (69770).',
          clerks_num:
            'Mean yearly pay 48994 US dollars of 4198 thousand jobs, divided by the mean of all occupations (69770).',
          clerks_other:
            'Mean yearly pay 43949 US dollars of 2673 thousand jobs, divided by the mean of all occupations (69770).',
          sci_eng:
            'Mean yearly pay 110888 US dollars of 3153 thousand jobs, divided by the mean of all occupations (69770).',
          ict_pro:
            'Mean yearly pay 131895 US dollars of 3793 thousand jobs, divided by the mean of all occupations (69770).',
          bus_pro:
            'Mean yearly pay 97665 US dollars of 6866 thousand jobs, divided by the mean of all occupations (69770).',
          legal_culture:
            'Mean yearly pay 81344 US dollars of 6243 thousand jobs, divided by the mean of all occupations (69770).',
          tech_sci:
            'Mean yearly pay 85754 US dollars of 3250 thousand jobs, divided by the mean of all occupations (69770).',
          bus_assoc:
            'Mean yearly pay 78296 US dollars of 13175 thousand jobs, divided by the mean of all occupations (69770).',
          ict_tech:
            'Mean yearly pay 81091 US dollars of 1390 thousand jobs, divided by the mean of all occupations (69770).',
          mgr_top:
            'Mean yearly pay 148737 US dollars of 1950 thousand jobs, divided by the mean of all occupations (69770).',
          mgr_admin:
            'Mean yearly pay 159890 US dollars of 3089 thousand jobs, divided by the mean of all occupations (69770).',
          mgr_prod:
            'Mean yearly pay 141950 US dollars of 4586 thousand jobs, divided by the mean of all occupations (69770).',
          mgr_hosp:
            'Mean yearly pay 118848 US dollars of 1172 thousand jobs, divided by the mean of all occupations (69770).',
          doctors:
            'Mean yearly pay 282608 US dollars of 804 thousand jobs, divided by the mean of all occupations (69770).',
          nurses:
            'Mean yearly pay 106599 US dollars of 3763 thousand jobs, divided by the mean of all occupations (69770).',
          software:
            'Mean yearly pay 135102 US dollars of 2818 thousand jobs, divided by the mean of all occupations (69770).',
          accountants:
            'Mean yearly pay 93154 US dollars of 1573 thousand jobs, divided by the mean of all occupations (69770).',
          lawyers:
            'Mean yearly pay 182280 US dollars of 804 thousand jobs, divided by the mean of all occupations (69770).',
          shop_assist:
            'Mean yearly pay 37732 US dollars of 4168 thousand jobs, divided by the mean of all occupations (69770).',
          cashiers:
            'Mean yearly pay 33221 US dollars of 3111 thousand jobs, divided by the mean of all occupations (69770).',
          fastfood:
            'Mean yearly pay 32754 US dollars of 710 thousand jobs, divided by the mean of all occupations (69770).',
          delivery:
            'Mean yearly pay 46310 US dollars of 1679 thousand jobs, divided by the mean of all occupations (69770).',
          lorry:
            'Mean yearly pay 57383 US dollars of 2798 thousand jobs, divided by the mean of all occupations (69770).',
          callcentre:
            'Mean yearly pay 45844 US dollars of 2899 thousand jobs, divided by the mean of all occupations (69770).',
          primary_teach:
            'Mean yearly pay 66902 US dollars of 2596 thousand jobs, divided by the mean of all occupations (69770).',
        },
      ),
      method.oewsIscoMap,
    ),
    estimated(
      list('ratio', { armed: 1.1604 }),
      method.oewsArmed,
      from.blsOews2025.at(
        'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks',
        2025,
        'Not the pay of soldiers: the survey leaves out the military. This is the pay of civilian engineering technicians, whom the official crosswalk also ties to the armed forces, and it stands in for them. Mean yearly pay 80960 US dollars of 12 thousand jobs, divided by the mean of all occupations (69770).',
      ),
    ),
  ),
  byIsco: modelled(
    list('people', {
      '1': 19_867_047,
      '2': 39_063_647,
      '3': 30_185_016,
      '4': 14_049_726,
      '5': 24_991_031,
      '7': 13_839_099,
      '8': 9_534_097,
      '96': 18_304_909,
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
      A: 2_585_136,
      B: 386_993,
      C: 16_395_887,
      D: 1_610_014,
      E: 798_226,
      F: 13_071_643,
      G: 20_281_458,
      H: 11_082_937,
      I: 10_343_422,
      J: 7_201_673,
      K: 8_779_033,
      L: 3_301_543,
      M: 10_520_252,
      N: 8_009_329,
      O: 6_358_624,
      P: 14_988_373,
      Q: 25_140_882,
      R: 3_198_935,
      S: 4_689_949,
      T: 601_189,
      U: 489_070,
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
      farming: 0.007023,
      factory: 0.043329,
      trades: 0.104981,
      services: 0.081642,
      care: 0.196272,
      office: 0.058333,
      knowledge: 0.31829,
      executive: 0.19013,
    }),
    method.payShareByGroup,
    from.teamLabourGroups.at('employment_by_group x pay_by_group', 2025, note.payShareByGroup),
  ),
  gdpShare: estimated(
    list('share', {
      farming: 0.006257,
      factory: 0.049645,
      trades: 0.089286,
      services: 0.063305,
      care: 0.128815,
      office: 0.058385,
      knowledge: 0.41369,
      executive: 0.190617,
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
      farming: 0.009692,
      factory: 0.051346,
      trades: 0.132379,
      services: 0.11121,
      care: 0.189268,
      office: 0.07324,
      knowledge: 0.300463,
      executive: 0.132401,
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
      farming: 0.006257,
      factory: 0.049645,
      trades: 0.089286,
      services: 0.063305,
      care: 0.128815,
      office: 0.058385,
      knowledge: 0.41369,
      executive: 0.190617,
    }),
    method.investmentShareByGroup,
    from.teamLabourGroups.at('gdp_share_by_group', 2025, note.investmentShareByGroup),
  ),
  incomeFrom: estimated(
    table('share', ['wages', 'capital', 'benefits'])({
      farming: [0.57125, 0.18127, 0.24748],
      factory: [0.61531, 0.17968, 0.20501],
      trades: [0.61531, 0.17968, 0.20501],
      services: [0.57844, 0.18101, 0.24055],
      care: [0.6239, 0.19539, 0.18071],
      office: [0.61531, 0.17968, 0.20501],
      knowledge: [0.6239, 0.19539, 0.18071],
      executive: [0.49931, 0.38706, 0.11363],
    }),
    method.incomeSourceByGroup,
    from.teamLabourGroups.at(
      'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)',
      2025,
      {
        'farming.capital':
          "Sources of income of the income band whose level equals the group's pay (0.56 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'factory.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: OECD distributional accounts.",
        'factory.capital':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'factory.wages':
          "Sources of income of the income band whose level equals the group's pay (0.82 times the average). Band figures: OECD distributional accounts.",
        'trades.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.70 times the average). Band figures: OECD distributional accounts.",
        'trades.capital':
          "Sources of income of the income band whose level equals the group's pay (0.70 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'trades.wages':
          "Sources of income of the income band whose level equals the group's pay (0.70 times the average). Band figures: OECD distributional accounts.",
        'services.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.58 times the average). Band figures: OECD distributional accounts.",
        'services.capital':
          "Sources of income of the income band whose level equals the group's pay (0.58 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'services.wages':
          "Sources of income of the income band whose level equals the group's pay (0.58 times the average). Band figures: OECD distributional accounts.",
        'care.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: OECD distributional accounts.",
        'care.capital':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'care.wages':
          "Sources of income of the income band whose level equals the group's pay (1.10 times the average). Band figures: OECD distributional accounts.",
        'office.benefits':
          "Sources of income of the income band whose level equals the group's pay (0.71 times the average). Band figures: OECD distributional accounts.",
        'office.capital':
          "Sources of income of the income band whose level equals the group's pay (0.71 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'office.wages':
          "Sources of income of the income band whose level equals the group's pay (0.71 times the average). Band figures: OECD distributional accounts.",
        'knowledge.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.20 times the average). Band figures: OECD distributional accounts.",
        'knowledge.capital':
          "Sources of income of the income band whose level equals the group's pay (1.20 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'knowledge.wages':
          "Sources of income of the income band whose level equals the group's pay (1.20 times the average). Band figures: OECD distributional accounts.",
        'executive.benefits':
          "Sources of income of the income band whose level equals the group's pay (1.63 times the average). Band figures: OECD distributional accounts.",
        'executive.capital':
          "Sources of income of the income band whose level equals the group's pay (1.63 times the average). Band figures: OECD distributional accounts. The source gives income from own work or business only in one sum with it, so both stand here.",
        'executive.wages':
          "Sources of income of the income band whose level equals the group's pay (1.63 times the average). Band figures: OECD distributional accounts.",
        rest: "Sources of income of the income band whose level equals the group's pay (0.56 times the average). Band figures: OECD distributional accounts.",
      },
    ),
  ),
};
