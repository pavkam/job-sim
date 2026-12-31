/** Unemployed as a share of the workforce: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'modelled',
    from.iloModel,
    'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15',
    {
      note: 'Calculated from the two ILO modelled series.',
      method: method.unemploymentFromModelled,
    },
  ).of({
    BRA: {
      2013: 0.07071,
      2014: 0.06755,
      2015: 0.08538,
      2016: 0.1158,
      2017: 0.12792,
      2018: 0.12329,
    },
    DEU: { 2007: 0.08732, 2008: 0.07508, 2009: 0.0788, 2010: 0.07043, 2011: 0.05967 },
    ESP: {
      2007: 0.08232,
      2008: 0.11254,
      2009: 0.17857,
      2010: 0.1986,
      2011: 0.2139,
      2012: 0.24789,
      2013: 0.26094,
      2014: 0.24441,
      2015: 0.22057,
    },
    GRC: {
      2007: 0.08351,
      2008: 0.07664,
      2009: 0.09546,
      2010: 0.12719,
      2011: 0.17973,
      2012: 0.24731,
      2013: 0.27686,
      2014: 0.26708,
      2015: 0.24981,
    },
    NGA: { 2014: 0.039035, 2015: 0.041391, 2016: 0.045032, 2017: 0.048322, 2018: 0.050697 },
    SAU: { 2014: 0.05877, 2015: 0.056, 2016: 0.056, 2017: 0.0589, 2018: 0.06029 },
    USA: {
      2007: 0.04622,
      2008: 0.05784,
      2009: 0.09254,
      2010: 0.09633,
      2011: 0.08949,
      2012: 0.08069,
      2013: 0.07375,
    },
  }),
  ...past(
    'modelled',
    from.iloModel,
    'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_Y{code}DULT_YGE15',
    {
      note: 'Calculated from the two ILO modelled series.',
      method: method.unemploymentFromModelled,
    },
  ).of({ THA: { 1996: 0.01071, 1997: 0.00873, 1998: 0.03404, 1999: 0.02968, 2000: 0.02389 } }),
];
export const checks: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'ILO UNE_DEAP_SEX_AGE_RT_A from the national survey (BX:6355), against the ILO modelled rate; difference in percentage points; 1 or less counts as agreeing',
    from.ilostatUne,
  )
    .own()
    .with(['value', 'off'], {
      BRA: {
        '2013': [0.07071, 0],
        '2014': [0.06755, 0],
        '2015': [0.08538, 0],
        '2016': [0.1158, 0],
        '2017': [0.12792, 0],
        '2018': [0.12329, 0],
      },
    }),
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 0.5')
    .own()
    .of({ BRA: every(6), 'DEU NGA SAU THA': every(5) }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'ILO UNE_DEAP_SEX_AGE_RT_A from the national survey (BA:{a}), against the ILO modelled rate; difference in percentage points; 1 or less counts as agreeing',
    from.ilostatUne,
  )
    .own()
    .with(['value', 'off', 'a'], {
      DEU: {
        '2007': [0.08732, 0, 2242],
        '2008': [0.07508, 0, 2242],
        '2009': [0.0788, 0, 2242],
        '2010': [0.07043, 0, 2242],
        '2011': [0.05967, 0, 2242],
      },
      NGA: { '2014': [0.04562, 0.66, 8313], '2015': [0.04311, 0.17, 8313] },
      SAU: {
        '2014': [0.05877, 0, 627],
        '2015': [0.056, 0, 627],
        '2016': [0.056, 0, 627],
        '2017': [0.0589, 0, 627],
        '2018': [0.06029, 0, 627],
      },
      THA: {
        '1996': [0.01071, 0, 741],
        '1997': [0.00873, 0, 741],
        '1998': [0.03404, 0, 741],
        '1999': [0.02968, 0, 741],
        '2000': [0.02389, 0, 741],
      },
    }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. First year, so nothing to compare it with.',
  )
    .own()
    .of({ 'ESP GRC USA': '2007' }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against IMF WEO LUR. Ours {a}, second source {b}. Difference in percentage points; 1.5 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.imfOutlook,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      ESP: {
        '2007': [0.08232, 0, 8.23, 8.23],
        '2008': [0.11245, 0.01, 11.25, 11.24],
        '2009': [0.17855, 0, 17.86, 17.86],
        '2010': [0.19858, 0, 19.86, 19.86],
        '2011': [0.2139, 0, 21.39, 21.39],
        '2012': [0.24788, 0, 24.79, 24.79],
        '2013': [0.26095, 0, 26.09, 26.09],
        '2014': [0.24443, 0, 24.44, 24.44],
        '2015': [0.22058, 0, 22.06, 22.06],
      },
      GRC: { '2010': [0.12725, -0.01, 12.72, 12.72] },
      USA: { '2007': [0.04617, 0.01, 4.62, 4.62], '2012': [0.08075, -0.01, 8.07, 8.07] },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Eurostat lfsa_urgan, people aged 15 to 74. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatLfsEpisodes,
  )
    .own()
    .with(['value', 'off'], {
      ESP: { '2007': [0.082, 0.03], '2013': [0.261, -0.01] },
      GRC: { '2008': [0.078, -0.14], '2013': [0.275, 0.19] },
    }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. Rises by {a}% since {b}: large, but it goes with the crisis or with the time after it.',
  )
    .own()
    .with(['a', 'b'], {
      ESP: { '2008': [37, 2007], '2009': [59, 2008] },
      GRC: { '2010': [33, 2009], '2011': [41, 2010], '2012': [38, 2011] },
      USA: { '2008': [25, 2007], '2009': [60, 2008] },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against Eurostat une_rt_a (age 15 to 74). Ours {a}, second source {b}. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatUneRt,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      ESP: {
        '2009': [0.179, -0.04, 17.86, '17.90'],
        '2010': [0.199, -0.04, 19.86, '19.90'],
        '2012': [0.248, -0.01, 24.79, '24.80'],
        '2014': [0.245, -0.06, 24.44, '24.50'],
        '2015': [0.221, -0.04, 22.06, '22.10'],
      },
      GRC: {
        '2009': [0.098, -0.25, 9.55, '9.80'],
        '2010': [0.129, -0.18, 12.72, '12.90'],
        '2011': [0.181, -0.13, 17.97, '18.10'],
        '2012': [0.248, -0.07, 24.73, '24.80'],
        '2014': [0.266, 0.11, 26.71, '26.60'],
        '2015': [0.25, -0.02, 24.98, '25.00'],
      },
    }),
  check(
    'range',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Unit and size are possible for a whole country. No jump since {a}.',
  )
    .own()
    .with(['a'], {
      ESP: {
        '2010': [2009],
        '2011': [2010],
        '2012': [2011],
        '2013': [2012],
        '2014': [2013],
        '2015': [2014],
      },
      GRC: { '2008': [2007], '2009': [2008], '2013': [2012], '2014': [2013], '2015': [2014] },
      USA: { '2010': [2009], '2011': [2010], '2012': [2011], '2013': [2012] },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against Eurostat une_rt_a (age 15 to 74). Ours 21.39, second source 21.40. Difference in percentage points; 1 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.eurostatUneRt,
  )
    .own()
    .with(['value', 'off'], { ESP: { '2011': [0.214, -0.01] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against IMF WEO LUR. Ours {a}, second source {b}. Difference in percentage points; 1.5 or less counts as agreeing.',
    from.imfOutlook,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      GRC: {
        '2007': [0.084, -0.05, 8.35, '8.40'],
        '2008': [0.0775, -0.09, 7.66, 7.75],
        '2009': [0.096, -0.05, 9.55, '9.60'],
        '2011': [0.1785, 0.12, 17.97, 17.85],
        '2012': [0.24425, 0.31, 24.73, 24.43],
        '2013': [0.27475, 0.21, 27.69, 27.48],
        '2014': [0.265, 0.21, 26.71, '26.50'],
        '2015': [0.249, 0.08, 24.98, '24.90'],
      },
      USA: {
        '2008': [0.058, -0.02, 5.78, '5.80'],
        '2009': [0.09283, -0.03, 9.25, 9.28],
        '2010': [0.09608, 0.02, 9.63, 9.61],
        '2011': [0.08933, 0.02, 8.95, 8.93],
        '2013': [0.07358, 0.02, 7.38, 7.36],
      },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-29',
    'ILO UNE_DEAP_SEX_AGE_RT_A from the national survey (BA:8313), against the ILO modelled rate; difference in percentage points; 1 or less counts as agreeing; not traced',
    from.ilostatUne,
  )
    .own()
    .with(['value', 'off'], { NGA: { '2016': [0.0706, 2.56], '2017': [0.08389, 3.56] } }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-29',
    'IMF WEO LUR against the ILO modelled rate; difference in percentage points; 1 or less counts as agreeing; not traced',
    from.imfOutlook,
  )
    .own()
    .with(['value', 'off'], { NGA: { '2018': [0.225617, 17.49] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against the BLS Current Population Survey (annual average, age 16 and over). Ours {a}, second source {b}. Difference in percentage points; 1 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.fredUnrate,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      USA: { '2007': [0.04617, 0.01, 4.62, 4.62], '2012': [0.08075, -0.01, 8.07, 8.08] },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'BLS series LNU04000000, mean of twelve months, aged 16 and over. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. Difference in percentage points; 1 or less counts as agreeing.',
    from.blsCpsEpisodes,
  )
    .own()
    .with(['value', 'off'], { USA: { '2007': [0.04616667, 0.01], '2009': [0.09266667, -0.01] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Unemployment rate, ILO modelled against the BLS Current Population Survey (annual average, age 16 and over). Ours {a}, second source {b}. Difference in percentage points; 1 or less counts as agreeing.',
    from.fredUnrate,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      USA: {
        '2008': [0.058, -0.02, 5.78, '5.80'],
        '2009': [0.09283, -0.03, 9.25, 9.28],
        '2010': [0.09608, 0.02, 9.63, 9.61],
        '2011': [0.08933, 0.02, 8.95, 8.93],
        '2013': [0.07358, 0.02, 7.38, 7.36],
      },
    }),
];
