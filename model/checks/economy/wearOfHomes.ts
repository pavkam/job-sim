import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const wearOfHomes: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 0.5% and 8% of the stock a year; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GBR GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 0.5% and 8% of the stock a year; no second source for this country',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE':
        'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again from the tables of Eurostat, with other code',
    from.eurostatNfaDwellings,
  ).with(['value', 'off'], {
    AUT: [0.01826, 0.2],
    BEL: [0.02672, -0.1],
    BGR: [0.03535, -0.1],
    CYP: [0.0239, 0],
    CZE: [0.01419, 0.1],
    DEU: [0.029, 0],
    DNK: [0.01509, 0],
    ESP: [0.01716, 0.2],
    EST: [0.02482, -0.1],
    FIN: [0.02815, -0.2],
    FRA: [0.01708, 0.1],
    GRC: [0.03183, -0.1],
    HRV: [0.02477, 0.1],
    HUN: [0.02643, -0.1],
    IRL: [0.02008, 0.1],
    ITA: [0.02643, -0.1],
    LTU: [0.01985, -0.2],
    LUX: [0.03144, -0.1],
    LVA: [0.0303, 0],
    MLT: [0.033, 0],
    NLD: [0.02381, 0],
    NOR: [0.02363, -0.1],
    POL: [0.05105, -0.1],
    PRT: [0.03788, 0.1],
    ROU: [0.03903, -0.1],
    SVK: [0.0191, 0],
    SVN: [0.03141, 0],
    SWE: [0.02472, -0.1],
  }),
];
