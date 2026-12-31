import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const publicHousing: readonly Check[] = [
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
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Same publisher, FY2024 column of the same table (76.0%); not an independent source',
    from.hdbKeystats2026,
  )
    .own()
    .with(['value', 'off'], { SGP: [0.76, 0.4] }),
  check(
    'source_reread',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Re-read: Statistical Highlights p. 7, resident population living in HDB flats 75.7 (FY2024 76.0); in sold flats 72.7.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
