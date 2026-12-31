import { check, type Check } from '../../kit/check';

export const supportIncomeCap: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second publisher found or opened for this number',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: average pay of $5,000 or less a month (Annex A, criterion 2a). 5000 x 12 / 1.30745 = 45890.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
