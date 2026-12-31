import { check, every, type Check } from '../../kit/check';

export const openByLaw: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The text itself, read twice by the same person',
  )
    .own()
    .of({ GBR: every(2), 'JPN MEX': 'health_carers', KEN: 'child_carers' }),
];
