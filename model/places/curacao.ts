import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { words } from '../kit/number';
import * as method from '../methods';
import { peggedCurrency } from '../money/currency';
import * as note from '../notes';
import * as by from '../series';
import * as from from '../sources';
import * as table from '../tables';
import { dollar } from '../money/dollar';

export const curacao = placeOnMap({
  name: 'Curaçao',
  code: 'CUW',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(157_060, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1460371886, '15_64': 0.6809560778, '65_plus': 0.1730067336 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(76.989, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(47.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(32.4, 2026, {
      note: 'At the age of 47.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.044, christian: 0.895, unaffiliated: 0.06 },
      2011,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/uc, People and Society: Religions',
        note: "The Factbook lists: Roman Catholic 72.8%, Pentecostal 6.6%, Protestant 3.2%, Adventist 3%, Jehovah's Witness 2%, Evangelical 1.9%, other 3.8%, none 6%, unspecified 0.6% (2011 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.CUW,
    netMigration: by.population.netMigration.of(0.01343, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0, 2022),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2020),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    onUnemployment: estimatedBy(method.unemploymentSpending),
    invests: by.state.invests.wbInvestmentByOwner.of(0.03041, 2018),
  },

  // Money and banks

  currency: peggedCurrency({
    name: 'Caribbean guilder',
    to: dollar,
    bank: { rate: by.currency.rate.policyRatesPolicyRateAnchor.of(0.03875, 2026) },
    seen: from.imfAr2026.at(
      'Appendix II.9, pp. 19-23: Curaçao and Saint Maarten, row "Conventional peg", column "Exchange rate anchor, US dollar"',
      2026,
      note.monetaryRegime,
    ),
  }),

  money: {
    arrangement: by.money.arrangement.of({ peg: 1 }, 2026, {
      at: 'Appendix II.9, pp. 19-23: Curaçao and Saint Maarten, row "Conventional peg", column "Exchange rate anchor, US dollar"',
    }),
  },

  banks: {
    capital: by.banks.capital.of(0.1127, 2024),
    badLoans: by.banks.badLoans.of(0.03450794599, 2024),
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(15_740_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty CW',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    visitorsSpend: by.abroad.visitorsSpend.of(0.411122, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.126093, 2025),
    sentHome: by.abroad.sentHome.of(0.0538205, 2023),
    sentAway: by.abroad.sentAway.of(0.0431729, 2023),
    exportsBilledIn: by.abroad.exportsBilledIn.of(
      { other: 0, EUR: 0.06, own: 0.257, USD: 0.683 },
      2023,
    ),
    importsBilledIn: by.abroad.importsBilledIn.of(
      { other: 0.011, EUR: 0.256, own: 0.016, USD: 0.717 },
      2023,
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.03375,
        bonds: 0.01261,
        direct: 0.002506,
        loans: 0.009421,
        reserves: 0.005001,
        shares: 0.004203,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    pays: by.abroad.pays.of(
      { all: 0.05168, bonds: 0.02096, direct: 0.02883, loans: 0.001833, shares: 0.00006226 },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwnsAbroadIn: estimatedBy(method.currencySharesFilled),
    countryOwesAbroadIn: estimatedBy(method.currencySharesFilled),
    agreements: by.abroad.agreements.ecOverseasTerritories.of({ eu_oct: 2021 }, 2026),
  },

  links: {
    sellsTo: table.links.sellsTo.CUW,
    ownsCompaniesIn: table.links.ownsCompaniesIn.CUW,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_820_443_873, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_528_872_919, 2025),
    growth: by.economy.growth.of(0.0513, 2025),
    inflation: by.economy.inflation.of(0.02622207834, 2019),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7322950901, 2018),
    investment: by.economy.investment.worldBank.of(0.3404735711, 2018),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1447828743, 2018),
    exports: by.economy.exports.worldBank.of(0.6324600087, 2018),
    imports: by.economy.imports.worldBank.of(0.9202285791, 2018),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.002788437145369449,
          utilities: 0.04829323263180788,
          construction: 0.04437247937058596,
          info_comms: 0.03328969652937987,
          real_estate: 0.09305985694347294,
          admin_support: 0.02543435362055453,
          public_admin: 0.060221002244700464,
          education: 0.018303941672804667,
          arts_sport: 0.006626541929241522,
          personal_household: 0.04453377491560952,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              utilities: 'D',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S',
            },
            ' over B.1*g.',
          ),
          note: {
            utilities: 'Electricity and gas include water and waste.',
            personal_household: 'Other services include household work.',
            rest: '',
          },
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.9911,
          construction: 1.17,
          info_comms: 0.7428,
          real_estate: 0.04489,
          admin_support: 0.9313,
          public_admin: 0.9166,
          education: 0.875,
          arts_sport: 1.03,
          personal_household: 0.9921,
        },
        2016,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
            {
              agri: 'A,',
              construction: 'F,',
              info_comms: 'J,',
              real_estate: 'L,',
              admin_support: 'N,',
              public_admin: 'O,',
              education: 'P,',
              arts_sport: 'R,',
              personal_household: 'S,',
            },
            ' 2016',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0168, 2023),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0708, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Curacao',
    }),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.15, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0.20991, 2025),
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
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.2215, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.6813, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(16.92, 2007),
  },
});
