/** Debt of the state. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'of GDP',
  from.ourFill,
  'Median of 10 countries: Asia and the Pacific, High income',
  {
    error: noneKnown,
    note: 'Estimated, not measured; donors have values from different years, reference year {year}',
    method: method.fillMedian,
  },
);

export const debt = {
  CUB: list.of(0.669262, 2025, { at: 'Median of 17 countries: Americas, Upper-middle income' }),
  GUM: list.of(0.521627, 2025),
  MAC: list.of(0.521627, 2025),
  NCL: list.of(0.521627, 2025),
  PSE: list.of(0.493511, 2025, { at: 'Median of 45 countries: Lower-middle income' }),
  PYF: list.of(0.521627, 2025),
  SOM: list.of(0.531907, 2025, { at: 'Median of 20 countries: Africa, Low income' }),
  VEN: list.of(0.374847, 2025, { at: 'Median of 4 countries: Americas, Lower-middle income' }),
  YEM: list.of(0.531716, 2025, { at: 'Median of 21 countries: Low income' }),
} satisfies ByCountry;
