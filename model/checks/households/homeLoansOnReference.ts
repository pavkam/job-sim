import { check, type Check } from '../../kit/check';
export const homeLoansOnReference: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'codex',
    '2027-01-01',
    '96.1% of all home loans is within the 99.7% set by law or public programs. The register does not distinguish every price-linked contract.',
  )
    .own()
    .of({ BRA: 'whole' }),
];
