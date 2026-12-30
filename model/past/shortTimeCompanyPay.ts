/** Part of that which the company pays, as a share of the pay for an hour: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.ecShortTime,
    '"60% of foregone net wages for employees without children"',
    { note: 'Paid by the state' },
  ).of({ DEU: { 2008: 0 } }),
  ...past('measured', from.ecShortTime, '"60-67% of reference net wage"', {
    note: 'Paid by the state',
  }).of({ DEU: { 2009: 0 } }),
  ...past(
    'measured',
    from.ecShortTime,
    '"Eligibility to UB in proportion to reduction in working time."',
    { note: 'Paid by the state' },
  ).of({ ESP: { 2008: 0 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Within what laws allow; no second source for this year',
  )
    .own()
    .of({ DEU: every(2), ESP: '2008' }),
];
