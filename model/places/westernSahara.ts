import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';
import * as note from '../notes';
import * as by from '../series';

export const westernSahara = placeOnMap({
  name: 'Western Sahara',
  code: 'ESH',
  region: 'Africa',
  incomeLevel: 'Lower-middle income',

  // Who lives there

  population: {
    middleAgeOfAdults: by.population.middleAgeOfAdults.of(41.4, 2026),
    yearsLeftAtMiddleAge: by.population.yearsLeftAtMiddleAge.of(34, 2026, {
      note: 'At the age of 41.4, if people of each age go on dying as often as now',
    }),
    cameFrom: by.population.cameFrom.of(
      { DZA: 0.0147, FRA: 0.0515, GIN: 0.1841, GNB: 0.1939, MLI: 0.0718, MRT: 0.1043, SEN: 0.3374 },
      2024,
    ),
  },

  // Work and pay

  work: {
    payWhereTheyCameFrom: estimatedBy(method.migrantsHome),
    workWhereTheyCameFrom: estimatedBy(method.migrantsHome),
  },

  // Trade, and what is owned abroad

  abroad: {
    agreements: by.abroad.agreements.wtoRta.of({ afcfta: 2019 }, 2026, {
      at: 'Export of all agreements, sheet 1, RTA ID 1086, columns Current signatories, Type and Entry into Force',
      note: note.inTradeAgreement8,
    }),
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
