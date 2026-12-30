/** Homicides in a year: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.wbWdiHomicide, 'World Bank WDI indicator VC.IHR.PSRC.P5', {
    note: 'UNODC data as published by the World Bank',
  }).of({
    ESP: {
      2007: 1.059,
      2008: 0.88,
      2009: 0.883,
      2010: 0.856,
      2011: 0.819,
      2012: 0.774,
      2013: 0.644,
      2014: 0.691,
      2015: 0.647,
    },
    GRC: {
      2007: 1.177,
      2008: 1.3,
      2009: 1.368,
      2010: 1.582,
      2011: 1.656,
      2012: 1.502,
      2013: 1.395,
      2014: 0.982,
      2015: 0.859,
    },
    USA: {
      2007: 5.674,
      2008: 5.399,
      2009: 4.999,
      2010: 4.733,
      2011: 4.668,
      2012: 4.685,
      2013: 4.473,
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
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Falls by 30% since 2013: a large jump. We did not look up why.',
  ).of({ GRC: '2014' }),
];
