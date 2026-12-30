import { check, type Check } from '../../kit/check';

export const fullTimePay: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay): it counts part-time work and the state',
  )
    .own()
    .of({
      'AUS AUT BEL CAN CHE CHL COL CRI CZE DEU DNK ESP EST FIN FRA GBR GRC HUN IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX NLD NOR NZL POL PRT SVK SVN SWE TUR USA':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Average pay of all employees is another number (average_pay)',
  )
    .own()
    .of({ ROU: 'whole' }),
];
