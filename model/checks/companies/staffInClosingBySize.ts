import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const staffInClosingBySize: readonly Check[] = [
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
      AUT: { '1_4': [0.09829, -22.3, 2019] },
      CYP: {
        '1_4': [0.01564, 22.7, 2019],
        '5_9': [0.003223, 5.9, 2019],
        all: [0.004672, 6.7, 2019],
      },
      CZE: {
        '1_4': [0.06916, 11.3, 2019],
        '5_9': [0.01323, -14.5, 2019],
        '10_plus': [0.002608, -21.8, 2019],
        all: [0.01157, 9.4, 2019],
      },
      ESP: { '1_4': [0.1005, -10.2, 2019] },
      FIN: {
        '1_4': [0.08403, 19.5, 2019],
        '5_9': [0.03029, -11.3, 2019],
        all: [0.03012, -23.8, 2019],
      },
      HUN: { '10_plus': [0.02676, 19.1, 2019], all: [0.04445, 1.2, 2019] },
      ITA: {
        '1_4': [0.06469, -9.6, 2019],
        '5_9': [0.01645, -7.7, 2019],
        '10_plus': [0.005468, 24.5, 2019],
        all: [0.02015, -9.6, 2019],
      },
      LTU: {
        '1_4': [0.08411, -14.2, 2019],
        '5_9': [0.02187, -11.7, 2019],
        all: [0.01568, 1.5, 2019],
      },
      NLD: { '1_4': [0.1044, -6.5, 2019], '5_9': [0.03426, -20.7, 2019] },
      NOR: { '1_4': [0.1043, 21.4, 2019] },
      PRT: { '1_4': [0.08111, -13.5, 2019], all: [0.02528, -12.2, 2019] },
      SVK: { '1_4': [0.1158, -21.7, 2019] },
      SVN: {
        '1_4': [0.06969, -5.2, 2019],
        '5_9': [0.0105, -4.8, 2019],
        '10_plus': [0.002741, -24, 2019],
        all: [0.0149, -11.6, 2019],
      },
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
      AUT: { '5_9': [0.03992, -57.7, 2019], '10_plus': [0.004537, -59.1, 2019] },
      BGR: { '10_plus': [0.01253, -55.8, 2019] },
      CYP: { '10_plus': [0.001402, -65.3, 2019] },
      DEU: { '10_plus': [0.002907, -56.5, 2019] },
      DNK: { '5_9': [0.01177, 60.9, 2019] },
      EST: { '5_9': [0.04938, -72.3, 2019], '10_plus': [0.01067, -51.7, 2019] },
      FRA: {
        '5_9': [0.03009, -54.7, 2019],
        '10_plus': [0.01069, -80.4, 2019],
        all: [0.02956, -67.3, 2019],
      },
      LTU: { '10_plus': [0.004541, 53.9, 2019] },
      LVA: { '10_plus': [0.007958, -70.4, 2019], all: [0.02089, -52.3, 2019] },
      MLT: { '10_plus': [0.01352, -66.8, 2019], all: [0.03194, -53.4, 2019] },
      NLD: { '10_plus': [0.01397, -85.8, 2019], all: [0.02113, -59.8, 2019] },
      NOR: { '10_plus': [0.01177, 98.2, 2019], all: [0.02391, 53.8, 2019] },
      ROU: { '1_4': [0.09053, -54.3, 2019], '5_9': [0.02314, -62.5, 2019] },
      SVK: { '5_9': [0.04271, -50.5, 2019], '10_plus': [0.0164, -57.9, 2019] },
    }),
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
      AUT: { all: [0.02077, -36.7, 2019] },
      BGR: {
        '1_4': [0.1049, -35.4, 2019],
        '5_9': [0.03962, -40.1, 2019],
        all: [0.03029, -41.8, 2019],
      },
      DEU: {
        '1_4': [0.08814, -28.4, 2019],
        '5_9': [0.02119, -41.3, 2019],
        all: [0.01261, -35.8, 2019],
      },
      DNK: {
        '1_4': [0.06229, 27.1, 2019],
        '10_plus': [0.003366, 35.1, 2019],
        all: [0.009482, 26.2, 2019],
      },
      ESP: {
        '5_9': [0.04892, -37.6, 2019],
        '10_plus': [0.008324, -34.8, 2019],
        all: [0.03175, -27, 2019],
      },
      EST: { '1_4': [0.1241, -39.6, 2019], all: [0.03462, -37.1, 2019] },
      FIN: { '10_plus': [0.02073, -39.7, 2019] },
      FRA: { '1_4': [0.1134, -47.2, 2019] },
      HRV: {
        '1_4': [0.09147, -28.3, 2019],
        '5_9': [0.0275, -44.8, 2019],
        '10_plus': [0.005128, -37.1, 2019],
        all: [0.02236, -28.4, 2019],
      },
      HUN: { '1_4': [0.08744, 26.8, 2019], '5_9': [0.03842, -38.3, 2019] },
      LVA: { '1_4': [0.06436, -36, 2019], '5_9': [0.02699, -49.6, 2019] },
      MLT: { '1_4': [0.1351, -48.1, 2019], '5_9': [0.03922, -44, 2019] },
      NOR: { '5_9': [0.03678, 49.2, 2019] },
      ROU: { '10_plus': [0.006761, -45.5, 2019], all: [0.01969, -48.2, 2019] },
      SVK: { all: [0.03459, -38.3, 2019] },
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
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of 2017, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year'], {
      GRC: {
        '1_4': [0.0166, 15.1, 2017],
        '5_9': [0.01156, -5.8, 2017],
        '10_plus': [0.003309, -16.2, 2017],
        all: [0.007439, 3.2, 2017],
      },
    }),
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
        '1_4': [0.0379, 147, 2018],
        '5_9': [0.01001, 173.1, 2018],
        all: [0.009225, 97.4, 2018],
      },
      LUX: { '5_9': [0.0265, -52.8, 2018], '10_plus': [0.002568, -65.8, 2018] },
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The same office before the pandemic, mean of {a}, {b}, from its older table',
    from.eurostatBd9fhSzClR2,
  )
    .own()
    .with(['value', 'off', 'year', 'a', 'b'], {
      IRL: { '10_plus': [0.00506, -11.8, 2018, 2017, 2018] },
      LUX: { '1_4': [0.08894, -22.8, 2018, 2017, 2018] },
      PRT: {
        '5_9': [0.02802, -20.5, 2019, 2018, 2019],
        '10_plus': [0.01296, -5.6, 2019, 2018, 2019],
      },
      TUR: {
        '1_4': [0.1192, -0.6, 2018, 2017, 2018],
        '5_9': [0.03903, -23.8, 2018, 2017, 2018],
        all: [0.03974, -10.4, 2018, 2017, 2018],
      },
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
      LUX: { all: [0.01262, -40.6, 2018, 2017, 2018] },
      MKD: {
        '1_4': [0.07545, -30.7, 2019, 2018, 2019],
        '5_9': [0.02037, -36.6, 2019, 2018, 2019],
        '10_plus': [0.008197, -45.6, 2019, 2018, 2019],
        all: [0.02461, -34, 2019, 2018, 2019],
      },
      TUR: { '10_plus': [0.01724, -36.6, 2018, 2017, 2018] },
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
        '1_4': [0.07076, 0.08939],
        '5_9': [0.04412, 0.05079],
        '10_plus': [0.0125, 0.014],
        '500_plus': [0.001618, 0.002813],
        all: [0.01748, 0.01917],
        under_500: [0.03428, 0.03855],
      },
    }),
];
