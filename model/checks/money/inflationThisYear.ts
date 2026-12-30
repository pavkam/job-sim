import { check, type Check } from '../../kit/check';

export const inflationThisYear: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Between -30 and 30%. An estimate of the IMF for the running year has no second source',
  )
    .own()
    .of({
      'ABW AFG AGO ALB AND ARE ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRI PRT PRY QAT ROU RUS RWA SAU SEN SGP SLB SLE SLV SMR SOM SRB SSD STP SUR SVK SVN SWE SWZ SYC TCD TGO THA TJK TKM TLS TON TTO TUN TUV TWN TZA UGA UKR URY USA UZB VCT VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'Above 30%: the IMF expects very fast prices here',
  )
    .own()
    .of({ 'ARG IRN SDN TUR VEN': 'whole' }),
];
