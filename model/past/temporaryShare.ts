/** Share of all employees whose job has an end date: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatTemporary,
    'lfsa_etpgan, DE, {year}, 15 to 64 years, both sexes, all citizens, percent of employees',
    { note: 'Share of all employees whose job has an end date' },
  ).of({ DEU: { 2008: 0.148 } }),
  ...past(
    'measured',
    from.eurostatTemporary,
    'lfsa_etpgan, ES, {year}, 15 to 64 years, both sexes, all citizens, percent of employees',
    { note: 'Share of all employees whose job has an end date' },
  ).of({ ESP: { 2007: 0.316 } }),
  ...past(
    'measured',
    from.eurostatTemporary,
    'lfsa_etpgan, EL, {year}, 15 to 64 years, both sexes, all citizens, percent of employees',
    { note: 'Share of all employees whose job has an end date' },
  ).of({ GRC: { 2008: 0.116 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between none and all; no second source for this year',
  )
    .own()
    .of({ 'DEU GRC': '2008', ESP: '2007' }),
];
