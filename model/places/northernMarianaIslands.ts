import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as by from '../series';

export const northernMarianaIslands = placeOnMap({
  name: 'Northern Mariana Islands',
  code: 'MNP',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(43_541, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2122506632, '15_64': 0.6798612786, '65_plus': 0.1078880582 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(78.947, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.9, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31, 2026, {
      note: 'At the age of 49.9, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    cameFrom: by.population.cameFrom.of(
      {
        BGD: 0.017,
        CHN: 0.1197,
        FSM: 0.0515,
        GUM: 0.0335,
        JPN: 0.0247,
        KOR: 0.0663,
        MHL: 0.002,
        NPL: 0.0057,
        PHL: 0.5105,
        PLW: 0.026,
        PRI: 0.042,
        USA: 0.0576,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.02823, 2024),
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
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(1_096_000_000, 2022),
    growth: by.economy.growth.of(0.1664275466, 2022),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6624087591, 2022),
    exports: by.economy.exports.worldBank.of(0.2226277372, 2022),
    imports: by.economy.imports.worldBank.of(0.7089416058, 2022),
    resourceRents: by.economy.resourceRents.of(0, 2019),
    slumpsLast: estimatedBy(method.slumpMonths),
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
    electricity: by.households.electricity.of(1, 2024),
  },
});
