/** What households spend: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'NE.CON.PRVT.ZS').of({
    ESP: {
      2015: 0.5835682064,
      2014: 0.5933082375,
      2013: 0.5899895871,
      2012: 0.5957301605,
      2011: 0.5853035024,
      2010: 0.5815419465,
      2009: 0.5698953392,
      2008: 0.5753106707,
      2007: 0.577160405,
    },
    GRC: {
      2015: 0.6808571253,
      2014: 0.6844106357,
      2013: 0.6920931498,
      2012: 0.6960476702,
      2011: 0.6948663012,
      2010: 0.6673387599,
      2009: 0.6628734518,
      2008: 0.6566682529,
      2007: 0.6353277872,
    },
    USA: {
      2013: 0.6746310561,
      2012: 0.6796716741,
      2011: 0.685835949,
      2010: 0.6817912002,
      2009: 0.6831863674,
      2008: 0.6804452878,
      2007: 0.6733757407,
    },
    DEU: { 2007: 0.548484, 2008: 0.549754, 2009: 0.572238, 2010: 0.557852, 2011: 0.548322 },
    BRA: {
      2013: 0.617153,
      2014: 0.629596,
      2015: 0.639648,
      2016: 0.642515,
      2017: 0.644943,
      2018: 0.646161,
    },
    THA: { 1996: 0.517089, 1997: 0.530007, 1998: 0.516751, 1999: 0.531886, 2000: 0.541337 },
    SAU: { 2014: 0.336804, 2015: 0.428764, 2016: 0.466801, 2017: 0.459507, 2018: 0.425188 },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0.2 and 0.9')
    .own()
    .of({ 'DEU THA SAU': every(5), BRA: every(6) }),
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
    'household consumption as a share of GDP, World Bank against the UN national accounts. Ours {a}, second source {b}. Difference in percentage points; 2 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.unSnaMainAggregates,
  ).with(['value', 'off', 'a', 'b'], {
    USA: {
      '2007': [0.67338, 0, 67.34, 67.34],
      '2008': [0.68045, 0, 68.04, 68.04],
      '2009': [0.68319, 0, 68.32, 68.32],
      '2010': [0.68179, 0, 68.18, 68.18],
      '2011': [0.68584, 0, 68.58, 68.58],
      '2012': [0.67967, 0, 67.97, 67.97],
      '2013': [0.67463, 0, 67.46, 67.46],
    },
    ESP: {
      '2007': [0.57716, 0, 57.72, 57.72],
      '2008': [0.57531, 0, 57.53, 57.53],
      '2009': [0.5699, 0, 56.99, 56.99],
      '2010': [0.58154, 0, 58.15, 58.15],
      '2011': [0.5853, 0, 58.53, 58.53],
      '2012': [0.59573, 0, 59.57, 59.57],
      '2013': [0.58999, 0, '59.00', '59.00'],
      '2014': [0.59331, 0, 59.33, 59.33],
      '2015': [0.58357, 0, 58.36, 58.36],
    },
    GRC: {
      '2007': [0.63533, 0, 63.53, 63.53],
      '2008': [0.65667, 0, 65.67, 65.67],
      '2009': [0.66287, 0, 66.29, 66.29],
      '2010': [0.66734, 0, 66.73, 66.73],
      '2011': [0.69487, 0, 69.49, 69.49],
      '2012': [0.69605, 0, '69.60', '69.60'],
      '2013': [0.69209, 0, 69.21, 69.21],
      '2014': [0.68441, 0, 68.44, 68.44],
      '2015': [0.68086, 0, 68.09, 68.09],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Eurostat nama_10_gdp, households and non-profit organisations (P31_S14_S15) divided by GDP. Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatNamaEpisodes,
  ).with(['value', 'off'], {
    GRC: { '2008': [0.6566684, 0], '2013': [0.6920931, 0] },
    ESP: { '2007': [0.5771604, 0], '2013': [0.5899896, 0] },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'BEA, personal consumption expenditures (DPCERC) divided by GDP (A191RC). Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.beaNipaAnnual,
  ).with(['value', 'off'], { USA: { '2007': [0.6733757, 0], '2009': [0.6831864, 0] } }),
];
