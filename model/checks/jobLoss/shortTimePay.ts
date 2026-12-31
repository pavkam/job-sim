import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimePay: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({
      'AUT BEL BRA CAN CHE DNK ESP FIN GRC IND IRL ISL ITA JPN KOR LIE NOR SWE TUR USA': 'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "60% of foregone net wages for employees without children"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DEU: [0.6, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "employer pays up to 60% of hourly gross wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { FRA: [0.6, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "at 80% of regular gross hourly wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { LUX: [0.8, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Wage compensation of 2/3 of normal wage"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { PRT: [0.6666666666666666, 0] }),
];
