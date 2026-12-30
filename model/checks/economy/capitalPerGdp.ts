import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const capitalPerGdp: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Between 0.5 and 10 years of GDP. No second source outside Europe that we may read without a key',
  )
    .own()
    .of({
      'ABW AGO ALB ARE ARG ARM ATG AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CYM DJI DMA DOM DZA ECU EGY ETH FJI GAB GBR GEO GHA GIN GMB GNB GNQ GRD GTM HKG HND IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MSR MUS MWI MYS NAM NER NGA NIC NPL NZL OMN PAK PAN PER PHL PRY PSE QAT RUS RWA SAU SDN SEN SGP SLE SLV SRB STP SUR SWZ SYC TCA TCD TGO THA TKM TTO TUN TUR TWN TZA UGA URY USA UZB VCT VGB VNM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-29',
    'Outside 0.5 to 10 years of GDP, and we do not know why. Use with care. No second source outside Europe that we may read without a key',
  )
    .own()
    .of({ 'AIA HTI KNA SYR TJK': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Eurostat net fixed assets of the whole economy (N11N, current replacement cost) over GDP at current prices, {a}. More than 20% apart. PWT builds every stock the same way, from investment since 1950 with its own wear rates by asset; national accounts use their own service lives and benchmarks and give smaller stocks in most of Europe. A smaller stock means a slump shrinks it by a larger part. We keep PWT, so that countries are measured alike.',
    from.eurostatNfa,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      AUT: [3.8019, -32.5, 2025, 2025],
      BEL: [3.152, -46.2, 2025, 2025],
      BGR: [3.4495, 23.9, 2022, 2022],
      CYP: [2.5155, -62.8, 2023, 2023],
      CZE: [3.4799, -41, 2025, 2025],
      DNK: [3.2782, -34.7, 2025, 2025],
      ESP: [3.6167, -41.3, 2024, 2024],
      EST: [3.1273, -44.9, 2023, 2023],
      FIN: [3.5367, -43.9, 2025, 2025],
      FRA: [3.4351, -42.6, 2025, 2025],
      GRC: [2.4083, -67.9, 2023, 2023],
      HUN: [4.3342, -27.2, 2024, 2024],
      IRL: [2.3553, -31.1, 2024, 2024],
      ISL: [2.949, -51.9, 2025, 2025],
      ITA: [3.1634, -52.8, 2025, 2025],
      LTU: [2.7034, -38.6, 2023, 2023],
      LUX: [2.4573, -50.2, 2023, 2023],
      LVA: [2.9241, -62.9, 2023, 2023],
      MLT: [1.8939, -42.3, 2025, 2025],
      NLD: [2.8591, -36.8, 2025, 2025],
      NOR: [2.4331, -41.9, 2022, 2022],
      POL: [1.3185, -48.1, 2023, 2023],
      PRT: [3.0121, -59.1, 2023, 2023],
      SVK: [3.2531, -34.1, 2024, 2024],
      SVN: [2.9696, -54.3, 2024, 2024],
      SWE: [3.3403, -31.8, 2023, 2023],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Eurostat net fixed assets of the whole economy (N11N, current replacement cost) over GDP at current prices, {a}. Within 20%.',
    from.eurostatNfa,
  )
    .own()
    .with(['value', 'off', 'year', 'a'], {
      DEU: [3.6182, -12.1, 2024, 2024],
      HRV: [4.1831, -19.7, 2023, 2023],
      ROU: [3.2775, -7.4, 2023, 2023],
    }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Outside 0.5 to 10 years of GDP: output collapsed after war or crisis, and PWT does not write off what was destroyed. Use with care. No second source outside Europe that we may read without a key',
  )
    .own()
    .of({ 'UKR VEN YEM': 'whole' }),
];
