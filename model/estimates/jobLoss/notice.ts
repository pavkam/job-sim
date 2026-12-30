/** Months between being told and the end of the job in a layoff, as the law asks. */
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
    note: 'Months between being told and the end of the job, as the law asks. The law there allowed no layoff for lack of work, so there is no figure',
    method: method.highestOfSimilar,
  },
);
const listWbEmployingWorkersFillMedian = guesses(
  'months',
  from.wbEmployingWorkers,
  'Median of 9 countries: Asia and the Pacific, High income',
  { error: noneKnown, note: note.noticeMonths, method: method.fillMedian },
);

export const notice = {
  BOL: listWbEmployingWorkers.of({ y1: 3, y5: 3, y10: 4 }, 2019),
  CUB: listWbEmployingWorkersFillMedian.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019, {
    at: 'Median of 17 countries: Americas, Upper-middle income',
  }),
  GUM: listWbEmployingWorkersFillMedian.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019),
  MAC: listWbEmployingWorkersFillMedian.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019),
  NCL: listWbEmployingWorkersFillMedian.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019),
  OMN: listWbEmployingWorkers.of({ y1: 3, y5: 3, y10: 3 }, 2019, {
    at: 'Highest of 5 countries: Arab States, High income',
  }),
  PYF: listWbEmployingWorkersFillMedian.of({ y1: 0.462, y5: 0.923, y10: 0.923 }, 2019),
  TKM: listWbEmployingWorkersFillMedian.of({ y1: 1, y5: 1.192, y10: 1.423 }, 2019, {
    at: 'Median of 14 countries: Europe and Central Asia, Upper-middle income',
  }),
  TON: listWbEmployingWorkers.of({ y1: 1, y5: 2, y10: 2 }, 2019, {
    at: 'Highest of 14 countries: Asia and the Pacific, Upper-middle income',
  }),
  VEN: listWbEmployingWorkers.of({ y1: 3, y5: 3, y10: 4 }, 2019),
} satisfies ByCountry;
