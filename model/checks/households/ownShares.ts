import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownShares: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'A share between 0 and 1')
    .own()
    .of({ USA: every(10) }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.34 for the bottom half of usual income; our tenths together give 0.341. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off'], {
      USA: {
        d1: [0.34, -0.3],
        d2: [0.34, -0.3],
        d3: [0.34, -0.3],
        d4: [0.34, -0.3],
        d5: [0.34, -0.3],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.78 for the 50th to 90th percentile of usual income; our tenths together give 0.786. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off'], {
      USA: { d6: [0.78, -0.8], d7: [0.78, -0.8], d8: [0.78, -0.8], d9: [0.78, -0.8] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.95 for the top tenth of usual income; our tenths together give 0.949. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off'], { USA: { d10: [0.95, 0.1] } }),
];
