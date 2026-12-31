import { check, type Check } from '../../kit/check';

export const credit: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ GHA: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: credit to the private sector GH¢106.99 billion (3.5); debt GH¢641.1 billion = 44.7% of GDP (3.8.2), so GDP about 1434 billion and 106.99/1434 = 0.0746.',
  )
    .own()
    .of({ GHA: 'whole' }),
];
