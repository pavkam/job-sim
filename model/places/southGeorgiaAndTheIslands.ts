import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import { joined } from '../kit/number';
import * as method from '../methods';
import * as by from '../series';

export const southGeorgiaAndTheIslands = placeOnMap({
  name: 'South Georgia and the Islands',
  code: 'SGS',

  // Trade, and what is owned abroad

  links: {
    ownsCompaniesIn: joined(
      by.links.ownsCompaniesIn.imfDip.of({ other: 10_000 }, 2025, {
        at: 'IMF DIP, reported by partners, INWD_D_NETLA_FALL_ALL, counterpart SGS, sum of 65 small pairs',
      }),
      by.links.ownsCompaniesIn.imfDipMeasured.of({ FRA: 19_610_000, THA: 24_470_000 }, 2025),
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
