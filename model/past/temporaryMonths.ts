/** Months that a job with an end date lasts, from its first day to its last: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatContractLength,
    'lfsa_etgadc, DE, {year}, 15 to 64 years, both sexes; 98% of them said how long',
    {
      note: 'Months that a job with an end date lasts, from its first day to its last',
      method: method.contractLength,
    },
  ).of({ DEU: { 2008: 11.1 } }),
  ...past(
    'measured',
    from.eurostatContractLength,
    'lfsa_etgadc, ES, {year}, 15 to 64 years, both sexes; 53% of them said how long',
    {
      note: 'Months that a job with an end date lasts, from its first day to its last',
      method: method.contractLength,
    },
  ).of({ ESP: { 2007: 4.04 } }),
  ...past(
    'measured',
    from.eurostatContractLength,
    'lfsa_etgadc, EL, {year}, 15 to 64 years, both sexes; 100% of them said how long',
    {
      note: 'Months that a job with an end date lasts, from its first day to its last',
      method: method.contractLength,
    },
  ).of({ GRC: { 2008: 6.41 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; no second source for this year',
  )
    .own()
    .of({ 'DEU GRC': '2008', ESP: '2007' }),
];
