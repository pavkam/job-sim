import { check, type Check } from '../../kit/check';

export const otherFreeLoansSetAnew: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be less than what is due within a year, 43.0%, and not more than four times what is due within 90 days, 65.2%. No other publisher has it',
  )
    .own()
    .of({ BRA: 'whole' }),
];
