import { check, type Check } from '../../kit/check';

export const loanYears: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'proofs',
    '2026-12-30',
    'No second source was found.',
  ).of({
    'USA JPN FRA ITA PRT SVN LVA FIN ESP IRL AUS AUT BEL BGR CAN CZE DEU DNK EST GBR GRC HRV HUN ISR KOR LTU LUX MEX NLD POL ROU SVK SWE':
      'whole',
  }),
];
