import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const noChoiceAfterHalfAYear: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The same step guesses the 6 months of 30 countries from their 3 months. Half are off by less than 2.1 points, the worst by 8.9',
  )
    .own()
    .of({ DEU: every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD DEU 2021 and USA 2022. Matched PL_25 through three months and PL_50 thereafter. Applied the normal score difference conditional on the sole earner.',
    from.oecdWealth,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    DEU: {
      level1: [0.242, 0, 2021, 0.242, 2021],
      level2: [0.203, 0, 2021, 0.203, 2021],
      level3: [0.153, 0, 2021, 0.153, 2021],
      level4: [0.106, 0, 2021, 0.106, 2021],
    },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Nobody else publishes this. The money at the bank in the same files comes to $10,500 for the middle home that has any, and to $10,080 in the table of the Census Bureau for 2023',
  )
    .own()
    .of({ USA: every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'SIPP 2023 and 2024. Sole earners below the stated months of household need in bank balances over all eligible workers in this job group.',
    from.censusSipp2024,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      level1: [0.251, 0, 2023, 0.251, 2023],
      level2: [0.219, 0, 2023, 0.219, 2023],
      level3: [0.174, 0, 2023, 0.174, 2023],
      level4: [0.129, 0, 2023, 0.129, 2023],
    },
  }),
];
