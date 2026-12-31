/** People working: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('modelled', from.iloModel, 'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15').of({
    BRA: {
      2013: 91019343,
      2014: 92220029,
      2015: 91999305,
      2016: 90087083,
      2017: 90238895,
      2018: 91664556,
    },
    DEU: { 2007: 37696799, 2008: 38191245, 2009: 38072841, 2010: 38461934, 2011: 39328684 },
    ESP: {
      2007: 20809847,
      2008: 20683139,
      2009: 19335557,
      2010: 18956773,
      2011: 18643007,
      2012: 17843185,
      2013: 17391972,
      2014: 17612686,
      2015: 18132046,
    },
    GRC: {
      2007: 4514283,
      2008: 4568830,
      2009: 4523177,
      2010: 4384336,
      2011: 4056390,
      2012: 3682281,
      2013: 3490090,
      2014: 3493455,
      2015: 3554328,
    },
    NGA: { 2014: 80773764, 2015: 82766046, 2016: 84896691, 2017: 87103326, 2018: 89364079 },
    SAU: { 2014: 11014880, 2015: 11449532, 2016: 11964103, 2017: 11902608, 2018: 11875201 },
    USA: {
      2007: 149656182,
      2008: 149547753,
      2009: 144286345,
      2010: 143856317,
      2011: 145398779,
      2012: 148093958,
      2013: 149907779,
    },
  }),
  ...past('modelled', from.iloModel, 'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_Y{code}DULT_YGE15').of({
    THA: { 1996: 32792363, 1997: 33320485, 1998: 32708636, 1999: 33172112, 2000: 34001852 },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Between 100000 and 1000000000, and within 25% of the year before',
  )
    .own()
    .of({ BRA: every(6), 'DEU NGA SAU THA': every(5) }),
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
    'reviewer-2',
    '2026-12-29',
    'Eurostat lfsa_egan, employed people aged 15 and over. Both come from the same national labour force survey, so this checks the reading and the ILO model, not the survey. Difference in percent; 3 or less counts as agreeing.',
    from.eurostatLfsEpisodes,
  )
    .own()
    .with(['value', 'off'], {
      ESP: { '2007': [20579800, 1.12], '2013': [17138800, 1.48] },
      GRC: { '2008': [4610300, -0.9], '2013': [3513200, -0.66] },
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
    'Change in the number of people with work from one year to the next, ILO modelled against Eurostat lfsa_egan (age 15 to 74). Ours {a}, second source {b}. Difference in percentage points; 0.7 or less counts as agreeing.',
    from.eurostatLfsaEgan,
  )
    .own()
    .with(['off', 'a', 'b'], {
      ESP: {
        '2008': [-0.07, -0.61, -0.54],
        '2009': [0.16, -6.52, -6.67],
        '2010': [0.04, -1.96, '-2.00'],
        '2011': [-0.03, -1.66, -1.62],
        '2014': [0.07, 1.27, '1.20'],
        '2015': [-0.08, 2.95, 3.03],
      },
      GRC: {
        '2009': [0.18, '-1.00', -1.18],
        '2010': [0.6, -3.07, -3.67],
        '2011': [0.17, -7.48, -7.65],
        '2012': [-0.41, -9.22, -8.81],
        '2014': [-0.49, '0.10', 0.59],
        '2015': [-0.37, 1.74, 2.11],
      },
    }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Change in the number of people with work from one year to the next, ILO modelled against Eurostat lfsa_egan (age 15 to 74). Ours -4.29, second source -4.29. Difference in percentage points; 0.7 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.eurostatLfsaEgan,
  )
    .own()
    .with(['off'], { ESP: { '2012': [0] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'BLS series LNU02000000, mean of twelve months, civilians aged 16 and over. The two start from another number of people: from 2007 to 2009 the population behind the ILO figure grows by 2.3%, that of the American survey by 1.7%. So jobs fall by 3.6% in our record and by 4.2% in the American count. Difference in percent; 3 or less counts as agreeing.',
    from.blsCpsEpisodes,
  )
    .own()
    .with(['value', 'off'], { USA: { '2007': [146046700, 2.47] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Change in the number of people with work from one year to the next, ILO modelled against the BLS household survey (civilian employment, age 16 and over). Ours {a}, second source {b}. Difference in percentage points; 0.7 or less counts as agreeing.',
    from.fredCe16ov,
  )
    .own()
    .with(['off', 'a', 'b'], {
      USA: {
        '2008': [0.39, -0.07, -0.46],
        '2009': [0.25, -3.52, -3.77],
        '2010': [0.29, '-0.30', -0.58],
        '2011': [0.49, 1.07, 0.58],
        '2013': [0.2, 1.22, 1.03],
      },
    }),
  check(
    'second_source',
    'differs_explained',
    'reviewer-2',
    '2026-12-29',
    'BLS series LNU02000000, mean of twelve months, civilians aged 16 and over. The two start from another number of people: from 2007 to 2009 the population behind the ILO figure grows by 2.3%, that of the American survey by 1.7%. So jobs fall by 3.6% in our record and by 4.2% in the American count. Difference in percent; 3 or less counts as agreeing.',
    from.blsCpsEpisodes,
  )
    .own()
    .with(['value', 'off'], { USA: { '2009': [139877500, 3.15] } }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Change in the number of people with work from one year to the next, ILO modelled against the BLS household survey (civilian employment, age 16 and over). Ours 1.85, second source 1.85. Difference in percentage points; 0.7 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.fredCe16ov,
  )
    .own()
    .with(['off'], { USA: { '2012': [0] } }),
];
