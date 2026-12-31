import { check, type Check } from '../../kit/check';

export const loanYears: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'proofs',
    '2026-12-30',
    'No second source was found.',
  ).of({
    'AUS AUT BEL BGR CAN CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISR ITA JPN KOR LTU LUX LVA MEX NLD POL PRT ROU SVK SVN SWE USA':
      'whole',
  }),
];
