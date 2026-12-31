import { check, type Check } from '../../kit/check';

export const rentContract: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The answer of the ministry to the OECD. The law itself was not read.',
  )
    .own()
    .of({
      'AUT BEL CAN CHE CHL COL CRI CZE FIN FRA GBR GRC IRL ISR ITA MLT NOR POL PRT USA': 'whole',
    }),
];
