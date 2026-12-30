import { check, type Check } from '../../kit/check';

export const retireEarlyYears: readonly Check[] = [
  check('range', 'agrees', 'researcher-2', '2026-12-29', 'Between 0 and 40 years. No second source')
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CIV CMR COD COK COL COM CPV CRI CUW CYM CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FLK FRA GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HUN IDN IMN IND IRL IRN IRQ ISL ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KOR LAO LBN LBR LCA LKA LSO LTU LUX LVA MAC MCO MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MSR MUS MWI NAM NCL NER NGA NIU NLD NOR NPL NRU NZL PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SDN SEN SGP SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ SYC TCD TGO THA TJK TLS TON TTO TUN TUR TUV TWN TZA UGA UKR URY USA UZB VEN VNM VUT WLF WSM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Nothing to compare it with',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'A guess from other countries: there is nothing to compare it with',
  )
    .own()
    .of({ 'BHR CHN COG CUB GUM HTI ISR KWT LBY MAR MYS NIC OMN PYF SAU SLB TKM VCT YEM': 'whole' }),
];
