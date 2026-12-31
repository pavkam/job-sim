import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { easternCaribbeanDollar } from '../money/easternCaribbeanDollar';

export const dominica = placeOnMap({
  name: 'Dominica',
  code: 'DMA',
  region: 'Americas',
  incomeLevel: 'Upper-middle income',

  // Who lives there

  population: {
    size: by.population.size.of(65_871, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.176115619, '15_64': 0.6919001389, '65_plus': 0.131984242 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(71.294, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.9, 2026, {
      note: 'At the age of 44.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.068, christian: 0.837, unaffiliated: 0.094 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/do, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 52.7%, Protestant 29.7% (includes Seventh Day Adventist 6.7%, Pentecostal 6.1%, Baptist 5.2%, Christian Union Church 3.9%, Methodist 2.6%, Gospel Mission 2.1%, other Protestant 3.1%), Jehovah's Witness 1.3%, Rastafarian 1.1%, other 4.3%, none 9.4%, unspecified 1.4% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.DMA,
    netMigration: by.population.netMigration.of(-0.00543, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 4 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Dominica, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 17.33',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 2.077, y10: 4.385 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Dominica, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 0', y5: '5 years of tenure: 9', y10: '10 years of tenure: 19' },
        ' weeks',
      ),
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.927, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.118, 2020),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.222035, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 22.28% of GDP; over IMF WoRLD revenue G1 2024 (57.51% of GDP): 38.7% of the state income; times the state income of the WEO, 57.32% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.57786885, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0336183167, 2023),
    balance: by.state.balance.imfOutlook.of(-0.0046683, 2025),
    debt: by.state.debt.imfOutlook.of(0.99855683, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.022993, 2025, {
      note: 'Interest bill 2.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, DMA: "The government of the Commonwealth of Dominica does not currently maintain a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.0301, 2025),
    stateOwesTo: by.state.stateOwesTo.imfMfs.of(
      { abroad: 0.6659, banks: 0.206, central_bank: 0.009967, funds: 0, others: 0.1181 },
      2025,
      {
        at: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, DMA, 2025, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US over WEO debt, end of 2025',
        note: {
          abroad:
            'What the state owes abroad at the end of 2025, from external debt statistics, over all its debt.',
          funds:
            'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
          others: 'What is left of the debt. Insurers, pension and investment funds are in it.',
          rest: '',
        },
      },
    ),
    budgetRule: by.state.budgetRule.eccb2026.of({ number: 1 }, 2026),
    ruleLimits: by.state.ruleLimits.eccb2026.of({ union: { debt: 0.6 } }, 2026),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0092005,
        consumption: 0.127463,
        income: 0.0180148,
        profit: 0.0157999,
        property: 0.00578126,
        social: 0,
        trade: 0.0457749,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social security contributions G121, 22.28% of GDP; this kind is ',
          {
            other: '4.1%',
            consumption: '57.4%',
            income: '8.1%',
            profit: '7.1%',
            property: '2.6%',
            social: '0.0%',
            trade: '20.6%',
          },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: easternCaribbeanDollar,

  money: {
    arrangement: by.money.arrangement.of({ board: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Dominica, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.027, 2026, {
      note: 'From December to December: 3.1%',
    }),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0154, 2025),
    capital: by.banks.capital.of(0.1054, 2025),
    badLoans: by.banks.badLoans.of(0.08918657, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(37_340_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty DM',
    }),
    countryOwesAbroadWithinAYear: by.banks.countryOwesAbroadWithinAYear.wbIdsShort.of(0.239, 2025),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0851, 2023, {
      note: 'Exports of fuel 0.0% of GDP, imports 8.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0021, 2023),
    food: by.abroad.food.of(-0.1015, 2023, {
      note: 'Exports of food 1.4% of GDP, imports 11.5%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.174006, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0291716, 2025),
    sentHome: by.abroad.sentHome.of(0.053689, 2025),
    sentAway: by.abroad.sentAway.of(0.0122431, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.14,
        bonds: 0.1302,
        derivatives: 0,
        direct: 0.00342,
        loans: 0.7382,
        reserves: 0.2006,
        shares: 0.06713,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.838,
        bonds: 0.06477,
        derivatives: 0,
        direct: 0.9054,
        loans: 0.8639,
        shares: 0.003682,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.00982, bonds: 0.004023, direct: 0, loans: 0.004456, reserves: 0, shares: 0.001341 },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.03703, bonds: 0.00365, direct: 0.02335, loans: 0.01003, shares: 0 },
      2025,
    ),
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.09835, EUR: 0.001291, USD: 0.9004 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: joined(
      by.abroad.agreements.wtoRta.of({ caricom: 1974 }, 2026),
      by.abroad.agreements.ecTradeAgreements.of({ eu_cariforum_states: 2008 }, 2026, {
        note: note.inTradeAgreement56,
      }),
      by.abroad.agreements.ukPreferentialTariffs.of({ uk_cariforum_states: 2021 }, 2026, {
        note: note.inTradeAgreement125,
      }),
    ),
  },

  links: {
    sellsTo: table.links.sellsTo.DMA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.DMA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(738_200_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_505_899_821, 2025),
    growth: by.economy.growth.of(0.03724925234, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02132, 2031, {
      note: 'Middle of the last three years of the forecast: 2.4, 2.1, 2.0%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.022, 2031, {
      note: 'Middle of the last three years of the forecast: 2.2, 2.1, 2.2%',
    }),
    inflation: by.economy.inflation.of(0.02533851261, 2025),
    inflationExpected: by.economy.inflationExpected.of(0.0209885, 2031, {
      note: 'Yearly projections: 2026 2.7%, 2027 1.1%, 2028 2.2%, 2029 2.2%, 2030 2.2%, 2031 2.2%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.027 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.011 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.022 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.022 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.022 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.022 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.855831, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 116.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.421566, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 116.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.254404, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 116.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.402954, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 116.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.774623, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 116.0% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    capitalPerGdp: by.economy.capitalPerGdp.of(5.6112, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0472, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0.0003, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.12103,
          mining: 0.011272,
          utilities: 0.03379,
          construction: 0.04828,
          info_comms: 0.034501,
          real_estate: 0.048024,
          public_admin: 0.1031,
          education: 0.033872,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0577, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0012, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    shortOfMoney: estimatedBy(method.shortOfMoneyLink),
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    becomesShortOfMoney: estimatedBy(method.becomesShortElsewhere),
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    povertyLine: by.households.povertyLine.of(1770, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 6.897 international dollars of 2021 a day',
      note: '6.90 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.273, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.8205, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(27.063, 2023),
  },
});
