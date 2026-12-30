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
import { euroCountry } from '../regions/euro';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './germany/baskets';
import * as details from './germany/details';
import { industries } from './germany/industries';
import { jobs } from './germany/jobs';

export const germany = euroCountry({
  name: 'Germany',
  code: 'DEU',

  population: {
    size: measured(people(83_522_129), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.1388590146, '15_64': 0.6241090039, '65_plus': 0.2370319815 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    yearsOfLife: modelled(
      years(80.793),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(42_583_143),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.038),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: estimated(
      share(0.222439),
      method.fillClusterMedian,
      from.workSurveys.at(
        'median of 9 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
        2025,
        note.publicSectorShare,
      ),
    ),
    informal: measured(
      share(0.03949),
      from.workSurveys.at('EMP_NIFL_SEX_RT_A; survey BB:5863', 2022, note.informalShare),
    ),
    averagePay: measured(
      dollarsAYear(55758.492),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BB:5863, times 12',
        2022,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.016618,
        factory: 0.094306,
        trades: 0.103935,
        services: 0.143539,
        care: 0.185355,
        office: 0.124382,
        knowledge: 0.287309,
        executive: 0.044556,
      }),
      method.groupSplitOwn,
      from.workSurveys.at('EMP_TEMP_SEX_OC2_NB_A, survey BA:2242', 2025, {
        farming:
          "Major groups from the ILO model; split inside them from this country's own survey of 2024. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
        rest: "Major groups from the ILO model; split inside them from this country's own survey of 2024.",
      }),
    ),
    ...details.work,
  },

  /** What someone gets who loses a job. Basic income follows when the insurance ends. */
  jobLoss: {
    benefit: modelled(
      share(0.6),
      from.oecdNrr.at('DF_NRR, single, average wage, second month', 2025, note.benefitReplacement),
    ),
    benefitReaches: measured(
      share(0.5939),
      from.deuBaAmr2025.at(
        'BA Monatsbericht Dezember 2025, p. 8: 999.000 drew Arbeitslosengeld (annual average 2025); 3.899.000 were on Bürgergeld; over 1682078 unemployed (ILO modelled labour force x unemployment rate, 2025)',
        2025,
        'Insurance only. ILO figure 1.0000 (2022) also counts means-tested support; insurance ratio 0.5939. Arbeitslosengeld, time-limited insurance. Benefit recipients are counted by the agency, the unemployed by survey: they are not quite the same people',
      ),
      method.benefitInsuranceOnly,
    ),
    supportMonthsByLaw: measured(
      months(12),
      from.deuSgb3.at(
        '§ 147 (2) SGB III: 12 months after 24 months of insured work; 15 from age 50, 18 from 55, 24 from 58',
        2026,
        'Unemployment benefit (Arbeitslosengeld) pays 60% of net pay, 67% with a child (§ 149). After it ends, the means-tested basic income takes over.',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.5),
      from.deuKschg.at(
        '§ 1a (2) Kündigungsschutzgesetz: 0.5 months of pay for each year of employment',
        2026,
        'Only when the employer gives business reasons and the worker does not take the dismissal to court; otherwise severance is negotiated or set by a court. Not a right for every layoff.',
      ),
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    /** The richest tenth has 26% of all income. */
    income: measured(
      share({
        d1: 0.0231,
        d2: 0.0461,
        d3: 0.0586,
        d4: 0.0694,
        d5: 0.0796,
        d6: 0.0907,
        d7: 0.1037,
        d8: 0.1198,
        d9: 0.1468,
        d10: 0.2621,
      }),
      from.incomeSurveys.at(
        'survey GSOEP-LIS 2022, income, decile1 to decile10',
        2022,
        note.incomeShareByBand3,
      ),
    ),
    savingsLast: estimated(
      months(3.18),
      method.savingsMonthsOecd,
      from.oecdWealth.at('DF_WEALTH, SH_LFA_B, PL_25 and PL_50', 2021, note.savingsMonths2),
    ),
    mortgages: modelled(
      ofGdp(0.39233),
      from.imfGdd.at(
        'F3T4_S14_POGDP_PT; times mortgage share',
        2024,
        'Banks lent 79% of their household loans for house purchase in 2026-10 (ECB BSI, A22 over A21+A22+A23)',
      ),
      method.householdSplit,
    ),
    otherDebt: modelled(
      ofGdp(0.10696),
      from.imfGdd.at(
        'F3T4_S14_POGDP_PT, the rest',
        2024,
        'Banks lent 79% of their household loans for house purchase in 2026-10 (ECB BSI, A22 over A21+A22+A23)',
      ),
      method.householdSplit,
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.386092),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, in the coverage of the IMF', 2025, note.taxRevenue3),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.50114555), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.0291639), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(0.62658294), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    debtHeldAbroad: measured(
      share(0.512541),
      from.eurostatGov10ddGgd.at(
        'Eurostat gov_10dd_ggd, GD, S13, held by S2 over S1_S2, MIO_EUR, 2025',
        2025,
        note.publicDebtHeldAbroad,
      ),
      method.debtAbroadShare,
    ),
    interestPaid: measured(
      share(0.013685),
      from.imfOutlook.at(
        'GGXONLB_NGDP less GGXCNL_NGDP, over GGXWDG_NGDP',
        2025,
        "Interest bill 0.9% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.19% in 2024)",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(5_118_495_917_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.5406783216), from.worldBank.at('NE.CON.PRVT.ZS', 2025)),
    investment: measured(ofGdp(0.2020199969), from.worldBank.at('NE.GDI.FTOT.ZS', 2025)),
    stateBuys: measured(ofGdp(0.2235915765), from.worldBank.at('NE.CON.GOVT.ZS', 2025)),
    exports: measured(ofGdp(0.4009049144), from.worldBank.at('NE.EXP.GNFS.ZS', 2025)),
    imports: measured(ofGdp(0.3787575805), from.worldBank.at('NE.IMP.GNFS.ZS', 2025)),
    goesToWorkers: modelled(
      ofGdp(0.63107),
      from.iloLisModelled.at('LAP_2GDP_NOC_RT_A', 2025, note.labourShare),
    ),
    ...details.economy,
  },

  companies: details.companies,

  banks: details.banks,

  abroad: details.abroad,

  crime: details.crime,

  taxLaw: details.taxLaw,

  taxation: normalTaxation.adjusted({
    /** Most comes from pay, above all as contributions to social insurance. */
    brings: measured(
      ofGdp({
        income: 0.10151,
        social: 0.150896,
        profit: 0.022805,
        consumption: 0.100076,
        property: 0.00938289,
        trade: 0.00129365,
        other: 0.00012967,
      }),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
