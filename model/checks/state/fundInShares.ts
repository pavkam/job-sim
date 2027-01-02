import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const fundInShares: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 1.')
    .own()
    .of({ NOR: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the amounts again and worked it out. Shares over the whole fund at the end of 2025',
    from.nbimFund,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NOR: [0.7128159353565724, 0.0022355999680812033, 2025, 0.7128, 2025],
  }),
];
