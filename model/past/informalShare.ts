/** Share of workers in informal work: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.ilostatSdgInformal,
    'SDG_0831_SEX_ECO_RT_A; ECO_AGGREGATE_TOTAL; survey BX:{a}',
    {
      note: 'Informal jobs as a share of all jobs. The survey changes within the span (BX:356 then BX:6355), so the jump between them is a break, not a change.',
    },
  ).with(['a'], {
    BRA: {
      2013: [0.40405, 356],
      2014: [0.40724, 356],
      2015: [0.40436, 356],
      2016: [0.36911, 6355],
      2017: [0.38194, 6355],
      2018: [0.38691, 6355],
    },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 1')
    .own()
    .of({ BRA: every(6) }),
];
