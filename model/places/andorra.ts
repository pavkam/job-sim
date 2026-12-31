import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import { foreignMoney } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { euro } from '../money/euro';

export const andorra = placeOnMap({
  name: 'Andorra',
  code: 'AND',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(82_904, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1161818719, '15_64': 0.7181938254, '65_plus': 0.1656243027 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(84.188, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.6, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(36, 2026, {
      note: 'At the age of 49.6, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.088, christian: 0.895, unaffiliated: 0.017 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, europe/an, People and Society: Religions',
        note: 'The Factbook lists: Christian (predominantly Roman Catholic) 89.5, other 8.8%, unaffiliated 1.7% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.AND,
    netMigration: by.population.netMigration.of(0.0111, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: by.work.bornAbroad.of(0.7316, 2024, {
      at: 'ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A, 2024, survey BA:850, by skill level (OCU_SKILL_*), OCU_SKILL_TOTAL, CBR_BIR_FOREIGN / CBR_BIR_TOTAL',
    }),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsByGroup),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0.084, 2022, { note: '' }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.122, 2022),
  },

  // The state

  state: {
    income: by.state.income.imfWorld.of(0.277601, 2025, {
      at: 'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.26% of GDP; over IMF WoRLD revenue G1 2024 (38.75% of GDP): 67.8% of the state income; times the state income of the WEO, 40.96% of GDP (2025)',
      note: note.taxRevenue3,
    }),
    spends: by.state.spends.imfOutlook.of(0.37316635, 2025),
    onWelfare: by.state.onWelfare.of(0.0944691, 2024),
    onUnemployment: by.state.onUnemployment.imfStateBooks.of(0.000772704, 2024),
    onHealth: by.state.onHealth.of(0.0545127535, 2023),
    onPolice: by.state.onPolice.of(0.0102463, 2024),
    onPrisons: by.state.onPrisons.of(0.00139296, 2024),
    balance: by.state.balance.imfOutlook.of(0.0364406, 2025),
    debt: by.state.debt.imfOutlook.of(0.3028262, 2025),
    interestPaid: by.state.interestPaid.imfOutlook.of(0.015305, 2025, {
      note: "Interest bill 0.5% of GDP over gross debt, general government, after the interest the state receives. The World Bank's interest payments of the central government give less (1.37% in 2024)",
    }),
    yearsUntilRepaid: by.state.yearsUntilRepaid.of(4.9, 2026, {
      at: 'IMF Fiscal Monitor April 2026, Methodological and Statistical Appendix, Table A23, Average Term to Maturity, 2026 (years), Andorra',
      note: note.debtMaturity,
    }),
    fund: by.state.fund.usIcs2025Measured.of(0, 2025, {
      at: 'section 6, Sovereign Wealth Funds, AND: "Andorra has no sovereign wealth fund."',
    }),
    assetsAbroad: by.state.assetsAbroad.of(0.4672, 2025, {
      note: 'End of 2025. loans and deposits 0.0, bonds 1.4, shares 0.7 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    }),
    budgetRule: by.state.budgetRule.imfFiscalRulesWb.of({ unread: 1 }, 2021, {
      note: 'It has rules on spending, revenue, balance, debt. We have not read their numbers',
    }),
  },

  taxation: {
    brings: by.taxation.brings.imfWorld.of(
      {
        other: 0.0775545,
        consumption: 0.0428667,
        income: 0,
        profit: 0,
        property: 0,
        social: 0.110462,
        trade: 0.0467178,
      },
      2025,
      {
        at: words(
          'IMF WoRLD, sector S13, 2024: taxes G11 + social security contributions G121, 26.26% of GDP; this kind is ',
          { other: '27.9%', consumption: '15.4%', social: '39.8%', trade: '16.8%', rest: '0.0%' },
          ' of the taxes, applied to tax_revenue',
        ),
        note: {
          other:
            'The IMF does not split income taxes between people and companies for this country: they are here',
          rest: '',
        },
      },
    ),
  },

  // Money and banks

  currency: foreignMoney(
    euro,
    from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Andorra, row "No separate legal tender", column "Exchange rate anchor, euro"',
      2026,
      note.monetaryRegime,
    ),
  ),

  money: {
    arrangement: by.money.arrangement.of({ foreign: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Andorra, row "No separate legal tender", column "Exchange rate anchor, euro"',
    }),
    inflationThisYear: by.money.inflationThisYear.of(0.04048, 2026, {
      note: note.inflationThisYear4,
    }),
  },

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_350_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AD',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0325, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 3.2%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0015, 2025, { note: note.netMetalExportsGdp3 }),
    food: by.abroad.food.of(-0.1061, 2025, {
      note: 'Exports of food 0.1% of GDP, imports 10.7%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.722507, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0842237, 2025),
    sentHome: by.abroad.sentHome.of(0.00875668, 2025),
    sentAway: by.abroad.sentAway.of(0.0341428, 2025),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0.001474, EUR: 0.9776, USD: 0.02097 },
      2023,
      { note: note.exportsBilledIn2 },
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.0009828, EUR: 0.9968, USD: 0.002244 },
      2023,
      { note: note.importsBilledIn2 },
    ),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 6.019,
        bonds: 1.983,
        derivatives: 0.04849,
        direct: 0.6013,
        loans: 1.448,
        reserves: 0.1043,
        shares: 1.834,
      },
      2025,
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 2.152,
        bonds: 0.32,
        derivatives: 0.02883,
        direct: 0.528,
        loans: 1.102,
        shares: 0.1733,
      },
      2025,
    ),
    earns: by.abroad.earns.of(
      { all: 0.127, bonds: 0.08239, direct: 0.02044, loans: 0.003994, shares: 0.02014 },
      2025,
      {
        at: words(
          'IMF BOP, AND, CD_T, ',
          {
            all: '_T_F_D4P,',
            bonds: 'P_F3_D41,',
            direct: 'D_F_D4P,',
            loans: 'O_F_D4P,',
            shares: 'P_F5_D4S,',
          },
          ' US dollars, 2025',
        ),
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.1105, bonds: 0.01439, direct: 0.06714, loans: 0.02873, shares: 0.0002237 },
      2025,
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ eu_andorra: 1991 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 109, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement54,
    }),
  },

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.AND,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_571_685_777, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(6_596_405_373, 2025),
    growth: by.economy.growth.of(0.03868034507, 2025),
    usualGrowth: by.economy.usualGrowth.of(0.015, 2031, { note: note.trendGrowthReal }),
    usualRiseOfPrices: by.economy.usualRiseOfPrices.of(0.02, 2031),
    inflationExpected: by.economy.inflationExpected.of(0.0259887, 2031, {
      note: 'Yearly projections: 2026 4.0%, 2027 3.2%, 2028 2.4%, 2029 2.0%, 2030 2.0%, 2031 2.0%',
    }),
    inflationByYear: joined(
      by.economy.inflationByYear.of({ '2026': 0.040484 }, 2026, {
        note: note.inflationExpectedByYear,
      }),
      by.economy.inflationByYear.of({ '2027': 0.0318 }, 2027),
      by.economy.inflationByYear.of({ '2028': 0.023821 }, 2028),
      by.economy.inflationByYear.of({ '2029': 0.02 }, 2029),
      by.economy.inflationByYear.of({ '2030': 0.02 }, 2030),
      by.economy.inflationByYear.of({ '2031': 0.02 }, 2031),
    ),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.558586, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.195344, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.193862, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.372928, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.330123, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.1% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        { agri: 0.0049094, construction: 0.08292, info_comms: 0.026743, real_estate: 0.14112 },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            { agri: 'A', construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g, 2024',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0477, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.063, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Andorra (Principality of)',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.1, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.07431, 2025),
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
    povertyLine: by.households.povertyLine.of(9962, 2025, {
      at: 'PIP pip endpoint, year 2025, fill_gaps, column spl: 32 international dollars of 2021 a day',
      note: '32.00 a day in international dollars of 2021. There is no household survey of this country: the World Bank predicts how its people live from GDP per person, child mortality, life expectancy and how many live in the countryside, so this is rough. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    }),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1155, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.944, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(2.585, 2020),
  },
});
