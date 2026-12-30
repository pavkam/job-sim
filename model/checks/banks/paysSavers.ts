import { check, type Check } from '../../kit/check';

export const paysSavers: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Between nothing and the rate of the central bank, 2.50%, it has to lie. No second publisher has it for all accounts together',
  ).of({
    'AUT BEL CYP DEU EST ESP FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVN SVK': 'whole',
  }),
];
