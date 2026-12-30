import { check, type Check } from '../../kit/check';

export const fundGivesOut: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read once, by one person.',
  ).of({
    'NOR SGP TLS': 'return',
    KWT: 'loan',
    ARE: 'need',
    'QAT NGA': 'emergency',
    'AZE KAZ BWA OMN': 'budget',
    'RUS TTO DZA': 'shortfall',
    GUY: 'ceiling',
  }),
];
