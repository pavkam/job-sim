import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import { dollar } from '../money/dollar';

export const federatedStatesOfMicronesia = placeOnMap({
  name: 'Federated States of Micronesia',
  code: 'FSM',
  region: 'Asia and the Pacific',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(113_683, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.314941548, '15_64': 0.623228627, '65_plus': 0.06182982504 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(67.357, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(35.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(35.8, 2026, {
      note: 'At the age of 35.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(19.76, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.02, christian: 0.973, unaffiliated: 0.007 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/fm, People and Society: Religions',
        note: 'The Factbook lists: Roman Catholic 54.7%, Protestant 41.1% (includes Congregational 38.5%, Baptist 1.1%, Seventh Day Adventist 0.8%, Assembly of God 0.7%), Church of Jesus Christ 1.5%, other 1.9%, none 0.7%, unspecified 0.1% (2010 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        ASM: 0.0076,
        GUM: 0.0131,
        HKG: 0.0069,
        JPN: 0.0166,
        KOR: 0.0162,
        MHL: 0.0325,
        MNP: 0.0266,
        PHL: 0.0449,
        PLW: 0.1009,
        TON: 0.0059,
        USA: 0.0619,
        WSM: 0.0069,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.01078, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  jobs: {
    stateByIsic: by.jobs.stateByIsic.of(
      {
        A: 0.0127,
        C: 0,
        D: 0.8354,
        F: 0.2069,
        G: 0.1116,
        H: 0.2317,
        M: 0.7621,
        O: 0.8874,
        P: 0.8582,
        Q: 0.7713,
        T: 0,
      },
      2014,
      {
        at: 'EMP_TEMP_SEX_ECO_INS_NB_A, FSM, BB:14055, both sexes, public over all, ISIC rev. 4 sections',
      },
    ),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Micronesia, Fed. Sts., Notice period for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Micronesia, Fed. Sts., Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.97, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.161, 2021),
  },

  // The state

  state: {
    income: estimatedBy(method.stateTaxCoverage),
    spends: by.state.spends.imfOutlook.of(0.59576193, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0183325839, 2023),
    balance: by.state.balance.imfOutlook.of(0.00414379, 2025),
    debt: by.state.debt.imfOutlook.of(0.08771904, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.020989, 2025, {
      note: "Interest bill 0.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (0.70% in 2020)",
    }),
  },

  taxation: {
    brings: withRest(
      by.taxation.brings.imfWorld.of(
        { other: 0.152654, consumption: 0, income: 0, profit: 0, property: 0, trade: 0 },
        2025,
        {
          at: words(
            'IMF WoRLD, sector S13, 2024: taxes G11 + social contributions estimated as 29% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes, 21.27% of GDP; this kind is ',
            { other: '77.4%', rest: '0.0%' },
            ' of the taxes, applied to tax_revenue',
          ),
        },
      ),
      estimatedBy(method.stateTaxCoverage),
    ),
  },

  // Money and banks

  currency: foreignMoney(
    dollar,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Micronesia, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Micronesia, row "No separate legal tender", column "Exchange rate anchor, US dollar"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.03185, 2026, {
      note: note.inflationThisYear2,
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.0585, 2024),
    badLoans: by.banks.badLoans.of(0.02766592907, 2024),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(227_900_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty FM',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ picta: 2003 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 582, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement117,
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(514_520_300, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(531756515.7, 2025),
    growth: by.economy.growth.of(0.02080748833, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.00939, 2031, {
      note: 'Middle of the last three years of the forecast: 1.0, 0.9, 0.7%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflation: by.economy.inflation.of(0.05408743755, 2022),
    inflationExpected: by.economy.inflationExpected.of(0.0244862, 2031, {
      note: 'Yearly projections: 2026 3.2%, 2027 4.5%, 2028 1.0%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.03185 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.045172 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.010257 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.692169, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 104.9% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.292662, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 104.9% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.480802, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 104.9% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.274699, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 104.9% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.691308, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 104.9% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0002, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.22672, construction: 0.023449 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1262, 2021),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    workers: by.farms.workers.of({ alone: 0.9209, employees: 0.02899, helping: 0.05009 }, 2014, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB, BB:14055, ECO_AGGREGATE_AGR, 2014',
      note: note.farmWorkersByStatus2,
    }),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0187,
        d2: 0.0367,
        d3: 0.0479,
        d4: 0.0588,
        d5: 0.0701,
        d6: 0.0832,
        d7: 0.0998,
        d8: 0.1247,
        d9: 0.163,
        d10: 0.2971,
      },
      2013,
      {
        at: words('PIP pip endpoint, survey HIES 2013, welfare_type=consumption; ', {
          d1: 'decile1',
          d2: 'decile2',
          d3: 'decile3',
          d4: 'decile4',
          d5: 'decile5',
          d6: 'decile6',
          d7: 'decile7',
          d8: 'decile8',
          d9: 'decile9',
          d10: 'decile10',
        }),
        note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
      },
    ),
    inequality: by.households.inequality.of(0.4005, 2013, {
      at: 'PIP pip endpoint, survey HIES 2013, welfare_type=consumption; gini',
      note: 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0187,
        d2: 0.0367,
        d3: 0.0479,
        d4: 0.0588,
        d5: 0.0701,
        d6: 0.0832,
        d7: 0.0998,
        d8: 0.1247,
        d9: 0.163,
        d10: 0.2971,
      },
      2013,
      {
        at: words(
          'PIP pip endpoint, survey HIES 2013, welfare_type=consumption; ',
          {
            d1: 'decile1',
            d2: 'decile2',
            d3: 'decile3',
            d4: 'decile4',
            d5: 'decile5',
            d6: 'decile6',
            d7: 'decile7',
            d8: 'decile8',
            d9: 'decile9',
            d10: 'decile10',
          },
          ' of consumption',
        ),
        note: 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending. The newest survey with tenths of the population is from 2013, 13 years old: it may no longer show how income is shared today',
      },
    ),
    payTaxes: estimatedBy(method.taxProgressivity),
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    povertyLine: by.households.povertyLine.of(1565, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 3.736 international dollars of 2021 a day',
      note: '3.74 a day in international dollars of 2021. The newest survey is of 2013, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.3438, 2025, {
      note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2013, and the World Bank carries it on to 2025.',
    }),
    livesAs: by.households.livesAs.of(
      {
        alone: 0.01588,
        couple_children: 0.2514,
        couple: 0.02223,
        parent_alone: 0.01315,
        wider: 0.6974,
      },
      2014,
      {
        at: words(
          'GED_TWAP_HHT_NB, BB:14055, ',
          {
            alone: 'HHT_AGGREGATE_O,',
            couple_children: 'HHT_AGGREGATE_K,',
            couple: 'HHT_AGGREGATE_C,',
            parent_alone: 'HHT_AGGREGATE_L,',
            wider: 'HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    atWorkByHousehold: by.households.atWorkByHousehold.of(
      {
        men: {
          alone: 0.8297,
          couple_children: 0.9044,
          couple: 0.731,
          parent_alone: 0.8584,
          wider: 0.756,
        },
        women: {
          alone: 0.6679,
          couple_children: 0.5193,
          couple: 0.4405,
          parent_alone: 0.6294,
          wider: 0.4881,
        },
      },
      2014,
      {
        at: words(
          'GED_PEPR_SEX_HHT_CHL_RT, BB:14055, ',
          {
            'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
            'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
            'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
            'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
            'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
            'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
            'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
            'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
            'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
            'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
          },
          ' 2014',
        ),
      },
    ),
    otherEarner: estimatedBy(method.otherEarner),
    online: by.households.online.of(0.3952, 2024),
    electricity: by.households.electricity.of(0.889, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(0.907, 2019),
  },
});
