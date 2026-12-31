/** People working or looking for work: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('modelled', from.iloModel, 'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15').of({
    BRA: {
      2013: 97945037,
      2014: 98900776,
      2015: 100587463,
      2016: 101885414,
      2017: 103475478,
      2018: 104555162,
    },
    DEU: { 2007: 41303413, 2008: 41291403, 2009: 41329614, 2010: 41376049, 2011: 41824342 },
    ESP: {
      2007: 22676584,
      2008: 23305996,
      2009: 23538898,
      2010: 23654570,
      2011: 23715821,
      2012: 23724170,
      2013: 23532558,
      2014: 23309846,
      2015: 23263213,
    },
    GRC: {
      2007: 4925621,
      2008: 4948048,
      2009: 5000528,
      2010: 5023242,
      2011: 4945189,
      2012: 4892162,
      2013: 4826299,
      2014: 4766489,
      2015: 4737904,
    },
    NGA: { 2014: 84054830, 2015: 86339766, 2016: 88899994, 2017: 91526054, 2018: 94136508 },
    SAU: { 2014: 11702644, 2015: 12128741, 2016: 12673838, 2017: 12647548, 2018: 12637091 },
    USA: {
      2007: 156908493,
      2008: 158728616,
      2009: 159000226,
      2010: 159191205,
      2011: 159689381,
      2012: 161092513,
      2013: 161843756,
    },
  }),
  ...past('modelled', from.iloModel, 'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; AGE_Y{code}DULT_YGE15').of({
    THA: { 1996: 33147371, 1997: 33613935, 1998: 33861273, 1999: 34186775, 2000: 34834037 },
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
