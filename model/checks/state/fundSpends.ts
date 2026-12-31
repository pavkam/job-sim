import { check, type Check } from '../../kit/check';

export const fundSpends: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the saved page.',
  )
    .own()
    .of({ NOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({ 'TLS TTO': 'whole' }),
];
