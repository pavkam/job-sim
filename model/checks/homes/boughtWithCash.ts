import { check, type Check } from '../../kit/check';

export const boughtWithCash: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'proofs',
    '2026-12-30',
    'No second source was found.',
  ).of({ JPN: 'whole' }),
];
