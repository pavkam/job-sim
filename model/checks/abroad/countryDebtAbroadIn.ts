import { check, every, type Check } from '../../kit/check';

export const countryDebtAbroadIn: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Own money, foreign money and what is not named come to 100.0% of the total.',
  )
    .own()
    .of({
      'ALB BRA CHE CZE HUN IDN ISL JPN KOR MEX POL RUS TUR': every(4),
      'DEU ESP NLD USA': every(3),
      FRA: every(2),
    }),
  check(
    'total',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'Own money, foreign money and what is not named come to 103.8% of the total.',
  )
    .own()
    .of({ CAN: every(4) }),
];
