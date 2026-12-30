import { check, type Check } from '../../kit/check';

export const taxOfGdp: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'proofs',
    '2026-12-30',
    'No second source was found.',
  ).of({
    'AGO ARG ATG AUS AUT AZE BEL BFA BGR BHS BLZ BRA BRB BTN CAN CHE CHL CHN CIV CMR COD COL CPV CRI CZE DEU DNK DOM ECU EGY ESP EST FIN FRA GAB GBR GEO GIN GRC GRD GTM GUY HKG HND HRV HUN IDN IRL ISL ISR ITA JAM JPN KAZ KEN KGZ KHM KOR LAO LBR LCA LTU LUX LVA MAR MDA MEX MHL MLI MNG MUS NAM NER NIC NLD NOR NZL PAN PER PHL POL PRT PRY ROU RWA SEN SGP SLE SLV SUR SVK SVN SWE SWZ TGO THA TTO TUN TUR UKR URY VNM ZAF USA':
      'whole',
  }),
];
