import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as by from '../series';
import * as table from '../tables';

export const unitedStatesVirginIslands = placeOnMap({
  name: 'United States Virgin Islands',
  code: 'VIR',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(103_792, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1645798297, '15_64': 0.6041823898, '65_plus': 0.2312377806 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(80.771, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(54, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(25.4, 2026, {
      note: 'At the age of 54.0, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.015, christian: 0.948, unaffiliated: 0.037 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/vq, People and Society: Religions',
        note: 'The Factbook lists: Protestant 65.5%, Roman Catholic 27.1%, other Christians 2.2%, other 1.5%, none 3.7% (2010 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: table.population.cameFrom.VIR,
    netMigration: by.population.netMigration.of(-0.01385, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.034, 2022, { note: '' }),
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.95, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.478, 2021),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.VIR,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(4_672_000_000, 2022),
    gdpAtHomePrices: by.economy.gdpAtHomePrices.of(5_248_001_092, 2022),
    growth: by.economy.growth.of(-0.01311232063, 2022),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.6894263699, 2022),
    stateBuys: by.economy.stateBuys.worldBank.of(0.34375, 2022),
    exports: by.economy.exports.worldBank.of(0.9736729452, 2022),
    imports: by.economy.imports.worldBank.of(1.082619863, 2022),
    goesToWorkers: by.economy.goesToWorkers.of(0.55981, 2025),
    resourceRents: by.economy.resourceRents.of(0.0021, 2020),
    slumpsLast: estimatedBy(method.slumpMonths),
    miningIsFuel: estimatedBy(method.miningFuelShareRents),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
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
    online: by.households.online.of(0.6438, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(49.857, 2012),
  },
});
