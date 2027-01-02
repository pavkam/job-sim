import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimeReaches: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 1. Read in one place, so no second source',
  )
    .own()
    .of({ USA: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '27 of 50 states and the capital, each counted as one. It isn’t the share of workers, and the count is of 2020',
    from.fedShortTime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: [0.5294117647058824, 0.0022222716060449343, 2026, 0.5294, 2026],
  }),
];
