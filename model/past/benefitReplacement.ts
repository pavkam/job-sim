/** Benefits as a share of earlier pay: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'modelled',
    from.oecdNrr,
    'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration month 2 (else 1); net of tax, with social assistance',
    { note: 'Calculated by the OECD tax-benefit model from the rules in force' },
  ).of({
    ESP: {
      2007: 0.62,
      2008: 0.61,
      2009: 0.6,
      2010: 0.6,
      2011: 0.58,
      2012: 0.58,
      2013: 0.56,
      2014: 0.56,
      2015: 0.56,
    },
    GRC: {
      2007: 0.31,
      2008: 0.38,
      2009: 0.37,
      2010: 0.36,
      2011: 0.36,
      2012: 0.29,
      2013: 0.31,
      2014: 0.3,
      2015: 0.31,
    },
    USA: { 2007: 0.53, 2008: 0.53, 2009: 0.5, 2010: 0.49, 2011: 0.47, 2012: 0.46, 2013: 0.46 },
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
