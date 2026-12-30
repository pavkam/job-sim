/** Inequality of income after tax and transfers: 0 if all are equal, 100 if one person has it all. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Median of 4 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const inequality = {
  AFG: list.of(0.3736, 2025, { at: 'Median of 21 countries: Low income' }),
  ARG: list.of(0.4316, 2025, { at: 'Median of 14 countries: Americas, Upper-middle income' }),
  BHR: list.of(0.3236, 2025, { at: 'Median of 49 countries: High income' }),
  BHS: list.of(0.4176, 2025, { at: 'Median of 9 countries: Americas, High income' }),
  BRN: list.of(0.32635, 2025),
  CUB: list.of(0.4316, 2025, { at: 'Median of 14 countries: Americas, Upper-middle income' }),
  GUM: list.of(0.32635, 2025),
  HKG: list.of(0.32635, 2025),
  KHM: list.of(0.30815, 2025, {
    at: 'Median of 12 countries: Asia and the Pacific, Lower-middle income',
  }),
  KWT: list.of(0.3236, 2025, { at: 'Median of 49 countries: High income' }),
  LBY: list.of(0.3854, 2025, { at: 'Median of 7 countries: Africa, Upper-middle income' }),
  MAC: list.of(0.32635, 2025),
  NCL: list.of(0.32635, 2025),
  NZL: list.of(0.32635, 2025),
  OMN: list.of(0.3236, 2025, { at: 'Median of 49 countries: High income' }),
  PRI: list.of(0.4176, 2025, { at: 'Median of 9 countries: Americas, High income' }),
  PYF: list.of(0.32635, 2025),
  SAU: list.of(0.3236, 2025, { at: 'Median of 49 countries: High income' }),
  SGP: list.of(0.32635, 2025),
  SOM: list.of(0.3739, 2025, { at: 'Median of 19 countries: Africa, Low income' }),
  TWN: list.of(0.32635, 2025),
  VCT: list.of(0.4316, 2025, { at: 'Median of 14 countries: Americas, Upper-middle income' }),
} satisfies ByCountry;
