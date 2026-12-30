import { check, type Check } from '../../kit/check';

export const rentContract: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The answer of the ministry to the OECD. The law itself was not read.',
  ).of({
    'AUT BEL CAN CHL COL CRI CZE FIN FRA GRC IRL ISR ITA MLT NOR POL PRT CHE GBR USA': 'whole',
  }),
];
