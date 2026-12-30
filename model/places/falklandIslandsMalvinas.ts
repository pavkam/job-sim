import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const falklandIslandsMalvinas = placeOnMap({
  name: 'Falkland Islands / Malvinas',
  code: 'FLK',
  region: 'Americas',
  incomeLevel: 'High income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(49.7, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(31.9, 2026, {
      note: 'At the age of 49.7, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { christian: 0.571, unaffiliated: 0.354, other: 0.076 },
      2016,
      {
        at: 'The World Factbook, edition of January 2026, south-america/fk, People and Society: Religions',
        note: 'The Factbook lists: Christian 57.1%, other 1.6%, none 35.4%, unspecified 6% (2016 est.). We add up the groups it names into seven.',
      },
    ),
    cameFrom: by.population.cameFrom.of(
      { GBR: 0.5568, SHN: 0.2053, CHL: 0.1252, AUS: 0.0261, ARG: 0.0159, NZL: 0.0159, USA: 0.0116 },
      2024,
    ),
  },

  // Work and pay

  work: {
    ageWithoutCitizenship: estimatedBy(method.noncitizenAge),
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Who loses a job, and who leaves work

  leavingWork: {
    retireEarly: estimatedBy(method.earlyExitAgeMix),
    retireEarlyYears: estimatedBy(method.earlyExitYears),
    leaveIll: estimatedBy(method.earlyExitAgeMix),
    leaveIllYears: estimatedBy(method.earlyExitYears),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ ESP: 28_200_000, EST: 1_009_000, USA: 6_000_000 }, 2025),
      by.links.ownsCompaniesIn.imfDip.of({ GBR: 1_255_000 }, 2024, {
        at: 'IMF DIP, GBR, reported, INWD_D_NETLA_FALL_ALL, counterpart FLK, 2024',
        note: 'FLK does not report, so this is what GBR reports.',
      }),
      by.links.ownsCompaniesIn.imfDipCompaniesOther.of({ other: 27_270 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart FLK, sum of 63 small pairs',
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
  },
});
