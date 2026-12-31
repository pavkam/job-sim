import { check, type Check } from '../../kit/check';

export const fundGivesOut: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  )
    .own()
    .of({
      ARE: 'need',
      'AZE BWA KAZ OMN': 'budget',
      'DZA RUS TTO': 'shortfall',
      GUY: 'ceiling',
      KWT: 'loan',
      'NGA QAT': 'emergency',
      'NOR SGP TLS': 'return',
    }),
];
