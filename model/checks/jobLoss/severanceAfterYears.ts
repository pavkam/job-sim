import { check, type Check } from '../../kit/check';

export const severanceAfterYears: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    's. 70: no worker in continuous service for not less than one year shall be retrenched until ...; so the right starts at one year',
  ).of({ IND: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'No second copy read',
  ).of({ IND: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Read again from the publisher text by scripts/data/economy_countries.mjs, which fails if the sentence or table row is not there',
  )
    .own()
    .of({ 'SGP THA': 'whole' }),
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
    'Re-read: "Employees who have served the company for at least 2 years are eligible for retrenchment benefit."',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Only the 1998 translation was opened; the 2019 amendment changes the top steps, not this first one',
  )
    .own()
    .of({ THA: 'whole' }),
];
