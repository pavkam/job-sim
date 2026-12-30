import { check, every, type Check } from '../../kit/check';

export const paysCustomsTo: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'No other table of American customs by country that we may pass on has been found.',
  )
    .own()
    .of({ USA: every(168) }),
];
