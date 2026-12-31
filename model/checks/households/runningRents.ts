import { check, every, type Check } from '../../kit/check';

export const runningRents: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'An estimate has no second source.')
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUT AZE BDI BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CHN CIV CMR COD COG COM CPV CUB CYP DJI DOM DZA ECU EGY EST ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRN IRQ JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        'prices',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second source was found.',
  )
    .own()
    .of({
      'AUS CAN CZE NZL POL': 'landlord',
      'BEL BRA CHL COL CRI DNK ESP FRA IRL ISL ITA MEX NLD NOR PRT TUR': 'prices',
      CHE: 'costs',
      DEU: every(4),
      'FIN GBR GRC ISR MLT USA': 'contract_end',
      SWE: 'local_level',
    }),
];
