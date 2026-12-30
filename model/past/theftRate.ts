/** Recorded thefts, burglaries and robberies in a year: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatCrimOffCat,
    'Eurostat crim_off_cat, unit=P_HTHAB, sum of ICCS0502, ICCS0501 and ICCS0401',
    { note: 'Offences recorded by the police', method: method.theftSum },
  ).of({
    ESP: {
      2008: 905.6,
      2009: 796.2,
      2010: 1006.3,
      2011: 967.9,
      2012: 1048.2,
      2013: 1012.4,
      2014: 927.8,
      2015: 1002.8,
    },
    GRC: {
      2008: 851.6,
      2009: 944.6,
      2010: 1132.6,
      2011: 1229.6,
      2012: 1135.8,
      2013: 980.5,
      2014: 898.3,
      2015: 969.4,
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
  ).of({ 'ESP GRC': '2008' }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  ).with(['a'], {
    ESP: {
      '2009': [2008],
      '2011': [2010],
      '2012': [2011],
      '2013': [2012],
      '2014': [2013],
      '2015': [2014],
    },
    GRC: {
      '2009': [2008],
      '2010': [2009],
      '2011': [2010],
      '2012': [2011],
      '2013': [2012],
      '2014': [2013],
      '2015': [2014],
    },
  }),
  check(
    'range',
    'differs_open',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by 26% since 2009: a large jump. We did not look up why.',
  ).of({ ESP: '2010' }),
];
