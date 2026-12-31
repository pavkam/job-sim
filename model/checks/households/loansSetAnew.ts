import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const loansSetAnew: readonly Check[] = [
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower',
    from.ecbBsiResets,
  )
    .own()
    .with(['value', 'off'], {
      AUT: [0.0132, 1833.1],
      BEL: [0.0474, 199.1],
      DEU: [0.0569, 173.5],
      ESP: [0.0499, 556.2],
      FRA: [0.0146, 965.3],
      GRC: [0.048, 641.1],
      ITA: [0.0929, 163.8],
      NLD: [0.0629, 137.3],
      PRT: [0.233, 82.1],
      SVN: [0.0166, 1597.8],
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be less than what is due within a year, 31.0%, and not more than four times what is due within 90 days, 40.9%. No other publisher has it',
  )
    .own()
    .of({ BRA: 'whole' }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower. So large a part isn’t explained by that alone',
    from.ecbBsiResets,
  )
    .own()
    .with(['value', 'off'], { CYP: [0.167, 305.9] }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower. Here it is higher, so the true part is at least that',
    from.ecbBsiResets,
  )
    .own()
    .with(['value', 'off'], { IRL: [0.252, -21.7] }),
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
