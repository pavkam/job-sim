import { check, type Check } from '../../kit/check';

export const homeLoansSetAnew: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'People took new loans in place of old ones when rates fell, so in a year of rising rates it is lower',
  )
    .own()
    .of({ USA: 'whole' }),
];
