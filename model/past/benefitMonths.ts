/** How long unemployment benefits last: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'modelled',
    from.oecdNrr,
    'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration months 1 to 60; last month with a rate of at least 90% of the month-2 rate',
    { note: 'Every month the OECD gives, from 1 to 60', method: method.benefitMonths },
  ).of({
    GRC: {
      2015: 12,
      2007: 12,
      2008: 12,
      2009: 12,
      2010: 12,
      2011: 12,
      2012: 12,
      2013: 12,
      2014: 12,
    },
    ESP: {
      2013: 24,
      2014: 24,
      2015: 24,
      2012: 24,
      2007: 24,
      2008: 24,
      2009: 24,
      2010: 24,
      2011: 24,
    },
    USA: { 2007: 6, 2008: 13, 2009: 18, 2010: 22, 2011: 22, 2012: 20, 2013: 13 },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  ).of({ 'GRC ESP USA': '2007' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  ).with(['a'], {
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
    USA: { '2010': [2009], '2011': [2010], '2012': [2011] },
  }),
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: a large jump. We did not look up why.',
  ).with(['a', 'b'], { USA: { '2008': [117, 2007], '2009': [38, 2008] } }),
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Falls by 35% since 2012: a large jump. We did not look up why.',
  ).of({ USA: '2013' }),
];
