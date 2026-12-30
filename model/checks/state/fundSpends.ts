import { check, type Check } from '../../kit/check';

export const fundSpends: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  ).of({ 'TLS TTO': 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the saved page.',
  ).of({ NOR: 'whole' }),
];
