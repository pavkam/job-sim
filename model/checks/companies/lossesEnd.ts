import { check, type Check } from '../../kit/check';

export const lossesEnd: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Read in the source itself. The table that we check against has only members of the OECD',
  )
    .own()
    .of({ 'BRA ZAF': 'no', 'CHN PHL ROU': 'yes' }),
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({ 'DEU ESP FRA GBR ITA NLD SWE USA': 'no', 'JPN KOR POL TUR': 'yes' }),
];
