import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as by from '../series';
import * as table from '../tables';

export const isleOfMan = placeOnMap({
  name: 'Isle of Man',
  code: 'IMN',
  region: 'Europe and Central Asia',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(84_118, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1390538348, '15_64': 0.6248506571, '65_plus': 0.2360955081 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(81.091, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(30.8, 2026, {
      note: 'At the age of 53.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      {
        buddhist: 0.005,
        christian: 0.547,
        hindu: 0.004,
        jewish: 0.002,
        muslim: 0.005,
        unaffiliated: 0.438,
      },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, europe/im, People and Society: Religions',
        note: 'The Factbook lists: Christian 54.7%, Muslim 0.5%, Buddhist 0.5%, Hindu 0.4%, Jewish 0.2%, none 43.8% (2021 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { AUS: 0.0044, CAN: 0.0037, GBR: 0.7945, IRL: 0.0364, NZL: 0.002, USA: 0.0053, ZAF: 0.0191 },
      2024,
    ),
    netMigration: by.population.netMigration.of(0.00187, 2024),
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
    benefitReaches: by.jobLoss.benefitReaches.of(0.8, 2015, { note: '' }),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2022),
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(16_540_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty IM',
    }),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: table.links.ownsCompaniesIn.IMN,
    banksLendTo: table.links.banksLendTo.IMN,
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(7_576_129_933, 2023),
    growth: by.economy.growth.of(-0.0203524497, 2023),
    resourceRents: by.economy.resourceRents.of(0, 2019),
    slumpsLast: estimatedBy(method.slumpMonths),
  },

  companies: {
    pricePerProfit: by.companies.pricePerProfit.of(15.31, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 10 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.0501, 2026),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
    profitTax: by.companies.profitTax.of(0, 2026),
    newCapitalTax: by.companies.newCapitalTax.of(0, 2025),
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

  // Crime

  crime: {
    murders: by.crime.murders.of(1.196, 2015),
  },
});
