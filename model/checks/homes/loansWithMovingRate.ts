import { check, type Check } from '../../kit/check';

export const loansWithMovingRate: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The ECB is the only publisher that we found for all these countries',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
        'whole',
    }),
];
