import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { dollar } from '../money/dollar';

export const eritrea = placeOnMap({
  name: 'Eritrea',
  code: 'ERI',
  region: 'Africa',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(3_607_003, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.3759055648, '15_64': 0.5815133783, '65_plus': 0.04258105691 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(68.893, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(33.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(41.3, 2026),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(13.23, 2021),
    cameFrom: table.population.cameFrom.ERI,
    netMigration: by.population.netMigration.of(-0.00831, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    lowestPay: by.work.lowestPay.iloMinimumWageGuide.of(0, 2015),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    notice: by.jobLoss.notice.of({ y1: 0.462, y5: 0.692, y10: 0.989 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Eritrea, Notice period for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 3', y10: '10 years of tenure: 4.29' },
        ' weeks',
      ),
    }),
    severance: by.jobLoss.severance.of({ y1: 0.462, y5: 2.308, y10: 5.769 }, 2019, {
      at: words(
        'Panel 2003-2019, EW2020, Eritrea, Severance pay for redundancy dismissal, ',
        { y1: '1 year of tenure: 2', y5: '5 years of tenure: 10', y10: '10 years of tenure: 25' },
        ' weeks',
      ),
    }),
  },

  leavingWork: {
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.036, 2021),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.152581, 2019, {
      at: 'IMF WoRLD, sector S1311MIXED, 2019: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 15.26% of GDP; over IMF WoRLD revenue G1 2019 (33.97% of GDP): 44.9% of the state income; times the state income of the WEO, 33.97% of GDP (2019)',
    }),
    spends: by.state.spends.imfOutlook.of(0.31256087, 2019),
    onHealth: by.state.onHealth.of(0.0084941107, 2023),
    balance: by.state.balance.imfOutlook.of(0.0271738, 2019),
    debt: by.state.debt.imfOutlook.of(2.6039329, 2019),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.0067646, 2019, {
      note: 'Interest bill 1.8% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, ERI: "Eritrea has no sovereign wealth fund."',
    }),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0,
        consumption: 0.0351747,
        income: 0.0246797,
        profit: 0.0817028,
        property: 0,
        social: 2e-9,
        trade: 0.0110241,
      },
      2019,
      {
        at: words(
          'IMF WoRLD, sector S1311MIXED, 2019: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 15.26% of GDP; this kind is ',
          { consumption: '23.1%', income: '16.2%', profit: '53.5%', trade: '7.2%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
      },
    ),
  },

  // Money and banks

  currency: peggedCurrency({
    name: 'Eritrean nakfa',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Eritrea, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Eritrea, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
  },

  banks: {
    officeLoans: estimatedBy(method.officeLoansFromBankCredit),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(296_200_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ER',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    stateDebtAbroadIn: by.abroad.stateDebtAbroadIn.of(
      { other: 0.1914, EUR: 0.05322, USD: 0.7554 },
      2025,
    ),
    agreements: by.abroad.agreements.wtoRta.of({ comesa: 1994 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 121, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement13,
    }),
  },

  links: {
    sellsTo: estimatedBy(method.tradeScaled),
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 3_824_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ERI, sum of 68 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ EST: 4_365_000 }, 2025, {
        at: 'IMF DIP, EST, reported, INWD_D_NETLA_FALL_ALL, counterpart ERI, 2025',
        note: 'ERI does not report, so this is what EST reports.',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ SAU: 2_438_000 }, 2023, {
        at: 'IMF DIP, SAU, reported, INWD_D_NETLA_FALL_ALL, counterpart ERI, 2023',
        note: 'ERI does not report, so this is what SAU reports.',
      }),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.imfOutlook.of(1_981_857_000, 2019, {
      note: "The World Bank's figures stop in 2011 at 2.1 billion dollars (the IMF has 2.1 billion for that year). This is the IMF's newest year that is not a projection",
    }),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_224_331_270, 2011),
    growth: by.economy.growth.of(0.08679800101, 2011),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.725948, 2023, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.0758017, 2023, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.174927, 2023, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.358601, 2023, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.332362, 2023, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.3% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    goesToWorkers: by.economy.goesToWorkers.of(0.35892, 2025),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.17268, construction: 0.15725 }, 2024),
      estimatedBy(method.sectorUn, method.foodFactories),
    ),
    soldAbroad: estimatedBy(method.miningExportShare),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  farms: {
    capitalPerWorker: estimatedBy(method.farmCapital),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    online: by.households.online.of(0.1435, 2020),
    electricity: by.households.electricity.of(0.553, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(15.608, 2012),
  },
});
