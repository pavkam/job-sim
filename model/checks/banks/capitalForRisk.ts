import { check, type Check } from '../../kit/check';

export const capitalForRisk: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO BEN BFA BHS BLZ BRB CIV COD COM CPV CUB GMB GNB GUM GUY HTI IRN IRQ JAM LAO LBR LBY LCA MAR MLI MNE MNG NCL NER NIC PNG PRI PSE PYF SDN SOM SRB STP SUR TGO TKM TLS TWN VEN WLD YEM ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; no second source for this country',
  )
    .own()
    .of({
      'ALB ARE ARG ARM AUS AUT AZE BDI BEL BGD BGR BHR BIH BLR BOL BRA BRN BTN BWA CAF CAN CHE CHL CHN CMR COG COL CRI CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GNQ GRC GTM HKG HND HRV HUN IDN IND IRL ISL ISR ITA JOR JPN KAZ KEN KGZ KHM KOR KWT LBN LKA LSO LTU LUX LVA MAC MDA MDG MDV MEX MKD MLT MMR MOZ MRT MUS MWI MYS NAM NGA NLD NOR NPL NZL OMN PAK PAN PER PHL POL PRT PRY QAT ROU RUS RWA SAU SEN SGP SLB SLE SLV SSD SVK SVN SWE SWZ SYC THA TJK TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VNM VUT WSM ZAF ZMB':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; no second source for this country',
  )
    .own()
    .of({ TCD: 'whole' }),
];
