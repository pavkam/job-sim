import { check, type Check } from '../../kit/check';

export const artisanalMining: readonly Check[] = [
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
    'Re-read: executive summary, "60% of the country\'s mining labour force".',
  )
    .own()
    .of({ GHA: 'whole' }),
];
