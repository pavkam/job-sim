import { check, type Check } from '../../kit/check';

export const familiesMake: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. No other publisher divides the output in this way',
  )
    .own()
    .of({
      'AUT BEL BGR BRA CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ISL ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SRB SVK SVN SWE USA':
        'whole',
    }),
];
