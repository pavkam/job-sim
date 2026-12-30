/** Months of pay that the law gives a worker in a layoff. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbEmployingWorkers = guesses(
  'months',
  from.wbEmployingWorkers,
  'Highest of 45 countries: Lower-middle income',
  {
    error: noneKnown,
    note: 'Months of pay that the law gives a worker in a layoff. The law there allowed no layoff for lack of work, so there is no figure',
    method: method.highestOfSimilar,
  },
);
const listWbEmployingWorkersFillMedian = guesses(
  'months',
  from.wbEmployingWorkers,
  'Median of 9 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.severanceMonths, method: method.fillMedian },
);

export const severance = {
  BOL: listWbEmployingWorkers.of({ y1: 3, y5: 10, y10: 20 }, 2019),
  CUB: listWbEmployingWorkersFillMedian.of({ y1: 0.659, y5: 2.473, y10: 6.923 }, 2019, {
    at: 'Median of 17 countries: Americas, Upper-middle income',
  }),
  GUM: listWbEmployingWorkersFillMedian.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  MAC: listWbEmployingWorkersFillMedian.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  NCL: listWbEmployingWorkersFillMedian.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  OMN: listWbEmployingWorkers.of({ y1: 0.692, y5: 3.462, y10: 7.5 }, 2019, {
    at: 'Highest of 5 countries: Arab States, High income',
  }),
  PYF: listWbEmployingWorkersFillMedian.of({ y1: 0, y5: 0, y10: 0 }, 2019),
  TKM: listWbEmployingWorkersFillMedian.of({ y1: 1, y5: 1.683, y10: 3 }, 2019, {
    at: 'Median of 14 countries: Europe and Central Asia, Upper-middle income',
  }),
  TON: listWbEmployingWorkers.of({ y1: 4, y5: 14, y10: 22.5 }, 2019, {
    at: 'Highest of 14 countries: Asia and the Pacific, Upper-middle income',
  }),
  VEN: listWbEmployingWorkers.of({ y1: 3, y5: 10, y10: 20 }, 2019),
} satisfies ByCountry;
