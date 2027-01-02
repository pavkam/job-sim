import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const bermuda = placeOnMap({
  name: 'Bermuda',
  code: 'BMU',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(64_555, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1335228373, '15_64': 0.6403813832, '65_plus': 0.2260957795 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(82.49, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.5, 2026, {
      note: 'At the age of 53.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.101, christian: 0.711, muslim: 0.01, unaffiliated: 0.178 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, north-america/bd, People and Society: Religions',
        note: "The Factbook lists: Protestant 46.2% (includes Anglican 15.8%, African Methodist Episcopal 8.6%, Seventh Day Adventist 6.7%, Pentecostal 3.5%, Methodist 2.7%, Presbyterian 2.0%, Church of God 1.6%, Baptist 1.2%, Salvation Army 1.1%, Brethren 1.0%, other Protestant 2.0%), Roman Catholic 14.5%, Jehovah's Witness 1.3%, other Christian 9.1%, Muslim 1%, other 3.9%, none 17.8%, unspecified 6.2% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.BMU,
    netMigration: by.population.netMigration.of(0.00196, 2024),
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
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.928, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.578, 2021),
  },

  // The state

  state: {
    onUnemployment: estimatedBy(method.unemploymentSpending),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(113_000_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty BM',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0094, 2025, {
      note: 'Exports of fuel 0.0% of GDP, imports 0.9%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0005, 2025, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.0%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(-0.0301, 2025, {
      note: 'Exports of food 0.0% of GDP, imports 3.0%. Positive: the country loses when the price falls.',
    }),
    visitorsSpend: by.abroad.visitorsSpend.of(0.0579712, 2025),
    travellersSpend: by.abroad.travellersSpend.of(0.0332504, 2025),
    sentHome: by.abroad.sentHome.of(0.249571, 2025),
    sentAway: by.abroad.sentAway.of(0.020725, 2025),
    countryOwnsAbroad: by.abroad.countryOwnsAbroad.imfIipKinds.of(
      {
        all: 1.971,
        bonds: 1.088,
        derivatives: 0.001484,
        direct: 0.01604,
        loans: 0.47,
        reserves: 0.0222,
        shares: 0.3734,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    countryOwesAbroad: by.abroad.countryOwesAbroad.of(
      {
        all: 1.175,
        bonds: 0.386,
        derivatives: 0.002979,
        direct: 0.3032,
        loans: 0.4042,
        shares: 0.07852,
      },
      2025,
      {
        note: {
          all: 'A financial centre: much of this belongs to companies and funds that only pass money through.',
          rest: '',
        },
      },
    ),
    earns: by.abroad.earns.of(
      {
        all: 0.04992,
        bonds: 0.005926,
        direct: 0.01363,
        loans: 0.008601,
        reserves: 0.00249,
        shares: 0.01927,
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
      { all: 0.02323, bonds: 0.002529, direct: 0.01053, loans: 0.002578, shares: 0.007595 },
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
  },

  links: {
    sellsTo: table.links.sellsTo.BMU,
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 101_400_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, Bermuda, 2025-12: 101379 million dollars',
      note: 'US Treasury securities held in Bermuda, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    holdsBondsOf: table.links.holdsBondsOf.BMU,
    holdsSharesOf: table.links.holdsSharesOf.BMU,
    ownsCompaniesIn: table.links.ownsCompaniesIn.BMU,
    banksLendTo: by.links.banksLendTo.bisLbs.of({ other: 3_157_000_000 }, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), reporting BM, all countries (5J)',
      note: 'This country publishes only the total, not the borrowers. All pairs come to 3.2 billion dollars. All loans and deposits abroad of the whole country, not only of banks, are 4.4 billion dollars in the record by kind (2025).',
    }),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(9_420_000_000, 2025),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(7_935_898_902, 2025),
    growth: by.economy.growth.of(0.005935799967, 2025),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.4504352442, 2025),
    investment: by.economy.investment.worldBank.of(0.1176751592, 2025),
    stateBuys: by.economy.stateBuys.worldBank.of(0.1057324841, 2025),
    exports: by.economy.exports.worldBank.of(0.5635774947, 2025),
    imports: by.economy.imports.unSnaMainAggregates.of(0.260633, 2024, {
      at: 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: share of GDP, year 2024',
      note: note.imports2,
    }),
    capitalPerGdp: by.economy.capitalPerGdp.of(3.0195, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0551, 2023),
    wearsOutWithoutHomes: estimatedBy(method.wearWithoutHomes),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0017816089578789403,
          utilities: 0.01376279596776246,
          info_comms: 0.024749475175262423,
          real_estate: 0.1362870490591221,
          admin_support: 0.31024390891161213,
          public_admin: 0.04036827241683015,
          education: 0.01588188936470485,
          arts_sport: 0.0039280012894668094,
          personal_household: 0.01172070514344557,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1000, 2024, ISIC Rev. 4 ',
            {
              agri: 'A',
              utilities: 'D and E',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
              arts_sport: 'R',
              personal_household: 'S and T',
            },
            ' over B.1*g.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
    paysEmployees: withRest(
      by.industries.paysEmployees.of(
        {
          agri: 0.4878,
          construction: 0.525,
          info_comms: 0.355,
          real_estate: 0.02184,
          admin_support: 0.8208,
          public_admin: 1.019,
          education: 0.9965,
          arts_sport: 0.7059,
          personal_household: 0.5636,
        },
        2024,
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
            ' 2024',
          ),
        },
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    profitsFromAbroad: by.companies.profitsFromAbroad.of(0.0277, 2023),
    marketValue: by.companies.marketValue.of(0.239941, 2025),
    pricePerProfit: by.companies.pricePerProfit.of(14.63, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 33 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0533, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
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
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    povertyLine: estimatedBy(method.povertyLineGdp),
    belowPovertyLine: by.households.belowPovertyLine.of(0.1309, 2025, {
      note: note.belowPovertyLine10,
    }),
    online: by.households.online.of(0.9837, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.4746 }, 2016),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(6.183, 2023),
  },
});
