import { check, type Check } from '../../kit/check';

export const onWorkPermits: readonly Check[] = [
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
    'Re-read: Work Permit (Total) Dec 2025 1,222,700 of 1,635,700 = 0.7475; domestic workers 316,900 among them.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
