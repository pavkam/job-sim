import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { stillCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';

export const southSudan = placeOnMap({
  name: 'South Sudan',
  code: 'SSD',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(12_188_788, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3798631578, '15_64': 0.5893839486, '65_plus': 0.03075289356 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(57.738, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36, 2026, {
      note: note.yearsLeftAtMiddleAge2,
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(7.89, 2021),
    beliefs: by.population.beliefs.of(
      { other: 0.334, christian: 0.605, muslim: 0.062, unaffiliated: 0.005 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, africa/od, People and Society: Religions',
        note: 'The Factbook lists: Christian 60.5%, folk religion 32.9%, Muslim 6.2%, other <1%, unaffiliated <1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CAF: 0.0053,
        COD: 0.1065,
        EGY: 0.006,
        ERI: 0.0039,
        ETH: 0.0149,
        IND: 0.0016,
        KEN: 0.0111,
        NGA: 0.0041,
        SDN: 0.6661,
        TCD: 0.006,
        UGA: 0.1712,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.00775, 2024),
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

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2023),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 1, y10: 1 }, 2019),
    severance: by.jobLoss.severance.of({ y1: 1, y5: 5, y10: 10 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, South Sudan, Severance pay for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 21.67',
          y10: '10 years of tenure: 43.33',
        },
        ' weeks',
      ),
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0, 2023),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2023),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.0444375, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 4.76% of GDP; over IMF WoRLD revenue G1 2024 (22.90% of GDP): 20.8% of the state income; times the state income of the WEO, 21.37% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.18082619, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0050114346, 2023),
    balance: by.state.balance.imfOutlook.of(0.03291667, 2025),
    debt: by.state.debt.imfOutlook.of(0.64220987, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.021632, 2025, {
      note: 'Interest bill 1.4% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0.0132241,
        income: 0.022996,
        profit: 0.00567514,
        property: 0,
        social: 0,
        trade: 0.0025423,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 4.76% of GDP; this kind is ',
          { consumption: '29.8%', income: '51.7%', profit: '12.8%', trade: '5.7%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: stillCurrency({
    name: 'South Sudanese pound',
    bank: {},
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: South Sudan, row "Other managed arrangement", column "Other"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ managed: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: South Sudan, row "Other managed arrangement", column "Other"',
    }),
    steeredAgainst: by.money.steeredAgainst.of({ none: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: South Sudan, row "Other managed arrangement", column "Other"',
      note: note.managedAgainst3,
    }),
    bankSteers: by.money.bankSteers.of({ indicators: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: South Sudan, row "Other managed arrangement", column "Other"',
      note: note.policySteers,
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.2758, 2026, {
      note: 'From December to December: 42.8%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.000831, 2025),
    capitalForRisk: by.banks.capitalForRisk.of(0.202, 2015),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(271_800_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty SS',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.00143193, 2015),
    travellersSpend: by.abroad.travellersSpend.of(0.00223708, 2015),
    sentHome: by.abroad.sentHome.of(0.0949107, 2015),
    sentAway: by.abroad.sentAway.of(0.0121647, 2015),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 176_900 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SSD, sum of 68 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ NOR: 13_480_000 }, 2024, {
        at: 'IMF DIP, NOR, reported, INWD_D_NETLA_FALL_ALL, counterpart SSD, 2024',
        note: 'SSD does not report, so this is what NOR reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ UGA: 8_263_000 }, 2025, {
        at: 'IMF DIP, UGA, reported, INWD_D_NETLA_FALL_ALL, counterpart SSD, 2025',
        note: 'SSD does not report, so this is what UGA reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.imfOutlook.of(5_538_639_000, 2025, {
      note: "The World Bank's figures stop in 2015 at 12.0 billion dollars (the IMF has 15.1 billion for that year). This is the IMF's newest year that is not a projection",
    }),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(12_827_976_280, 2015),
    growth: by.economy.growth.of(-0.1079336463, 2015),
    usualGrowth: by.economy.usualGrowth.of(0.03316, 2031, {
      note: 'Middle of the last three years of the forecast: 3.3, 3.6, 2.9%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.03897, 2031, {
      note: 'Middle of the last three years of the forecast: 3.9, 3.6, 4.0%',
    }),
    inflation: by.economy.inflation.of(0.9144082208, 2024),
    inflationExpected: by.economy.inflationExpected.of(0.129521, 2031, {
      note: 'Yearly projections: 2026 27.6%, 2027 28.3%, 2028 7.8%, 2029 6.3%, 2030 5.6%, 2031 5.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.2758 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.28274 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.077678 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.062739 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.055579 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.04964 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.730011, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.0650741, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.0851211, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.41264, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.286362, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.37567, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.03324, construction: 0.069398 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.1429, 2025),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    /** The survey asked what people spend. */
    surveyCounts: 'spending',
    income: by.households.income.of(
      {
        d1: 0.0179,
        d2: 0.0311,
        d3: 0.0425,
        d4: 0.0533,
        d5: 0.0638,
        d6: 0.078,
        d7: 0.0954,
        d8: 0.1231,
        d9: 0.1647,
        d10: 0.3301,
      },
      2016,
      {
        at: words('PIP pip endpoint, survey HFS-W3 2016.5, welfare_type=consumption; ', {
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
      },
    ),
    inequality: by.households.inequality.of(0.4405, 2016, {
      at: 'PIP pip endpoint, survey HFS-W3 2016.5, welfare_type=consumption; gini',
    }),
    spend: by.households.spend.incomeSurveys.of(
      {
        d1: 0.0179,
        d2: 0.0311,
        d3: 0.0425,
        d4: 0.0533,
        d5: 0.0638,
        d6: 0.078,
        d7: 0.0954,
        d8: 0.1231,
        d9: 0.1647,
        d10: 0.3301,
      },
      2016,
      {
        at: words(
          'PIP pip endpoint, survey HFS-W3 2016.5, welfare_type=consumption; ',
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
      },
    ),
    payTaxes: estimatedBy(method.taxProgressivity),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    povertyLine: by.households.povertyLine.of(209.2, 2025, {
      note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2016, and the World Bank carries it on to 2025. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.8619, 2025, {
      note: note.belowPovertyLine,
    }),
    online: by.households.online.of(0.06671, 2019),
    electricity: by.households.electricity.of(0.054, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(13.983, 2012),
  },
});
