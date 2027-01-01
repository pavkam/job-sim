import { check, type Check, every } from '../../kit/check';
export const referenceConstant: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    'Each divisor is positive. For the August 2025 basis of 1.1854%, step four gives 0.1761% to four decimal places.',
  )
    .own()
    .of({ BRA: every(5) }),
];
