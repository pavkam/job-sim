/** Share of the unemployed who have looked for a year or more: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.workSurveys,
    'UNE_TUNE_SEX_AGE_DUR_NB_A; DUR_AGGREGATE_MGE12 / DUR_AGGREGATE_TOTAL; survey BA:{a}',
    { note: 'Unemployed for 12 months or more as a share of all unemployed.' },
  ).with(['a'], {
    ESP: {
      2007: [0.209694, 2244],
      2008: [0.17363, 2244],
      2009: [0.232649, 2244],
      2010: [0.356997, 2244],
      2011: [0.416264, 2244],
      2012: [0.439413, 2244],
      2013: [0.484, 2244],
      2014: [0.514873, 2244],
      2015: [0.500468, 2244],
    },
    GRC: {
      2007: [0.529039, 317],
      2008: [0.504197, 317],
      2009: [0.431994, 317],
      2010: [0.473765, 317],
      2011: [0.517305, 317],
      2012: [0.61028, 317],
      2013: [0.688722, 317],
      2014: [0.752855, 317],
      2015: [0.753155, 317],
    },
    USA: {
      2007: [0.099341, 453],
      2008: [0.10629, 453],
      2009: [0.162715, 453],
      2010: [0.289846, 453],
      2011: [0.312855, 453],
      2012: [0.292917, 453],
      2013: [0.258831, 453],
    },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  )
    .own()
    .of({ 'ESP GRC USA': '2007' }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Eurostat lfsa_upgan, people aged 15 and over, out of work for 12 months or more. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatLfsEpisodes,
  )
    .own()
    .with(['value', 'off'], { ESP: { '2007': [0.204, 0.57] } }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  )
    .own()
    .with(['a'], {
      ESP: {
        '2008': [2007],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
        '2014': [2013],
        '2015': [2014],
      },
      GRC: {
        '2008': [2007],
        '2009': [2008],
        '2010': [2009],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
        '2014': [2013],
        '2015': [2014],
      },
      USA: { '2008': [2007], '2011': [2010], '2012': [2011], '2013': [2012] },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Long-term unemployed as a share of the unemployed, ILOSTAT against Eurostat lfsa_ugad (unemployed by duration, age 15 to 74). Ours {a}, second source {b}. Difference in percentage points; 3 or less counts as agreeing.',
    from.eurostatUgadReview,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      ESP: {
        '2008': [0.1799, -0.63, 17.36, 17.99],
        '2009': [0.23802, -0.54, 23.26, '23.80'],
        '2010': [0.36626, -0.93, '35.70', 36.63],
        '2011': [0.41592, 0.03, 41.63, 41.59],
        '2012': [0.44371, -0.43, 43.94, 44.37],
        '2014': [0.5285, -1.36, 51.49, 52.85],
        '2015': [0.51606, -1.56, 50.05, 51.61],
      },
      GRC: {
        '2009': [0.40479, 2.72, '43.20', 40.48],
        '2010': [0.44729, 2.65, 47.38, 44.73],
        '2011': [0.49467, 2.26, 51.73, 49.47],
        '2012': [0.5915, 1.88, 61.03, 59.15],
        '2014': [0.73588, 1.7, 75.29, 73.59],
        '2015': [0.73141, 2.17, 75.32, 73.14],
      },
    }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: large, but it goes with the crisis or with the time after it.',
  )
    .own()
    .with(['a', 'b'], {
      ESP: { '2009': [34, 2008], '2010': [53, 2009] },
      USA: { '2009': [53, 2008], '2010': [78, 2009] },
    }),
  check(
    'second_source',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Eurostat lfsa_upgan, people aged 15 and over, out of work for 12 months or more. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. We found no reason for the gap. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatLfsEpisodes,
  )
    .own()
    .with(['value', 'off'], { ESP: { '2013': [0.497, -1.3] }, GRC: { '2013': [0.673, 1.57] } }),
  check(
    'second_source',
    'differs_open',
    'reviewer-1',
    '2026-12-29',
    'Long-term unemployed as a share of the unemployed, ILOSTAT against Eurostat lfsa_ugad (unemployed by duration, age 15 to 74). Ours 52.90, second source 49.87. Difference in percentage points; 3 or less counts as agreeing. We found no reason for the gap.',
    from.eurostatUgadReview,
  )
    .own()
    .with(['value', 'off'], { GRC: { '2007': [0.49869, 3.04] } }),
  check(
    'second_source',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Eurostat lfsa_upgan, people aged 15 and over, out of work for 12 months or more. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. We found no reason for the gap. The OECD has 47.1%. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatLfsEpisodes,
  )
    .own()
    .with(['value', 'off'], { GRC: { '2008': [0.473, 3.12] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'OECD, incidence of unemployment by duration, one year or over, all ages. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. Difference in percentage points; 1 or less counts as agreeing.',
    from.oecdDurI,
  )
    .own()
    .with(['value', 'off'], { USA: { '2007': [0.0995053, -0.02], '2009': [0.16252, 0.02] } }),
];
