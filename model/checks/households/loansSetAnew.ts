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
  ).with(['value', 'off'], {
    AUT: [0.0132, 1982.6],
    BEL: [0.0474, 272.7],
    DEU: [0.0569, 206.8],
    ESP: [0.0499, 654.7],
    FRA: [0.0146, 1057.8],
    GRC: [0.048, 694.3],
    ITA: [0.0929, 194.2],
    NLD: [0.0629, 216.7],
    SVN: [0.0166, 2065.3],
  }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower. So large a part isn’t explained by that alone',
    from.ecbBsiResets,
  ).with(['value', 'off'], { CYP: [0.167, 335.7], PRT: [0.233, 122.6] }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower. Here it is higher, so the true part is at least that',
    from.ecbBsiResets,
  ).with(['value', 'off'], { IRL: [0.252, -2] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'It can’t be less than what is due within a year, 31.1%, and not more than four times what is due within 90 days, 40.8%. No other publisher has it',
  ).of({ BRA: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'If all were repaid at once at their end it would be 69.8%, and at most 100.0%. No other publisher has it',
  ).of({ TUR: 'whole' }),
];
