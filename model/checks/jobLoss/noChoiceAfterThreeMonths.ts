import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const noChoiceAfterThreeMonths: readonly Check[] = [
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
      level1: [0.281, 0, 2024, 0.281, 2024],
      level2: [0.249, 0, 2024, 0.249, 2024],
      level3: [0.2, 0, 2024, 0.2, 2024],
      level4: [0.15, 0, 2024, 0.15, 2024],
    },
    IND: {
      level1: [0.357, 0, 2024, 0.357, 2024],
      level2: [0.339, 0, 2024, 0.339, 2024],
      level3: [0.304, 0, 2024, 0.304, 2024],
      level4: [0.262, 0, 2024, 0.262, 2024],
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
      level1: [0.198, 0, 2021, 0.198, 2021],
      level2: [0.155, 0, 2021, 0.155, 2021],
      level3: [0.105, 0, 2021, 0.105, 2021],
      level4: [0.0643, 0, 2021, 0.0643, 2021],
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
      level1: [0.22, 0, 2023, 0.22, 2023],
      level2: [0.182, 0, 2023, 0.182, 2023],
      level3: [0.133, 0, 2023, 0.133, 2023],
      level4: [0.0888, 0, 2023, 0.0888, 2023],
    },
  }),
];
