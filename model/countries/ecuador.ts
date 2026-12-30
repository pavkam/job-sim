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
import { foreignMoney } from '../money/currency';
import { dollar } from '../money/dollar';
import * as from from '../sources';
import { normalTaxation } from '../taxation/normal';
import { baskets } from './ecuador/baskets';
import * as details from './ecuador/details';
import { industries } from './ecuador/industries';
import { jobs } from './ecuador/jobs';

export const ecuador = countryModel({
  name: 'Ecuador',
  code: 'ECU',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',
  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, Ecuador: no separate legal tender',
      2026,
      note.monetaryRegime,
    ),
  ),

  population: {
    size: measured(people(18_289_896), from.worldBank.at('SP.POP.TOTL', 2025)),
    ages: measured(
      share({ '0_14': 0.2389897406, '15_64': 0.6750459379, '65_plus': 0.0859643215 }),
      from.worldBank.at('SP.POP.0014.TO.ZS, SP.POP.1564.TO.ZS, SP.POP.65UP.TO.ZS', 2025),
    ),
    births: modelled(
      share(0.01482),
      from.worldBankBirths.at('SP.DYN.CBRT.IN, 2024', 2024, note.birthRate),
    ),
    yearsOfLife: modelled(
      years(77.579),
      from.wbWdiLifeExpectancy.at('SP.DYN.LE00.IN', 2024, note.lifeExpectancy),
    ),
    ...details.population,
  },

  work: {
    employed: modelled(
      people(8_909_444),
      from.iloModel.at('EMP_2EMP_SEX_AGE_NB_A, AGE_YTHADULT_YGE15', 2025, note.employment),
    ),
    unemployed: modelled(
      share(0.03232),
      from.iloModel.at(
        'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
        2025,
        note.unemploymentRate,
      ),
      method.unemploymentFromModelled,
    ),
    forTheState: measured(
      share(0.068416),
      from.workSurveys.at('EMP_TEMP_SEX_AGE_INS_NB_A; survey BA:19', 2025, note.publicSectorShare3),
    ),
    informal: measured(
      share(0.6845),
      from.workSurveys.at('EMP_NIFL_SEX_RT_A; survey BA:19', 2025, note.informalShare),
    ),
    averagePay: measured(
      dollarsAYear(6461.436),
      from.ilostatEarnings.at(
        'EAR_EMTA_SEX_ECO_CUR_NB_A, survey BA:19, times 12',
        2025,
        note.averagePay,
      ),
    ),
    groups: estimated(
      share({
        farming: 0.325672,
        factory: 0.078828,
        trades: 0.163588,
        services: 0.245141,
        care: 0.07454,
        office: 0.028912,
        knowledge: 0.073541,
        executive: 0.009777,
      }),
      method.groupSplitOwn,
      from.workSurveys.at('EMP_TEMP_SEX_OC2_NB_A, survey BA:19', 2025, note.employmentByGroup4),
    ),
    ...details.work,
  },

  jobLoss: {
    benefit: estimated(
      share(0.59),
      method.fillMedian,
      from.ourFill.at(
        'Median of 39 countries: Lower-middle income or Upper-middle income or High income',
        2025,
        note.benefitReplacement2,
      ),
    ),
    benefitReaches: measured(
      share(0.028),
      from.iloSiq.at(
        'SDG_0131_SEX_SOC_RT_A, SOC_CONTIG_UNE',
        2019,
        'ILO also has 2021 (3.8%), a pandemic year, not used',
      ),
    ),
    ...details.jobLoss,
  },

  leavingWork: details.leavingWork,

  households: {
    income: measured(
      share({
        d1: 0.0169,
        d2: 0.0309,
        d3: 0.0394,
        d4: 0.0492,
        d5: 0.0606,
        d6: 0.0763,
        d7: 0.0944,
        d8: 0.1176,
        d9: 0.1639,
        d10: 0.3507,
      }),
      from.incomeSurveys.at(
        'survey ENEMDU 2025, income, decile1 to decile10',
        2025,
        note.incomeShareByBand3,
      ),
    ),
    savingsLast: estimated(
      months(1.66),
      method.savingsMonthsFindex,
      from.wbFindex.at('fin24ba to fin24bd', 2024, note.savingsMonths),
    ),
    mortgages: estimated(
      ofGdp(0.1283),
      method.fillMedian,
      from.ourFill.at(
        'Median of 8 countries: Americas, Upper-middle income',
        2025,
        note.mortgageDebt,
      ),
    ),
    otherDebt: estimated(
      ofGdp(0.0399885),
      method.fillMedian,
      from.ourFill.at(
        'Median of 8 countries: Americas, Upper-middle income',
        2025,
        note.consumerDebt,
      ),
    ),
    ...details.households,
  },

  state: {
    income: measured(
      ofGdp(0.20969),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, in the coverage of the IMF', 2025, note.taxRevenue3),
      method.stateTaxCoverage,
    ),
    spends: measured(ofGdp(0.38356481), from.imfOutlook.at('GGX_NGDP', 2025)),
    balance: measured(ofGdp(-0.02790139), from.imfOutlook.at('GGXCNL_NGDP', 2025)),
    debt: measured(ofGdp(0.54510225), from.imfOutlook.at('GGXWDG_NGDP', 2025)),
    interestPaid: measured(
      share(0.025242),
      from.worldBank.at(
        'GC.XPN.INTP.CN, over GGXWDG_NGDP times NGDP of the IMF',
        2022,
        "Interest paid by the central government, 1.4% of GDP over all gross debt. Taken because it is higher than the IMF's bill after interest received (2.08% in 2025), which hides what debt costs where the state earns interest itself. What regions and towns pay is not in it",
      ),
      method.interestRate,
    ),
    ...details.state,
  },

  economy: {
    gdp: measured(dollarsAYear(130_320_560_400), from.worldBank.at('NY.GDP.MKTP.CD', 2025)),
    householdsBuy: measured(ofGdp(0.6272155556), from.worldBank.at('NE.CON.PRVT.ZS', 2025)),
    investment: measured(ofGdp(0.1993678152), from.worldBank.at('NE.GDI.FTOT.ZS', 2025)),
    stateBuys: measured(ofGdp(0.1281976846), from.worldBank.at('NE.CON.GOVT.ZS', 2025)),
    exports: measured(ofGdp(0.3143858212), from.worldBank.at('NE.EXP.GNFS.ZS', 2025)),
    imports: measured(ofGdp(0.2791819908), from.worldBank.at('NE.IMP.GNFS.ZS', 2025)),
    goesToWorkers: modelled(
      ofGdp(0.57409),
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
        income: 0,
        social: 0.0469943,
        profit: 0,
        consumption: 0.0951248,
        property: 0.00356727,
        trade: 0.00866181,
        other: 0.0553415,
      }),
      from.oecdTaxes.at('DF_RSGLOBAL, S13, each kind as its share of all taxes', 2025),
      method.stateTaxCoverage,
    ),
  }),
  industries,
  jobs,
  baskets,
});
