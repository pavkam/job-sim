import { check, type Check } from '../../kit/check';

export const shortTimeContributions: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({
      'AUT BEL BRA CAN DEU DNK ESP FIN FRA GRC IND IRL ISL ITA JPN KOR LIE LUX NOR PRT SWE TUR USA':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Taken over from a neighbour, so no second source',
  )
    .own()
    .of({ CHE: 'whole' }),
];
