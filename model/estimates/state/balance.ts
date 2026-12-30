/** What the state takes in minus what it spends. */
import { noneKnown } from '../../kit/number';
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

export const balance = {
  CUB: list.of(-0.0279014, 2025, { at: 'Median of 17 countries: Americas, Upper-middle income' }),
  GUM: list.of(-0.00709152, 2025),
  NCL: list.of(-0.00709152, 2025),
  PSE: list.of(-0.0268493, 2025, { at: 'Median of 46 countries: Lower-middle income' }),
  PYF: list.of(-0.00709152, 2025),
} satisfies ByCountry;
