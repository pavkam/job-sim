import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimeCompanyPays: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({
      'DEU AUT BEL LIE CHE DNK FIN FRA GRC ISL IRL ITA LUX NOR ESP SWE TUR BRA JPN USA CAN IND KOR':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Wage compensation covered 30% by the employer and 70% by the Social Security Budget."',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { PRT: [0.2, 0] }),
];
