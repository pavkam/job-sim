import { check, type Check } from '../../kit/check';

export const theftInsured: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-1',
    '2026-12-30',
    'between a fifth of and three times the German share; no second source',
  ).of({
    'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM XKX YEM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'source_reread',
    'no_second_source',
    'reviewer-1',
    '2026-12-30',
    'the sums read again in the table of the police',
  ).of({ DEU: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'developer-2',
    '2026-12-29',
    'Worked out again from the words of the method by someone who did not enter it',
  ).with(['value', 'off', 'saw'], {
    TWN: [0.000084, 0, 0.000084],
    WLD: [0.0000785127, 0, 0.0000785147],
  }),
  check(
    'range',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'from 4 peers, between 0.000114 and 0.000114',
  )
    .own()
    .of({ TWN: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'from 4 peers, between 0.000114 and 0.000114',
  )
    .own()
    .of({ TWN: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'between the lowest (0.00004) and highest (0.000389) country; no published world figure read',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'between the lowest (0.00004) and highest (0.000389) country; no published world figure read',
  )
    .own()
    .of({ WLD: 'whole' }),
];
