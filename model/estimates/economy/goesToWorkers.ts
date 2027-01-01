/** Part of GDP that goes to workers, the self-employed included. */
import { asEstimated, middle } from '../../kit/estimate';
import { estimated } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const goesToWorkers = {
  TWN: asEstimated(
    middle('labour_share', 'of GDP', [''], (value, where) =>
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
  ),
} satisfies ByCountry;
