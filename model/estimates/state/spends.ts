/** All spending of the state. */
import { estimated, noneKnown, ofGdp } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.ourFill,
  'Median of 11 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const spends = {
  CUB: list.of(0.311318, 2025, { at: 'Median of 17 countries: Americas, Upper-middle income' }),
  GUM: list.of(0.359357, 2025),
  NCL: list.of(0.359357, 2025),
  PSE: list.of(0.227451, 2025, { at: 'Median of 46 countries: Lower-middle income' }),
  PYF: list.of(0.359357, 2025),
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
