import { check, type Check } from '../../kit/check';

export const tiedToTheirJob: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. Nobody publishes this share. Some permits belong to people who have left or do not work',
  )
    .own()
    .of({
      'AUT BEL CHE CYP CZE DEU DNK ESP EST FIN FRA IRL ISL ITA LUX LVA MLT NLD NOR SVN SWE':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. Nobody publishes this share. Some permits belong to people who have left or do not work; before the limit it was {a}',
  )
    .own()
    .with(['a'], {
      BGR: [9.7],
      GRC: [1.3],
      HRV: ['8.0'],
      HUN: [2.1],
      LTU: [2.2],
      POL: [1.2],
      PRT: [1.3],
      ROU: [6.3],
      SVK: [6.6],
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Taken from the rule, not counted. The real share is a little lower',
  )
    .own()
    .of({ 'BHR KWT OMN QAT SAU SGP': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. The office counts families together with the workers',
  )
    .own()
    .of({ USA: 'whole' }),
];
