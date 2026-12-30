import { check, every, type Check } from '../../kit/check';

export const ownBusinessStartMoney: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'No other count by kind of business was found that may be used',
  )
    .own()
    .of({ USA: every(25) }),
];
