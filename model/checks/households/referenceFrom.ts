import { check, type Check, every } from '../../kit/check';
export const referenceFrom: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    'Five increasing lower bounds starting at zero. The monthly basis of 1.1854% for August 2025 is in step four.',
  )
    .own()
    .of({ BRA: every(5) }),
];
