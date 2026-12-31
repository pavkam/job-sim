import { check, type Check } from '../../kit/check';

export const loansGrew: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The same twelve months as the loans signed in household_loans_set_anew. No other publisher read',
  )
    .own()
    .of({
      'AUT BEL BGR CYP DEU ESP EST FIN FRA GRC HRV IRL ITA LTU LUX LVA MLT NLD PRT SVK SVN':
        'whole',
    }),
];
