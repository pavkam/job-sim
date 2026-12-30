import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const countryOwesAbroadWithinAYear: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Only one of the two debt statistics has this country',
  )
    .own()
    .of({
      'AFG AGO AUS AUT AZE BDI BEL BEN BGR BLZ BTN CAF CAN CHE CHL CIV COD COG COM CPV CRI CYP CZE DEU DNK DOM ESP EST ETH FIN FJI FRA GAB GBR GHA GIN GMB GNB GNQ GRC GRD GUY HKG HND HRV HTI HUN IRL IRN IRQ ISL ISR ITA JPN KEN KIR KOR LAO LBN LBR LSO LTU LUX MDG MDV MLI MLT MMR MNE MOZ MRT MWI MYS NAM NER NGA NLD NOR NZL PNG POL PRT PRY PSE ROU RUS SAU SDN SEN SGP SOM SRB STP SVK SVN SWE SWZ SYC TCD TGO TKM TLS TTO TZA URY USA VCT VNM VUT ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The quarterly and the yearly debt statistics of the World Bank, reported apart by the countries',
    from.wbIdsShort,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ALB: [0.05005, -16.8, 2025],
      ARG: [0.04616, 1.31, 2025],
      ARM: [0.1648, 1.96, 2025],
      BGD: [0.03081, 0.000031, 2025],
      BIH: [0.1047, 2.14, 2025],
      BLR: [0.1309, -1.3, 2025],
      BRA: [0.04935, -0.0000294, 2025],
      CHN: [0.06461, -2.79e-8, 2025],
      COL: [0.04408, -0.00000194, 2025],
      DJI: [0.1248, -7.8, 2024],
      DZA: [0.008195, 0, 2025],
      ECU: [0.01682, -30.3, 2025],
      EGY: [0.09424, 0, 2025],
      GEO: [0.1321, 0.0966, 2025],
      GTM: [0.004894, -1.87, 2025],
      IDN: [0.04261, -23.9, 2025],
      IND: [0.03857, 1.24, 2025],
      JAM: [0.1285, 0.78, 2025],
      JOR: [0.3075, 2.11, 2025],
      KAZ: [0.07083, 5.38, 2025],
      KHM: [0.0788, 0.00173, 2025],
      LCA: [0.0269, 0.000518, 2025],
      LKA: [0.05691, -10.4, 2025],
      MAR: [0.05511, -17.3, 2025],
      MDA: [0.1318, -11.6, 2025],
      MEX: [0.03383, 0.00302, 2025],
      MNG: [0.09379, -0.0000126, 2025],
      MUS: [0.7053, -0.332, 2025],
      NPL: [0.0139, -26.8, 2023],
      PAK: [0.02558, -5.89, 2025],
      PER: [0.0255, -0.00000226, 2025],
      PHL: [0.04154, 4.94e-7, 2025],
      RWA: [0.03359, 3.32, 2025],
      SLB: [0.01652, -0.00159, 2025],
      SLE: [0.02472, -3.86, 2023],
      SLV: [0.1015, -3.69e-7, 2025],
      THA: [0.1229, 8.89, 2025],
      TJK: [0.07493, 0.0206, 2025],
      TUR: [0.1034, 0.0395, 2025],
      UGA: [0.01006, -4.15, 2025],
      UZB: [0.03982, 1.46, 2025],
      WSM: [0.06433, -0.000435, 2025],
      XKX: [0.158, 0.106, 2025],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The quarterly statistics have less than half of it, so we take it that some debtors do not report there. We use the yearly ones',
    from.wbQeds,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BOL: [0.003202, 267, 2025],
      BWA: [-1.74e-7, -8590000, 2023],
      CMR: [0.0009252, 1260, 2025],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The quarterly statistics have less than half of it, so we take it that some debtors do not report there. We use the yearly ones',
    from.wbQeds,
  )
    .own()
    .with(['value', 'off', 'year'], {
      DMA: [0.01052, 2170, 2025],
      NIC: [0.0288, 127, 2025],
      ZMB: [0.001675, 5910, 2025],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The quarterly and the yearly debt statistics of the World Bank, reported apart by the countries',
    from.wbIdsShort,
  )
    .own()
    .with(['value', 'off', 'year'], {
      KGZ: [0.06333, 61.6, 2025],
      MKD: [0.1849, -43, 2025],
      SUR: [0.04896, 142, 2025],
      TUN: [0.302, 14, 2025],
      UKR: [0.1081, -41.1, 2025],
      ZAF: [0.1349, -18.8, 2025],
    }),
];
