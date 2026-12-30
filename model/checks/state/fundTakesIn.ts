import { check, type Check } from '../../kit/check';

export const fundTakesIn: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  ).of({
    'NOR AZE KAZ TLS GUY': 'all',
    'KWT ARE QAT SGP BWA OMN LBY': 'surplus',
    'RUS TTO NGA DZA': 'above_price',
    IRQ: 'none',
  }),
];
