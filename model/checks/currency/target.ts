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
];
