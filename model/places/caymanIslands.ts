import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const caymanIslands = placeOnMap({
  name: 'Cayman Islands',
  code: 'CYM',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(75_844, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1605608918, '15_64': 0.7443024122, '65_plus': 0.09513669596 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.54, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(45.2, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(37.7, 2026, {
      note: 'At the age of 45.2, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.062, christian: 0.753, hindu: 0.017, unaffiliated: 0.167 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/cj, People and Society: Religions',
        note: "The Factbook lists: Protestant 60.8% (includes Church of God 19.5%, Seventh Day Adventist 8.7%, non-denominational 8.3%, Baptist 6.9%, Pentecostal 6.8%, Presbyterian/United Church 5.7%, Anglican 2.8%, Wesleyan Holiness 1.5%, Methodist 0.5%), Roman Catholic 13.6%, Hindu 1.7%, Jehovah's Witness 0.9%, other 4.8%, none 16.7%, unspecified 1.4% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.CYM,
    netMigration: by.population.netMigration.of(0.01421, 2024),
  },

  // Work and pay

  work: {
    bornAbroad: estimatedBy(method.migrantsFill),
    withoutCitizenship: estimatedBy(method.migrantsFill),
    bornAbroadByGroup: estimatedBy(method.migrantsFill),
    withoutCitizenshipByGroup: estimatedBy(method.migrantsFill),
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2019, { note: note.benefitCoverage3 }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.031, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    onUnemployment: estimatedBy(method.unemploymentSpending),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_752_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KY',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0302, 2024, {
      note: 'Exports of fuel 0.5% of GDP, imports 3.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0027, 2024, { note: note.netMetalExportsGdp2 }),
    food: by.abroad.food.of(-0.0541, 2024, {
      note: 'Exports of food 0.0% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.109138, 2024),
    travellersSpend: by.abroad.travellersSpend.of(0.0460541, 2024),
    sentHome: by.abroad.sentHome.of(0.00148047, 2024),
    sentAway: by.abroad.sentAway.of(0.0778931, 2024),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.wbReserves.of({ reserves: 0.03332 }, 2025),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 421_600_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Cayman Islands, 2025-12: 421571 million dollars',
      note: 'US Treasury securities held in Cayman Islands, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.CYM,
    holdsSharesOf: table.links.holdsSharesOf.CYM,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CYM,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 177_300_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting KY, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 177.3 billion dollars.',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(8_116_592_466, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_284_801_893, 2025),
    growth: by.economy.growth.of(0.03223322237, 2025),
    inflation: by.economy.inflation.of(-0.006252583586, 2016),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.553729, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.194669, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.115698, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.603835, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.471535, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 99.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    capitalPerGdp: by.economy.capitalPerGdp.of(4.5383, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0386, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0045265,
          mining: 0.0024788,
          utilities: 0.021887,
          construction: 0.043391,
          info_comms: 0.022779,
          real_estate: 0.081698,
          admin_support: 0.025768,
          public_admin: 0.059823,
          education: 0.02718,
        },
        2024,
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.3316,
          mining: 0.669,
          construction: 0.7157,
          info_comms: 0.4227,
          real_estate: 0.1426,
          admin_support: 0.6546,
          public_admin: 0.9254,
          education: 0.8486,
          arts_sport: 0.706,
          personal_household: 0.8575,
        },
        2024,
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.1039, 2023),
    marketValue: by.companies.marketValue.of(0.113931, 2020, {
      note: 'Newest year published is 2020',
    }),
    pricePerProfit: by.companies.pricePerProfit.of(18.49, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 62 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2113, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.8107, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.5256 }, 2021),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(4.368, 2020),
  },
});
