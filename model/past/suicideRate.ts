/** Suicides in a year: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('modelled', from.wbWdiSuicide, 'World Bank WDI indicator SH.STA.SUIC.P5', {
    note: 'WHO Global Health Estimate as published by the World Bank, crude rate',
  }).of({
    ESP: {
      2007: 7.38,
      2008: 7.78,
      2009: 7.64,
      2010: 7.01,
      2011: 7.1,
      2012: 7.74,
      2013: 8.5,
      2014: 8.6,
      2015: 7.97,
    },
    GRC: {
      2007: 2.91,
      2008: 3.31,
      2009: 3.49,
      2010: 3.4,
      2011: 4.31,
      2012: 4.7,
      2013: 4.93,
      2014: 5.3,
      2015: 4.94,
    },
    USA: {
      2007: 12.31,
      2008: 12.65,
      2009: 12.82,
      2010: 13.2,
      2011: 13.44,
      2012: 13.67,
      2013: 13.7,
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
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by 27% since 2010: a large jump. We did not look up why.',
  ).of({ GRC: '2011' }),
];
