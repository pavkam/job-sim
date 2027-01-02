import { check, type Check } from '../../kit/check';

export const target: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Between 0% and 20% a year; read on one page of the central bank, no second source read',
  )
    .own()
    .of({
      'ALB ARM AUT BEL BGR BRA CAN CHE CRI CYP CZE DEU DOM ESP EST FIN FRA GBR GEO GHA GRC GTM HRV HUN IND IRL ISL ISR ITA JAM JPN KAZ KOR LKA LTU LUX LVA MDA MEX MLT MNG NLD NOR PRT ROU RUS SRB SVK SVN SWE THA TUR TZA UGA UKR URY USA UZB ZAF ZMB':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Global News, 24 November 2026, updated 25 November. The governor reaffirmed the 2% target.',
  )
    .own()
    .with(['saw', 'sawYear'], { CAN: [0.02, 2026] }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'December 2026 decision, domestic prices. The target is 4% with one percentage point of tolerance either way.',
  )
    .own()
    .with(['saw', 'sawYear'], { DOM: [0.04, 2026] }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Inflation target, opening paragraph and point 7 of the declaration signed 27 March 2001.',
  )
    .own()
    .with(['saw', 'sawYear'], { ISL: [0.025, 2026] }),
  check(
    'range',
    'no_second_source',
    'lead',
    '2027-01-02',
    'Policy framework. Inflation targeting since 2015, objective near 5% since 2023.',
  )
    .own()
    .with(['saw', 'sawYear'], { KAZ: [0.05, 2026] }),
];
