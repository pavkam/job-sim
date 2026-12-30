import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';

export const heardIAndMcDonaldIslands = placeOnMap({
  name: 'Heard I. and McDonald Islands',
  code: 'HMD',

  // What the country makes

  companies: {
    newCapitalTax: estimatedBy(method.newCapitalTaxFill),
  },

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
  },
});
