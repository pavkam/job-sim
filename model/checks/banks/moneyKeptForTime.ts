import { check, type Check } from '../../kit/check';

export const moneyKeptForTime: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Countries draw the line in their own way: some count savings accounts without notice as money that can be spent. No second publisher read yet',
  )
    .own()
    .of({
      'AUT BEL BGR CHE COL CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISR ITA JPN KOR LTU LUX LVA MEX NLD NOR POL PRT ROU SVK SVN SWE TUR USA':
        'whole',
    }),
];
