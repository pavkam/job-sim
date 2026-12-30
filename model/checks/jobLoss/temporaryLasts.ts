import { check, type Check } from '../../kit/check';

export const temporaryLasts: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; {a}% shorter than the year before; no second source',
  )
    .own()
    .with(['a'], {
      BEL: [10.1],
      BGR: [0.7],
      DNK: [7.2],
      GRC: [6.7],
      LTU: [15.5],
      MLT: [1.3],
      AUT: [7],
      POL: [4.4],
      ROU: [9.7],
      SVN: [2.5],
      SVK: [17.6],
      FIN: [2.2],
      ISL: [4.7],
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; {a}% longer than the year before; no second source',
  )
    .own()
    .with(['a'], {
      CZE: [3.4],
      DEU: [1.5],
      EST: [13.1],
      IRL: [0.6],
      ESP: [0.8],
      FRA: [1.4],
      HRV: [10],
      ITA: [5.5],
      CYP: [0],
      LVA: [13.1],
      LUX: [28.2],
      HUN: [12.7],
      NLD: [0.1],
      PRT: [1.7],
      SWE: [8.6],
      NOR: [4.6],
      CHE: [5.7],
      BIH: [1.2],
      SRB: [12.5],
      TUR: [0],
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; estimated, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GBR GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE WLD':
        'whole',
    }),
];
