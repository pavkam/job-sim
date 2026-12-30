import { check, type Check } from '../../kit/check';

export const fundAbroad: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  ).of({ 'AZE BWA GUY KWT KAZ TLS ARE OMN': 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the saved page.',
  ).of({ NOR: 'whole' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Found again word for word in the saved page.',
  ).of({ 'ISR SGP': 'whole' }),
];
