import { check, type Check } from '../../kit/check';

export const lossesCount: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the source itself. The table that we check against has only members of the OECD',
  )
    .own()
    .of({ 'BRA CHN PHL ROU ZAF': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({ 'DEU ESP FRA GBR ITA JPN KOR NLD POL SWE TUR USA': 'whole' }),
];
