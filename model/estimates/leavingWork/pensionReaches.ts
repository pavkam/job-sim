/** Share of people above the pension age who get an old-age pension. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const asiaAndThePacificHighIncome = estimated(
  share(1),
  method.fillMedian,
  from.ourFill.at(
    'Median of 13 countries: Asia and the Pacific, High income',
    2025,
    'Estimated, not measured; donors have values from different years, reference year 2025',
  ),
);

export const pensionReaches = {
  GUM: asiaAndThePacificHighIncome,
  PYF: asiaAndThePacificHighIncome,
} satisfies ByCountry;
