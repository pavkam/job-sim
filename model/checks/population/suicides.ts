import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const suicides: readonly Check[] = [
  check(
    'source_reread',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({
    'AFG AGO ALB ARE ARM ATG AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CAF CHN CIV CMR COD COG COM CPV CUB DJI DOM DZA ECU EGY ERI ETH FJI FSM GAB GHA GIN GMB GNB GNQ GRD GTM GUY HND HTI IDN IND IRN IRQ JAM JOR KAZ KEN KGZ KHM KIR KWT LAO LBN LBR LBY LCA LKA LSO MAR MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NPL OMN PAK PAN PHL PNG PRI PRK PRY PSE QAT RWA SAU SDN SEN SGP SLB SLE SLV SOM SSD STP SUR SWZ SYC SYR TCD TGO THA TJK TKM TLS TON TTO TUN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM YEM ZMB ZWE':
      'whole',
  }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-29',
    'Differs by {a}%: ours (WHO estimate via the World Bank) {b}, registered suicides (OECD) {c} per 100,000; same year. The WHO adds part of the deaths of undetermined intent, which the OECD table does not give, so this could not be tested.',
    from.oecdCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c'], {
      ARG: [6.3, 20.7, 21, 7.94, 6.3],
      COL: [6, 21, 21, 4.96, 6],
      PER: [2.4, 55.8, 56, 1.54, 2.4],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Within 15%: ours (WHO estimate via the World Bank) {a}, registered suicides (OECD) {b} per 100,000; same year.',
    from.oecdCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      AUS: [12.3, 6, 13.08, 12.3],
      BRA: [7.3, 3.8, 7.59, 7.3],
      CAN: [9.8, 3.8, 9.44, 9.8],
      CHL: [8, 4, 7.69, 8],
      CRI: [7.4, 8.2, 8.06, 7.4],
      ISR: [4.2, 3.9, 4.37, 4.2],
      JPN: [16.2, 7.1, 17.43, 16.2],
      KOR: [25.8, 6.3, 27.53, 25.8],
      MEX: [6.5, 6.5, 6.95, 6.5],
      USA: [14.5, 7.2, 15.63, 14.5],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Within 15%: ours (WHO estimate via the World Bank) {a}, registered suicides {b}, deaths of undetermined intent {c} per 100,000; same year.',
    from.eurostatCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c'], {
      AUT: [12.34, 15, 14.51, 12.34, 5.61],
      BGR: [8.16, 14.2, 9.51, 8.16, 5.23],
      CZE: [11.66, 12.5, 13.33, 11.66, 5.55],
      DEU: [11.15, 13.6, 12.9, 11.15, 2.22],
      DNK: [9.46, 9.6, 10.46, 9.46, 0.85],
      ESP: [8.39, 3.8, 8.72, 8.39, 0.13],
      EST: [14.05, 6, 14.94, 14.05, 3.08],
      FIN: [13.43, 7.8, 14.57, 13.43, 1.71],
      GRC: [4.4, 6, 4.68, 4.4, 1.11],
      HRV: [14.76, 5.9, 15.68, 14.76, 3.87],
      HUN: [16, 2.7, 16.45, 16, 2.27],
      IRL: [8.96, 4.8, 8.55, 8.96, 0.1],
      ITA: [6.43, 8, 6.99, 6.43, 0.01],
      LTU: [20.21, 8.6, 22.12, 20.21, 6.82],
      LVA: [13.64, 10.3, 15.21, 13.64, 8.23],
      MLT: [6.75, 4.3, 6.47, 6.75, 0.19],
      NLD: [10.69, 7, 11.5, 10.69, 0.2],
      NOR: [11.93, 9.6, 13.19, 11.93, 0.2],
      POL: [12.29, 10.1, 13.67, 12.29, 4.38],
      ROU: [9.4, 2.3, 9.62, 9.4, 1.76],
      SRB: [12.96, 14.4, 15.14, 12.96, 4.4],
      SVN: [20.63, 9.4, 18.85, 20.63, 1.19],
      SWE: [11.87, 14.2, 13.84, 11.87, 2.74],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'Ours is higher, and lies between the registered suicides and registered suicides plus deaths of undetermined intent, which the WHO partly counts as suicide: ours (WHO estimate via the World Bank) {a}, registered suicides {b}, deaths of undetermined intent {c} per 100,000; same year.',
    from.eurostatCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c'], {
      BEL: [14.28, 22.2, 18.36, 14.28, 5.85],
      ISL: [9.93, 16.6, 11.91, 9.93, 2.15],
      PRT: [9.01, 21.8, 11.52, 9.01, 2.47],
      SVK: [7.38, 25.5, 9.91, 7.38, 16.19],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-29',
    'Differs by {a}% and the deaths of undetermined intent do not account for it: ours (WHO estimate via the World Bank) {b}, registered suicides {c}, deaths of undetermined intent {d} per 100,000; same year.',
    from.eurostatCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c', 'd'], {
      CHE: [11.65, 16.9, 17, 14.02, 11.65, 1.69],
      CYP: [2.55, 15.6, 16, 3.02, 2.55, 0.11],
      FRA: [13.24, 20.1, 20, 16.58, 13.24, 2.24],
      LUX: [5.94, 27.7, 28, 8.22, 5.94, 0],
      TUR: [4.98, 85.1, 85, 2.69, 4.98, 0.02],
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    'Ours is higher, and lies between the registered suicides and registered suicides plus deaths of undetermined intent, which the WHO partly counts as suicide: ours (WHO estimate via the World Bank) 9.55, registered suicides 8.08, deaths of undetermined intent 1.64 per 100,000; second source year 2018, ours 2021.',
    from.eurostatCausesOfDeath,
  )
    .own()
    .with(['value', 'off'], { GBR: [8.08, 15.4] }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Within 15%: ours (WHO estimate via the World Bank) {a}, registered suicides {b}, deaths of undetermined intent {c} per 100,000; second source year {d}, ours 2021.',
    from.eurostatCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c', 'd'], {
      GEO: [5.63, 10.4, 5.1, 5.63, 0.89, 2023],
      MDA: [14.22, 0.6, 14.14, 14.22, 6.14, 2022],
    }),
  check(
    'recalculated',
    'agrees',
    'developer-2',
    '2026-12-29',
    'Worked out again from the words of the method by someone who did not enter it',
  ).with(['value', 'off'], {
    GUM: [12.5, 0],
    HKG: [12.5, 0],
    MAC: [12.5, 0],
    NCL: [12.5, 0],
    PYF: [12.5, 0],
  }),
  check('range', 'agrees', 'reviewer-1', '2026-12-29', 'Between 0 and 100 (per 100,000).').with(
    ['saw'],
    { GUM: [13.3], HKG: [13.3], MAC: [13.3], NCL: [13.3], PYF: [13.3] },
  ),
  check(
    'second_source',
    'no_second_source',
    'reviewer-1',
    '2026-12-29',
    'Estimated by method gap_median_peers; it fills a gap, so no published series exists to compare with. Checked only for range.',
  ).of({ 'GUM HKG MAC NCL PYF': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'Within 15%: ours (WHO estimate via the World Bank) 11.92, registered suicides (OECD) 12.7 per 100,000; second source year 2018, ours 2021.',
    from.oecdCausesOfDeath,
  )
    .own()
    .with(['value', 'off'], { NZL: [12.7, 6.5] }),
  check(
    'second_source',
    'differs_open',
    'researcher-3',
    '2026-12-29',
    'Differs by {a}%: ours (WHO estimate via the World Bank) {b}, registered suicides (OECD) {c} per 100,000; second source year {d}, ours 2021. The WHO adds part of the deaths of undetermined intent, which the OECD table does not give, so this could not be tested.',
    from.oecdCausesOfDeath,
  )
    .own()
    .with(['value', 'off', 'a', 'b', 'c', 'd'], {
      RUS: [11.6, 45.7, 46, 21.37, 11.6, 2019],
      ZAF: [0.3, 98.7, 99, 22.3, 0.3, 2020],
    }),
  check(
    'source_reread',
    'agrees',
    'developer-2',
    '2026-12-29',
    'World Bank SH.STA.SUIC.P5, world, newest year, read again',
    from.wbWdiSuicide,
  ).with(['value', 'off'], { WLD: [9.13018, 0] }),
];
