import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const greenland = placeOnMap({
  name: 'Greenland',
  code: 'GRL',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(56_831, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2074105966, '15_64': 0.6772865484, '65_plus': 0.115302855 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(70.273, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.7, 2026, {
      note: 'At the age of 44.8, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    cameFrom: table.population.cameFrom.GRL,
    netMigration: by.population.netMigration.of(-0.00571, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.956, 2022, { note: '' }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(1_345_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty GL',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    fuel: by.abroad.fuel.of(-0.0446, 2018, {
      note: 'Exports of fuel 0.0% of GDP, imports 4.5%. Positive: the country loses when the price falls.',
    }),
    metals: by.abroad.metals.of(-0.0009, 2018, {
      note: 'Exports of ores and metals 0.0% of GDP, imports 0.1%. Positive: the country loses when the price falls.',
    }),
    food: by.abroad.food.of(0.1574, 2018, {
      note: 'Exports of food 21.1% of GDP, imports 5.4%. Positive: the country loses when the price falls.',
    }),
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    sellsTo: table.links.sellsTo.GRL,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 5_177_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart GRL, sum of 71 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ DNK: 399_000_000, ISL: 4_096_000 }, 2025),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(3_326_543_974, 2023),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(4_486_965_813, 2023),
    growth: by.economy.growth.of(0.00865961987, 2023),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.3258707879, 2023),
    investment: by.economy.investment.worldBank.of(0.3468665599, 2023),
    stateBuys: by.economy.stateBuys.worldBank.of(0.4171011698, 2023),
    exports: by.economy.exports.worldBank.of(0.4079864217, 2023),
    imports: by.economy.imports.worldBank.of(0.5109145727, 2023),
    resourceRents: by.economy.resourceRents.of(0, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.18476,
          mining: 0.006383,
          utilities: 0.02067,
          construction: 0.11115,
          info_comms: 0.03238,
          real_estate: 0.06277,
          public_admin: 0.16532,
          education: 0.051134,
        },
        2019,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 100, ISIC rev. 4 ',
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
            ' over B.1*g, 2019',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
    paysEmployees: withRest(
      joined(
        by.industries.paysEmployees.of(
          {
            agri: 0.2856,
            mining: 0.7015,
            construction: 0.6235,
            info_comms: 0.5307,
            real_estate: 0.2801,
            public_admin: 0.9301,
          },
          2021,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              {
                agri: 'A,',
                mining: 'B,',
                construction: 'F,',
                info_comms: 'J,',
                real_estate: 'L,',
                public_admin: 'O,',
              },
              ' 2021',
            ),
          },
        ),
        by.industries.paysEmployees.of(
          { education: 0.9049, arts_sport: 1.065, personal_household: 0.2955 },
          2019,
          {
            at: words(
              'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ',
              { education: 'P,', arts_sport: 'R,', personal_household: 'S,' },
              ' 2019',
            ),
          },
        ),
      ),
      estimatedBy(method.kindPayGroup),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.265, 2026),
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
    online: by.households.online.of(0.6948, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(5.351, 2016),
  },
});
