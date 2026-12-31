/** Sold abroad: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'NE.EXP.GNFS.ZS').of({
    ESP: {
      2007: 0.2592309713,
      2008: 0.2554780876,
      2009: 0.2298539595,
      2010: 0.2582781334,
      2011: 0.2938841011,
      2012: 0.3129973628,
      2013: 0.3275545702,
      2014: 0.3321933993,
      2015: 0.3329868496,
    },
    GRC: {
      2007: 0.2174818747,
      2008: 0.22784792,
      2009: 0.1872988201,
      2010: 0.217288294,
      2011: 0.2530759935,
      2012: 0.2896582203,
      2013: 0.3032719844,
      2014: 0.3251504558,
      2015: 0.321863593,
    },
    USA: {
      2007: 0.114637893,
      2008: 0.1242584392,
      2009: 0.1093221906,
      2010: 0.1234135543,
      2011: 0.1356346378,
      2012: 0.1364405127,
      2013: 0.1355349188,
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
