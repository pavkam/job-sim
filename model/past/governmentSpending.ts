/** All spending of the state: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.imfOutlook, 'WEO GGX_NGDP, general government, % of GDP').of({
    BRA: {
      2013: 0.397801,
      2014: 0.414264,
      2015: 0.461909,
      2016: 0.455029,
      2017: 0.442973,
      2018: 0.441807,
    },
    DEU: { 2007: 0.435399, 2008: 0.444247, 2009: 0.483093, 2010: 0.481293, 2011: 0.452846 },
    ESP: {
      2007: 0.39182175,
      2008: 0.41334931,
      2009: 0.46072657,
      2010: 0.45844803,
      2011: 0.45941854,
      2012: 0.49238391,
      2013: 0.46162344,
      2014: 0.45056398,
      2015: 0.43682804,
    },
    GRC: {
      2007: 0.47769828,
      2008: 0.51538649,
      2009: 0.54825698,
      2010: 0.53083651,
      2011: 0.55075071,
      2012: 0.54871134,
      2013: 0.52981828,
      2014: 0.51500581,
      2015: 0.51854184,
    },
    NGA: { 2014: 0.094913, 2015: 0.078465, 2016: 0.069313, 2017: 0.085148, 2018: 0.091036 },
    SAU: { 2014: 0.386406, 2015: 0.385067, 2016: 0.332912, 2017: 0.309306, 2018: 0.324474 },
    THA: { 1996: 0.179617, 1997: 0.216345, 1998: 0.239215, 1999: 0.264719, 2000: 0.193461 },
    USA: {
      2007: 0.34561715,
      2008: 0.37144082,
      2009: 0.41398657,
      2010: 0.39762625,
      2011: 0.38795915,
      2012: 0.3722273,
      2013: 0.35782319,
    },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0.03 and 0.7')
    .own()
    .of({ BRA: every(6), 'DEU NGA SAU THA': every(5) }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  ).of({ 'ESP GRC USA': '2007' }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'General government total expenditure as % of GDP, IMF WEO against Eurostat gov_10a_main (TE). Ours {a}, second source {b}. Difference in percentage points; 3 or less counts as agreeing.',
    from.eurostatEdp,
  ).with(['value', 'off', 'a', 'b'], {
    ESP: {
      '2007': [0.392, -0.02, 39.18, '39.20'],
      '2008': [0.413, 0.03, 41.33, '41.30'],
      '2009': [0.461, -0.03, 46.07, '46.10'],
      '2010': [0.458, 0.04, 45.84, '45.80'],
      '2011': [0.459, 0.04, 45.94, '45.90'],
      '2012': [0.492, 0.04, 49.24, '49.20'],
      '2013': [0.462, -0.04, 46.16, '46.20'],
      '2014': [0.45, 0.06, 45.06, '45.00'],
      '2015': [0.437, -0.02, 43.68, '43.70'],
    },
    GRC: {
      '2007': [0.478, -0.03, 47.77, '47.80'],
      '2008': [0.515, 0.04, 51.54, '51.50'],
      '2009': [0.548, 0.03, 54.83, '54.80'],
      '2010': [0.531, -0.02, 53.08, '53.10'],
      '2011': [0.551, -0.02, 55.08, '55.10'],
      '2015': [0.548, -2.95, 51.85, '54.80'],
    },
  }),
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
    'differs_explained',
    'reviewer-1',
    '2026-12-29',
    'General government total expenditure as % of GDP, IMF WEO against Eurostat gov_10a_main (TE). Ours {a}, second source {b}. Difference in percentage points; 3 or less counts as agreeing. Reason, tested: Eurostat total expenditure includes capital transfers (D.9, for example the rescue of banks); without them the two are within the tolerance.',
    from.eurostatEdp,
  ).with(['value', 'off', 'a', 'b'], {
    GRC: { '2012': [0.579, -3.03, 54.87, '57.90'], '2013': [0.639, -10.92, 52.98, '63.90'] },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'General government total expenditure as % of GDP, IMF WEO against Eurostat gov_10a_main (TE). Ours 51.50, second source 51.50. Difference in percentage points; 3 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.eurostatEdp,
  ).with(['value', 'off'], { GRC: { '2014': [0.515, 0] } }),
];
