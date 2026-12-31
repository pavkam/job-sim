import { check, type Check } from '../../kit/check';

export const fundTakesIn: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({
      'ARE BWA KWT LBY OMN QAT SGP': 'surplus',
      'AZE GUY KAZ NOR TLS': 'all',
      'DZA NGA RUS TTO': 'above_price',
      IRQ: 'none',
    }),
];
