import { check, every, type Check } from '../../kit/check';

export const spendingMayGrow: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the source were compared with the number. No second source was read',
  )
    .own()
    .of({ BRA: every(3) }),
];
