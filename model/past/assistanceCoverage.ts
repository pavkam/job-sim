/** Share of people without work and without unemployment benefits who get basic income support: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'estimated',
    from.iloSdg131,
    "today's estimate used for {year} (ILO reach is not published that far back)",
    { note: 'Coverage of today, rules of {year}', method: method.assistanceCoverage },
  ).of({ ESP: { 2007: 0.2567 }, USA: { 2007: 0.5782 } }),
  ...past('estimated', from.iloSdg131, 'no scheme in {year}', {
    note: 'No scheme, so nobody gets it',
    method: method.assistanceCoverage,
  }).of({ GRC: { 2008: 0 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  ).of({ 'ESP USA': '2007', GRC: '2008' }),
];
