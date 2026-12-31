import { placeOnMap } from '../kit/country';
import { estimatedBy, withRest } from '../kit/estimate';
import { joined, words } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';
import * as table from '../tables';

export const demRepKorea = placeOnMap({
  name: 'Dem. Rep. Korea',
  code: 'PRK',
  region: 'Asia and the Pacific',
  incomeLevel: 'Low income',

  // Who lives there

  population: {
    size: by.population.size.of(26_571_036, 2025),
    ages: by.population.ages.of(
      { '0_14': 0.1892826989, '15_64': 0.683616501, '65_plus': 0.1271008002 },
      2025,
    ),
    yearsOfLife: by.population.yearsOfLife.of(73.743, 2024),
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(46.3, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.7, 2026, {
      note: 'At the age of 46.3, if people of each age go on dying as often as now',
    }),
    deathsOfWorkingAge: estimatedBy(method.workingAgeDeathsFromAdultMortality),
    suicides: by.population.suicides.of(9.31, 2021),
    cameFrom: table.population.cameFrom.PRK,
    netMigration: by.population.netMigration.of(-0.0001, 2024),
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

  // Money and banks

  banks: {
    countryOwesBanksAbroad: by.banks.countryOwesBanksAbroad.of(14_410_000, 2025, {
      at: 'WS_LBS_D_PUB, 2025-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty KP',
    }),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ gstp: 1989 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 146, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement107,
    }),
  },

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 2350 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart PRK, sum of 58 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        {
          BGR: 94_000,
          CHN: -2758000,
          CYP: 1_092_000,
          ESP: -1175000,
          FRA: 1_309_000,
          GBR: 20_180_000,
          IND: 147_300,
          KHM: 21_630_000,
          KOR: 1_963_000,
          MNE: 667_300,
        },
        2025,
        {
          note: words('PRK does not report, so this is what ', {
            BGR: 'BGR reports.',
            CHN: 'CHN reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            CYP: 'CYP reports. Many companies there only pass the money on to other countries.',
            ESP: 'ESP reports. Below zero: the companies there lent more to their owners than the stake is worth.',
            FRA: 'FRA reports.',
            GBR: 'GBR reports.',
            IND: 'IND reports.',
            KHM: 'KHM reports.',
            KOR: 'KOR reports.',
            MNE: 'MNE reports.',
          }),
        },
      ),
    ),
  },

  // What the country makes

  economy: {
    goesToWorkers: by.economy.goesToWorkers.of(0.38554, 2025),
  },

  industries: {
    valueAdded: withRest(
      by.industries.valueAdded.unAmaBranches.of({ agri: 0.20919, construction: 0.11621 }, 2024),
      estimatedBy(method.sectorUn),
    ),
  },

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    ownersAskForRisk: by.companies.ownersAskForRisk.of(0.198, 2026, {
      at: 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, column Equity Risk Premium, row Korea, D.P.R.',
    }),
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
    electricity: by.households.electricity.of(0.614, 2024),
  },
});
