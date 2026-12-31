import { check, type Check } from '../../kit/check';

export const lawfulAim: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The law or the bank itself is the only source that we have read',
  )
    .own()
    .of({
      'AGO BLR BOL DZA ETH KGZ SLB VNM': 'prices',
      'ARG CHN MOZ': 'worth',
      'GMB NGA': 'several',
      'MMR TJK': 'prices_first',
    }),
];
