/** What a worker on shorter hours gets for an hour without work, as a share of its pay: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.ecShortTime,
    '"60% of foregone net wages for employees without children"',
  ).of({ DEU: { 2008: 0.6 } }),
  ...past('measured', from.ecShortTime, '"60-67% of reference net wage"').of({
    DEU: { 2009: 0.6 },
  }),
  ...past(
    'estimated',
    from.ecShortTime,
    '"Eligibility to UB in proportion to reduction in working time."',
    { note: 'As the unemployment benefit of today', method: method.shortTime },
  ).of({ ESP: { 2008: 0.52 } }),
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
