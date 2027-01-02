import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const ownShares: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'A share between 0 and 1')
    .own()
    .with(['saw', 'sawYear'], {
      USA: {
        d1: [0.10237, 2022],
        d2: [0.2323, 2022],
        d3: [0.33853, 2022],
        d4: [0.48921, 2022],
        d5: [0.54316, 2022],
        d6: [0.65891, 2022],
        d7: [0.73902, 2022],
        d8: [0.83769, 2022],
        d9: [0.9084, 2022],
        d10: [0.94919, 2022],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.34 for the bottom half of usual income; our tenths together give 0.341. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off', 'saw', 'sawYear'], {
      USA: {
        d1: [0.34, -0.3, 0.10237, 2022],
        d2: [0.34, -0.3, 0.2323, 2022],
        d3: [0.34, -0.3, 0.33853, 2022],
        d4: [0.34, -0.3, 0.48921, 2022],
        d5: [0.34, -0.3, 0.54316, 2022],
      },
    }),
  check(
    'second_source',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    "Published for the lower half of families by usual income, against our tenths together. All families: 0.56 there, 0.5618 here. It can't confirm a single tenth, and it is the same survey",
    from.fedChanges2025,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      USA: {
        d1: [0.31, -1, 2025, 0.3132],
        d2: [0.31, -1, 2025, 0.3132],
        d3: [0.31, -1, 2025, 0.3132],
        d4: [0.31, -1, 2025, 0.3132],
        d5: [0.31, -1, 2025, 0.3132],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'SCF. Intersected each tied usual-income block with the ten population intervals. All ages, WGT and HEQUITY.',
    from.fedScf2025,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      d1: [0.089671, 0, 2025, 0.089671, 2025],
      d2: [0.22387, 0, 2025, 0.22387, 2025],
      d3: [0.27686, 0, 2025, 0.27686, 2025],
      d4: [0.45329, 0, 2025, 0.45329, 2025],
      d5: [0.52211, 0, 2025, 0.52211, 2025],
      d6: [0.64348, 0, 2025, 0.64348, 2025],
      d7: [0.77599, 0, 2025, 0.77599, 2025],
      d8: [0.80741, 0, 2025, 0.80741, 2025],
      d9: [0.85869, 0, 2025, 0.85869, 2025],
      d10: [0.9671, 0, 2025, 0.9671, 2025],
    },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.78 for the 50th to 90th percentile of usual income; our tenths together give 0.786. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off', 'saw', 'sawYear'], {
      USA: {
        d6: [0.78, -0.8, 0.65891, 2022],
        d7: [0.78, -0.8, 0.73902, 2022],
        d8: [0.78, -0.8, 0.83769, 2022],
        d9: [0.78, -0.8, 0.9084, 2022],
      },
    }),
  check(
    'second_source',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    "Published for the next four tenths of families by usual income, against our tenths together. All families: 0.56 there, 0.5618 here. It can't confirm a single tenth, and it is the same survey",
    from.fedChanges2025,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      USA: {
        d6: [0.77, -0.2, 2025, 0.7714],
        d7: [0.77, -0.2, 2025, 0.7714],
        d8: [0.77, -0.2, 2025, 0.7714],
        d9: [0.77, -0.2, 2025, 0.7714],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Federal Reserve Bulletin Oct 2023 box 2 gives 0.95 for the top tenth of usual income; our tenths together give 0.949. All families: bulletin 0.58, ours 0.580',
    from.fedBulletin2023,
  )
    .own()
    .with(['value', 'off', 'saw', 'sawYear'], { USA: { d10: [0.95, 0.1, 0.94919, 2022] } }),
  check(
    'second_source',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    "Published for the top tenth of families by usual income, against our tenths together. All families: 0.56 there, 0.5618 here. It can't confirm a single tenth, and it is the same survey",
    from.fedChanges2025,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: { d10: [0.97, 0.3, 2025, 0.9671] } }),
];
