import { check, type Check } from '../../kit/check';

export const owesAtRateOfTheDay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. The same table in reais gives 66.0 of 11,300 billion for one point, so 58.4%',
  )
    .own()
    .of({ BRA: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source that leaves out bonds tied to prices',
  )
    .own()
    .of({ POL: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. Fixed, floating and tied to prices add up to 100%, and it was 29.6% at the end of 2025',
  )
    .own()
    .of({ TUR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no second source. Notes, bonds, bills and the rest add up to the total in the same table',
  )
    .own()
    .of({ USA: 'whole' }),
];
