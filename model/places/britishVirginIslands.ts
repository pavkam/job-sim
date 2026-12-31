import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const britishVirginIslands = placeOnMap({
  name: 'British Virgin Islands',
  code: 'VGB',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    size: by.population.size.of(39_732, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1408310682, '15_64': 0.7580917145, '65_plus': 0.1010772174 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(77.431, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(44.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34.9, 2026, {
      note: 'At the age of 44.7, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    beliefs: by.population.beliefs.of(
      { other: 0.086, christian: 0.816, hindu: 0.019, unaffiliated: 0.079 },
      2010,
      {
        at: 'The World Factbook, edition of January 2026, central-america-n-caribbean/vi, People and Society: Religions',
        note: "The Factbook lists: Protestant 70.2% (Methodist 17.6%, Church of God 10.4%, Anglican 9.5%, Seventh Day Adventist 9.0%, Pentecostal 8.2%, Baptist 7.4%, New Testament Church of God 6.9%, other Protestant 1.2%), Roman Catholic 8.9%, Jehovah's Witness 2.5%, Hindu 1.9%, other 6.2%, none 7.9%, unspecified 2.4% (2010 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: table.population.cameFrom.VGB,
    netMigration: by.population.netMigration.of(0.01445, 2024),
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
    assistance: estimatedBy(method.assistanceNone),
    assistanceReaches: estimatedBy(method.assistanceCoverage),
    haveARight: estimatedBy(method.benefitRightAfterJobLoss),
  },

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(0.593, 2022),
    disabilityReaches: by.leavingWork.disabilityReaches.of(0.255, 2022),
  },

  // The state

  state: {
    onUnemployment: estimatedBy(method.unemploymentSpending),
  },

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(54_970_000_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty VG',
    }),
  },

  // Trade, and what is owned abroad

  links: {
    holdsStateBondsOf: by.links.holdsStateBondsOf.usTicHolders.of({ USA: 81_430_000_000 }, 2025, {
      at: 'US Treasury TIC, table 3, column for_treas_pos, British Virgin Islands, 2025-12: 81430 million dollars',
      note: 'US Treasury securities held in British Virgin Islands, by households, companies, banks, funds and the central bank, end of 2025. Counted for all countries by where they are kept, not by who owns them. Much of it is held there for owners elsewhere (custody, funds, companies that pass money through), so the real owners may be in other countries.',
    }),
    ownsCompaniesIn: table.links.ownsCompaniesIn.VGB,
  },

  // What the country makes

  economy: {
    capitalPerGdp: by.economy.capitalPerGdp.of(3.4226, 2023),
    wearOfCapital: by.economy.wearOfCapital.of(0.0423, 2023),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.undataAccounts.of(
        {
          agri: 0.0032635,
          mining: 0.00045374,
          utilities: 0.011723,
          construction: 0.026415,
          info_comms: 0.041152,
          real_estate: 0.030456,
          admin_support: 0.042137,
          public_admin: 0.074501,
          education: 0.023273,
        },
        2025,
        {
          at: words(
            'UNdata, National Accounts Official Country Data, Table 2.4, series 1100, ISIC rev. 4 ',
            {
              agri: 'A',
              mining: 'B',
              utilities: 'D+E',
              construction: 'F',
              info_comms: 'J',
              real_estate: 'L',
              admin_support: 'N',
              public_admin: 'O',
              education: 'P',
            },
            ' over B.1*g, 2025',
          ),
        },
      ),
      estimatedBy(method.sectorAccounts),
    ),
  },

  companies: {
    pricePerProfit: by.companies.pricePerProfit.of(38.73, 2026, {
      note: 'Median of the trailing price-to-earnings ratios of 24 listed companies; a median of companies, not the price of the whole market over its profits',
    }),
    safeReturn: estimatedBy(method.safeReturn),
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
    online: by.households.online.of(0.777, 2017),
    electricity: by.households.electricity.of(1, 2024),
  },

  // Crime

  crime: {
    murders: by.crime.murders.of(8.166, 2006),
  },
});
