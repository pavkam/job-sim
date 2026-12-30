/** Share of the unemployed who receive unemployment benefits. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 11 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const benefitReaches = {
  CRI: list.of(0.017, 2025, { at: 'Median of 20 countries: Americas, High income' }),
  GUM: list.of(0.096, 2025),
  ISL: list.of(0.5598, 2025, {
    at: 'Median of 35 countries: Europe and Central Asia, High income',
  }),
  MAR: list.of(0, 2025, { at: 'Median of 23 countries: Africa, Lower-middle income' }),
  PYF: list.of(0.096, 2025),
  TKM: list.of(0.053, 2025, {
    at: 'Median of 13 countries: Europe and Central Asia, Upper-middle income',
  }),
  TWN: list.of(0.096, 2025),
} satisfies ByCountry;
