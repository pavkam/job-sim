import { check, type Check } from '../../kit/check';

export const loanToPrice: readonly Check[] = [
  check('second_source', 'no_second_source', 'proofs', '2026-12-30', 'No second source was found.')
    .own()
    .of({ 'FRA IRL ITA LVA PRT USA': 'whole' }),
  check('second_source', 'no_second_source', 'proofs', '2026-12-30', 'No second source was found.')
    .own()
    .with(['saw', 'sawYear'], { SVN: [0.67, 2024] }),
  check(
    'second_source',
    'no_second_source',
    'dev-2',
    '2027-01-02',
    'The bank’s own reviews give about 67% at the end of 2024, 65% in the spring of 2025 and 63% in the spring of 2026. They are one source. No other was found.',
  )
    .own()
    .of({ SVN: 'whole' }),
];
