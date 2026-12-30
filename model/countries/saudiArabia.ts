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
import { riyal } from '../money/riyal';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './saudiArabia/baskets';
import * as details from './saudiArabia/details';
import { industries } from './saudiArabia/industries';
import { jobs } from './saudiArabia/jobs';

export const saudiArabia = countryModel({
  name: 'Saudi Arabia',
  code: 'SAU',
  region: 'Arab States',
  incomeLevel: 'High income',
  currency: riyal,

  population: {
    size: measured(people(36_973_555), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.2362108003, '15_64': 0.7332213882, '65_plus': 0.03056781154 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    yearsOfLife: modelled(
      years(78.982),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(17_220_137),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.03238),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: estimated(
      share(0.198967),
      method.fillClusterMedian,
      from.workSurveys.at(
        'median of 26 countries (income) of EMP_TEMP_SEX_AGE_INS_NB_A',
        2025,
        note.publicSectorShare2,
      ),
    ),
    informal: estimated(
      share(0.04435),
      method.fillClusterMedian,
      from.workSurveys.at(
        'median of 41 countries (income) of EMP_NIFL_SEX_RT_A',
        2025,
        note.informalShare2,
      ),
    ),
    averagePay: measured(
      dollarsAYear(21593.604),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BA:627, times 12',
        2022,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.025976,
        factory: 0.08944,
        trades: 0.204165,
        services: 0.202632,
        care: 0.144475,
        office: 0.056705,
        knowledge: 0.230942,
        executive: 0.045664,
      }),
      method.groupSplitCluster,
      from.iloModel.at(
        'EMP_2EMP_SEX_OCU_NB_A, split by the medians of EMP_TEMP_SEX_OC2_NB_A',
        2025,
        note.employmentByGroup8,
      ),
    ),
    ...details.work,
  },

  jobLoss: {
    benefit: estimated(
      share(0.595),
      method.fillMedian,
      from.ourFill.at('Median of 42 countries: High income', 2025, note.benefitReplacement2),
    ),
    benefitReaches: measured(
      share(0.03),
      from.iloSiq.at('SDG_0131_SEX_SOC_RT_A, SOC_CONTIG_UNE', 2022),
    ),
    supportMonthsByLaw: measured(
      months(12),
      from.sauSil2024.at(
        'Social Insurance Law, Article 47: at most 12 months for each claim',
        2024,
        'Saudis only, after at least 12 months of work in the last 36, not when they resigned or were dismissed for their own fault. Pays 60% of the average wage of the last 24 months for three months, then 50% (Article 48).',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.hrsdEos.at(
        'End-of-service award regulations: a half-month wage for each of the first five years, a one-month wage for each later year',
        2020,
        'One month a year after five years. Paid on the last wage, for parts of a year too. A worker who resigns gets none before two years, a third from two to five, two thirds from five to ten.',
      ),
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    income: estimated(
      share({
        d1: 0.0283795,
        d2: 0.0462294,
        d3: 0.0580626,
        d4: 0.0687926,
        d5: 0.0792218,
        d6: 0.0914561,
        d7: 0.104392,
        d8: 0.122042,
        d9: 0.150622,
        d10: 0.250802,
      }),
      method.fillMedian,
      from.ourFill.at('Median of 49 countries: High income', 2025, note.incomeShareByBand),
    ),
    savingsLast: estimated(
      months(1.77),
      method.savingsMonthsFindex,
      from.wbFindex.at('fin24ba to fin24bd', 2024, note.savingsMonths),
    ),
    mortgages: estimated(
      ofGdp(0.26934),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT; times mortgage share', 2024, note.mortgageDebt2),
    ),
    otherDebt: estimated(
      ofGdp(0.083946),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT, the rest', 2024, note.consumerDebt2),
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.0629457),
      from.imfWorld.at('IMF WoRLD, S1311MIXED, in the coverage of the IMF', 2025, note.taxRevenue2),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.2907203), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.05799326), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(0.31806109), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    interestPaid: measured(
      share(0.03665),
      from.worldBank.at(
        'GC.XPN.INTP.CN, over GGXWDG_NGDP times NGDP of the IMF',
        2024,
        "Interest paid by the central government, 0.9% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (0.69% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(1_273_554_667_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.4626661753), from.worldBank.at('NE.CON.PRVT.ZS', 2025)),
    investment: measured(ofGdp(0.2836221139), from.worldBank.at('NE.GDI.FTOT.ZS', 2025)),
    stateBuys: measured(ofGdp(0.2069887328), from.worldBank.at('NE.CON.GOVT.ZS', 2025)),
    exports: measured(ofGdp(0.2986678755), from.worldBank.at('NE.EXP.GNFS.ZS', 2025)),
    imports: measured(ofGdp(0.2812656648), from.worldBank.at('NE.IMP.GNFS.ZS', 2025)),
    goesToWorkers: modelled(
      ofGdp(0.30227),
      from.iloLisModelled.at('LAP_2GDP_NOC_RT_A', 2025, note.labourShare3),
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
        income: 0,
        social: 0,
        profit: 0.00583671,
        consumption: 0.0459914,
        property: 0,
        trade: 0.00452855,
        other: 0.00658903,
      }),
      from.imfWorld.at('IMF WoRLD, S1311MIXED, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
