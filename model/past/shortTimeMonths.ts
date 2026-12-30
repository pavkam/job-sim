/** Longest time that a company may cut hours in a slump while the state pays a part, by law: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.ecShortTime, '"6 months at most in non-recession periods"').of({
    DEU: { 2008: 6 },
  }),
  ...past('measured', from.ecShortTime, '"18 months (until December 210)"', {
    note: 'Made longer in the crisis',
  }).of({ DEU: { 2009: 18 } }),
  ...past('measured', from.ecShortTime, '"Maximum 2 years"').of({ ESP: { 2008: 24 } }),
  ...past(
    'measured',
    from.ecShortTime,
    '"schemes exist, nor have been temporarily introduced in response to the crisis, in Cyprus, Estonia, Greece, Malta and Sweden"',
    {
      note: 'The law of 2026 lets a company pay half for three months. Whether it did so then, this source doesn’t say',
    },
  ).of({ GRC: { 2009: 0 } }),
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
    .of({ DEU: every(2), ESP: '2008', GRC: '2009' }),
];
