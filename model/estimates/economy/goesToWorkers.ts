/** Part of GDP that goes to workers, the self-employed included. */
import { estimated, ofGdp } from '../../kit/number';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const goesToWorkers = {
  TWN: estimated(
    ofGdp(0.52942),
    method.fillMedian,
    from.ourFill.at(
      'Median of 11 countries: Asia and the Pacific, High income',
      2025,
      note.labourShare2,
    ),
  ),
} satisfies ByCountry;
