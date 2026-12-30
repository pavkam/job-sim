import { check, type Check } from '../../kit/check';

export const targetSince: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({
    'ALB AUT BEL CHE CRI CYP DEU DOM ESP EST FIN FRA GRC HRV IND IRL ITA JAM JPN KAZ LTU LUX LVA MDA MLT NLD PRT RUS SVK SVN USA':
      'whole',
  }),
  check('range', 'no_second_source', 'researcher-2', '2026-12-30', 'The table ends in 2023')
    .own()
    .of({ BGR: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The table knows no year in which this bank steered by an aim for inflation and roughly met it',
  )
    .own()
    .of({ 'GEO LKA MNG UKR UZB': 'whole' }),
];
