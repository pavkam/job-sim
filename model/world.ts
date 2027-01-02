/** The world as a whole: sums and means of all countries, and what is only known of all together. */
import type { World } from './kit/country';
import { middle } from './kit/estimate';
import { worldMiddle } from './kit/medians';
import { GROUPS, INDUSTRIES, SPENDINGS, TAXES, TENTHS } from './kit/names';
import {
  dollarsAYear,
  estimated,
  index,
  joined,
  measured,
  modelled,
  months,
  ofGdp,
  people,
  per100k,
  ratio,
  share,
  words,
  years,
} from './kit/number';
import { grid, row } from './kit/table';
import * as method from './methods';
import * as note from './notes';
import * as from from './sources';
import { worldSupply } from './work/supply';

const columns = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
] as const;
const columns2 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns3 = [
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
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns4 = [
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
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns5 = [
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
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;

export const wholeWorld: World = {
  name: 'World',
  code: 'WLD',

  // Who lives there

  population: {
    size: measured(people(8_216_360_214), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.244080578, '15_64': 0.6518796644, '65_plus': 0.1040397583 }),
      from.worldBank.at(
        {
          '0_14': 'SP.POP.0014.TO.ZS',
          '15_64': 'SP.POP.1564.TO.ZS',
          '65_plus': 'SP.POP.65UP.TO.ZS',
        },
        2025,
      ),
    ),
    yearsOfLife: modelled(
      years(73.483),
      from.wbWdiLifeExpectancy.at(
        'World Bank WDI indicator SP.DYN.LE00.IN',
        2024,
        note.lifeExpectancy,
      ),
    ),
    middleAgeOfAdults: modelled(
      years(42.3),
      from.unWpp2024Ages.at(
        'World Population Prospects 2024, medium variant, 2026, both sexes: PopulationByAge5GroupSex',
        2026,
        note.adultMiddleAge,
      ),
      method.lifeYears,
    ),
    yearsLeftAtMiddleAge: modelled(
      years(36.8),
      from.unWpp2024Ages.at(
        'World Population Prospects 2024, medium variant, 2026, both sexes: life expectancy at exact age, between the two nearest fifth birthdays',
        2026,
        'At the age of 42.3, if people of each age go on dying as often as now',
      ),
      method.lifeYears,
    ),
    deathsOfWorkingAge: estimated(
      per100k(346.3),
      method.workingAgeDeathsFromAdultMortality,
      from.wbWdiAdultMortality.at(
        'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)',
        2024,
        note.workingAgeDeathRate,
      ),
    ),
    suicides: modelled(
      per100k(9.13),
      from.wbWdiSuicide.at('World Bank WDI indicator SH.STA.SUIC.P5', 2021, note.suicideRate2),
    ),
  },

  // Work and pay

  work: {
    force: modelled(
      people(3_794_408_158),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
        2025,
        note.workforce,
      ),
    ),
    employed: modelled(
      people(3_606_520_455),
      from.iloModel.at(
        'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
        2025,
        note.employment,
      ),
    ),
    unemployed: modelled(
      share(0.049517),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    outForAYear: estimated(
      share(0.263714),
      method.worldWeightedMean,
      from.workSurveys.at(
        'mean of 180 countries weighted by employment (153 of them published, the rest our estimates)',
        2025,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    findWorkInAMonth: estimated(
      share(0.123958),
      method.worldWeightedMean,
      from.teamLabourGroups.at(
        'mean of 180 countries weighted by employment (35 of them published, the rest our estimates)',
        2026,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    takePart: modelled(
      share(0.61002),
      from.iloModel.at(
        'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; classif1=AGE_YTHADULT_YGE15',
        2025,
        note.participationRate,
      ),
    ),
    forTheState: estimated(
      share(0.121913),
      method.worldWeightedMean,
      from.workSurveys.at(
        'mean of 180 countries weighted by employment (148 of them published, the rest our estimates)',
        2025,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    informal: estimated(
      share(0.600545),
      method.worldWeightedMean,
      from.workSurveys.at(
        'mean of 180 countries weighted by employment (135 of them published, the rest our estimates)',
        2025,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    averagePay: estimated(
      dollarsAYear(13396.3),
      method.worldWeightedMean,
      from.ilostatEarnings.at(
        'mean of 180 countries weighted by employment (96 of them published, the rest our estimates)',
        2025,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    readyForAi: estimated(
      index(0.574),
      method.aiPreparednessWorld,
      from.imfAipi.at(
        'from 181 countries weighted by workforce (World Bank SL.TLF.TOTL.IN, 2024)',
        2023,
        'Not a measured index: the world starts at 0.35 of the US start with the default slope 5.29.',
      ),
    ),
    groups: estimated(
      share(
        row(GROUPS)([
          0.254828, 0.089573, 0.188212, 0.195562, 0.08739, 0.047701, 0.101747, 0.034988,
        ]),
      ),
      method.worldSum,
      from.iloModel.at(
        'sum over all 180 countries of employment_by_group x employment',
        2025,
        'Employment-weighted total of the country rows. Countries without ILO modelled estimates are left out.',
      ),
    ),
    payOfGroups: estimated(
      ratio(
        row(GROUPS)([0.733619, 1.00345, 0.889538, 0.829768, 1.46591, 1.20349, 1.61828, 2.48728]),
      ),
      method.worldWeightedMean,
      from.ilostatEarnings.at(
        'mean of 180 countries weighted by employment (0 of them published, the rest our estimates)',
        2025,
        words('The average of 180 countries, with 99.2% of the world’s people at ', {
          farming:
            'work. Before 2026-12-31 it was 0.725533, the mean of 180 countries weighted by employment',
          factory:
            'work. Before 2026-12-31 it was 0.991864, the mean of 180 countries weighted by employment',
          trades:
            'work. Before 2026-12-31 it was 0.880235, the mean of 180 countries weighted by employment',
          knowledge:
            'work. Before 2026-12-31 it was 1.6275, the mean of 180 countries weighted by employment',
          care: 'work. Before 2026-12-31 it was 1.48044, the mean of 180 countries weighted by employment',
          rest: 'work',
        }),
      ),
    ),
  },

  jobs: {
    workers: joined(
      estimated(
        share(
          row(columns)([
            0.152865, 0.006714, 0.04874, 0.046508, 0.024265, 0.009325, 0.034521, 0.01797, 0.003492,
            0.040796, 0.011456, 0.058178, 0.060598, 0.017184, 0.122095, 0.039668, 0.00691, 0.026889,
            0.014131, 0.012442, 0.035241, 0.010347, 0.015229, 0.019253, 0.01127, 0.0112, 0.005978,
            0.014809, 0.007717, 0.017724, 0.02153, 0.012304, 0.024598, 0.003064, 0.006793, 0.00836,
            0.010468, 0.009367,
          ]),
        ),
        method.worldSum,
        from.iloModel.at(
          'sum over all 180 countries of employment_by_occupation x employment',
          2025,
          'Employment-weighted total of the country rows.',
        ),
      ),
      measured(
        share({ doctors: 0.004123 }),
        from.worldBank.at(
          'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), 2022, x SP.POP.TOTL',
          2022,
          note.employmentByOccupation2,
        ),
        method.detailPublishedCount,
      ),
      estimated(
        share({ nurses: 0.007328 }),
        method.detailPublishedNurses,
        from.worldBank.at(
          'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), 2022, x SP.POP.TOTL, x 0.84 (US ratio of ISCO 222 professionals to WHO personnel)',
          2022,
          note.employmentByOccupation13,
        ),
      ),
      measured(
        share({ primary_teach: 0.012615 }),
        from.worldBank.at(
          'SE.PRM.TCHR 2024 + SE.PRE.TCHR 2019 Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)',
          2024,
          'The newest count of each, from two different years: 33,918,816 primary teachers in 2024 and 11,578,915 pre-primary teachers in 2019, divided by all workers. The year of this record is the newer one. Teaching assistants and private-school teachers are counted differently between countries.',
        ),
        method.detailPublishedCount,
      ),
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefit: estimated(
      share(0.444214),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 180 countries covering 100% of world GDP. Countries with a figure before filling account for 86% of world GDP.',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    benefitMonths: estimated(
      months(11.987),
      method.worldWeightedMean,
      from.ourFill.at(
        'mean of 180 countries weighted by employment (50 of them published, the rest our estimates)',
        2026,
        'The average of 180 countries, with 99.2% of the world’s people at work',
      ),
    ),
    benefitReaches: estimated(
      share(0.34629),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 203 countries covering 100% of world GDP. Countries with a figure before filling account for 99% of world GDP.',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    notice: worldMiddle(
      middle('notice_months', 'months', ['y1', 'y5', 'y10'], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.wbEmployingWorkers.at(where, 2019, note.noticeMonths),
        ),
      ),
    ),
    severance: worldMiddle(
      middle('severance_months', 'months', ['y1', 'y5', 'y10'], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.wbEmployingWorkers.at(where, 2019, note.severanceMonths),
        ),
      ),
    ),
    temporary: worldMiddle(
      middle('temporary_share', 'share', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.ilostatContracts.at(where, 2025, note.temporaryShare),
        ),
      ),
    ),
    temporaryLasts: worldMiddle(
      middle('temporary_months', 'months', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.eurostatContractLength.at(where, 2025, note.temporaryMonths),
        ),
      ),
    ),
    shortTimeMonths: estimated(
      months(0),
      method.lawNotRead,
      from.ourFill.at(
        'All places together',
        2026,
        'Most workers of the world live where we know of no such law',
      ),
    ),
  },

  leavingWork: {
    pension: estimated(
      share(0.544966),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 87% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    pensionReaches: estimated(
      share(0.898726),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 240 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    disabilityReaches: estimated(
      share(0.733037),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 240 countries covering 100% of world GDP, filled countries counted; 99% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    retireEarly: estimated(
      share(0.04474),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 239 countries covering 100% of world GDP, filled countries counted; 81% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    retireEarlyYears: estimated(
      years(1.92),
      method.worldWorkforce,
      from.cpsDws2026.at(
        'Mean of 182 countries weighted by people at work (EMP_TEMP_SEX_AGE_NB_A)',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    leaveIll: estimated(
      share(0.019857),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 239 countries covering 100% of world GDP, filled countries counted; 81% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    leaveIllYears: estimated(
      years(17.31),
      method.worldWorkforce,
      from.cpsDws2026.at(
        'Mean of 182 countries weighted by people at work (EMP_TEMP_SEX_AGE_NB_A)',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
  },

  // The state

  state: {
    income: estimated(
      ofGdp(0.262824),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    spends: estimated(
      ofGdp(0.3709),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    onWelfare: estimated(
      ofGdp(0.107691),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 84% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    onUnemployment: estimated(
      ofGdp(0.00386543),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 68% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    onHealth: measured(ofGdp(0.06136353747), from.worldBank.at('SH.XPD.GHED.GD.ZS', 2023)),
    onPolice: estimated(
      ofGdp(0.00979302),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 40% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    onPrisons: estimated(
      ofGdp(0.00166403),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 39% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    balance: estimated(
      ofGdp(-0.0499156),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    debt: estimated(
      ofGdp(0.937192),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    interestPaid: estimated(
      share(0.030559),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 98% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    yearsUntilRepaid: estimated(
      years(7.12),
      method.worldWeighted,
      from.imfFm2026apr.at(
        'Mean of 73 countries in Tables A23 and A24 weighted by GDP, covering 95% of world GDP',
        2026,
        'Calculated by us, not published for the world',
      ),
    ),
    trusted: estimated(
      share(0.377794),
      method.worldWeightedMean,
      from.oecdTrustSurvey.at(
        'mean of 180 countries weighted by population (32 of them published, the rest our estimates)',
        2023,
        'The average of 180 countries, with 99.0% of the world’s people',
      ),
    ),
    stateOwesTo: estimated(
      share({ abroad: 0.2542, banks: 0.1996, central_bank: 0.1413, funds: 0.2547, others: 0.1501 }),
      method.debtHoldersWorld,
      from.ourFill.at(
        'Mean of 184 countries, weighted by public_debt x gdp; they owe 100% of what all states owe',
        2025,
        words(
          '',
          { abroad: 'Owed to owners outside the country whose state owes it. 73%', rest: '73%' },
          ' of this debt is owed by countries that publish who holds it.',
        ),
      ),
    ),
    invests: worldMiddle(
      middle('state_investment_share_gdp', 'of GDP', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.oecdGovernmentAccounts.at(where, 2024, note.stateInvestmentShareGdp3),
        ),
      ),
    ),
  },

  taxation: {
    brings: estimated(
      ofGdp(
        row(TAXES)([0.00570958, 0.0714428, 0.0661643, 0.0312213, 0.0184279, 0.0663016, 0.00355679]),
      ),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 100% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
  },

  // Money and banks

  money: {
    reservesIn: joined(
      measured(
        share({ other: 0.108339 }),
        from.imfCofer.at(
          'COFER G001 AFXRA SHRO_PT 2026-Q3, sum of CI_AUD CI_CAD CI_CHF CI_OTHC, divided by 100',
          2026,
          "Share of allocated reserves at the end of 2026-Q3; unallocated reserves are 0% since the IMF assigned all reserves to a currency in 2025Q3, and 10.89% of the total is the IMF's own imputation",
        ),
        method.reserveOther,
      ),
      measured(
        share({ CNY: 0.0205988, EUR: 0.206032, GBP: 0.0466803, JPY: 0.0550308, USD: 0.56332 }),
        from.imfCofer.at(
          'COFER G001 AFXRA CI_{cell} SHRO_PT 2026-Q3, divided by 100',
          2026,
          "Share of allocated reserves at the end of 2026-Q3; unallocated reserves are 0% since the IMF assigned all reserves to a currency in 2025Q3, and 10.89% of the total is the IMF's own imputation",
        ),
      ),
    ),
  },

  banks: {
    capital: estimated(
      share(0.0909),
      method.banksFill,
      from.wbBankCapital.at(
        'median of the 150 measured countries of  in wb_bank_capital',
        2025,
        note.bankCapitalToAssets2,
      ),
    ),
    capitalForRisk: estimated(
      share(0.1856),
      method.banksFill,
      from.wbGfddCapital.at(
        'median of the 137 measured countries of  in wb_gfdd_capital',
        2025,
        note.bankCapitalToRiskAssets2,
      ),
    ),
    badLoans: estimated(
      share(0.019891),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 97% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    officeLoans: estimated(
      ofGdp(0.133433),
      method.worldWeightedMean,
      from.worldBank.at(
        'mean of 193 countries weighted by gdp (0 of them published, the rest our estimates)',
        2026,
        'The average of 193 countries, with 99.7% of the world’s GDP',
      ),
    ),
    officesEmpty: estimated(
      share(0.1055),
      method.worldWeightedMean,
      from.shillingVacancy1992.at(
        'mean of 180 countries weighted by gdp (3 of them published, the rest our estimates)',
        2026,
        'The world as the weighted average of the countries in this project',
      ),
    ),
  },

  // Trade, and what is owned abroad

  abroad: {
    inWhatHouseholdsBuy: worldMiddle(
      middle('consumption_import_share', 'share', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.ourFill.at(where, 2024, note.consumptionImportShare),
        ),
      ),
    ),
    sentHome: measured(
      ofGdp(0.00838),
      from.worldBank.at('WDI BX.TRF.PWKR.DT.GD.ZS 2025, divided by 100', 2025),
    ),
    sentAway: measured(
      ofGdp(0.00564521),
      from.worldBank.at('WDI BM.TRF.PWKR.CD.DT 2025 divided by WDI NY.GDP.MKTP.CD 2025', 2025),
      method.remittancesOutShare,
    ),
    exportsBilledIn: estimated(
      share({ other: 0.03731, EUR: 0.03433, own: 0.01557, USD: 0.9128 }),
      method.billedFill,
      from.invoicing2025.at('median of 75 countries: all countries', 2023, note.exportsBilledIn4),
    ),
    importsBilledIn: estimated(
      share({ other: 0.0715, EUR: 0.08794, own: 0.02448, USD: 0.8161 }),
      method.billedFill,
      from.invoicing2025.at('median of 73 countries: all countries', 2023, note.importsBilledIn4),
    ),
    soldAtWorldPrice: measured(
      share({ food: 0.0683, fuel: 0.0851, metals: 0.031 }),
      from.wbWorldPriceGoods.at(
        words(
          'World Bank ',
          { food: 'TX.VAL.FOOD.ZS.UN', fuel: 'TX.VAL.FUEL.ZS.UN', metals: 'TX.VAL.MMTL.ZS.UN' },
          ' x TX.VAL.MRCH.CD.WT / BX.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        ),
        2025,
      ),
      method.worldPriceShare,
    ),
    boughtAtWorldPrice: measured(
      share({ food: 0.0708, fuel: 0.1014, metals: 0.0374 }),
      from.wbWorldPriceGoods.at(
        words(
          'World Bank ',
          { food: 'TM.VAL.FOOD.ZS.UN', fuel: 'TM.VAL.FUEL.ZS.UN', metals: 'TM.VAL.MMTL.ZS.UN' },
          ' x TM.VAL.MRCH.CD.WT / BM.GSR.GNFS.CD, mean of 2023, 2024, 2025',
        ),
        2025,
      ),
      method.worldPriceShare,
    ),
  },

  // What the country makes

  economy: {
    gdp: measured(dollarsAYear(118_618_878_700_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    gdpAtHomePrices: measured(
      dollarsAYear(211_714_173_700_000),
      from.worldBank.at('NY.GDP.MKTP.PP.CD', 2025),
    ),
    growth: measured(share(0.02949301818), from.worldBank.at('NY.GDP.MKTP.KD.ZG', 2025)),
    inflation: measured(share(0.03172530343), from.worldBank.at('FP.CPI.TOTL.ZG', 2025)),
    householdsBuy: estimated(
      ofGdp(0.567259),
      method.worldOfAccounts,
      from.unSnaMainAggregates.at(
        'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Household consumption expenditure (including Non-profit institutions serving households) / Gross Domestic Product (GDP), 2024',
        2024,
        'The world is the sum of the countries that the UN lists. All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.5% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
      ),
    ),
    investment: estimated(
      ofGdp(0.254168),
      method.worldOfAccounts,
      from.unSnaMainAggregates.at(
        'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Gross fixed capital formation (including Acquisitions less disposals of valuables) / Gross Domestic Product (GDP), 2024',
        2024,
        'The world is the sum of the countries that the UN lists. All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.5% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
      ),
    ),
    stateBuys: estimated(
      ofGdp(0.165959),
      method.worldOfAccounts,
      from.unSnaMainAggregates.at(
        'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: General government final consumption expenditure / Gross Domestic Product (GDP), 2024',
        2024,
        'The world is the sum of the countries that the UN lists. All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.5% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
      ),
    ),
    exports: estimated(
      ofGdp(0.287375),
      method.worldOfAccounts,
      from.unSnaMainAggregates.at(
        'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Exports of goods and services / Gross Domestic Product (GDP), 2024',
        2024,
        'The world is the sum of the countries that the UN lists. All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.5% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
      ),
    ),
    imports: estimated(
      ofGdp(0.279421),
      method.worldOfAccounts,
      from.unSnaMainAggregates.at(
        'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: Imports of goods and services / Gross Domestic Product (GDP), 2024',
        2024,
        'The world is the sum of the countries that the UN lists. All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.5% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
      ),
    ),
    goesToWorkers: estimated(
      ofGdp(0.537245),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 99% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    wearsOutWithoutHomes: worldMiddle(
      middle('wear_without_homes', 'of GDP', [''], (value, where) =>
        estimated(value, method.fillMedian, from.wbWear.at(where, 2021, note.wearWithoutHomes)),
      ),
    ),
    homes: estimated(
      ofGdp(1.2237),
      method.banksFill,
      from.eurostatNfaDwellings.at(
        'median of the 28 measured countries in this file',
        2025,
        note.dwellingsStock,
      ),
    ),
    wearOfHomes: estimated(
      share(0.0256),
      method.banksFill,
      from.eurostatNfaDwellings.at(
        'median of the 28 measured countries in this file',
        2025,
        note.dwellingsWear,
      ),
    ),
    slumpsLast: worldMiddle(
      middle('slump_months', 'months', [''], (value, where) =>
        estimated(value, method.fillMedian, from.wbGrowthHistory.at(where, 2025, note.slumpMonths)),
      ),
    ),
    miningIsFuel: modelled(
      share(0.752),
      from.oecdTiva2026Mining.at('VALU, B05_06 and B07_08, partner W, 2024', 2024),
      method.miningFuelShare,
    ),
  },

  industries: {
    valueAdded: joined(
      estimated(
        ofGdp({ agri: 0.04087172667465978, construction: 0.05531939965328005 }),
        method.worldOfAccounts,
        from.unAmaBranches.at(
          words(
            'UNdata main aggregates, tables 101 and 201, current US dollars, 2024, ISIC Rev. 3 ',
            { agri: 'A-B.', construction: 'F.' },
          ),
          2024,
          words(
            'The UN figures put ',
            {
              agri: 'farming, forestry and fishing at 4.0872% of world GDP. Agriculture has 208 observations. All 211 economies count in',
              construction: 'construction at 5.5319% of world',
            },
            ' GDP.',
          ),
        ),
      ),
      estimated(
        ofGdp(
          row(columns2)([
            0.029894518626729722, 0.020211211777140085, 0.025965239707118216, 0.03716459262675516,
            0.033002523111579196, 0.031904637687588645, 0.022786605129379533, 0.04045633940843061,
            0.07251836600046782, 0.030202426962122917, 0.014649209883206227, 0.005764372651973423,
            0.019243207813845416, 0.04875925817103335, 0.049626720093798614, 0.010149557846020353,
            0.09465219394549372, 0.013699896778439921, 0.039037079298134415, 0.033784241918910454,
            0.060356308967278616, 0.044318812274050906, 0.0412964554912472, 0.013459618299246565,
            0.00906704527777868, 0.01606329560303803,
          ]),
        ),
        method.industriesWorld,
        from.unAmaBranches.at(
          words(
            'UNdata main aggregates, tables 101 and 201, current US dollars, 2024, ISIC Rev. 3 ',
            {
              'mining utilities': 'C-E less D.',
              'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh': 'D.',
              'wholesale retail hotels food_service': 'G-H.',
              'transport logistics info_comms': 'I.',
              rest: 'J-P.',
            },
          ),
          2024,
          words(
            'The UN figures put ',
            {
              mining: 'mining and utilities at 5.2681% of world GDP. This industry takes 56.7462%',
              mfg_food: 'manufacturing at 14.8248% of world GDP. This industry takes 13.6334%',
              mfg_light: 'manufacturing at 14.8248% of world GDP. This industry takes 17.5147%',
              mfg_process: 'manufacturing at 14.8248% of world GDP. This industry takes 25.0692%',
              mfg_metal: 'manufacturing at 14.8248% of world GDP. This industry takes 22.2617%',
              mfg_elec_veh: 'manufacturing at 14.8248% of world GDP. This industry takes 21.5211%',
              utilities:
                'mining and utilities at 5.2681% of world GDP. This industry takes 43.2538%',
              wholesale:
                'trade, hotels and restaurants at 13.7982% of world GDP. This industry takes 29.3200%',
              retail:
                'trade, hotels and restaurants at 13.7982% of world GDP. This industry takes 52.5563%',
              transport:
                'transport and communication at 9.3611% of world GDP. This industry takes 32.2638%',
              logistics:
                'transport and communication at 9.3611% of world GDP. This industry takes 15.6490%',
              hotels:
                'trade, hotels and restaurants at 13.7982% of world GDP. This industry takes 4.1776%',
              food_service:
                'trade, hotels and restaurants at 13.7982% of world GDP. This industry takes 13.9461%',
              info_comms:
                'transport and communication at 9.3611% of world GDP. This industry takes 52.0872%',
              banking: 'all other services at 42.5511% of world GDP. This industry takes 11.6628%',
              insurance: 'all other services at 42.5511% of world GDP. This industry takes 2.3853%',
              real_estate:
                'all other services at 42.5511% of world GDP. This industry takes 22.2443%',
              legal_account:
                'all other services at 42.5511% of world GDP. This industry takes 3.2196%',
              prof_other:
                'all other services at 42.5511% of world GDP. This industry takes 9.1742%',
              admin_support:
                'all other services at 42.5511% of world GDP. This industry takes 7.9397%',
              public_admin:
                'all other services at 42.5511% of world GDP. This industry takes 14.1844%',
              education:
                'all other services at 42.5511% of world GDP. This industry takes 10.4154%',
              health: 'all other services at 42.5511% of world GDP. This industry takes 9.7051%',
              social_care:
                'all other services at 42.5511% of world GDP. This industry takes 3.1632%',
              arts_sport:
                'all other services at 42.5511% of world GDP. This industry takes 2.1309%',
              personal_household:
                'all other services at 42.5511% of world GDP. This industry takes 3.7751%',
            },
            ' of that branch, using the composition in 209 economies with all 28 industries. Their combined GDP is 99.7957% of the separate 2025 world GDP figure. GDP years span 2019–2025 and industry years 2018–2025. In 62 economies they match across all industries. Only 2 match the UN branch year as well.',
          ),
        ),
      ).between(
        {
          mining: { low: 0, high: 0.05268112375610926 },
          mfg_food: { low: 0, high: 0.14824820491018129 },
          mfg_light: { low: 0, high: 0.14824820491018129 },
          mfg_process: { low: 0, high: 0.14824820491018129 },
          mfg_metal: { low: 0, high: 0.14824820491018129 },
          mfg_elec_veh: { low: 0, high: 0.14824820491018129 },
          utilities: { low: 0, high: 0.05268112375610926 },
          wholesale: { low: 0, high: 0.13798228587471728 },
          retail: { low: 0, high: 0.13798228587471728 },
          transport: { low: 0, high: 0.0936108950163625 },
          logistics: { low: 0, high: 0.0936108950163625 },
          hotels: { low: 0, high: 0.13798228587471728 },
          food_service: { low: 0, high: 0.13798228587471728 },
          info_comms: { low: 0, high: 0.0936108950163625 },
          banking: { low: 0, high: 0.4255112257934375 },
          insurance: { low: 0, high: 0.4255112257934375 },
          real_estate: { low: 0, high: 0.4255112257934375 },
          legal_account: { low: 0, high: 0.4255112257934375 },
          prof_other: { low: 0, high: 0.4255112257934375 },
          admin_support: { low: 0, high: 0.4255112257934375 },
          public_admin: { low: 0, high: 0.4255112257934375 },
          education: { low: 0, high: 0.4255112257934375 },
          health: { low: 0, high: 0.4255112257934375 },
          social_care: { low: 0, high: 0.4255112257934375 },
          arts_sport: { low: 0, high: 0.4255112257934375 },
          personal_household: { low: 0, high: 0.4255112257934375 },
        },
        'Possible shares of GDP with the UN branch fixed and the allocation inside it unknown.',
      ),
    ),
    paysEmployees: estimated(
      ratio(
        row(INDUSTRIES)([
          0.1639, 0.1681, 0.4021, 0.3995, 0.343, 0.4573, 0.4487, 0.3102, 0.5503, 0.4743, 0.4511,
          0.4254, 0.5673, 0.4968, 0.5756, 0.4884, 0.449, 0.3917, 0.05275, 0.5561, 0.6449, 0.5947,
          0.7592, 0.8338, 0.7582, 0.8705, 0.5427, 0.6415,
        ]),
      ),
      method.kindPayWorld,
      from.oursKindSum.at(
        words(
          'Dollar value added in this industry. Weighted average of ',
          {
            mining: '181',
            utilities: '184',
            'agri admin_support arts_sport': '185',
            rest: '186',
            personal_household: '187',
          },
          ' economies with a figure and positive weight.',
        ),
        2026,
        'Countries missing a ratio or its weight do not enter either sum.',
      ),
    ),
    workForThemselves: estimated(
      share(
        row(INDUSTRIES)([
          0.8679, 0.2227, 0.3972, 0.417, 0.198, 0.26, 0.1142, 0.1076, 0.1902, 0.3559, 0.5873,
          0.4877, 0.1387, 0.1234, 0.4543, 0.125, 0.07566, 0.07188, 0.3322, 0.2827, 0.2629, 0.1661,
          0.007835, 0.05383, 0.08931, 0.06118, 0.2614, 0.3877,
        ]),
      ),
      method.kindPayWorld,
      from.oursKindSum.at(
        'Workforce times the employment share of this industry. Weighted average of 180 economies with a figure and positive weight.',
        2026,
        'Countries missing a ratio or its weight do not enter either sum.',
      ),
    ),
    workers: estimated(
      share(
        row(INDUSTRIES)([
          0.254819, 0.00624898, 0.0212066, 0.0464145, 0.0206093, 0.0238859, 0.0201353, 0.00959509,
          0.0862998, 0.0217609, 0.122696, 0.0376697, 0.0136749, 0.00547225, 0.0360329, 0.0148228,
          0.0135917, 0.00245724, 0.00600954, 0.00696956, 0.0142243, 0.0241694, 0.0445876, 0.0507982,
          0.031417, 0.0115453, 0.00833237, 0.0445538,
        ]),
      ),
      method.worldWeightedMean,
      from.workSurveys.at(
        'Total employment where available, otherwise workforce. Weighted average of 180 economies with a figure and positive weight.',
        2026,
        'These economies cover 99.1787% of world employment.',
      ),
    ),
    buysFrom: worldSupply,
    soldToHouseholds: worldMiddle(
      middle(
        'sector_household_share',
        'share',
        [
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
          'hotels',
          'food_service',
          'info_comms',
          'banking',
          'insurance',
          'real_estate',
          'legal_account',
          'prof_other',
          'admin_support',
          'public_admin',
          'education',
          'health',
          'social_care',
          'arts_sport',
          'personal_household',
        ],
        (value, where) =>
          estimated(
            value,
            method.fillMedian,
            from.ourFill.at(where, 2020, note.sectorHouseholdShare),
          ),
      ),
    ),
    childCareJobs: estimated(
      share(0.2),
      method.childCareLent,
      from.censusCbp.at(
        'cbp23us, 6244 over 623 and 624, employees in March: 1045052 of 7021580. With NS2300NONEMP (census_nonemployer), businesses without employees: 533596 of 877106',
        2023,
        'Lent from the United States, because no other country is worked out yet',
      ),
    ),
    childCareAlone: estimated(
      share(0.338),
      method.childCareLent,
      from.censusNonemployer.at(
        'NS2300NONEMP, 6244, businesses without employees: 533596, over these and the 1045052 employees of 6244 in cbp23us (census_cbp)',
        2023,
        'Lent from the United States, because no other country is worked out yet',
      ),
    ),
    childCareSales: estimated(
      share(0.118),
      method.childCareLent,
      from.censusSas2022.at(
        'Table 2, 6244 over 623 and 624, Revenue, All Establishments, 2022. With NS2200NONEMP (census_nonemployer) for businesses without employees',
        2022,
        'Lent from the United States, because no other country is worked out yet',
      ),
    ),
    soldAbroad: worldMiddle(
      middle(
        'sector_export_share',
        'share',
        [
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
          'hotels',
          'food_service',
          'info_comms',
          'banking',
          'insurance',
          'real_estate',
          'legal_account',
          'prof_other',
          'admin_support',
          'public_admin',
          'education',
          'health',
          'social_care',
          'arts_sport',
          'personal_household',
        ],
        (value, where) =>
          estimated(value, method.fillMedian, from.ourFill.at(where, 2022, note.sectorExportShare)),
      ),
    ),
    buildsFor: estimated(
      share({ business: 0.417, homes_new: 0.233, homes_renovation: 0.173, state: 0.178 }),
      method.constructionShareFill,
      from.eurostatNamaA64P5.at(
        'Median of the 35 measured countries of all income levels, scaled so that the four add up to 1 (they added up to 0.928)',
        2023,
        note.constructionShareByBuyer2,
      ),
    ),
    capital: estimated(
      ratio(
        row(INDUSTRIES)([
          3.6387, 3.9722, 1.9083, 1.9083, 1.9083, 1.9083, 1.9083, 5.9051, 0.9526, 0.9961, 0.9961,
          3.8993, 3.8993, 1.3136, 1.3136, 1.5089, 0.8191, 0.8191, 1.2931, 0.9402, 0.9402, 1.2988,
          5.9259, 1.5478, 1.0873, 1.0873, 2.6843, 1.0132,
        ]),
      ),
      method.capitalFill,
      from.eurostatNfaIndustry.at(
        words('Median of ', {
          agri: '35 measured countries in Europe and the OECD for this kind (3.6387)',
          mining: '34 measured countries in Europe and the OECD for this kind (3.9722)',
          utilities: '30 measured countries in Europe and the OECD for this kind (5.9051)',
          construction: '35 measured countries in Europe and the OECD for this kind (0.9526)',
          'wholesale retail': '34 measured countries in Europe and the OECD for this kind (0.9961)',
          'transport logistics':
            '35 measured countries in Europe and the OECD for this kind (3.8993)',
          'hotels food_service':
            '34 measured countries in Europe and the OECD for this kind (1.3136)',
          info_comms: '35 measured countries in Europe and the OECD for this kind (1.5089)',
          'banking insurance':
            '35 measured countries in Europe and the OECD for this kind (0.8191)',
          real_estate: '35 measured countries in Europe and the OECD for this kind (1.2931)',
          'legal_account prof_other':
            '34 measured countries in Europe and the OECD for this kind (0.9402)',
          admin_support: '33 measured countries in Europe and the OECD for this kind (1.2988)',
          public_admin: '35 measured countries in Europe and the OECD for this kind (5.9259)',
          education: '35 measured countries in Europe and the OECD for this kind (1.5478)',
          'health social_care':
            '35 measured countries in Europe and the OECD for this kind (1.0873)',
          arts_sport: '34 measured countries in Europe and the OECD for this kind (2.6843)',
          personal_household: '24 measured countries in Europe and the OECD for this kind (1.0132)',
          rest: '35 measured countries in Europe and the OECD for this kind (1.9083)',
        }),
        2023,
        note.capitalPerValueAdded,
      ),
    ),
    payForWhatMachinesCanDo: estimated(
      share(
        row(INDUSTRIES)([
          0.0611, 0.0933, 0.0753, 0.1091, 0.0631, 0.1129, 0.0878, 0.0589, 0.119, 0.1259, 0.1729,
          0.1239, 0.1314, 0.1618, 0.1577, 0.1103, 0.1237, 0.0686, 0.0266, 0.1408, 0.1282, 0.1842,
          0.265, 0.2969, 0.2173, 0.328, 0.138, 0.2442,
        ]),
      ),
      method.automatableCost,
      from.eurostatNaioEu27.at(
        words(
          'naio_10_cp1700, EU27_2020, 2022, stk_flow TOTAL: D1 / P1 of CPA ',
          {
            agri: 'A01+A02+A03;',
            mining: 'B;',
            mfg_food: 'C10-12;',
            mfg_light: 'C13-15+C16+C17+C18+C31_32;',
            mfg_process: 'C19+C20+C21+C22+C23;',
            mfg_metal: 'C24+C25+C28+C33;',
            mfg_elec_veh: 'C26+C27+C29+C30;',
            utilities: 'D+E36+E37-39;',
            construction: 'F;',
            wholesale: 'G46;',
            retail: 'G45+G47;',
            transport: 'H49+H50+H51;',
            logistics: 'H52+H53;',
            info_comms: 'J58+J59_60+J61+J62_63;',
            banking: 'K64+K66;',
            insurance: 'K65;',
            real_estate: 'L68A+L68B;',
            legal_account: 'M69_70;',
            prof_other: 'M71+M72+M73+M74_75;',
            admin_support: 'N77+N78+N79+N80-82;',
            public_admin: 'O;',
            education: 'P;',
            health: 'Q86;',
            social_care: 'Q87_88;',
            arts_sport: 'R90-92+R93;',
            personal_household: 'S94+S95+S96+T;',
            rest: 'I;',
          },
          ' times exposure of its workers (EMP_TEMP_SEX_OCU_EC2_NB_A, newest survey since 2019 of 8 EU countries: AUT CYP CZE FRA GRC ITA PRT SVK)',
        ),
        2022,
        words(
          '',
          {
            agri: 'Pay is 10% of what it sells; its workers are 19% exposed to AI and 50% to robots, 60%',
            mining:
              'Pay is 15% of what it sells; its workers are 27% exposed to AI and 49% to robots, 63%',
            mfg_food:
              'Pay is 12% of what it sells; its workers are 25% exposed to AI and 51% to robots, 64%',
            mfg_light:
              'Pay is 17% of what it sells; its workers are 25% exposed to AI and 51% to robots, 63%',
            mfg_process:
              'Pay is 11% of what it sells; its workers are 29% exposed to AI and 42% to robots, 59%',
            mfg_metal:
              'Pay is 19% of what it sells; its workers are 27% exposed to AI and 46% to robots, 61%',
            mfg_elec_veh:
              'Pay is 15% of what it sells; its workers are 29% exposed to AI and 41% to robots, 58%',
            utilities:
              'Pay is 10% of what it sells; its workers are 31% exposed to AI and 38% to robots, 57%',
            construction:
              'Pay is 19% of what it sells; its workers are 23% exposed to AI and 51% to robots, 62%',
            wholesale:
              'Pay is 23% of what it sells; its workers are 35% exposed to AI and 29% to robots, 54%',
            retail:
              'Pay is 30% of what it sells; its workers are 30% exposed to AI and 39% to robots, 57%',
            transport:
              'Pay is 19% of what it sells; its workers are 27% exposed to AI and 54% to robots, 67%',
            logistics:
              'Pay is 21% of what it sells; its workers are 37% exposed to AI and 38% to robots, 61%',
            hotels:
              'The EU27 table does not split CPA I: its ratios are used. Pay is 28% of what it sells; its workers are 32% exposed to AI and 39% to robots, 58%',
            food_service:
              'The EU27 table does not split CPA I: its ratios are used. Pay is 28% of what it sells; its workers are 29% exposed to AI and 39% to robots, 57%',
            info_comms:
              'Pay is 24% of what it sells; its workers are 38% exposed to AI and 12% to robots, 46%',
            banking:
              'Pay is 25% of what it sells; its workers are 40% exposed to AI and 16% to robots, 50%',
            insurance:
              'Pay is 13% of what it sells; its workers are 42% exposed to AI and 17% to robots, 52%',
            real_estate:
              'Pay is 5% of what it sells; its workers are 37% exposed to AI and 23% to robots, 52%',
            legal_account:
              'The EU27 table does not split CPA M69_70: its ratios are used. Pay is 29% of what it sells; its workers are 41% exposed to AI and 13% to robots, 49%',
            prof_other:
              'Head offices (M70) are not published apart in the EU27 table and are left out. Pay is 28% of what it sells; its workers are 38% exposed to AI and 14% to robots, 46%',
            admin_support:
              'Pay is 31% of what it sells; its workers are 29% exposed to AI and 44% to robots, 60%',
            public_admin:
              'Pay is 49% of what it sells; its workers are 37% exposed to AI and 27% to robots, 54%',
            education:
              'Pay is 64% of what it sells; its workers are 36% exposed to AI and 16% to robots, 46%',
            health:
              'Pay is 44% of what it sells; its workers are 37% exposed to AI and 20% to robots, 49%',
            social_care:
              'Pay is 60% of what it sells; its workers are 31% exposed to AI and 35% to robots, 55%',
            arts_sport:
              'Pay is 27% of what it sells; its workers are 37% exposed to AI and 21% to robots, 50%',
            personal_household:
              'Pay is 41% of what it sells; its workers are 27% exposed to AI and 45% to robots, 60%',
          },
          ' to one or the other. Employees only: the self-employed are not in D1.',
        ),
      ),
    ),
    payForWhatIsScarce: estimated(
      share(
        row(INDUSTRIES)([
          0.589, 0.5554, 0.2465, 0.0792, 0.2411, 0.0635, 0.0237, 0.3685, 0.0483, 0.0554, 0.0907,
          0.1142, 0.0483, 0.0984, 0.0984, 0.0302, 0.029, 0.0254, 0.6821, 0.0426, 0.0418, 0.0422,
          0.0361, 0.0268, 0.0308, 0.0444, 0.0553, 0.0519,
        ]),
      ),
      method.scarceCost,
      from.eurostatNaioEu27.at(
        words(
          'naio_10_cp1700, EU27_2020, 2022, stk_flow TOTAL: rows A01 A02 A03 B C19 D E36 L68A L68B into CPA ',
          {
            agri: 'A01+A02+A03, plus its own B2A3G,',
            mining: 'B, plus its own B2A3G,',
            mfg_food: 'C10-12,',
            mfg_light: 'C13-15+C16+C17+C18+C31_32,',
            mfg_process: 'C19+C20+C21+C22+C23,',
            mfg_metal: 'C24+C25+C28+C33,',
            mfg_elec_veh: 'C26+C27+C29+C30,',
            utilities: 'D+E36+E37-39,',
            construction: 'F,',
            wholesale: 'G46,',
            retail: 'G45+G47,',
            transport: 'H49+H50+H51,',
            logistics: 'H52+H53,',
            info_comms: 'J58+J59_60+J61+J62_63,',
            banking: 'K64+K66,',
            insurance: 'K65,',
            real_estate: 'L68A+L68B, plus its own B2A3G,',
            legal_account: 'M69_70,',
            prof_other: 'M71+M72+M73+M74_75,',
            admin_support: 'N77+N78+N79+N80-82,',
            public_admin: 'O,',
            education: 'P,',
            health: 'Q86,',
            social_care: 'Q87_88,',
            arts_sport: 'R90-92+R93,',
            personal_household: 'S94+S95+S96+T,',
            rest: 'I,',
          },
          ' over P1',
        ),
        2022,
        words('Natural and place-bound inputs ', {
          agri: '19% of what it sells, own surplus (rent of land or deposits) 40%.',
          mining: '15% of what it sells, own surplus (rent of land or deposits) 40%.',
          mfg_food: '25% of what it sells.',
          mfg_light: '8% of what it sells.',
          mfg_process: '24% of what it sells.',
          'mfg_metal wholesale arts_sport': '6% of what it sells.',
          mfg_elec_veh: '2% of what it sells.',
          utilities: '37% of what it sells.',
          'construction logistics personal_household': '5% of what it sells.',
          retail: '9% of what it sells.',
          transport: '11% of what it sells.',
          'hotels food_service': '10% of what it sells.',
          real_estate: '4% of what it sells, own surplus (rent of land or deposits) 64%.',
          'legal_account prof_other admin_support public_admin social_care': '4% of what it sells.',
          rest: '3% of what it sells.',
        }),
      ),
    ),
  },

  companies: {
    debt: estimated(
      ofGdp(0.534),
      method.companyDebtFill,
      from.imfGddCompanies.at(
        'median of the 86 countries in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)',
        2024,
        note.companyDebt2,
      ),
    ),
    bankLoans: estimated(
      ofGdp(0.3923),
      method.bankLoansCompaniesCredit,
      from.wbBankCredit.at(
        'World Bank WDI FD.AST.PRVT.GD.ZS, domestic credit to private sector by banks, 91.2% of GDP in 2024, times 0.4303, the median part that companies owe in 29 countries',
        2024,
        note.bankLoansCompanies2,
      ),
    ),
    loanRate: estimated(
      share(0.0803),
      method.banksFill,
      from.wbLendingRate.at(
        'median of the 155 measured countries in this file',
        2025,
        note.lendingRateCompanies2,
      ),
    ),
    cash: estimated(
      ofGdp(0.2333),
      method.banksFill,
      from.eurostatFinAccounts.at(
        'median of the 43 measured countries in this file',
        2025,
        note.companyCash2,
      ),
    ),
    profitsOwnedAbroad: estimated(
      share(0.0574),
      method.profitOwnedAbroadFill,
      from.imfPayments.at(
        'median of the 151 countries with a measured share',
        2023,
        note.profitOwnedAbroad2,
      ),
    ),
    profitsFromAbroad: estimated(
      ofGdp(0.0422),
      method.profitReceivedAbroadFill,
      from.imfPayments.at(
        'equity income received by the 160 measured countries over their GDP',
        2023,
        'For the world as a whole, what is received from abroad equals what is paid abroad, so this is also the share of world GDP that leaves its country as profit.',
      ),
    ),
    marketValue: measured(
      ofGdp(1.48419),
      from.worldBank.at(
        'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), 2025, divided by 100',
        2025,
      ),
    ),
    safeReturn: estimated(
      share(0.0168),
      method.safeReturn,
      from.usRealBond.at(
        'Ten-year real yield of 01/05/2026, 1.9%, less 0.2% for the risk of the United States',
        2026,
        note.safeReturn,
      ),
    ),
    ownersAskForRisk: worldMiddle(
      middle('owners_ask_for_risk', 'share', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.damodaranCountryRisk.at(where, 2026, note.ownersAskForRisk),
        ),
      ),
    ),
    lendersAskForRisk: estimated(
      share(0.0367),
      method.lendersAskRisk,
      from.damodaranCountryRisk.at(
        'Median of 173 countries: all countries, 2.6%, plus 1.1% for a company rated Baa2/BBB',
        2026,
        note.lendersAskForRisk,
      ),
    ),
    lostToCrime: estimated(
      ofGdp(0.0000636381),
      method.worldWeightedMean,
      from.bkaPks2024T07.at(
        'mean of 182 countries weighted by gdp (0 of them published, the rest our estimates)',
        2024,
        'The average of 182 countries, with 99.7% of the world’s GDP',
      ),
    ),
    theftInsured: estimated(
      ofGdp(0.000106858),
      method.worldWeightedMean,
      from.bkaPks2024T07.at(
        'mean of 182 countries weighted by gdp (0 of them published, the rest our estimates)',
        2024,
        'The average of 182 countries, with 99.7% of the world’s GDP',
      ),
    ),
    capital: estimated(
      ratio(1.8178),
      method.capitalFill,
      from.eurostatNfaIndustry.at(
        'Median of 35 measured countries in Europe and the OECD (1.8178)',
        2023,
        note.businessCapitalToGdp,
      ),
    ),
    borrowed: worldMiddle(
      middle('company_capital_borrowed', 'share', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.oecdCompanySheets.at(where, 2025, note.companyCapitalBorrowed),
        ),
      ),
    ),
    profitTax: worldMiddle(
      middle('profit_tax_rate', 'share', [''], (value, where) =>
        estimated(
          value,
          method.fillMedian,
          from.oecdProfitTaxLaw.at(where, 2025, note.profitTaxRate),
        ),
      ),
    ),
    newCapitalTax: estimated(
      ratio(0.189),
      method.newCapitalTaxFill,
      from.oecdEffectiveTax.at(
        '0.597 x 0.2400 / (1 - 0.2400); the first is the median of 93 countries',
        2025,
        note.newCapitalTax4,
      ),
    ),
    employersClose: estimated(
      share(
        row(columns3)([
          0.0945, 0.0563, 0.0618, 0.0642, 0.0475, 0.0496, 0.0506, 0.0586, 0.0794, 0.0656, 0.0766,
          0.0787, 0.0796, 0.0641, 0.0929, 0.0861, 0.0786, 0.0365, 0.0883, 0.0629, 0.0817, 0.0877,
          0.0806, 0.0602, 0.0617, 0.0877, 0.0855,
        ]),
      ),
      method.lentClosing,
      from.oursLent.at(
        words('Middle of ', {
          agri: '2 countries: CAN NZL',
          mining:
            '31 countries: AUT BGR BRA CAN CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ITA KOR LTU LVA MKD NLD NOR NZL POL PRT ROU SVK SWE TUR USA',
          mfg_food:
            '36 countries: AUT BEL BGR BRA CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA LTU LUX LVA MKD MLT NLD NOR POL PRT ROU SVK SVN SWE TUR USA',
          mfg_light:
            '34 countries: AUT BEL BGR BRA CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA LTU LUX LVA MKD MLT NLD NOR POL PRT ROU SVK SVN SWE TUR USA',
          mfg_process:
            '32 countries: AUT BEL BGR BRA CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN ISL ITA LTU LVA MKD MLT NLD NOR POL PRT ROU SVK SVN SWE TUR USA',
          mfg_elec_veh:
            '31 countries: AUT BEL BGR BRA CYP CZE DEU DNK ESP EST FIN FRA GBR HRV HUN ISR ITA LTU LVA MKD NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          utilities:
            '35 countries: AUT BEL BGR BRA CAN CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISR ITA KOR LTU LVA MKD NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          'construction info_comms real_estate admin_support education arts_sport':
            '39 countries: AUT BEL BGR BRA CAN CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA KOR LTU LUX LVA MKD MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          'transport banking':
            '36 countries: AUT BEL BGR BRA CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA LTU LUX LVA MKD MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          insurance: '15 countries: BEL BRA CHE DEU DNK ESP FRA GBR IRL ITA LUX NLD NOR SWE USA',
          social_care:
            '36 countries: AUT BEL BGR BRA CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA LTU LUX LVA MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          personal_household:
            '35 countries: AUT BEL BGR CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA LTU LUX LVA MKD MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
          rest: '37 countries: AUT BEL BGR BRA CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA LTU LUX LVA MKD MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA',
        }),
        2023,
        {
          agri: 'Only CAN 0.0688 and NZL 0.12, so it is very weak. Both are rich',
          mining:
            'Eight in ten of these countries lie between 0.0204 and 0.0956. Nearly all of them are rich, and none is poor',
          mfg_food:
            'Eight in ten of these countries lie between 0.0306 and 0.092. Nearly all of them are rich, and none is poor',
          mfg_light:
            'Eight in ten of these countries lie between 0.0199 and 0.101. Nearly all of them are rich, and none is poor',
          mfg_process:
            'Eight in ten of these countries lie between 0.021 and 0.08. Nearly all of them are rich, and none is poor',
          mfg_metal:
            'Eight in ten of these countries lie between 0.0301 and 0.0887. Nearly all of them are rich, and none is poor',
          mfg_elec_veh:
            'Eight in ten of these countries lie between 0.0211 and 0.0825. Nearly all of them are rich, and none is poor',
          utilities:
            'Eight in ten of these countries lie between 0.0336 and 0.0938. Nearly all of them are rich, and none is poor',
          construction:
            'Eight in ten of these countries lie between 0.0467 and 0.144. Nearly all of them are rich, and none is poor',
          wholesale:
            'Eight in ten of these countries lie between 0.0337 and 0.0877. Nearly all of them are rich, and none is poor',
          retail:
            'Eight in ten of these countries lie between 0.0377 and 0.105. Nearly all of them are rich, and none is poor',
          transport:
            'Eight in ten of these countries lie between 0.0492 and 0.125. Nearly all of them are rich, and none is poor',
          logistics:
            'Eight in ten of these countries lie between 0.0496 and 0.129. Nearly all of them are rich, and none is poor',
          hotels:
            'Eight in ten of these countries lie between 0.0278 and 0.0903. Nearly all of them are rich, and none is poor',
          food_service:
            'Eight in ten of these countries lie between 0.0624 and 0.142. Nearly all of them are rich, and none is poor',
          info_comms:
            'Eight in ten of these countries lie between 0.0354 and 0.117. Nearly all of them are rich, and none is poor',
          banking:
            'Eight in ten of these countries lie between 0.0424 and 0.143. Nearly all of them are rich, and none is poor',
          insurance:
            'Eight in ten of these countries lie between 0.0165 and 0.0679. Nearly all of them are rich, and none is poor',
          real_estate:
            'Eight in ten of these countries lie between 0.0356 and 0.132. Nearly all of them are rich, and none is poor',
          legal_account:
            'Eight in ten of these countries lie between 0.0282 and 0.0958. Nearly all of them are rich, and none is poor',
          prof_other:
            'Eight in ten of these countries lie between 0.0384 and 0.132. Nearly all of them are rich, and none is poor',
          admin_support:
            'Eight in ten of these countries lie between 0.0469 and 0.134. Nearly all of them are rich, and none is poor',
          education:
            'Eight in ten of these countries lie between 0.0407 and 0.144. Nearly all of them are rich, and none is poor',
          health:
            'Eight in ten of these countries lie between 0.0196 and 0.0894. Nearly all of them are rich, and none is poor',
          social_care:
            'Eight in ten of these countries lie between 0.0277 and 0.115. Nearly all of them are rich, and none is poor',
          arts_sport:
            'Eight in ten of these countries lie between 0.0498 and 0.146. Nearly all of them are rich, and none is poor',
          personal_household:
            'Eight in ten of these countries lie between 0.0313 and 0.158. Nearly all of them are rich, and none is poor',
        },
      ),
    ),
    closingsForMoney: estimated(
      share(
        row(columns3)([
          0.5, 0.5, 0.54, 0.54, 0.54, 0.54, 0.54, 0.5, 0.42, 0.45, 0.56, 0.5, 0.5, 0.67, 0.67, 0.62,
          0.27, 0.27, 0.38, 0.35, 0.35, 0.46, 0.54, 0.28, 0.28, 0.57, 0.5,
        ]),
      ),
      method.lentAmerican,
      from.censusAbs2017.at(
        words('The ', {
          'agri mining utilities':
            'kind in the middle of 24 in the United States, which has no number for this one',
          rest: 'number of the United States',
        }),
        2017,
        words(
          '',
          {
            'agri mining utilities': 'One',
            construction: 'In the United States it could be anything from 0.18 to 0.62. One',
            wholesale: 'In the United States it could be anything from 0.23 to 0.63. One',
            retail: 'In the United States it could be anything from 0.28 to 0.67. One',
            'transport logistics':
              'In the United States it could be anything from 0.28 to 0.65.. One',
            'hotels food_service':
              'In the United States it could be anything from 0.30 to 0.79.. One',
            info_comms: 'In the United States it could be anything from 0.31 to 0.79. One',
            'banking insurance':
              'In the United States it could be anything from 0.10 to 0.53.. One',
            real_estate: 'In the United States it could be anything from 0.15 to 0.63. One',
            'legal_account prof_other':
              'In the United States it could be anything from 0.17 to 0.63.. One',
            admin_support: 'In the United States it could be anything from 0.24 to 0.68. One',
            education: 'In the United States it could be anything from 0.24 to 0.74. One',
            'health social_care':
              'In the United States it could be anything from 0.13 to 0.51.. One',
            arts_sport: 'In the United States it could be anything from 0.26 to 0.77. One',
            personal_household: 'In the United States it could be anything from 0.24 to 0.63. One',
            rest: 'In the United States it could be anything from 0.28 to 0.64.. One',
          },
          ' country speaks for all. In poorer countries a loss was named for 41 of 100 closings',
        ),
      ),
    ),
    cashMonths: estimated(
      months(
        row(columns3)([
          1.56, 1.68, 1.37, 1.26, 1.4, 1.42, 1.51, 1.36, 1.17, 1.42, 1.05, 0.94, 1.13, 1.29, 1,
          1.79, 2.26, 1.56, 1.9, 1.64, 1.64, 1.12, 1.57, 1.01, 1.45, 2.34, 0.998,
        ]),
      ),
      method.lentCash,
      from.oursLent.at(
        {
          agri: 'Canada (1.56, 2020), the only country with a number',
          mining: 'Middle of the United States (1.44, 2022) and Canada (1.92, 2020)',
          mfg_food: 'Middle of the United States (1.38, 2022) and Canada (1.36, 2020)',
          mfg_light: 'Middle of the United States (1.16, 2022) and Canada (1.36, 2020)',
          mfg_process: 'Middle of the United States (1.43, 2022) and Canada (1.36, 2020)',
          mfg_metal: 'Middle of the United States (1.48, 2022) and Canada (1.36, 2020)',
          mfg_elec_veh: 'Middle of the United States (1.66, 2022) and Canada (1.36, 2020)',
          utilities: 'Middle of the United States (1.41, 2022) and Canada (1.32, 2020)',
          construction: 'Middle of the United States (1.17, 2022) and Canada (1.18, 2020)',
          wholesale: 'Middle of the United States (1.52, 2022) and Canada (1.32, 2020)',
          retail: 'Middle of the United States (1.23, 2022) and Canada (0.869, 2020)',
          transport: 'Middle of the United States (0.948, 2022) and Canada (0.932, 2020)',
          logistics: 'Middle of the United States (1.33, 2022) and Canada (0.932, 2020)',
          hotels: 'Middle of the United States (1.87, 2022) and Canada (0.72, 2020)',
          food_service: 'Middle of the United States (1.28, 2022) and Canada (0.72, 2020)',
          info_comms: 'Middle of the United States (2.24, 2022) and Canada (1.34, 2020)',
          banking: 'Middle of the United States (3.37, 2022) and Canada (1.15, 2020)',
          insurance: 'Middle of the United States (1.98, 2022) and Canada (1.15, 2020)',
          real_estate: 'Middle of the United States (2.47, 2022) and Canada (1.32, 2020)',
          admin_support: 'Middle of the United States (1.25, 2022) and Canada (0.986, 2020)',
          education: 'Middle of the United States (2.13, 2022) and Canada (1.02, 2020)',
          health: 'Middle of the United States (1.06, 2022) and Canada (0.955, 2020)',
          social_care: 'Middle of the United States (1.95, 2022) and Canada (0.955, 2020)',
          arts_sport: 'Middle of the United States (3.01, 2022) and Canada (1.68, 2020)',
          personal_household: 'Middle of the United States (0.987, 2022) and Canada (1.01, 2020)',
          rest: 'Middle of the United States (1.79, 2022) and Canada (1.49, 2020)',
        },
        2022,
        words(
          'Lent from ',
          { agri: 'one rich country.', rest: 'two rich countries.' },
          ' Where banks lend less, companies may need more cash or have less of it',
        ),
      ),
    ),
    leaseYears: estimated(
      years(
        row(columns3)([
          2.9, 4.2, 4.2, 4.2, 4.2, 4.2, 4.2, 4.7, 3.7, 4.7, 5.7, 4.2, 4.2, 5, 5, 5.1, 6.1, 6.1, 5.1,
          3.7, 3.7, 3.9, 4.7, 4.8, 4.8, 4.4, 5,
        ]),
      ),
      method.lentLease,
      from.statcanLeases.at(
        words('Table 33-10-0817-01, Average length of lease, in years, ', {
          agri: 'NAICS 11',
          mining: 'NAICS 21',
          'utilities education': 'all industries',
          construction: 'NAICS 23',
          wholesale: 'NAICS 41',
          retail: 'NAICS 44-45',
          'transport logistics': 'NAICS 48-49',
          'hotels food_service': 'NAICS 72',
          info_comms: 'NAICS 51',
          'banking insurance': 'NAICS 52',
          real_estate: 'NAICS 53',
          'legal_account prof_other': 'NAICS 54',
          admin_support: 'NAICS 56',
          'health social_care': 'NAICS 62',
          arts_sport: 'NAICS 71',
          personal_household: 'NAICS 81',
          rest: 'NAICS 31-33',
        }),
        2024,
        words(
          'Canada stands in. ',
          {
            agri: 'In Canada itself 71.1% of leases were signed for less than five years and 4.7%',
            mining:
              'In Canada itself 62.2% of leases were signed for less than five years and 8.8%',
            'utilities education':
              'It has no number for this kind, so we take all kinds together. In Canada itself 47.2% of leases were signed for less than five years and 13.6%',
            construction:
              'In Canada itself 59.2% of leases were signed for less than five years and 8.4%',
            wholesale:
              'In Canada itself 38.3% of leases were signed for less than five years and 10.3%',
            retail:
              'In Canada itself 37.7% of leases were signed for less than five years and 21.3%',
            'transport logistics':
              'In Canada itself 47.4% of leases were signed for less than five years and 8.1%',
            'hotels food_service':
              'In Canada itself 37.3% of leases were signed for less than five years and 16.5%',
            info_comms:
              'In Canada itself 45% of leases were signed for less than five years and 20.8%',
            'banking insurance':
              'In Canada itself 29% of leases were signed for less than five years and 24.8%',
            real_estate:
              'In Canada itself 43.9% of leases were signed for less than five years and 17.3%',
            'legal_account prof_other':
              'In Canada itself 59% of leases were signed for less than five years and 9.1%',
            admin_support:
              'In Canada itself 57.2% of leases were signed for less than five years and 9.7%',
            'health social_care':
              'In Canada itself 43.6% of leases were signed for less than five years and 15.5%',
            arts_sport:
              'In Canada itself 42.7% of leases were signed for less than five years and 10.4%',
            personal_household:
              'In Canada itself 52.3% of leases were signed for less than five years and 12.3%',
            rest: 'In Canada itself 46% of leases were signed for less than five years and 7.3%',
          },
          ' for ten or more. For another country one to ten years at signing are possible, which is our own guess',
        ),
      ),
    ),
    leaseYearsLeft: estimated(
      years(
        row(columns3)([
          1.5, 1.9, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 1.9, 2.3, 2.6, 2.6, 2.6, 2.7, 2.7, 2.3, 3.5, 3.5,
          3.2, 2.1, 2.1, 1.9, 2.4, 2.5, 2.5, 2.4, 2.8,
        ]),
      ),
      method.lentLease,
      from.statcanLeases.at(
        words('Table 33-10-0817-01, Average length remaining on lease, in years, ', {
          agri: 'NAICS 11',
          mining: 'NAICS 21',
          'utilities education': 'all industries',
          construction: 'NAICS 23',
          wholesale: 'NAICS 41',
          retail: 'NAICS 44-45',
          'transport logistics': 'NAICS 48-49',
          'hotels food_service': 'NAICS 72',
          info_comms: 'NAICS 51',
          'banking insurance': 'NAICS 52',
          real_estate: 'NAICS 53',
          'legal_account prof_other': 'NAICS 54',
          admin_support: 'NAICS 56',
          'health social_care': 'NAICS 62',
          arts_sport: 'NAICS 71',
          personal_household: 'NAICS 81',
          rest: 'NAICS 31-33',
        }),
        2024,
        words(
          'Canada stands in. ',
          {
            agri: 'In Canada itself 71.1% of leases were signed for less than five years and 4.7%',
            mining:
              'In Canada itself 62.2% of leases were signed for less than five years and 8.8%',
            'utilities education':
              'It has no number for this kind, so we take all kinds together. In Canada itself 47.2% of leases were signed for less than five years and 13.6%',
            construction:
              'In Canada itself 59.2% of leases were signed for less than five years and 8.4%',
            wholesale:
              'In Canada itself 38.3% of leases were signed for less than five years and 10.3%',
            retail:
              'In Canada itself 37.7% of leases were signed for less than five years and 21.3%',
            'transport logistics':
              'In Canada itself 47.4% of leases were signed for less than five years and 8.1%',
            'hotels food_service':
              'In Canada itself 37.3% of leases were signed for less than five years and 16.5%',
            info_comms:
              'In Canada itself 45% of leases were signed for less than five years and 20.8%',
            'banking insurance':
              'In Canada itself 29% of leases were signed for less than five years and 24.8%',
            real_estate:
              'In Canada itself 43.9% of leases were signed for less than five years and 17.3%',
            'legal_account prof_other':
              'In Canada itself 59% of leases were signed for less than five years and 9.1%',
            admin_support:
              'In Canada itself 57.2% of leases were signed for less than five years and 9.7%',
            'health social_care':
              'In Canada itself 43.6% of leases were signed for less than five years and 15.5%',
            arts_sport:
              'In Canada itself 42.7% of leases were signed for less than five years and 10.4%',
            personal_household:
              'In Canada itself 52.3% of leases were signed for less than five years and 12.3%',
            rest: 'In Canada itself 46% of leases were signed for less than five years and 7.3%',
          },
          ' for ten or more. For another country half a year to five years is possible, which is our own guess',
        ),
      ),
    ),
    ownBusinessStartWork: estimated(
      months(2.5),
      method.startWork,
      from.kfwStarts2013.at(
        'Page 8 of the file: founders prepare hard for just under two and a half months on average',
        2012,
        'Asked in Germany, of people who did start. The same for every country and every kind of business, because nobody publishes it by either',
      ),
    ).between(
      { low: 1, high: 9 },
      'Low: most founders in Germany (56%) prepare hard for a month at most. High: from the first idea to the start of a full-time business it takes nine months there on average',
    ),
    costRent: joined(
      estimated(
        share(
          row(columns4)([
            0.0545, 0.0117, 0.0116, 0.0166, 0.00768, 0.0117, 0.0064, 0.00868, 0.0161, 0.0085,
            0.0191, 0.045, 0.0355, 0.0456, 0.0654, 0.0204, 0.00514, 0.0722, 0.0315, 0.0227, 0.0214,
            0.0576, 0.026, 0.0584, 0.0599,
          ]),
        ),
        method.lentAmerican,
        from.irsCorporations.at(
          {
            hotels:
              'Middle of three American numbers: companies 0.105, people who own a hotel alone 0.0456, national accounts 0.01349',
            rest: 'The number of the United States',
          },
          2023,
          {
            hotels:
              'Not the number of American companies: many of them rent the building from a company of the same owner, to pay less tax',
            rest: 'One country speaks for all. Large companies weigh more, and small ones pay more of their sales',
          },
        ),
      ),
      estimated(
        share({ social_care: 0.089 }),
        method.lentAmerican,
        from.oecdNasuUse.at(
          'National accounts of the United States: what the kind buys from real estate, as a part of what it makes',
          2023,
          'The tax table puts care homes together with hospitals. The national accounts count fees of agents too, so it may be too high. For clinics it is 0.0694 there and 0.026 in the tax table',
        ),
      ),
    ),
    costInterest: estimated(
      share(
        row(columns5)([
          0.0196, 0.0185, 0.0287, 0.0219, 0.0284, 0.0185, 0.0517, 0.0551, 0.00546, 0.00748, 0.00711,
          0.0192, 0.0115, 0.0547, 0.0124, 0.0359, 0.0162, 0.19, 0.00817, 0.0157, 0.0198, 0.0116,
          0.00763, 0.00763, 0.0165, 0.0137,
        ]),
      ),
      method.lentAmerican,
      from.irsCorporations.at(
        words(
          'The number of ',
          { social_care: 'clinics and doctors in the', rest: 'the' },
          ' United States',
        ),
        2023,
        words(
          '',
          {
            social_care: 'The tax table puts care homes together with hospitals. One',
            rest: 'One',
          },
          ' country speaks for all. Where loans cost more, companies pay more on each, but they also borrow less',
        ),
      ),
    ),
  },

  // Households and homes

  households: {
    income: estimated(
      share(
        row(TENTHS)([
          0.0315458, 0.0453526, 0.0552229, 0.0646126, 0.07457, 0.0859092, 0.0998025, 0.118888,
          0.150351, 0.27376,
        ]),
      ),
      method.worldWorkforce,
      from.ourFill.at(
        'Mean weighted by people at work of 236 countries covering 100% of the world workforce, filled countries counted; 97% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    inequality: estimated(
      share(0.362235),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 96% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    wealth: worldMiddle(
      middle(
        'wealth_share_by_band',
        'share',
        ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'],
        (value, where) =>
          estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.wealthShareByBand)),
      ),
    ),
    spend: estimated(
      share(
        row(TENTHS)([
          0.0434183, 0.0666842, 0.0649493, 0.0757071, 0.0848769, 0.0962647, 0.102782, 0.121059,
          0.128556, 0.215703,
        ]),
      ),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 42% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    save: estimated(
      share(
        row(TENTHS)([
          -0.466006, -0.466006, -0.0744623, -0.0744623, 0.0101887, 0.0101887, 0.119691, 0.119691,
          0.327348, 0.327348,
        ]),
      ),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 15% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    payTaxes: estimated(
      share(
        row(TENTHS)([
          0.012598, 0.018111, 0.023797, 0.027843, 0.049684, 0.057239, 0.089952, 0.10715, 0.21754,
          0.39609,
        ]),
      ),
      method.taxProgressivity,
      from.ourFill.at(
        'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, all countries',
        2025,
        note.taxShareByBand2,
      ),
    ),
    savingsLast: estimated(
      months(1.87157),
      method.worldWeightedMean,
      from.wbFindex.at(
        'mean of 180 countries weighted by population (0 of them published, the rest our estimates)',
        2024,
        'The average of 180 countries, with 99.0% of the world’s people',
      ),
    ),
    mortgages: estimated(
      ofGdp(0.343325),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 94% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    otherDebt: estimated(
      ofGdp(0.223335),
      method.worldWeighted,
      from.ourFill.at(
        'Mean weighted by GDP of 236 countries covering 100% of world GDP, filled countries counted; 94% has a published figure',
        2025,
        'Calculated by us, not published for the world',
      ),
    ),
    shortOfMoney: estimated(
      share(0.637),
      method.shortOfMoneyLink,
      from.wbGdpPersonPpp.at(
        'World Bank NY.GDP.PCAP.PP.CD, WLD, on the line through 32 countries',
        2025,
        'A guess. Between 34% and 93%',
      ),
    ),
    shortOfMoneyOweHomeLoans: estimated(
      share(0.512),
      method.shortOfMoneyLoans,
      from.wbGdpPersonPpp.at(
        'households_short_of_money of WLD (64%), less the gap for home loans in the United States and Mexico',
        2025,
        'A guess. Between 48% and 55% if the share of households is right',
      ),
    ),
    shortOfMoneyOweOtherLoans: estimated(
      share(0.562),
      method.shortOfMoneyLoans,
      from.wbGdpPersonPpp.at(
        'households_short_of_money of WLD (64%), less the gap for other loans in the United States and Mexico',
        2025,
        'A guess. Between 51% and 62% if the share of households is right',
      ),
    ),
    shortOfMoneyIncome: estimated(
      share(0.514),
      method.shortOfMoneyLoans,
      from.wbGdpPersonPpp.at(
        'households_short_of_money of WLD (64%), less the gap for income in the United States and Mexico',
        2025,
        'A guess. Between 42% and 61% if the share of households is right',
      ),
    ),
    shortOfMoneySpending: estimated(
      share(0.569),
      method.shortOfMoneyLoans,
      from.wbGdpPersonPpp.at(
        'households_short_of_money of WLD (64%), less the gap for spending in the United States and Mexico',
        2025,
        'A guess. Between 51% and 62% if the share of households is right',
      ),
    ),
    shortOfMoneyOwns: estimated(
      share(0.327),
      method.shortOfMoneyLoans,
      from.wbGdpPersonPpp.at(
        'households_short_of_money of WLD (64%), less the gap for what households own in the United States and Mexico',
        2025,
        'A guess. Between 22% and 45% if the share of households is right',
      ),
    ),
    becomesShortOfMoney: estimated(
      share(0.131),
      method.becomesShortElsewhere,
      from.fedScfPanel2009.at('The United States, 2007 to 2009', 2009, note.becomesShortOfMoney),
    ),
    mortgagesUnpaid: estimated(
      share(0.026828),
      method.worldWeightedMean,
      from.worldBank.at(
        'mean of 194 countries weighted by population (30 of them published, the rest our estimates)',
        2026,
        'The average of 194 countries, with 99.2% of the world’s people',
      ),
    ),
    eatOutCheaply: estimated(
      share(row(TENTHS)([0.5, 0.5, 0.499, 0.499, 0.469, 0.469, 0.444, 0.444, 0.401, 0.401])),
      method.eatingOutCheapFill,
      from.blsCeSeries.at(
        words('Mean of the United States ', {
          'd3 d4':
            '(0.555, BLS CE) and the United Kingdom (0.442, ONS Family Spending, source ons_family_spending) for fifth 2',
          'd5 d6':
            '(0.56, BLS CE) and the United Kingdom (0.378, ONS Family Spending, source ons_family_spending) for fifth 3',
          'd7 d8':
            '(0.522, BLS CE) and the United Kingdom (0.367, ONS Family Spending, source ons_family_spending) for fifth 4',
          'd9 d10':
            '(0.476, BLS CE) and the United Kingdom (0.325, ONS Family Spending, source ons_family_spending) for fifth 5',
          rest: '(0.574, BLS CE) and the United Kingdom (0.425, ONS Family Spending, source ons_family_spending) for fifth 1',
        }),
        2023,
        note.eatingOutCheapShareByBand,
      ),
    ),
    rent: estimated(
      share(0.0361022),
      method.worldWeighted,
      from.ourFill.at(
        'Weighted by GDP across 181 countries covering 99.88% of the recorded country GDP. 42 have national accounts, representing 57.49% of the included GDP.',
        2025,
        'Calculated from countries with all five rent shares. Includes estimates where a country has no paid-rent total in the national accounts.',
      ),
    ),
  },

  baskets: {
    spending: estimated(
      share(
        grid(SPENDINGS)({
          d1: [0.001, 0.22, 0.017, 0.015, 0.255, 0.083, 0.008, 0.118, 0.045, 0.205, 0.034],
          d2: [0.001, 0.22, 0.017, 0.015, 0.255, 0.083, 0.008, 0.118, 0.045, 0.205, 0.034],
          d3: [0.002, 0.195, 0.019, 0.011, 0.247, 0.072, 0.011, 0.119, 0.07, 0.22, 0.033],
          d4: [0.002, 0.195, 0.019, 0.011, 0.247, 0.072, 0.011, 0.119, 0.07, 0.22, 0.033],
          d5: [0.001, 0.18, 0.023, 0.013, 0.224, 0.062, 0.011, 0.126, 0.079, 0.242, 0.037],
          d6: [0.001, 0.18, 0.023, 0.013, 0.224, 0.062, 0.011, 0.126, 0.079, 0.242, 0.037],
          d7: [0.002, 0.169, 0.028, 0.015, 0.209, 0.057, 0.011, 0.126, 0.095, 0.246, 0.042],
          d8: [0.002, 0.169, 0.028, 0.015, 0.209, 0.057, 0.011, 0.126, 0.095, 0.246, 0.042],
          d9: [0.003, 0.152, 0.038, 0.017, 0.185, 0.045, 0.013, 0.124, 0.123, 0.247, 0.053],
          d10: [0.003, 0.152, 0.038, 0.017, 0.185, 0.045, 0.013, 0.124, 0.123, 0.247, 0.053],
        }),
      ),
      method.spendingShareFill,
      from.eurostatHbs.at(
        words('Median of the 34 measured countries of all income levels for fifth ', {
          'd1 d2': '1, scaled so that the kinds add up to 1 (they added up to 0.954)',
          'd3 d4': '2, scaled so that the kinds add up to 1 (they added up to 0.978)',
          'd5 d6': '3, scaled so that the kinds add up to 1 (they added up to 0.966)',
          'd7 d8': '4, scaled so that the kinds add up to 1 (they added up to 0.978)',
          'd9 d10': '5, scaled so that the kinds add up to 1 (they added up to 0.983)',
        }),
        2020,
        note.spendingShareByBand3,
      ),
    ),
    byIndustry: estimated(
      ratio(
        grid(INDUSTRIES)({
          d1: [
            1.173, 1, 1.175, 0.7265, 0.9164, 0.7157, 0.4917, 1.421, 0.6364, 0.9442, 0.8852, 0.8336,
            1, 0.4337, 0.7062, 1.022, 1, 0.6383, 1.251, 1, 1, 0.4473, 1, 0.3742, 0.7992, 0.5015,
            0.8965, 0.9584,
          ],
          d2: [
            1.173, 1, 1.175, 0.7265, 0.9164, 0.7157, 0.4917, 1.421, 0.6364, 0.9442, 0.8852, 0.8336,
            1, 0.4337, 0.7062, 1.022, 1, 0.6383, 1.251, 1, 1, 0.4473, 1, 0.3742, 0.7992, 0.5015,
            0.8965, 0.9584,
          ],
          d3: [
            1.091, 1, 1.078, 0.842, 0.9929, 0.998, 0.6717, 1.202, 0.8776, 0.9688, 0.9402, 0.8673, 1,
            0.5106, 0.783, 1.044, 1, 0.9027, 1.186, 0.8563, 1, 0.5641, 1, 0.4008, 0.9959, 0.6693,
            0.9241, 0.9273,
          ],
          d4: [
            1.091, 1, 1.078, 0.842, 0.9929, 0.998, 0.6717, 1.202, 0.8776, 0.9688, 0.9402, 0.8673, 1,
            0.5106, 0.783, 1.044, 1, 0.9027, 1.186, 0.8563, 1, 0.5641, 1, 0.4008, 0.9959, 0.6693,
            0.9241, 0.9273,
          ],
          d5: [
            1.056, 1, 1.051, 0.935, 1.026, 0.999, 0.8768, 1.064, 0.994, 1.001, 1.001, 0.8995, 1,
            0.777, 0.9201, 1.053, 1, 0.999, 1.03, 0.999, 1, 0.8759, 1, 0.7229, 0.999, 0.7731,
            0.9176, 0.994,
          ],
          d6: [
            1.056, 1, 1.051, 0.935, 1.026, 0.999, 0.8768, 1.064, 0.994, 1.001, 1.001, 0.8995, 1,
            0.777, 0.9201, 1.053, 1, 0.999, 1.03, 0.999, 1, 0.8759, 1, 0.7229, 0.999, 0.7731,
            0.9176, 0.994,
          ],
          d7: [
            0.9922, 1, 0.9962, 1.05, 1.006, 1, 1.056, 0.9561, 1, 1.015, 1.03, 0.9557, 1, 0.994,
            1.012, 1.022, 1, 1.052, 0.9368, 0.998, 1, 1, 1, 1, 0.999, 1, 0.998, 0.987,
          ],
          d8: [
            0.9922, 1, 0.9962, 1.05, 1.006, 1, 1.056, 0.9561, 1, 1.015, 1.03, 0.9557, 1, 0.994,
            1.012, 1.022, 1, 1.052, 0.9368, 0.998, 1, 1, 1, 1, 0.999, 1, 0.998, 0.987,
          ],
          d9: [
            0.8832, 1, 0.8866, 1.169, 1.013, 1, 1.275, 0.8052, 1.1, 1.021, 1.043, 1.136, 1, 1.484,
            1.205, 0.9236, 1, 1.076, 0.8628, 1.001, 1, 1.265, 1, 1.491, 1.003, 1.005, 1.102, 1.059,
          ],
          d10: [
            0.8832, 1, 0.8866, 1.169, 1.013, 1, 1.275, 0.8052, 1.1, 1.021, 1.043, 1.136, 1, 1.484,
            1.205, 0.9236, 1, 1.076, 0.8628, 1.001, 1, 1.265, 1, 1.491, 1.003, 1.005, 1.102, 1.059,
          ],
        }),
      ),
      method.spendingRatioFill,
      from.eurostatHbs.at(
        'median of the 33 measured countries (Eurostat hbs_str_t223; without the United States, whose ratios still have a fault)',
        2020,
        'No survey by income band read and no income level known: the median of all measured countries',
      ),
    ),
    incomeFrom: worldMiddle(
      middle(
        'income_source_by_band',
        'share',
        [
          'd1|benefits',
          'd1|capital',
          'd1|self_employment',
          'd1|wages',
          'd2|benefits',
          'd2|capital',
          'd2|self_employment',
          'd2|wages',
          'd3|benefits',
          'd3|capital',
          'd3|self_employment',
          'd3|wages',
          'd4|benefits',
          'd4|capital',
          'd4|self_employment',
          'd4|wages',
          'd5|benefits',
          'd5|capital',
          'd5|self_employment',
          'd5|wages',
          'd6|benefits',
          'd6|capital',
          'd6|self_employment',
          'd6|wages',
          'd7|benefits',
          'd7|capital',
          'd7|self_employment',
          'd7|wages',
          'd8|benefits',
          'd8|capital',
          'd8|self_employment',
          'd8|wages',
          'd9|benefits',
          'd9|capital',
          'd9|self_employment',
          'd9|wages',
          'd10|benefits',
          'd10|capital',
          'd10|self_employment',
          'd10|wages',
        ],
        (value, where) =>
          estimated(
            value,
            method.fillMedian,
            from.ourFill.at(where, 2025, note.incomeSourceByBand),
          ),
      ),
    ),
  },

  // Crime

  crime: {
    murders: measured(
      per100k(5.2),
      from.wbWdiHomicide.at('World Bank WDI indicator VC.IHR.PSRC.P5', 2023, note.homicideRate3),
    ),
    thefts: estimated(
      per100k(691.149),
      method.worldWeightedMean,
      from.eurostatCrimOffCat.at(
        'mean of 182 countries weighted by population (33 of them published, the rest our estimates)',
        2024,
        'The average of 182 countries, with 99.1% of the world’s people',
      ),
    ),
  },
};
