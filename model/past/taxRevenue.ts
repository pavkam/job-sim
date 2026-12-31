/** All taxes and social contributions: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.oecdTaxes,
    'OECD Global Revenue Statistics, sector S13 general government, total taxes including social contributions, % of GDP',
  ).of({
    BRA: {
      2013: 0.317427,
      2014: 0.310431,
      2015: 0.312635,
      2016: 0.315265,
      2017: 0.316516,
      2018: 0.319109,
    },
    DEU: { 2007: 0.350976, 2008: 0.355812, 2009: 0.364027, 2010: 0.351715, 2011: 0.358782 },
    ESP: {
      2007: 0.363303,
      2008: 0.320058,
      2009: 0.295679,
      2010: 0.311471,
      2011: 0.310384,
      2012: 0.322099,
      2013: 0.329366,
      2014: 0.336541,
      2015: 0.335372,
    },
    GRC: {
      2007: 0.322702,
      2008: 0.322365,
      2009: 0.311733,
      2010: 0.323869,
      2011: 0.342298,
      2012: 0.371922,
      2013: 0.366142,
      2014: 0.369298,
      2015: 0.371584,
    },
    NGA: { 2014: 0.054421, 2015: 0.04312, 2016: 0.037654, 2017: 0.040571, 2018: 0.045087 },
    THA: { 2000: 0.152622 },
    USA: {
      2007: 0.267276,
      2008: 0.256429,
      2009: 0.229106,
      2010: 0.233713,
      2011: 0.237612,
      2012: 0.239156,
      2013: 0.254128,
    },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0.02 and 0.55')
    .own()
    .of({ BRA: every(6), 'DEU NGA': every(5), THA: '2000' }),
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
    'reviewer-2',
    '2026-12-29',
    'Eurostat gov_10a_taxag, taxes and compulsory social contributions of general government (S13). Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatTaxagEpisodes,
  ).with(['value', 'off'], {
    ESP: { '2007': [0.363, 0.03], '2013': [0.331, -0.16] },
    GRC: { '2008': [0.321, 0.14], '2013': [0.365, 0.11] },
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
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Taxes and social contributions as % of GDP, OECD Revenue Statistics against Eurostat gov_10a_taxag (D2+D5+D91+D61, without imputed contributions D612 and D614, minus D995; sector S13 and S212). Ours {a}, second source {b}. Difference in percentage points; 2 or less counts as agreeing.',
    from.eurostatGov10aTaxag,
  ).with(['value', 'off', 'a', 'b'], {
    ESP: {
      '2008': [0.322, -0.19, 32.01, '32.20'],
      '2009': [0.297, -0.13, 29.57, '29.70'],
      '2010': [0.313, -0.15, 31.15, '31.30'],
      '2011': [0.312, -0.16, 31.04, '31.20'],
      '2012': [0.324, -0.19, 32.21, '32.40'],
      '2014': [0.338, -0.15, 33.65, '33.80'],
      '2015': [0.337, -0.16, 33.54, '33.70'],
    },
    GRC: {
      '2007': [0.323, -0.03, 32.27, '32.30'],
      '2009': [0.312, -0.03, 31.17, '31.20'],
      '2010': [0.324, -0.01, 32.39, '32.40'],
      '2011': [0.342, 0.03, 34.23, '34.20'],
      '2014': [0.369, 0.03, 36.93, '36.90'],
      '2015': [0.372, -0.04, 37.16, '37.20'],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Taxes and social contributions as % of GDP, OECD Revenue Statistics against Eurostat gov_10a_taxag (D2+D5+D91+D61, without imputed contributions D612 and D614, minus D995; sector S13 and S212). Ours 37.19, second source 37.20. Difference in percentage points; 2 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.eurostatGov10aTaxag,
  ).with(['value', 'off'], { GRC: { '2012': [0.372, -0.01] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'BEA, current tax receipts (W054RC) and contributions for government social insurance (W782RC) divided by GDP. Estate taxes are not in it. Difference in percentage points; 1 or less counts as agreeing.',
    from.beaNipaAnnual,
  ).with(['value', 'off'], { USA: { '2007': [0.2691303, -0.19], '2009': [0.231983, -0.29] } }),
];
