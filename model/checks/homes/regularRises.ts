import { check, type Check } from '../../kit/check';

export const regularRises: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The answer of the ministry to the OECD. The law itself was not read.',
  )
    .own()
    .of({
      'AUS AUT BEL BGR BRA CAN CHE CHL COL CRI CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX MLT NLD NOR NZL PER POL PRT ROU SVK SVN SWE TUR USA':
        'whole',
    }),
];
