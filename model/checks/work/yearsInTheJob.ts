import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const yearsInTheJob: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We guessed 43 known countries in the same way, each as if it weren’t known. The guesses were off by 20% on average. Hardly any of the known countries is poor',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CHN CIV CMR COD COG COM CPV CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR KAZ KGZ KHM KWT LAO LBN LBR LBY LCA LSO MAC MAR MDA MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'This way was tried on 34 countries, not on this one',
  )
    .own()
    .of({ 'AUS CAN CHL COL CRI MEX NZL': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The year before, {a}, had {b}. No second source',
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a', 'b'], {
      AUT: [9.733, 0.4, 2024, 9.697, 2024, 9.733],
      BEL: [10.531, 1.3, 2024, 10.389, 2024, 10.531],
      BGR: [9.575, 0.5, 2024, 9.528, 2024, 9.575],
      BRA: [6.969, -0.9, 2023, 7.033, 2023, 6.969],
      CHE: [7.589, 0.2, 2024, 7.575, 2024, 7.589],
      CYP: [9.34, 0.5, 2024, 9.297, 2024, 9.34],
      CZE: [10.731, 0.4, 2024, 10.683, 2024, 10.731],
      DEU: [10.115, 1.6, 2024, 9.952, 2024, 10.115],
      DNK: [7.147, 0.1, 2024, 7.14, 2024, 7.147],
      ESP: [9.686, 1.9, 2024, 9.501, 2024, 9.686],
      EST: [8.134, -0.6, 2024, 8.186, 2024, 8.134],
      FIN: [8.282, 1.2, 2024, 8.183, 2024, 8.282],
      FRA: [10.283, 0.3, 2024, 10.248, 2024, 10.283],
      GRC: [10.907, 1, 2024, 10.801, 2024, 10.907],
      HRV: [10.849, 1.6, 2024, 10.674, 2024, 10.849],
      HUN: [8.941, -0.7, 2024, 9.006, 2024, 8.941],
      IRL: [8.213, 1.2, 2024, 8.115, 2024, 8.213],
      ISL: [6.974, -4, 2024, 7.256, 2024, 6.974],
      ITA: [11.79, -3, 2024, 12.143, 2024, 11.79],
      KOR: [6.382, -2.7, 2024, 6.552, 2024, 6.382],
      LTU: [9.095, 2.4, 2024, 8.88, 2024, 9.095],
      LUX: [10.282, 2.1, 2024, 10.066, 2024, 10.282],
      LVA: [9.138, 0.4, 2024, 9.103, 2024, 9.138],
      MLT: [7.352, -0.7, 2024, 7.407, 2024, 7.352],
      NLD: [8.055, 3.2, 2024, 7.8, 2024, 8.055],
      NOR: [7.481, -1.1, 2024, 7.565, 2024, 7.481],
      POL: [9.934, 1.3, 2024, 9.802, 2024, 9.934],
      PRT: [11.417, 1.7, 2024, 11.226, 2024, 11.417],
      ROU: [9.783, -3.3, 2024, 10.103, 2024, 9.783],
      SVK: [10.698, -1.8, 2024, 10.89, 2024, 10.698],
      SVN: [11.346, -1.5, 2024, 11.516, 2024, 11.346],
      SWE: [8.222, -1.1, 2024, 8.313, 2024, 8.222],
      TUR: [5.638, -1.9, 2024, 5.747, 2024, 5.638],
    }),
  check('range', 'no_second_source', 'researcher-2', '2026-12-30', 'One year only')
    .own()
    .of({ GBR: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'Catalog {a}, variable V{b}: {c} months, the plain average of {d} answers. It asks people in towns only, and also those with a business of their own, who tend to stay longer',
    from.wbStepHouseholds,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a', 'b', 'c', 'd'], {
      GHA: [7.28, 14, 2013, 6.39, 2015, 5153, 87.4, 2181],
      KEN: [4.53, -29.1, 2013, 6.39, 2226, 2466, 54.39, 2419],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'The ministry’s survey has 12.7 years for ordinary employees and 6.5 for those with short hours, in companies with ten employees or more',
    from.mhlwWageStructure2025,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { JPN: [12.7, 14.3, 2025, 11.11] }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'Catalog {a}, variable V{b}: {c} months, the plain average of {d} answers. It asks people in towns only, and also those with a business of their own, who tend to stay longer. That alone need not explain so much: our guess may be too low',
    from.wbStepHouseholds,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a', 'b', 'c', 'd'], {
      LKA: [10.46, 63.7, 2012, 6.39, 2017, 7615, 125.54, 1657],
      VNM: [9.5, 48.7, 2012, 6.39, 2018, 2403, 114.03, 2385],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-31',
    'Worked out from the OECD’s lengths of time, with the usual years in each of other countries. The OECD counts more people under one year. Both rest on the same survey',
    from.oecdTenureBands,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: [7.53, 9, 2024, 6.91] }),
];
