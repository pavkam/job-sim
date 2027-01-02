import { check, type Check } from '../../kit/check';

export const placeStaysEmpty: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'From the published rates in place of the numbers it would be {a} months. No second publisher counts both for this country as far as we know.',
  )
    .own()
    .with(['a'], {
      AUT: [2.38],
      BEL: [3.04],
      BGR: [1.18],
      CHE: [1.05],
      CYP: [1.47],
      CZE: [5.1],
      DEU: [2.32],
      ESP: [0.364],
      EST: [1.04],
      FIN: [0.891],
      FRA: [1.5],
      GRC: [1.38],
      HRV: [1.41],
      HUN: [2.16],
      IRL: [0.763],
      ISL: [1.39],
      LTU: [1.25],
      LUX: [1.32],
      LVA: [1.71],
      MKD: [1.75],
      MLT: [2.65],
      NLD: [2.01],
      NOR: [1.75],
      POL: [1.05],
      PRT: [0.688],
      ROU: [1.77],
      SVK: [1.61],
      SVN: [2.13],
      SWE: [1.15],
      TUR: [0.27],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Canada as far as we know.',
  )
    .own()
    .of({ CAN: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Nobody else counts both for Japan as far as we know.',
  )
    .own()
    .of({ JPN: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'job-shock-dev',
    '2027-01-02',
    'Nobody else counts both for Japan as far as we know. The counts of 2024 and 2025 were read in both reports of 2025, those of earlier years stand as they were',
  )
    .own()
    .of({ JPN: 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The statistics office doesn’t let programs read its tables.',
  )
    .own()
    .of({ USA: 'whole' }),
];
