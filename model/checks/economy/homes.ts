import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const homes: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between a fifth of GDP and four times GDP; filled by the median of other countries, so no second source',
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
    'Between a fifth of GDP and four times GDP; no second source for this country',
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
    AUT: [1.741, 0],
    BEL: [1.407, 0],
    BGR: [1.646, 0],
    CYP: [1.25, 0],
    CZE: [1.573, 0],
    DEU: [1.921, 0],
    DNK: [1.549, 0],
    ESP: [1.619, 0],
    EST: [0.9795, 0],
    FIN: [1.669, 0],
    FRA: [2.028, 0],
    GRC: [1.197, 0],
    HRV: [1.073, 0],
    HUN: [1.101, 0],
    IRL: [0.8424, 0],
    ITA: [1.538, 0],
    LTU: [0.7239, 0],
    LUX: [0.7044, 0],
    LVA: [0.9283, 0],
    MLT: [0.6336, 0],
    NLD: [1.293, 0],
    NOR: [0.9194, 0],
    POL: [0.3184, 0],
    PRT: [1.364, 0],
    ROU: [0.4157, 0],
    SVK: [1.268, 0],
    SVN: [0.9132, 0],
    SWE: [1.183, 0],
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Homes at the OECD, over the GDP of the World Bank. Both get it from the same statistical office',
    from.oecdAccountsByIndustry,
  ).with(['value', 'off', 'year'], {
    AUT: [1.741, 0, 2024],
    BEL: [1.406, 0.1, 2024],
    CZE: [1.575, -0.1, 2024],
    DEU: [1.921, 0, 2024],
    DNK: [1.549, 0, 2024],
    ESP: [1.619, 0, 2024],
    EST: [0.9795, 0, 2023],
    FIN: [1.674, -0.3, 2024],
    FRA: [2.028, 0, 2024],
    GRC: [1.199, -0.2, 2023],
    HRV: [1.073, 0, 2023],
    IRL: [0.8424, 0, 2024],
    ITA: [1.538, 0, 2024],
    LTU: [0.7239, 0, 2023],
    LUX: [0.7044, 0, 2023],
    LVA: [0.9283, 0, 2023],
    NLD: [1.298, -0.3, 2024],
    POL: [0.3184, 0, 2023],
    ROU: [0.4157, 0, 2023],
    SVK: [1.286, -1.4, 2024],
    SVN: [0.9132, 0, 2024],
  }),
];
