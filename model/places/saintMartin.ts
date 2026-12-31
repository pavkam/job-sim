import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as by from '../series';

export const saintMartin = placeOnMap({
  name: 'Saint-Martin',
  code: 'MAF',

  // Who lives there

  population: {
    size: by.population.size.of(24_941, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2105811832, '15_64': 0.5928710331, '65_plus': 0.1965477837 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.438, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(54.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(28.2, 2026, {
      note: 'At the age of 54.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    netMigration: by.population.netMigration.of(-0.0479, 2024),
  },

  // Who loses a job, and who leaves work

  jobLoss: {
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(649206262.8, 2021),
    growth: by.economy.growth.of(0.04899999671, 2021),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
    rent: estimatedBy(method.actualRentTotal),
    rentByIncome: estimatedBy(method.actualRentFilled),
    homes: estimatedBy(method.tenantsFilled),
    electricity: by.households.electricity.of(1, 2024),
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.6545 }, 2021),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(26.9, 2016),
  },
});
