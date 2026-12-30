import { check, type Check } from '../../kit/check';

export const payIn: readonly Check[] = [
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
    'Re-read: 2.1 million active members (GNA, 31 Oct 2025); employment 14187441 from data/facts/labour.csv (ILO modelled). 2.1/14.19 = 0.148.',
  ).of({ GHA: 'whole' }),
];
