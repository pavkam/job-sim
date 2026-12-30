import { check, every, type Check } from '../../kit/check';

export const ruleYears: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The words of the source were compared with the number. No second source was read',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
        every(2),
    }),
];
