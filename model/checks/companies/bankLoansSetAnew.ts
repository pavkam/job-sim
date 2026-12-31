import { check, type Check } from '../../kit/check';

export const bankLoansSetAnew: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be less than what is due within a year, 46.5%, and not more than four times what is due within 90 days, 99.9%. No other publisher has it',
  )
    .own()
    .of({ BRA: 'whole' }),
  check('range', 'no_second_source', 'researcher-1', '2026-12-31', 'Only this table has it')
    .own()
    .of({ SWE: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'If all were repaid at once at their end it would be 69.8%, and at most 100.0%. No other publisher has it',
  )
    .own()
    .of({ TUR: 'whole' }),
];
