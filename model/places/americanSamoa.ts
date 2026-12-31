import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';
import * as table from '../tables';

export const americanSamoa = placeOnMap({
  name: 'American Samoa',
  code: 'ASM',
  region: 'Asia and the Pacific',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(46_029, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.2634780625, '15_64': 0.6511400545, '65_plus': 0.08538188296 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(72.992, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.9, 2026, {
      note: 'At the age of 44.1, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.005, christian: 0.983, unaffiliated: 0.005 },
      2020,
      {
        at: 'The World Factbook, edition of January 2026, australia-oceania/aq, People and Society: Religions',
        note: 'The Factbook lists: Christian 98.3%, other <1%, unaffiliated <1% (2020 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      {
        CHN: 0.0254,
        FJI: 0.0141,
        KOR: 0.0125,
        NZL: 0.0307,
        PHL: 0.0474,
        TON: 0.0547,
        USA: 0.1083,
        VNM: 0.0089,
        WSM: 0.6726,
      },
      2024,
    ),
    netMigration: by.population.netMigration.of(-0.02412, 2024),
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

  // Trade, and what is owned abroad

  links: {
    sellsTo: table.links.sellsTo.ASM,
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 1_206_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart ASM, sum of 60 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BEL: 1_175_000,
          CHN: 3_687_000_000,
          DEU: 10_580_000,
          IDN: 2_237_000,
          IND: 2_505_000,
          NLD: 59_930_000,
          SGP: 15_650_000,
          ZMB: 8_707_000,
        },
        2025,
        {
          note: words('ASM does not report, so this is what ', {
            BEL: 'BEL reports. Many companies there only pass the money on to other countries.',
            CHN: 'CHN reports.',
            DEU: 'DEU reports.',
            IDN: 'IDN reports.',
            IND: 'IND reports.',
            NLD: 'NLD reports. Many companies there only pass the money on to other countries.',
            SGP: 'SGP reports. Many companies there only pass the money on to other countries.',
            ZMB: 'ZMB reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    gdp: by.economy.gdp.worldBank.of(871_000_000, 2022),
    growth: by.economy.growth.of(0.01735015773, 2022),
    householdsBuy: by.economy.householdsBuy.worldBank.of(0.7129735936, 2022),
    exports: by.economy.exports.worldBank.of(0.4695752009, 2022),
    imports: by.economy.imports.worldBank.of(0.7772675086, 2022),
    resourceRents: by.economy.resourceRents.of(0, 2021),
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
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(25.536, 2018),
  },
});
