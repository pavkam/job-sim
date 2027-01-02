import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const noChoiceAfterMonth: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'No survey asks the same people both. The answers were not given in rich countries, so the step from the United States could not be tried here',
  )
    .own()
    .of({ 'BRA IND': every(4) }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Findex 2024 labour force responses, all four answers normalised. Half the one-month group enters at one month. The third month includes everyone reporting two months or less. US conditional adjustment.',
    from.wbFindex,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BRA: {
      level1: [0.196, 0, 2024, 0.196, 2024],
      level2: [0.147, 0, 2024, 0.147, 2024],
      level3: [0.0982, 0, 2024, 0.0982, 2024],
      level4: [0.0572, 0, 2024, 0.0572, 2024],
    },
    IND: {
      level1: [0.292, 0, 2024, 0.292, 2024],
      level2: [0.245, 0, 2024, 0.245, 2024],
      level3: [0.187, 0, 2024, 0.187, 2024],
      level4: [0.128, 0, 2024, 0.128, 2024],
    },
  }),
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
      level1: [0.149, 0, 2021, 0.149, 2021],
      level2: [0.103, 0, 2021, 0.103, 2021],
      level3: [0.0618, 0, 2021, 0.0618, 2021],
      level4: [0.0318, 0, 2021, 0.0318, 2021],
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
      level1: [0.177, 0, 2023, 0.177, 2023],
      level2: [0.131, 0, 2023, 0.131, 2023],
      level3: [0.0858, 0, 2023, 0.0858, 2023],
      level4: [0.0489, 0, 2023, 0.0489, 2023],
    },
  }),
];
