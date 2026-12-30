import { countryModel } from '../kit/country';
import {
  dollarsAYear,
  estimated,
  measured,
  modelled,
  months,
  ofGdp,
  people,
  share,
  years,
} from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import { rupee } from '../money/rupee';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './india/baskets';
import * as details from './india/details';
import { industries } from './india/industries';
import { jobs } from './india/jobs';

export const india = countryModel({
  name: 'India',
  code: 'IND',
  region: 'Asia and the Pacific',
  incomeLevel: 'Lower-middle income',
  currency: rupee,

  population: {
    size: measured(people(1_463_865_525), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.2419526678, '15_64': 0.6842816176, '65_plus': 0.0737657146 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    births: modelled(
      share(0.015981),
      from.worldBankBirths.at('SP.DYN.CBRT.IN, 2024', 2024, note.birthRate),
    ),
    yearsOfLife: modelled(
      years(72.235),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(596_395_776),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.04506),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: estimated(
      share(0.099072),
      method.fillClusterMedian,
      from.workSurveys.at(
        'median of 9 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
        2025,
        note.publicSectorShare,
      ),
    ),
    informal: measured(
      share(0.87197),
      from.workSurveys.at('EMP_NIFL_SEX_RT_A; survey BA:14121', 2025, note.informalShare),
    ),
    averagePay: measured(
      dollarsAYear(3059.256),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BA:14121, times 12',
        2025,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.414261,
        factory: 0.086206,
        trades: 0.207093,
        services: 0.142591,
        care: 0.05105,
        office: 0.023188,
        knowledge: 0.047548,
        executive: 0.028064,
      }),
      method.groupSplitOwn,
      from.workSurveys.at('EMP_TEMP_SEX_OC2_NB_A, survey BA:14121', 2025, note.employmentByGroup4),
    ),
    ...details.work,
  },

  jobLoss: {
    benefit: estimated(
      share(0.55),
      method.fillMedian,
      from.ourFill.at('Median of 4 countries: Lower-middle income', 2025, note.benefitReplacement2),
    ),
    benefitReaches: measured(
      share(0),
      from.iloSiq.at('SDG_0131_SEX_SOC_RT_A, SOC_CONTIG_UNE', 2022, note.benefitCoverage2),
    ),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.indIrCode2020.at(
        "Industrial Relations Code 2020, s. 70 (b): fifteen days' average pay for every completed year of continuous service or any part of it over six months",
        2025,
        'Fifteen days counted as half a month. Since 21 November 2025 a retrenched worker also gets 15 days of last pay once, through the worker re-skilling fund (s. 83).',
      ),
      method.daysToMonths,
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    surveyCounts: 'spending',
    income: measured(
      share({
        d1: 0.0487,
        d2: 0.062,
        d3: 0.0703,
        d4: 0.0778,
        d5: 0.0853,
        d6: 0.0936,
        d7: 0.1036,
        d8: 0.1166,
        d9: 0.1369,
        d10: 0.2052,
      }),
      from.incomeSurveys.at(
        'survey HCES 2023.58, consumption, decile1 to decile10',
        2023,
        note.incomeShareByBand2,
      ),
    ),
    savingsLast: estimated(
      months(1.15),
      method.savingsMonthsFindex,
      from.wbFindex.at('fin24ba to fin24bd', 2024, note.savingsMonths),
    ),
    mortgages: estimated(
      ofGdp(0.31081),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT; times mortgage share', 2024, note.mortgageDebt2),
    ),
    otherDebt: estimated(
      ofGdp(0.096873),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT, the rest', 2024, note.consumerDebt2),
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.180868),
      from.imfWorld.at('IMF WoRLD, S13, in the coverage of the IMF', 2025, note.taxRevenue3),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.28234493), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.07366069), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(0.84260729), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    interestPaid: measured(
      share(0.060874),
      from.imfOutlook.at(
        'GGXONLB_NGDP less GGXCNL_NGDP, over GGXWDG_NGDP',
        2025,
        "Interest bill 5.1% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (3.77% in 2022)",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(3_908_963_179_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.5680308404), from.worldBank.at('NE.CON.PRVT.ZS', 2025)),
    investment: measured(ofGdp(0.3165475727), from.worldBank.at('NE.GDI.FTOT.ZS', 2025)),
    stateBuys: measured(ofGdp(0.1088269145), from.worldBank.at('NE.CON.GOVT.ZS', 2025)),
    exports: measured(ofGdp(0.2220619157), from.worldBank.at('NE.EXP.GNFS.ZS', 2025)),
    imports: measured(ofGdp(0.24460937), from.worldBank.at('NE.IMP.GNFS.ZS', 2025)),
    goesToWorkers: modelled(
      ofGdp(0.61825),
      from.iloLisModelled.at('LAP_2GDP_NOC_RT_A', 2025, note.labourShare),
    ),
    ...details.economy,
  },

  companies: details.companies,

  banks: details.banks,

  abroad: details.abroad,

  crime: details.crime,

  taxation: normalTaxation.adjusted({
    brings: measured(
      ofGdp({
        income: 0.0379558,
        social: 0,
        profit: 0.0295916,
        consumption: 0.0964526,
        property: 0.00824753,
        trade: 0.00709594,
        other: 0.0015247,
      }),
      from.imfWorld.at('IMF WoRLD, S13, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
