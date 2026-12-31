import { check, type Check } from '../../kit/check';

export const paysTimeSaversFollowsTheRate: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Calculated again from 2015 on it is {a}')
    .own()
    .with(['a'], {
      ARG: [0.87],
      BRA: [0.97],
      CHE: [0.68],
      CHL: [1.02],
      COL: [0.98],
      CZE: [0.24],
      HUN: [1.11],
      IDN: [0.72],
      KOR: [0.92],
      MAR: [0.31],
      MEX: [0.66],
      MKD: [0.18],
      MYS: ['1.00'],
      NOR: [0.63],
      NZL: ['0.90'],
      ROU: [0.84],
      RUS: [0.85],
      TUR: [0.91],
      ZAF: [0.75],
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Calculated again from 2022-01 on it is {a}',
  )
    .own()
    .with(['a'], {
      AUT: [0.48],
      BEL: [0.61],
      DEU: [0.38],
      ESP: [0.39],
      EST: [0.55],
      FIN: [0.48],
      FRA: ['0.30'],
      IRL: [0.56],
      ITA: [0.46],
      LTU: ['0.50'],
      LUX: [0.64],
      LVA: [0.53],
      MLT: [0.22],
      NLD: [0.28],
      SVK: [0.38],
    }),
  check(
    'range',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Calculated again from 2015 on it is {a}: it is not steady over time',
  )
    .own()
    .with(['a'], { HKG: [0.11], KWT: [0.36], THA: [0.71] }),
];
