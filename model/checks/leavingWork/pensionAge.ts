import { check, type Check } from '../../kit/check';

export const pensionAge: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'Estimated by method m_pension_age_fill; no publisher in our data gives it',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARM AZE BDI BEN BFA BGD BHS BIH BLR BLZ BOL BRB BRN BTN BWA CIV CMR COD COM CPV DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUY HKG HND IRN IRQ JAM JOR KAZ KEN KGZ KHM LAO LBN LBR LCA LKA LSO MAC MDA MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI NAM NCL NER NGA NPL PAK PAN PER PHL PNG PRI PRY PSE QAT RUS RWA SDN SEN SGP SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TLS TON TTO TUN TWN TZA UGA UKR URY UZB VEN VNM VUT WSM ZMB ZWE':
        'whole',
    }),
  check('range', 'agrees', 'researcher-2', '2026-12-29', 'Between 55 and 70. No second source read')
    .own()
    .of({
      'ARG AUS AUT BEL BGR BRA CAN CHE CHL COL CRI CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IDN IND IRL ISL ITA JPN KOR LTU LUX LVA MEX MLT NLD NOR NZL POL PRT ROU SVK SVN SWE USA ZAF':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-29',
    'Between 55 and 70. No second source read',
  )
    .own()
    .of({ TUR: 'whole' }),
];
