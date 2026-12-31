import { check, every, type Check } from '../../kit/check';

export const homes: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Between 0 and 100%. An estimate has no second source.',
  )
    .own()
    .of({
      'ABW AFG AGO AIA ALA ALB ARE ARG ARM ATG AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CHN CIV CMR COD COG COK COM CPV CUB CYM DJI DOM DZA ECU EGY ETH FJI GAB GEO GGY GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KIR KWT LAO LBN LBR LBY LCA LIE LKA LSO MAC MAF MAR MCO MDA MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NIU NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SPM SRB STP SUR SWZ SXM SYC TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        every(5),
    }),
  check('total', 'agrees', 'researcher-3', '2026-12-30', 'All kinds in this fifth come to 100.0%.')
    .own()
    .of({
      'AUS CHL COL CRI KOR MEX SWE USA': every(20),
      AUT: every(23),
      'BEL BGR CHE CYP CZE DEU ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN':
        every(25),
      'CAN TUR': every(15),
      DNK: every(19),
    }),
];
