import { check, type Check } from '../../kit/check';

export const bankLoansSetAnew: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be less than what is due within a year, 49.1%, and not more than four times what is due within 90 days, 100.0%. No other publisher has it',
  ).of({ BRA: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be more than the part of these loans that is in lira, 32.9%. No other publisher has it',
  ).of({ TUR: 'whole' }),
];
