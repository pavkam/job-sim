import { check, every, type Check } from '../../kit/check';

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
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'The same step guesses the 6 months of 30 countries from their 3 months. Half are off by less than 2.1 points, the worst by 8.9',
  )
    .own()
    .of({ DEU: every(4) }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Nobody else publishes this. The money at the bank in the same files comes to $10,500 for the middle home that has any, and to $10,080 in the table of the Census Bureau for 2023',
  )
    .own()
    .of({ USA: every(4) }),
];
