/** Part of GDP that goes to workers, the self-employed included: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('modelled', from.iloLisModelled, 'ILOSTAT LAP_2GDP_NOC_RT_A, ILO modelled estimates').of({
    ESP: {
      2015: 0.59367,
      2014: 0.58509,
      2013: 0.58378,
      2012: 0.61131,
      2011: 0.62499,
      2010: 0.63938,
      2009: 0.64565,
      2008: 0.64709,
      2007: 0.62106,
    },
    GRC: {
      2015: 0.53854,
      2014: 0.56967,
      2013: 0.56665,
      2012: 0.60223,
      2011: 0.60293,
      2010: 0.58798,
      2009: 0.57604,
      2008: 0.55333,
      2007: 0.54648,
    },
  }),
  ...past('modelled', from.iloLisModelled, 'ILOSTAT LAP_2GDP_NOC_RT_A, ILO modelled estimates', {
    note: 'Imputed by ILO, not national data',
  }).of({
    USA: {
      2013: 0.57917,
      2012: 0.58537,
      2011: 0.58675,
      2010: 0.58758,
      2009: 0.59791,
      2008: 0.60854,
      2007: 0.60906,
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
