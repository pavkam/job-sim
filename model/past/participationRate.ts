/** Workforce as a share of people aged 15 and over: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('modelled', from.iloModel, 'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; AGE_YTHADULT_YGE15', {
    note: 'Workforce as a share of people aged 15 and over.',
  }).of({
    BRA: {
      2013: 0.64313,
      2014: 0.64039,
      2015: 0.64275,
      2016: 0.6429,
      2017: 0.64525,
      2018: 0.64501,
    },
    DEU: { 2007: 0.59065, 2008: 0.59087, 2009: 0.59211, 2010: 0.59312, 2011: 0.59853 },
    ESP: {
      2007: 0.58334,
      2008: 0.59084,
      2009: 0.59251,
      2010: 0.59357,
      2011: 0.59372,
      2012: 0.59403,
      2013: 0.59131,
      2014: 0.58732,
      2015: 0.58623,
    },
    GRC: {
      2007: 0.52274,
      2008: 0.52328,
      2009: 0.52734,
      2010: 0.52894,
      2011: 0.52155,
      2012: 0.51893,
      2013: 0.51565,
      2014: 0.5123,
      2015: 0.51201,
    },
    NGA: { 2014: 0.81342, 2015: 0.81326, 2016: 0.81432, 2017: 0.81442, 2018: 0.81405 },
    SAU: { 2014: 0.541, 2015: 0.54, 2016: 0.5495, 2017: 0.54904, 2018: 0.55984 },
    USA: {
      2007: 0.64994,
      2008: 0.64985,
      2009: 0.64368,
      2010: 0.63732,
      2011: 0.63232,
      2012: 0.6311,
      2013: 0.62735,
    },
  }),
  ...past('modelled', from.iloModel, 'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; AGE_Y{code}DULT_YGE15', {
    note: 'Workforce as a share of people aged 15 and over.',
  }).of({ THA: { 1996: 0.75193, 1997: 0.74728, 1998: 0.73799, 1999: 0.73079, 2000: 0.73111 } }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0.3 and 0.9')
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
];
