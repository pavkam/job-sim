import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined } from '../kit/number';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';

export const saintPierreAndMiquelon = placeOnMap({
  name: 'Saint Pierre and Miquelon',
  code: 'SPM',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(53.8, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(26.2, 2026, {
      note: 'At the age of 53.8, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of({ other: 0.01, christian: 0.99 }, 2026, {
      at: 'The World Factbook, edition of January 2026, north-america/sb, People and Society: Religions',
      note: 'The Factbook lists: Roman Catholic 99%, other 1%. We add up the groups it names into seven. The Factbook gives no year for these shares; 2026 is the year of its last edition.',
    }),
    cameFrom: by.population.cameFrom.of({ CAN: 0.1746, FRA: 0.7004, USA: 0.0675 }, 2024),
  },

  // Work and pay

  work: {
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    pensionReaches: by.leavingWork.pensionReaches.of(1, 2021),
    disabilityReaches: by.leavingWork.disabilityReaches.of(1, 2021),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ eu_oct: 1971 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 148, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement83,
    }),
  },

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 0 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SPM, sum of 59 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ GEO: 258_800 }, 2025, {
        at: 'IMF DIP, GEO, reported, INWD_D_NETLA_FALL_ALL, counterpart SPM, 2025',
        note: 'SPM does not report, so this is what GEO reports.',
      }),
    ),
  },

  // What the country makes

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
  },

  homes: {
    tenure: by.homes.tenure.undataCensusHomes.of({ rent_market: 0.193 }, 2021),
  },
});
