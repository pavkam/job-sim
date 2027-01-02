import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';
import * as table from '../tables';

export const monaco = placeOnMap({
  name: 'Monaco',
  code: 'MCO',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(38_341, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1377115881, '15_64': 0.5021778253, '65_plus': 0.3601105866 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(86.497, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(60.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(27.3, 2026, {
      note: 'At the age of 60.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of({ other: 0.1, christian: 0.9 }, 2026, {
      at: 'The World Factbook, edition of January 2026, europe/mn, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic 90% (official), other 10%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: by.population.cameFrom.of({ FRA: 0.2929, ITA: 0.2247 }, 2024),
    netMigration: by.population.netMigration.of(0.01713, 2024),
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
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.242, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.512, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // The state

  state: {
    onHealth: by.state.onHealth.of(0.0267197466, 2023),
  },

  // Money and banks

  banks: {
    capital: by.banks.capital.of(0.046, 2019),
    badLoans: by.banks.badLoans.of(0.002397427347, 2019),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.MCO,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(11_974_544_300, 2025),
    growth: by.economy.growth.of(0.01748027908, 2025),
    householdsBuy: by.economy.householdsBuy.unSnaMainAggregates.of(0.546352, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    investment: by.economy.investment.unSnaMainAggregates.of(0.221395, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    stateBuys: by.economy.stateBuys.unSnaMainAggregates.of(0.241796, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    exports: by.economy.exports.unSnaMainAggregates.of(0.338898, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    imports: by.economy.imports.unSnaMainAggregates.of(0.342184, 2024, {
      note: 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to 100.6% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.',
    }),
    resourceRents: by.economy.resourceRents.of(0, 2021),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          construction: 0.07551248409367935,
          info_comms: 0.0319756740069278,
          real_estate: 0.04667281038551036,
        },
        2024,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 100, 2024, ISIC Rev. 4 ',
            { construction: 'F', info_comms: 'J', real_estate: 'L' },
            ' over B.1*g.',
          ),
        },
      ),
      estimatedBy(method.industryAccounts),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0.25, 2026),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    mortgagesUnpaid: estimatedBy(method.mortgageNplFromBankNpl),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    online: by.households.online.of(0.9904, 2024),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.6429 }, 2016),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(3.082, 2001),
  },
});
