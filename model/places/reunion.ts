import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';

export const reunion = placeOnMap({
  name: 'Réunion',
  code: 'REU',
  region: 'Africa',
  incomeLevel: 'High income',

  // Households and homes

  households: {
    shortOfMoneyOweHomeLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOweOtherLoans: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyIncome: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneySpending: estimatedBy(method.shortOfMoneyLoans),
    shortOfMoneyOwns: estimatedBy(method.shortOfMoneyLoans),
  },
});
