/** Average yearly interest the state pays on its debt. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 8 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const interestPaid = {
  CUB: list.of(0.049097, 2025, { at: 'Median of 17 countries: Americas, Upper-middle income' }),
  GUM: list.of(0.00428775, 2025),
  HKG: list.of(0.00428775, 2025),
  KWT: list.of(0.03075, 2025, { at: 'Median of 5 countries: Arab States, High income' }),
  MAC: list.of(0.00428775, 2025),
  NCL: list.of(0.00428775, 2025),
  PSE: list.of(0.035209, 2025, { at: 'Median of 45 countries: Lower-middle income' }),
  PYF: list.of(0.00428775, 2025),
  SOM: list.of(0.0357905, 2025, { at: 'Median of 20 countries: Africa, Low income' }),
  TKM: list.of(0.043057, 2025, {
    at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
  }),
  TWN: list.of(0.00428775, 2025),
  VEN: list.of(0.035081, 2025, { at: 'Median of 4 countries: Americas, Lower-middle income' }),
  YEM: list.of(0.034541, 2025, { at: 'Median of 21 countries: Low income' }),
} satisfies ByCountry;
