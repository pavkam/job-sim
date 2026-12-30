/** What is invested in buildings, machines and knowledge: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'NE.GDI.FTOT.ZS').of({
    ESP: {
      2015: 0.1829894252,
      2014: 0.1802995142,
      2013: 0.175983667,
      2012: 0.1871059226,
      2011: 0.201470024,
      2010: 0.2187421378,
      2009: 0.2316219163,
      2008: 0.2785662405,
      2007: 0.2987580055,
    },
    GRC: {
      2015: 0.111610942,
      2014: 0.1123378143,
      2013: 0.115362301,
      2012: 0.1227953128,
      2011: 0.1386559554,
      2010: 0.1682005721,
      2009: 0.2043844698,
      2008: 0.2328069624,
      2007: 0.2553087734,
    },
    USA: {
      2013: 0.1975442581,
      2012: 0.1951260523,
      2011: 0.1873698215,
      2010: 0.1831393655,
      2009: 0.1881013536,
      2008: 0.2123547261,
      2007: 0.2232301439,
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
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'investment as a share of GDP, World Bank against the UN national accounts. Ours {a}, second source {b}. Difference in percentage points; 2 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.unSnaMainAggregates,
  ).with(['value', 'off', 'a', 'b'], {
    USA: {
      '2007': [0.22323, 0, 22.32, 22.32],
      '2008': [0.21235, 0, 21.24, 21.24],
      '2009': [0.1881, 0, 18.81, 18.81],
      '2010': [0.18314, 0, 18.31, 18.31],
      '2011': [0.18737, 0, 18.74, 18.74],
      '2012': [0.19513, 0, 19.51, 19.51],
      '2013': [0.19754, 0, 19.75, 19.75],
    },
    GRC: { '2012': [0.1228, 0, 12.28, 12.28], '2013': [0.11531, 0.01, 11.54, 11.53] },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'investment as a share of GDP, World Bank against the UN national accounts. Ours {a}, second source {b}. Difference in percentage points; 2 or less counts as agreeing.',
    from.unSnaMainAggregates,
  ).with(['value', 'off', 'a', 'b'], {
    ESP: {
      '2007': [0.29908, -0.03, 29.88, 29.91],
      '2008': [0.28077, -0.22, 27.86, 28.08],
      '2009': [0.23357, -0.2, 23.16, 23.36],
      '2010': [0.22065, -0.19, 21.87, 22.07],
      '2011': [0.20363, -0.22, 20.15, 20.36],
      '2012': [0.18974, -0.26, 18.71, 18.97],
      '2013': [0.17801, -0.2, '17.60', '17.80'],
      '2014': [0.18194, -0.16, 18.03, 18.19],
      '2015': [0.18488, -0.19, '18.30', 18.49],
    },
    GRC: {
      '2007': [0.25763, -0.23, 25.53, 25.76],
      '2008': [0.23358, -0.08, 23.28, 23.36],
      '2009': [0.20493, -0.05, 20.44, 20.49],
      '2010': [0.16945, -0.12, 16.82, 16.94],
      '2011': [0.13894, -0.03, 13.87, 13.89],
      '2014': [0.11247, -0.01, 11.23, 11.25],
      '2015': [0.11173, -0.01, 11.16, 11.17],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Eurostat nama_10_gdp, gross fixed capital formation (P51G) divided by GDP. Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatNamaEpisodes,
  ).with(['value', 'off'], {
    GRC: { '2008': [0.2328071, 0], '2013': [0.1153621, 0] },
    ESP: { '2007': [0.298758, 0], '2013': [0.1759837, 0] },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'BEA, private fixed investment (A007RC) and government investment (A782RC) divided by GDP. Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.beaNipaAnnual,
  ).with(['value', 'off'], { USA: { '2007': [0.2232301, 0], '2009': [0.1881014, 0] } }),
];
