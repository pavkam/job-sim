import { check, type Check } from '../../kit/check';

export const familiesMake: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Between 0 and 1. No other publisher divides the output in this way',
  ).of({
    'BEL BGR CZE DNK DEU EST IRL GRC ESP FRA HRV ITA CYP LVA LTU LUX HUN MLT NLD AUT POL PRT ROU SVN SVK FIN SWE ISL NOR SRB BRA USA':
      'whole',
  }),
];
