/** Debt of the state: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.imfOutlook, 'WEO GGXWDG_NGDP, general government, % of GDP').of({
    BRA: {
      2013: 0.595947,
      2014: 0.616171,
      2015: 0.717297,
      2016: 0.774222,
      2017: 0.82745,
      2018: 0.84777,
    },
    DEU: { 2007: 0.636871, 2008: 0.651703, 2009: 0.723624, 2010: 0.810337, 2011: 0.784751 },
    ESP: {
      2007: 0.35698127,
      2008: 0.396088,
      2009: 0.53079279,
      2010: 0.6026603,
      2011: 0.6952841,
      2012: 0.8956038,
      2013: 1.0000031,
      2014: 1.0441762,
      2015: 1.0244212,
    },
    GRC: {
      2007: 1.0463716,
      2008: 1.1090731,
      2009: 1.2848184,
      2010: 1.4784617,
      2011: 1.7507556,
      2012: 1.642785,
      2013: 1.8050955,
      2014: 1.828236,
      2015: 1.8000055,
    },
    NGA: { 2014: 0.157646, 2015: 0.149297, 2016: 0.173761, 2017: 0.180054, 2018: 0.203773 },
    SAU: { 2014: 0.015008, 2015: 0.054724, 2016: 0.122478, 2017: 0.159458, 2018: 0.168435 },
    THA: { 1996: 0.151934, 1997: 0.40455, 1998: 0.498809, 1999: 0.565852, 2000: 0.578256 },
    USA: {
      2007: 0.64963235,
      2008: 0.73863939,
      2009: 0.87075801,
      2010: 0.95653006,
      2011: 1.0003717,
      2012: 1.0366534,
      2013: 1.0501482,
    },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 2.5')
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
    'reviewer-2',
    '2026-12-29',
    'Eurostat gov_10dd_edpt1, gross debt of general government. Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatEdp,
  ).with(['value', 'off'], {
    ESP: { '2007': [0.357, 0], '2013': [1, 0] },
    GRC: { '2008': [1.109, 0.01], '2013': [1.804, 0.11] },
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
      '2010': [2009],
      '2011': [2010],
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
    'General government gross debt as % of GDP, IMF WEO against Eurostat gov_10dd_edpt1 (GD). Ours 39.61, second source 39.60. Difference in percentage points; 3 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.eurostatEdp,
  ).with(['value', 'off'], { ESP: { '2008': [0.396, 0.01] } }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: large, but it goes with the crisis or with the time after it.',
  ).with(['a', 'b'], { ESP: { '2009': [34, 2008], '2012': [29, 2011] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'General government gross debt as % of GDP, IMF WEO against Eurostat gov_10dd_edpt1 (GD). Ours {a}, second source {b}. Difference in percentage points; 3 or less counts as agreeing.',
    from.eurostatEdp,
  ).with(['value', 'off', 'a', 'b'], {
    ESP: {
      '2009': [0.531, -0.02, 53.08, '53.10'],
      '2010': [0.603, -0.03, 60.27, '60.30'],
      '2011': [0.695, 0.03, 69.53, '69.50'],
      '2012': [0.896, -0.04, 89.56, '89.60'],
      '2014': [1.044, 0.02, 104.42, '104.40'],
      '2015': [1.025, -0.06, 102.44, '102.50'],
    },
    GRC: {
      '2007': [1.046, 0.04, 104.64, '104.60'],
      '2009': [1.285, -0.02, 128.48, '128.50'],
      '2010': [1.478, 0.05, 147.85, '147.80'],
      '2011': [1.751, -0.02, 175.08, '175.10'],
      '2012': [1.641, 0.18, 164.28, '164.10'],
      '2014': [1.827, 0.12, 182.82, '182.70'],
      '2015': [1.796, 0.4, '180.00', '179.60'],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'OECD Economic Outlook 120, gross financial liabilities of general government (GGFLQ). Difference in percentage points; 1 or less counts as agreeing.',
    from.oecdEo1202,
  ).with(['value', 'off'], { USA: { '2007': [0.6472413, 0.24], '2009': [0.8682292, 0.25] } }),
];
