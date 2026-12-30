import { check, type Check } from '../../kit/check';

export const sold: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'proofs',
    '2026-12-30',
    'No second source was found.',
  ).of({
    'BEL BGR DNK IRL FRA HRV LTU HUN NLD AUT PRT SVN FIN NOR AUS CAN CZE DEU ESP EST GBR GRC ISR ITA JPN KOR LUX LVA MEX POL ROU SVK SWE USA':
      'whole',
  }),
];
