import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';
import { easternCaribbeanDollar } from '../money/easternCaribbeanDollar';

export const saintKittsAndNevis = placeOnMap({
  name: 'Saint Kitts and Nevis',
  code: 'KNA',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(46_922, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1833594408, '15_64': 0.6994341613, '65_plus': 0.1172063979 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.281, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.5, 2026, {
      note: 'At the age of 44.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    cameFrom: table.population.cameFrom.KNA,
    netMigration: by.population.netMigration.of(-0.00279, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
    notice: by.jobLoss.notice.of({ y1: 1, y5: 2, y10: 3 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, St. Kitts and Nevis, Notice period for redundancy dismissal, ',
        {
          y1: '1 year of tenure: 4.33',
          y5: '5 years of tenure: 8.67',
          y10: '10 years of tenure: 13',
        },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0, y5: 0, y10: 0 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, St. Kitts and Nevis, Severance pay for redundancy dismissal, ',
        { y1: '1 year', y5: '5 years', y10: '10 years' },
        ' of tenure: 0 weeks',
      ),
    }),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.847, 2020),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.277, 2020),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.17629, 2025, {
      at: 'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 15.24% of GDP; over IMF WoRLD revenue G1 2024 (26.68% of GDP): 57.1% of the state income; times the state income of the WEO, 30.87% of GDP (2025)',
    }),
    spends: by.state.spends.imfOutlook.of(0.42636745, 2025),
    onUnemployment: estimatedBy(method.unemploymentSpending),
    onHealth: by.state.onHealth.of(0.0311200881, 2023),
    balance: by.state.balance.imfOutlook.of(-0.11770898, 2025),
    debt: by.state.debt.imfOutlook.of(0.58701932, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.022337, 2025, {
      note: "Interest bill 1.3% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.12% in 2020)",
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, KNA: "Saint Kitts and Nevis does not maintain a sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.0123, 2025),
    budgetRule: by.state.budgetRule.eccb2026.of({ number: 1 }, 2026),
    ruleLimits: by.state.ruleLimits.eccb2026.of({ union: { debt: 0.6 } }, 2026),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0539533,
        consumption: 0.062613,
        income: 0.00187665,
        profit: 0.0238367,
        property: 0.00575379,
        social: 1.157e-9,
        trade: 0.0282565,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 15.24% of GDP; this kind is ',
          {
            other: '30.6%',
            consumption: '35.5%',
            income: '1.1%',
            profit: '13.5%',
            property: '3.3%',
            social: '0.0%',
            trade: '16.0%',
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
      at: 'Appendix II.9, pp. 19-23: St. Kitts and Nevis, row "Currency board", column "Exchange rate anchor, US dollar", ECCU',
    }),
    loansFollowTheRate: estimatedBy(method.loanRateFollows),
    inflationThisYear: by.money.inflationThisYear.of(0.03627, 2026),
  },

  banks: {
    paysTimeSavers: by.banks.paysTimeSavers.wbDepositRate.of(0.0215, 2025),
    capital: by.banks.capital.of(0.1307, 2025),
    badLoans: by.banks.badLoans.of(0.15831821, 2025),
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(465_100_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KN',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.352254, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.039232, 2025),
    sentHome: by.abroad.sentHome.of(0.0338441, 2025),
    sentAway: by.abroad.sentAway.of(0.0229189, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.225,
        bonds: 0.4086,
        derivatives: 0,
        direct: 0.09912,
        loans: 0.3843,
        reserves: 0.2598,
        shares: 0.07325,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      { all: 2.347, bonds: 0.03452, derivatives: 0, direct: 1.62, loans: 0.6834, shares: 0.009639 },
      2025,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.0237,
        bonds: 0.01371,
        direct: 0.001913,
        loans: 0.003802,
        reserves: 0,
        shares: 0.004272,
      },
      2025,
    ),
    pays: by.abroad.pays.of(
      { all: 0.05024, bonds: 0.0006659, direct: 0.04614, loans: 0.003435, shares: 0 },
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
    sellsTo: table.links.sellsTo.KNA,
    ownsCompaniesIn: table.links.ownsCompaniesIn.KNA,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_173_518_519, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(1_716_141_310, 2025),
    growth: by.economy.growth.of(0.02121996367, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.02503, 2031, {
      note: 'Middle of the last three years of the forecast: 2.6, 2.5, 2.5%',
    }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02106, 2031, {
      note: 'Middle of the last three years of the forecast: 2.1, 2.1, 2.0%',
    }),
    inflation: by.economy.inflation.of(0.03557112308, 2023),
    inflationExpected: by.economy.inflationExpected.of(0.0256826, 2031, {
      note: 'Yearly projections: 2026 3.6%, 2027 3.2%, 2028 2.5%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.036269 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.031803 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.024826 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.020437 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.020437 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.020437 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.679422, 2024),
    investment: by.economy.investment.unSnaMainAggregates.of(0.309812, 2024),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.191154, 2024),
    exports: by.economy.exports.unSnaMainAggregates.of(0.367923, 2024),
    imports: by.economy.imports.unSnaMainAggregates.of(0.548311, 2024),
    capitalPerGdp: by.economy.capitalPerGdp.of(10.754, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0344, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.012879, construction: 0.15871 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    debt: estimatedBy(method.companyDebtFill),
    bankLoans: estimatedBy(method.bankLoansCompaniesCredit),
    loanRate: by.companies.loanRate.wbLendingRate.of(0.0652, 2025),
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0038, 2023),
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
    povertyLine: by.households.povertyLine.of(3854, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 11.587 international dollars of 2021 a day',
      note: '11.59 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2385, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.7688, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(64.16, 2023),
  },
});
