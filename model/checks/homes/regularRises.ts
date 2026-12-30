import { check, type Check } from '../../kit/check';

export const regularRises: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The answer of the ministry to the OECD. The law itself was not read.',
  ).of({
    'AUS AUT BEL BRA BGR CAN CHL COL CRI HRV CYP CZE DNK EST FIN FRA DEU GRC HUN ISL IRL ISR ITA JPN KOR LVA LTU LUX MLT MEX NLD NZL NOR PER POL PRT ROU SVK SVN ESP SWE CHE TUR GBR USA':
      'whole',
  }),
];
