/** All spending of the state. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated, ofGdp } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const americasUpperMiddleIncome = asEstimated(
  middle('government_spending', 'of GDP', [''], (value, where) =>
    estimated(value, method.fillMedian, from.ourFill.at(where, 2025, note.governmentSpending)),
  ),
);

export const spends = {
  CUB: americasUpperMiddleIncome,
  GUM: americasUpperMiddleIncome,
  NCL: americasUpperMiddleIncome,
  PSE: americasUpperMiddleIncome,
  PYF: americasUpperMiddleIncome,
  TWN: estimated(
    ofGdp(0.214755),
    method.taiwanSpending,
    from.imfOutlook.at(
      'WEO GGX_NGDP (15.83% of GDP) plus social contributions (Ministry of Finance table i0804, class 2000), 2024',
      2024,
      'The IMF’s figure leaves out the social insurances. We take it that they pay out what they collect',
    ),
  ),
} satisfies ByCountry;
