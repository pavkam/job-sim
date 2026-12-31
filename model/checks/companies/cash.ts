import { check, type Check } from '../../kit/check';

export const cash: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 150% of GDP; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CHN CIV CMR COD COG COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 150% of GDP; no second source for this country',
  )
    .own()
    .of({
      'ALB AUT BEL BGR CAN CHE CHL COL CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ISR ITA JPN KOR LTU LUX LVA MEX MKD MLT NLD NOR NZL POL PRT ROU SVK SVN SWE TUR USA':
        'whole',
    }),
];
