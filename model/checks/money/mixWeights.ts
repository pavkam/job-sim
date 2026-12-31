import { check, every, type Check } from '../../kit/check';

export const mixWeights: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'The weights add up to the whole. No second source read yet',
  )
    .own()
    .of({ 'BWA MAR': every(2) }),
];
