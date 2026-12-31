import { check, type Check } from '../../kit/check';

export const homeLoansWithMovingRate: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second source read')
    .own()
    .of({ GBR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'At most 8.0%, if all of them moved. No other publisher has it',
  )
    .own()
    .of({ USA: 'whole' }),
];
