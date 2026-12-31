import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const employersCloseBySize: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-2', '2026-12-31', 'A guess, nobody publishes it')
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        '500_plus',
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, 2018, 2019, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { '1_4': [0.1139, -1.7, 2019], all: [0.08141, -3.7, 2019] },
      CYP: { '5_9': [0.003279, 10.6, 2019] },
      CZE: {
        '1_4': [0.1076, 20.2, 2019],
        '5_9': [0.01353, -12.5, 2019],
        '10_plus': [0.005721, -14.1, 2019],
        all: [0.07837, 18.1, 2019],
      },
      DEU: { '1_4': [0.1188, -25, 2019], all: [0.07664, -23.7, 2019] },
      DNK: { '1_4': [0.07933, 23.6, 2019], all: [0.05424, 20, 2019] },
      ESP: { '1_4': [0.1077, -3.8, 2019], all: [0.09263, -7.5, 2019] },
      FIN: { '5_9': [0.03174, -10.1, 2019], '10_plus': [0.02574, -23.3, 2019] },
      FRA: { '1_4': [0.1322, -13, 2019], all: [0.1032, -17.1, 2019] },
      HRV: { '1_4': [0.1122, -19.3, 2019], all: [0.0891, -19, 2019] },
      HUN: { '10_plus': [0.0304, -16.1, 2019], all: [0.09156, 18.4, 2019] },
      ITA: {
        '1_4': [0.1034, -9, 2019],
        '5_9': [0.01751, -8.9, 2019],
        '10_plus': [0.01099, -1.7, 2019],
        all: [0.08034, -10.5, 2019],
      },
      LTU: {
        '5_9': [0.02256, -11.6, 2019],
        '10_plus': [0.01037, 22.4, 2019],
        all: [0.08157, -22.6, 2019],
      },
      NLD: {
        '1_4': [0.1389, -3.4, 2019],
        '5_9': [0.03647, -22.2, 2019],
        all: [0.09095, -10.8, 2019],
      },
      PRT: {
        '1_4': [0.1016, -10.8, 2019],
        '5_9': [0.02718, -16.4, 2019],
        '10_plus': [0.01973, -12.1, 2019],
        all: [0.08031, -11.7, 2019],
      },
      SVK: { '1_4': [0.1363, -16.5, 2019], all: [0.1124, -18.8, 2019] },
      SVN: { '1_4': [0.1077, -3.7, 2019], '5_9': [0.01059, -5, 2019], all: [0.08502, -5.6, 2019] },
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Read anew at Eurostat and worked out again, with a script of its own',
  ).of({
    'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ISL ITA LTU LUX LVA MKD MLT NLD NOR POL PRT ROU SVK SVN SWE TUR':
      '1_4 5_9 10_plus all',
  }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, 2018, 2019, from its older table. We did not find out what changed',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      AUT: { '5_9': [0.04114, -56.9, 2019], '10_plus': [0.01444, -59.5, 2019] },
      BGR: { '10_plus': [0.02351, -52.1, 2019] },
      CYP: { '1_4': [0.02303, 70.7, 2019], all: [0.01795, 72.7, 2019] },
      DEU: { '10_plus': [0.009744, -51.5, 2019] },
      DNK: { '5_9': [0.0121, 61.7, 2019], '10_plus': [0.005554, 69.8, 2019] },
      EST: { '5_9': [0.051, -72.8, 2019] },
      FRA: { '5_9': [0.03124, -52.2, 2019], '10_plus': [0.01874, -66.2, 2019] },
      LVA: { '5_9': [0.02456, -53.7, 2019], '10_plus': [0.01415, -62.5, 2019] },
      MLT: { '10_plus': [0.0234, -59.7, 2019] },
      NLD: { '10_plus': [0.02292, -71, 2019] },
      NOR: { '10_plus': [0.01853, 88.1, 2019] },
      ROU: {
        '1_4': [0.1195, -53.9, 2019],
        '5_9': [0.0238, -62.5, 2019],
        '10_plus': [0.01324, -58.6, 2019],
        all: [0.09356, -51.6, 2019],
      },
      SVK: { '10_plus': [0.02847, -54.1, 2019] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Each country has one office that counts this, and the older table lacks it',
  )
    .own()
    .of({ 'BEL ISL POL SWE': '1_4 5_9 10_plus all' }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, 2018, 2019, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      BGR: {
        '1_4': [0.134, -37.3, 2019],
        '5_9': [0.0414, -40.5, 2019],
        all: [0.1059, -38.8, 2019],
      },
      CYP: { '10_plus': [0.002091, -38.7, 2019] },
      DEU: { '5_9': [0.02179, -41.1, 2019] },
      ESP: { '5_9': [0.05017, -37.2, 2019], '10_plus': [0.02513, -37.4, 2019] },
      EST: {
        '1_4': [0.1516, -47, 2019],
        '10_plus': [0.02407, -44, 2019],
        all: [0.1252, -44.7, 2019],
      },
      FIN: { '1_4': [0.1302, 40.6, 2019], all: [0.1014, 32.7, 2019] },
      HRV: { '5_9': [0.02819, -45.7, 2019], '10_plus': [0.01381, -44.8, 2019] },
      HUN: { '1_4': [0.1008, 36.6, 2019], '5_9': [0.03846, -38.8, 2019] },
      LTU: { '1_4': [0.1179, -25.8, 2019] },
      LVA: { '1_4': [0.07283, -33.7, 2019], all: [0.05934, -35.3, 2019] },
      MLT: {
        '1_4': [0.1487, -47.8, 2019],
        '5_9': [0.03879, -42.3, 2019],
        all: [0.109, -47.4, 2019],
      },
      NOR: {
        '1_4': [0.1127, 29.4, 2019],
        '5_9': [0.03774, 47.2, 2019],
        all: [0.08033, 33.1, 2019],
      },
      SVK: { '5_9': [0.04293, -49.7, 2019] },
      SVN: { '10_plus': [0.006535, -31.9, 2019] },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      GRC: {
        '1_4': [0.02758, -22.6, 2017],
        '5_9': [0.01326, -18, 2017],
        '10_plus': [0.006754, -22.6, 2017],
      },
    }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], { GRC: { all: [0.0239, -25.5, 2017] } }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, 2018, from its older table. We did not find out what changed',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      IRL: {
        '1_4': [0.04016, 160.9, 2018],
        '5_9': [0.009335, 194, 2018],
        all: [0.02935, 185.4, 2018],
      },
      LUX: { '5_9': [0.0289, -52.6, 2018], '10_plus': [0.007897, -60.9, 2018] },
    }),
  check(
    'range',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of {a}, {b}, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year', 'a', 'b'], {
      IRL: { '10_plus': [0.008586, 35, 2018, 2017, 2018] },
      MKD: {
        '1_4': [0.09873, -31.1, 2019, 2018, 2019],
        '5_9': [0.02082, -36.2, 2019, 2018, 2019],
        '10_plus': [0.01429, -41.4, 2019, 2018, 2019],
        all: [0.08181, -30.7, 2019, 2018, 2019],
      },
      TUR: { '10_plus': [0.02744, -29.3, 2018, 2017, 2018] },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, 2018, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      LUX: { '1_4': [0.109, 6.6, 2018], all: [0.07272, 2.1, 2018] },
      TUR: { '1_4': [0.1416, 0.2, 2018], '5_9': [0.03867, -23.5, 2018], all: [0.1151, 0.5, 2018] },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'From {a} to {b} over these years. No second source',
  )
    .own()
    .with(['a', 'b'], {
      USA: {
        '1_4': [0.09099, 0.1132],
        '5_9': [0.04534, 0.05255],
        '10_plus': [0.03501, 0.03922],
        '500_plus': [0.005113, 0.006805],
        all: [0.06943, 0.08559],
        under_500: [0.06966, 0.08587],
      },
    }),
];
