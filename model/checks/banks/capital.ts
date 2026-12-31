import { check, type Check } from '../../kit/check';

export const capital: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 40% of assets; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG BEN BFA BHR BHS CIV CPV CUB EGY GNB GUM GUY HTI IRN JAM LAO LBR LBY MLI MMR MRT NCL NER NZL OMN PRI PYF QAT SDN SEN SLE SRB SUR TCD TGO TKM TLS TUN TWN VEN WLD YEM ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 40% of assets; no second source for this country',
  )
    .own()
    .of({
      'AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BGD BGR BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CMR COD COG COL COM CRI CUW CYP CZE DEU DJI DMA DNK DOM DZA ECU ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GRC GRD GTM HKG HND HRV HUN IDN IND IRL IRQ ISL ISR ITA JOR JPN KAZ KEN KGZ KHM KNA KOR KWT LBN LCA LIE LKA LSO LTU LUX LVA MAC MAR MCO MDA MDG MDV MEX MKD MLT MNE MNG MOZ MUS MWI MYS NAM NGA NIC NLD NOR NPL PAK PAN PER PHL PNG POL PRT PRY PSE ROU RUS RWA SAU SGP SLB SLV SMR SOM STP SVK SVN SWE SWZ SYC THA TJK TON TTO TUR TZA UGA UKR URY USA UZB VCT VNM VUT WSM XKX ZAF ZMB':
        'whole',
    }),
];
