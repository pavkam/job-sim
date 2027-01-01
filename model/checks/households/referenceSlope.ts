import { check, type Check, every } from '../../kit/check';
export const referenceSlope: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    'All five coefficients are positive and smaller than their corresponding constant. At a monthly basis of 1.1854% the formula gives 0.1761%.',
  )
    .own()
    .of({ BRA: every(5) }),
];
