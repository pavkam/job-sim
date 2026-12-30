/** Spending on unemployment benefits: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.imfStateBooks,
    'IMF GFS_COFOG, GF1050_T (Unemployment benefits), S13 general government, % of GDP',
  ).of({
    ESP: {
      2007: 0.0152208,
      2008: 0.019941,
      2009: 0.0307468,
      2010: 0.0320319,
      2011: 0.03063,
      2012: 0.0333612,
      2013: 0.0314073,
      2014: 0.0266269,
      2015: 0.020755,
    },
    GRC: {
      2007: 0.00853531,
      2008: 0.00760256,
      2009: 0.0101441,
      2010: 0.0101346,
      2011: 0.0116869,
      2012: 0.0078591,
      2013: 0.00772539,
      2014: 0.00463447,
      2015: 0.00504098,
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
  ).of({ 'ESP GRC': '2007' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: large, but it goes with the crisis or with the time after it.',
  ).with(['a', 'b'], {
    ESP: { '2008': [31, 2007], '2009': [54, 2008] },
    GRC: { '2009': [33, 2008] },
  }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  ).with(['a'], {
    ESP: {
      '2010': [2009],
      '2011': [2010],
      '2012': [2011],
      '2013': [2012],
      '2014': [2013],
      '2015': [2014],
    },
    GRC: { '2008': [2007], '2010': [2009], '2011': [2010], '2013': [2012], '2015': [2014] },
  }),
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Falls by {a}% since {b}: a large jump. We did not look up why.',
  ).with(['a', 'b'], { GRC: { '2012': [33, 2011], '2014': [40, 2013] } }),
];
