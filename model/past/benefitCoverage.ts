/** Share of the unemployed who receive unemployment benefits: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.iloSiq, 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE').of({
    ESP: { 2014: 0.453, 2013: 0.4, 2011: 0.532, 2010: 0.63, 2009: 0.623, 2008: 0.674, 2007: 0.739 },
    GRC: { 2014: 0.21, 2011: 0.286, 2010: 0.308, 2009: 0.577, 2008: 0.58, 2007: 0.539 },
    USA: { 2011: 0.272, 2010: 0.306, 2009: 0.404, 2008: 0.37, 2007: 0.359 },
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
      '2013': [2011],
      '2014': [2013],
    },
    GRC: { '2008': [2007], '2009': [2008], '2011': [2010], '2014': [2011] },
    USA: { '2008': [2007], '2009': [2008], '2010': [2009], '2011': [2010] },
  }),
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Falls by 47% since 2009: a large jump. We did not look up why.',
  ).of({ GRC: '2010' }),
];
