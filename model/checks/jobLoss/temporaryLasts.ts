import { check, type Check } from '../../kit/check';

export const temporaryLasts: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; estimated, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GBR GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 1 to 48 months; {a}% shorter than the year before; no second source',
  )
    .own()
    .with(['a'], {
      AUT: [7],
      BEL: [10.1],
      BGR: [0.7],
      DNK: [7.2],
      FIN: [2.2],
      GRC: [6.7],
      ISL: [4.7],
      LTU: [15.5],
      MLT: [1.3],
      POL: [4.4],
      ROU: [9.7],
      SVK: [17.6],
      SVN: [2.5],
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
      BIH: [1.2],
      CHE: [5.7],
      CYP: [0],
      CZE: [3.4],
      DEU: [1.5],
      ESP: [0.8],
      EST: [13.1],
      FRA: [1.4],
      HRV: [10],
      HUN: [12.7],
      IRL: [0.6],
      ITA: [5.5],
      LUX: [28.2],
      LVA: [13.1],
      NLD: [0.1],
      NOR: [4.6],
      PRT: [1.7],
      SRB: [12.5],
      SWE: [8.6],
      TUR: [0],
    }),
];
