import { check, type Check } from '../../kit/check';

export const shortTimeReaches: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({ USA: 'whole' }),
];
