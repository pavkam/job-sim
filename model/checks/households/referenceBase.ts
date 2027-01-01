import { check, type Check } from '../../kit/check';
export const referenceBase: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    '93% of a positive monthly market rate is below that rate. The six annual examples in the existing loan table agree after rounding.',
  )
    .own()
    .of({ BRA: 'whole' }),
];
