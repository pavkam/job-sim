import { placeOnMap } from '../kit/country';
import { estimatedBy } from '../kit/estimate';
import * as method from '../methods';

export const britishIndianOceanTerritory = placeOnMap({
  name: 'British Indian Ocean Territory',
  code: 'IOT',

  // What the country makes

  companies: {
    safeReturn: estimatedBy(method.safeReturn),
    lendersAskForRisk: estimatedBy(method.lendersAskRisk),
  },
});
