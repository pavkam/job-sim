import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const supportCap: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Article 48 (3): SAR 9,000 for each of the first three months and SAR 7,500 for each later month; 3 x 9,000 + 9 x 7,500 = 94,500; at 3.75 riyals a dollar 25,200',
  ).of({ SAU: 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Saudipedia: maximum SAR 9,000 for each of the first three months and SAR 7,500 for each additional month',
    from.saudipediaSaned,
  ).with(['value', 'off'], { SAU: [25200, 0] }),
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
    'Re-read: S$6,000 (Annex A). World Bank 2025 average rate 1.30745 S$ a US$, read again from the World Bank API: 6000/1.30745 = 4589.',
  )
    .own()
    .of({ SGP: 'whole' }),
];
