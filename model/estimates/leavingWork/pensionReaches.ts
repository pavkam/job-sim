/** Share of people above the pension age who get an old-age pension. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const asiaAndThePacificHighIncome = asEstimated(
  middle('pension_coverage', 'share', [''], (value, where) =>
    estimated(
      value,
      method.fillMedian,
      from.ourFill.at(
        where,
        2025,
        'Estimated, not measured; donors have values from different years, reference year 2025',
      ),
    ),
  ),
);

export const pensionReaches = {
  GUM: asiaAndThePacificHighIncome,
  PYF: asiaAndThePacificHighIncome,
} satisfies ByCountry;
