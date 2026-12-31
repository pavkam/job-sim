import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const temporary: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between none and all; estimated, so no second source',
  )
    .own()
    .of({
      'AFG AZE BEN BHR BLZ BRA BRB BTN CHN COG CUB GIN GUM HKG HND IRN KAZ KWT LBN LBY LCA MAC MAR MYS OMN PNG PRI PYF QAT SAU SLB STP TCD THA TJK TKM TTO TWN UKR UZB VCT VEN WLD':
        'whole',
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again by its own rule from the numbers of today, with other code. This says that the sum is right, not that the guess is',
  ).with(['value', 'off'], {
    AFG: [0.356, 0],
    AZE: [0.1127, 0],
    BEN: [0.3218, 0],
    BHR: [0.09715, 0],
    BLZ: [0.2417, 0],
    BRA: [0.2417, 0],
    BRB: [0.1184, 0],
    BTN: [0.3383, 0],
    CHN: [0.2299, 0],
    COG: [0.3218, 0],
    CUB: [0.2417, 0],
    GIN: [0.3218, 0],
    GUM: [0.1172, 0],
    HKG: [0.1172, 0],
    HND: [0.3362, 0],
    IRN: [0.2299, 0],
    KAZ: [0.1127, 0],
    KWT: [0.09715, 0],
    LBN: [0.3362, 0],
    LBY: [0.1876, 0],
    LCA: [0.2417, 0],
    MAC: [0.1172, 0],
    MAR: [0.3218, 0],
    MYS: [0.2299, 0],
    OMN: [0.09715, 0],
    PNG: [0.3383, 0],
    PRI: [0.1184, 0],
    PYF: [0.1172, 0],
    QAT: [0.09715, 0],
    SAU: [0.09715, 0],
    SLB: [0.3383, 0],
    STP: [0.3218, 0],
    TCD: [0.3596, 0],
    THA: [0.2299, 0],
    TJK: [0.3362, 0],
    TKM: [0.1127, 0],
    TTO: [0.1184, 0],
    TWN: [0.1172, 0],
    UKR: [0.1127, 0],
    UZB: [0.3362, 0],
    VCT: [0.2417, 0],
    VEN: [0.3362, 0],
    WLD: [0.1901, 0],
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'From 0 to 80%. No second source',
  )
    .own()
    .of({
      'AGO ALB ARE ARM ATG BFA BGD BHS BOL BRN BWA CIV CMR COD COK CPV DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GMB GNB GNQ GRD GTM GUY HTI IDN IND IRQ ISR JAM JOR KEN KGZ KHM KIR LAO LBR LKA LSO MDA MDG MDV MEX MLI MMR MNG MOZ MRT MUS MWI NAM NCL NER NGA NIC NRU NZL PAK PAN PHL PRY PSE RWA SDN SEN SGP SLE SLV SOM SUR SWZ SYC TGO TLS TON TUN TZA UGA URY USA VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '{a} points apart, other years. The two do not count the same jobs; which ones was not traced',
    from.ilostatTemporary,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      ARG: [0.0898, -25.7, 2025, 0.1209, 3.1],
      AUS: [0.2841, 439.2, 2021, 0.0527, 23.1],
      JPN: [0.3177, 123.2, 2023, 0.1423, 17.5],
      PER: [0.3528, -55.3, 2022, 0.7883, 43.6],
      RUS: [0.0207, -72.2, 2025, 0.0745, 5.4],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '{a} points apart',
    from.oecdTemporary,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      AUT: [0.0831, -0.1, 2025, 0.0831, '0.0'],
      BEL: [0.1129, 0, 2025, 0.113, '0.0'],
      BGR: [0.0279, 0, 2025, 0.0279, '0.0'],
      CHE: [0.1314, 0.6, 2025, 0.1307, 0.1],
      CYP: [0.1442, -0.1, 2025, 0.1444, '0.0'],
      CZE: [0.081, 2.1, 2025, 0.0794, 0.2],
      DEU: [0.1148, 0, 2025, 0.1148, '0.0'],
      DNK: [0.125, -0.7, 2025, 0.1259, 0.1],
      ESP: [0.1531, 0, 2025, 0.1531, '0.0'],
      EST: [0.0342, -0.3, 2025, 0.0343, '0.0'],
      FIN: [0.1521, 5.3, 2025, 0.1445, 0.8],
      FRA: [0.1536, 0.1, 2025, 0.1535, '0.0'],
      GRC: [0.0958, 0, 2025, 0.0957, '0.0'],
      HRV: [0.0872, 0.1, 2025, 0.0871, '0.0'],
      HUN: [0.0458, -0.1, 2025, 0.0458, '0.0'],
      IRL: [0.0709, -3.4, 2025, 0.0734, 0.2],
      ISL: [0.1197, 5.3, 2025, 0.1137, 0.6],
      ITA: [0.1347, 0, 2025, 0.1347, '0.0'],
      LTU: [0.0182, 0.1, 2025, 0.0182, '0.0'],
      LUX: [0.093, 1.2, 2025, 0.0919, 0.1],
      LVA: [0.0267, 0.3, 2025, 0.0266, '0.0'],
      MKD: [0.1914, 0, 2025, 0.1915, '0.0'],
      MLT: [0.0941, -0.3, 2025, 0.0943, '0.0'],
      NLD: [0.2581, 1.4, 2025, 0.2546, 0.3],
      NOR: [0.0831, 0.3, 2025, 0.0828, '0.0'],
      POL: [0.159, 0, 2025, 0.159, '0.0'],
      PRT: [0.1506, 0, 2025, 0.1506, '0.0'],
      ROU: [0.0187, 0, 2025, 0.0187, '0.0'],
      SVK: [0.0428, 1.9, 2025, 0.0421, 0.1],
      SVN: [0.0986, 0, 2025, 0.0986, '0.0'],
      SWE: [0.1334, 0, 2025, 0.1334, '0.0'],
      TUR: [0.122, 0.2, 2025, 0.1218, '0.0'],
    }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'More than 80%, which is hard to believe',
  )
    .own()
    .of({ 'BDI BLR COM NPL': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '{a} points apart',
    from.ilostatTemporary,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      BIH: [0.1035, 0, 2025, 0.1035, '0.0'],
      CAN: [0.1184, 0, 2025, 0.1184, '0.0'],
      CHL: [0.2445, -1.9, 2025, 0.2494, 0.5],
      CRI: [0.0419, -2.1, 2025, 0.0428, 0.1],
      GBR: [0.0545, 7.8, 2025, 0.0505, 0.4],
      MNE: [0.2303, 0.1, 2025, 0.23, '0.0'],
      SRB: [0.1873, 0.1, 2025, 0.1872, '0.0'],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '{a} points apart. The two do not count the same jobs; which ones was not traced',
    from.ilostatTemporary,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      COL: [0.1539, -33.2, 2025, 0.2303, 7.6],
      KOR: [0.2272, -17.3, 2025, 0.2748, 4.8],
    }),
];
