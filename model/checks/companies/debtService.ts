import { check, type Check } from '../../kit/check';

export const debtService: readonly Check[] = [
  check(
    'range',
    'agrees',
    'job-shock-research-2',
    '2026-12-30',
    'Above 0 and below 100% of income. No second publisher computes debt service ratios the same way',
  ).of({ 'AUS BEL CAN DEU DNK ESP FIN FRA GBR ITA JPN KOR NLD NOR PRT SWE USA': 'whole' }),
];
