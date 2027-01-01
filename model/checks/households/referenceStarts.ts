import { check, type Check } from '../../kit/check';
export const referenceStarts: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    'July is the seventh month. This schedule begins in 2024.',
  )
    .own()
    .of({ BRA: 'whole' }),
];
