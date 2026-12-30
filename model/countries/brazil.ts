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
import { real } from '../money/real';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './brazil/baskets';
import * as details from './brazil/details';
import { industries } from './brazil/industries';
import { jobs } from './brazil/jobs';

export const brazil = countryModel({
  name: 'Brazil',
  code: 'BRA',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',
  currency: real,

  population: {
    size: measured(people(212_812_405), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.1938662128, '15_64': 0.6913303926, '65_plus': 0.1148033946 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    births: modelled(
      share(0.012133),
      from.worldBankBirths.at('SP.DYN.CBRT.IN, 2024', 2024, note.birthRate),
    ),
    yearsOfLife: modelled(
      years(76.023),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(102_357_205),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.05832),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: measured(
      share(0.124799),
      from.workSurveys.at(
        'EMP_TEMP_SEX_AGE_INS_NB_A; survey BX:6355',
        2025,
        note.publicSectorShare3,
      ),
    ),
    /** More than a third work informally. */
    informal: measured(
      share(0.35615),
      from.workSurveys.at('EMP_NIFL_SEX_RT_A; survey BX:6355', 2025, note.informalShare),
    ),
    averagePay: measured(
      dollarsAYear(7287.588),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BX:6355, times 12',
        2025,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.06747,
        factory: 0.098877,
        trades: 0.180403,
        services: 0.264729,
        care: 0.133047,
        office: 0.085091,
        knowledge: 0.133678,
        executive: 0.036706,
      }),
      method.groupSplitOwn,
      from.workSurveys.at('EMP_TEMP_SEX_OC2_NB_A, survey BX:6355', 2025, note.employmentByGroup4),
    ),
    ...details.work,
  },

  /** What someone gets who loses a job with a contract. */
  jobLoss: {
    benefit: estimated(
      share(0.6965),
      method.benefitLaws,
      from.benefitLawBra.at(
        '"O que exceder a R$ 2.222,17 multiplica-se por 0,5 e soma-se com R$ 1.777,74"; benefit_law_bra_law: "5 (cinco) parcelas, se o trabalhador comprovar"',
        2026,
        'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
      ),
    ),
    benefitReaches: measured(
      share(0.176),
      from.iloSiq.at(
        'SDG_0131_SEX_SOC_RT_A, SOC_CONTIG_UNE',
        2019,
        'ILO also has 2021 (13.9%), a pandemic year, not used',
      ),
    ),
    supportMonthsByLaw: measured(
      months(5),
      from.brazilLaw7998.at(
        "Law 7,998 of 1990, art. 4, as worded by Law 13,134 of 2015: 3 to 5 monthly payments, set by the workers' fund council (Codefat)",
        2015,
        'The longest term. A first claim needs 12 months of pay in the last 18 (art. 3).',
      ),
    ),
    severanceMonthsPerYear: measured(
      months(0.416),
      from.brazilLaw8036.at(
        'Law 8,036 of 1990, art. 15 (8% of pay a month, the 13th-month pay included) and art. 18 § 1 (40% of all deposits on dismissal without just cause)',
        1997,
        'The fine alone, without interest on the account: 40% of 8% of 13 months of pay a year. The worker also takes out the account itself, about 1.04 months of pay for each year, and gets 30 days of notice plus 3 a year, up to 90 (Law 12,506 of 2011).',
      ),
      method.fgtsFine,
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    /** The richest tenth has 39% of all income. */
    income: measured(
      share({
        d1: 0.0135,
        d2: 0.0256,
        d3: 0.0356,
        d4: 0.0454,
        d5: 0.057,
        d6: 0.0708,
        d7: 0.0864,
        d8: 0.1119,
        d9: 0.1606,
        d10: 0.3933,
      }),
      from.incomeSurveys.at(
        'survey PNADC-E1 2024, income, decile1 to decile10',
        2024,
        note.incomeShareByBand3,
      ),
    ),
    savingsLast: estimated(
      months(2.22),
      method.savingsMonthsFindex,
      from.wbFindex.at('fin24ba to fin24bd', 2024, note.savingsMonths),
    ),
    mortgages: estimated(
      ofGdp(0.27713),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT; times mortgage share', 2024, note.mortgageDebt2),
    ),
    otherDebt: estimated(
      ofGdp(0.086375),
      method.householdSplit,
      from.imfGdd.at('F3T4_S14_POGDP_PT, the rest', 2024, note.consumerDebt2),
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.337999),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, in the coverage of the IMF', 2025, note.taxRevenue3),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.46934805), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.07428805), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(0.93329176), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    debtHeldAbroad: measured(
      share(0.124263),
      from.wbQpsd.at('DP.DOD.DECX and DECD, .CR.GG.CD, 2026Q2', 2026, note.publicDebtHeldAbroad),
      method.debtAbroadShare,
    ),
    /** Before the interest that the state itself receives, which would hide what its debt costs. */
    interestPaid: measured(
      share(0.10262),
      from.worldBank.at(
        'GC.XPN.INTP.CN, over GGXWDG_NGDP times NGDP of the IMF',
        2025,
        "Interest paid by the central government, 9.6% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (7.82% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(2_279_920_092_000), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.6343990371), from.worldBank.at('NE.CON.PRVT.ZS', 2025)),
    investment: measured(ofGdp(0.1683902523), from.worldBank.at('NE.GDI.FTOT.ZS', 2025)),
    stateBuys: measured(ofGdp(0.1913413624), from.worldBank.at('NE.CON.GOVT.ZS', 2025)),
    exports: measured(ofGdp(0.178207229), from.worldBank.at('NE.EXP.GNFS.ZS', 2025)),
    imports: measured(ofGdp(0.1747075937), from.worldBank.at('NE.IMP.GNFS.ZS', 2025)),
    goesToWorkers: modelled(
      ofGdp(0.595),
      from.iloLisModelled.at('LAP_2GDP_NOC_RT_A', 2025, note.labourShare),
    ),
    ...details.economy,
  },

  companies: details.companies,

  banks: details.banks,

  abroad: details.abroad,

  crime: details.crime,

  taxation: normalTaxation.adjusted({
    /** More comes from what people buy than from their pay. */
    brings: measured(
      ofGdp({
        income: 0.0326304,
        social: 0.0811643,
        profit: 0.0372278,
        consumption: 0.137716,
        property: 0.0158752,
        trade: 0.00662271,
        other: 0.0267634,
      }),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
