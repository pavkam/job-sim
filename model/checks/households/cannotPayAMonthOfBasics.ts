import { check, type Check } from '../../kit/check';

export const cannotPayAMonthOfBasics: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'No second source asks the same',
  ).of({
    'ALB AUT BEL BGR CHE CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MKD MLT MNE NLD NOR POL PRT ROU SRB SVK SVN SWE TUR':
      'whole',
  }),
];
