import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const stateOrItsInsurancePays: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'All payers of each of the five branches add up to its total in the table',
  )
    .own()
    .of({ USA: 'health' }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same accounts, one edition before, printed by the commission that advises Congress. Not an independent source. It is lower because it mixes the smaller state programmes with private money, and we leave that mix out',
    from.macpacSpending,
  )
    .own()
    .with(['value', 'off', 'year'], { USA: { social_care: [0.632, 12, 2024] } }),
];
