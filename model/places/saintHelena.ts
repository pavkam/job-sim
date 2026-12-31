import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const saintHelena = placeOnMap({
  name: 'Saint Helena',
  code: 'SHN',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(57.1, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(23.5, 2026, {
      note: 'At the age of 57.1, if people of each age go on dying as often as now',
    }),
    beliefs: by.population.beliefs.of(
      { other: 0.125, christian: 0.784, unaffiliated: 0.09 },
      2021,
      {
        at: 'The World Factbook, edition of January 2026, africa/sh, People and Society: Religions',
        note: "The Factbook lists: Anglican 63.2%, unspecified 11.4%, no religion 9%, Jehovah's Witness 3.8%, Baptist 2.3%, Salvation Army 2%, Roman Catholic 2.2%, Seventh Day Adventist 1.9%, New Apostolic 1.6%, other Christian 1.4%, other 1.1% (2021 est.). We add up the groups it names into seven.",
      },
    ),
    cameFrom: by.population.cameFrom.of({ GBR: 0.6565, ZAF: 0.1748 }, 2024),
  },

  // Work and pay

  work: {
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 60_210 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SHN, sum of 65 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of(
        { ITA: 507_600, SRB: 489_700, USA: 118_000_000 },
        2025,
      ),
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
  },
});
