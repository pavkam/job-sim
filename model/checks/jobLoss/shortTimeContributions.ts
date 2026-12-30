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
      'DEU AUT BEL LIE DNK FIN FRA GRC ISL IRL ITA LUX NOR PRT ESP SWE TUR BRA JPN USA CAN IND KOR':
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
