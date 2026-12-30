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
import { dollar } from '../money/dollar';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './usa/baskets';
import * as details from './usa/details';
import { industries } from './usa/industries';
import { jobs } from './usa/jobs';

export const usa = countryModel({
  name: 'United States',
  code: 'USA',
  region: 'Americas',
  incomeLevel: 'High income',
  currency: dollar,

  population: {
    size: measured(people(341_784_857), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.1709904152, '15_64': 0.6451373366, '65_plus': 0.1838722483 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    yearsOfLife: modelled(
      years(78.89),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(169_834_570),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.04282),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: measured(
      share(0.134199),
      from.workSurveys.at(
        'EMP_TEMP_SEX_AGE_INS_NB_A; survey BA:453',
        2025,
        note.publicSectorShare3,
      ),
    ),
    /** The country doesn't count it, so this is the middle of the rich countries. */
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
      dollarsAYear(75275.1),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BA:453, times 12',
        2025,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.012535,
        factory: 0.053115,
        trades: 0.150559,
        services: 0.141048,
        care: 0.178887,
        office: 0.082726,
        knowledge: 0.264152,
        executive: 0.116979,
      }),
      method.groupSplitOwn,
      from.workSurveys.at('EMP_TEMP_SEX_OC2_NB_A, survey BA:453', 2025, {
        farming:
          "Major groups from the ILO model; split inside them from this country's own survey of 2025. The farming share (1%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
        rest: "Major groups from the ILO model; split inside them from this country's own survey of 2025.",
      }),
    ),
    ...details.work,
  },

  /** What someone gets who loses a job. No law gives severance pay. */
  jobLoss: {
    benefit: modelled(
      share(0.38),
      from.oecdNrr.at('DF_NRR, single, average wage, second month', 2025, note.benefitReplacement),
    ),
    benefitReaches: measured(
      share(0.27),
      from.nelpUi2025.at(
        'Page 1: in 2024, only 27 percent of unemployed workers nationwide received UI benefits (from Department of Labor data)',
        2024,
        'ILO has 2019 (27.9%), a pandemic year, not used. States range from 9% (Kentucky) to 59% (Minnesota)',
      ),
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    /** The richest tenth has 31% of all income. */
    income: measured(
      share({
        d1: 0.0174,
        d2: 0.0334,
        d3: 0.0444,
        d4: 0.0559,
        d5: 0.0684,
        d6: 0.083,
        d7: 0.1011,
        d8: 0.1254,
        d9: 0.1635,
        d10: 0.3075,
      }),
      from.incomeSurveys.at(
        'survey CPS-ASEC-LIS 2024, income, decile1 to decile10',
        2024,
        note.incomeShareByBand3,
      ),
    ),
    savingsLast: estimated(
      months(2),
      method.savingsMonthsOecd,
      from.oecdWealth.at('DF_WEALTH, SH_LFA_B, PL_25 and PL_50', 2022, note.savingsMonths2),
    ),
    mortgages: modelled(
      ofGdp(0.50182),
      from.imfGdd.at(
        'F3T4_S14_POGDP_PT; times mortgage share',
        2024,
        'Mortgages ($13.17 trillion) and home equity lines ($0.433 trillion) are 72.4% of household debt ($18.8 trillion) at end-2025 (New York Fed, Household Debt and Credit Report Q4 2025, p. 2)',
      ),
      method.householdSplit,
    ),
    otherDebt: modelled(
      ofGdp(0.19172),
      from.imfGdd.at(
        'F3T4_S14_POGDP_PT, the rest',
        2024,
        'Mortgages ($13.17 trillion) and home equity lines ($0.433 trillion) are 72.4% of household debt ($18.8 trillion) at end-2025 (New York Fed, Household Debt and Credit Report Q4 2025, p. 2)',
      ),
      method.householdSplit,
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.260601),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, in the coverage of the IMF', 2025, note.taxRevenue3),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.37558446), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.0705768), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(1.2437673), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    debtHeldAbroad: measured(
      share(0.227145),
      from.wbQpsd.at('DP.DOD.DECX and DECD, .CR.GG.CD, 2026Q2', 2026, note.publicDebtHeldAbroad),
      method.debtAbroadShare,
    ),
    /** Before the interest that the state itself receives, which would hide what its debt costs. */
    interestPaid: measured(
      share(0.030699),
      from.worldBank.at(
        'GC.XPN.INTP.CN, over GGXWDG_NGDP times NGDP of the IMF',
        2025,
        "Interest paid by the central government, 3.8% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.55% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(30_769_700_000_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.6790907288), from.worldBank.at('NE.CON.PRVT.ZS', 2024)),
    investment: measured(ofGdp(0.2134983352), from.worldBank.at('NE.GDI.FTOT.ZS', 2024)),
    stateBuys: measured(ofGdp(0.1362495129), from.worldBank.at('NE.CON.GOVT.ZS', 2024)),
    exports: measured(ofGdp(0.1097469648), from.worldBank.at('NE.EXP.GNFS.ZS', 2024)),
    imports: measured(ofGdp(0.1404132082), from.worldBank.at('NE.IMP.GNFS.ZS', 2024)),
    goesToWorkers: modelled(
      ofGdp(0.55807),
      from.iloLisModelled.at('LAP_2GDP_NOC_RT_A', 2025, note.labourShare3),
    ),
    ...details.economy,
  },

  companies: details.companies,

  banks: details.banks,

  abroad: details.abroad,

  crime: details.crime,

  cohorts: details.cohorts,

  taxLaw: details.taxLaw,

  taxation: normalTaxation.adjusted({
    /** Most comes from people's pay, little from what they buy. */
    brings: measured(
      ofGdp({
        income: 0.104076,
        social: 0.0617754,
        profit: 0.0231926,
        consumption: 0.0394202,
        property: 0.0290313,
        trade: 0.00292096,
        other: 0.000184135,
      }),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
