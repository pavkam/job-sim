import { check, type Check } from '../../kit/check';

export const land: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was found.',
  )
    .own()
    .of({
      'AUS AUT BEL BGR CAN CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISR ITA JPN KOR LTU LUX LVA MEX NLD POL PRT ROU SVK SVN SWE USA':
        'whole',
    }),
];
