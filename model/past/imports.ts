/** Bought abroad: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'NE.IMP.GNFS.ZS').of({
    ESP: {
      2007: 0.3170385164,
      2008: 0.3028032275,
      2009: 0.2385129405,
      2010: 0.2686555663,
      2011: 0.2912341278,
      2012: 0.2925429841,
      2013: 0.2891331563,
      2014: 0.3017992221,
      2015: 0.3028335627,
    },
    GRC: {
      2007: 0.3277749435,
      2008: 0.3432049163,
      2009: 0.2764807739,
      2010: 0.291936888,
      2011: 0.3098539644,
      2012: 0.334283897,
      2013: 0.3262752878,
      2014: 0.3391849087,
      2015: 0.3308528616,
    },
    USA: {
      2007: 0.1654822627,
      2008: 0.174419436,
      2009: 0.1382730858,
      2010: 0.1587852751,
      2011: 0.1727901479,
      2012: 0.1703778831,
      2013: 0.163878144,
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
  ).of({ 'ESP GRC USA': '2007' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  ).with(['a'], {
    ESP: {
      '2008': [2007],
      '2009': [2008],
      '2010': [2009],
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
    USA: {
      '2008': [2007],
      '2009': [2008],
      '2010': [2009],
      '2011': [2010],
      '2012': [2011],
      '2013': [2012],
    },
  }),
];
