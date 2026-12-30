/** Public spending on health. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.ourFill,
  'Median of 8 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const onHealth = {
  GUM: list.of(0.0713279, 2025),
  HKG: list.of(0.0713279, 2025),
  MAC: list.of(0.0713279, 2025),
  NCL: list.of(0.0713279, 2025),
  PRI: list.of(0.0395382, 2025, { at: 'Median of 12 countries: Americas, High income' }),
  PYF: list.of(0.0713279, 2025),
  TWN: list.of(0.0713279, 2025),
} satisfies ByCountry;
