import { check, type Check } from '../../kit/check';

export const fundInShares: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 1.')
    .own()
    .of({ NOR: 'whole' }),
];
