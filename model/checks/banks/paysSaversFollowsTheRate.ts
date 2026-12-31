import { check, type Check } from '../../kit/check';

export const paysSaversFollowsTheRate: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Calculated again from 2022-01 on it is {a}',
  )
    .own()
    .with(['a'], {
      AUT: [0.29],
      BEL: [0.17],
      DEU: ['0.20'],
      EST: ['0.30'],
      FIN: [0.26],
      FRA: [0.25],
      ITA: [0.14],
      LTU: [0.17],
      LUX: [0.43],
      LVA: [0.18],
      NLD: [0.28],
      SVK: [0.12],
    }),
];
