import { check, type Check } from '../../kit/check';

export const otherLoansRateByLaw: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The register says for which purpose a loan is, not who set its rate. No other publisher has the part of what is owed',
  )
    .own()
    .of({ BRA: 'whole' }),
];
