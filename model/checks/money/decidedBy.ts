import { check, type Check } from '../../kit/check';

export const decidedBy: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law or the bank itself is the only source that we have read',
  )
    .own()
    .of({ CHN: 'government', 'MMR NGA': 'bank' }),
];
