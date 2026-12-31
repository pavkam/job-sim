/** Everything produced in a year, at current prices and market exchange rates: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.worldBank, 'NY.GDP.MKTP.KD', {
    note: 'Constant 2015 US dollars, so that years can be compared without price rises',
  }).of({
    BRA: {
      2013: 1859094488272,
      2014: 1868463501662,
      2016: 1743173232417,
      2017: 1766233131667,
      2018: 1797736844969,
    },
    DEU: {
      2007: 3172921609777,
      2008: 3201311468690,
      2009: 3023519974188,
      2010: 3148790225620,
      2011: 3267672764918,
    },
    ESP: {
      2007: 1236446315000,
      2008: 1245931907000,
      2009: 1198983535000,
      2010: 1200112046000,
      2011: 1192432281000,
      2012: 1158267741000,
      2013: 1141735528000,
      2014: 1159095456000,
    },
    GRC: {
      2007: 264872706600,
      2008: 265024939600,
      2009: 254107830600,
      2010: 239639588400,
      2011: 215970916400,
      2012: 197978089500,
      2013: 193479795700,
      2014: 195012591100,
    },
    NGA: { 2014: 480286163931, 2016: 485055087456, 2017: 488964081501, 2018: 498365674278 },
    SAU: { 2014: 662570908160, 2016: 705230509999, 2017: 713567089639, 2018: 736593549190 },
    THA: {
      1996: 225710710648,
      1997: 219495596601,
      1998: 202739225305,
      1999: 212009086619,
      2000: 221454615182,
    },
    USA: {
      2007: 16312522120000,
      2008: 16331051070000,
      2009: 15910281500000,
      2010: 16339094230000,
      2011: 16594704140000,
      2012: 16974575730000,
      2013: 17334068400000,
    },
  }),
  ...past('measured', from.worldBank, 'NY.GDP.MKTP.KD', {
    note: 'Constant {year} US dollars, so that years can be compared without price rises',
  }).of({
    BRA: { 2015: 1802212206815 },
    ESP: { 2015: 1206164778000 },
    GRC: { 2015: 194567373700 },
    NGA: { 2015: 493026682801 },
    SAU: { 2015: 693414400000 },
  }),
];
export const checks: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Real GDP growth, World Bank constant prices against IMF WEO NGDP_RPCH. Ours {a}, second source {b}. Difference in percentage points; 0.7 or less counts as agreeing',
    from.imfOutlook,
  )
    .own()
    .with(['off', 'a', 'b'], {
      BRA: {
        '2013': [0, '3.00', '3.00'],
        '2014': [0, '0.50', '0.50'],
        '2015': [0, -3.55, -3.55],
        '2016': [0, -3.28, -3.28],
        '2017': [0, 1.32, 1.32],
        '2018': [0, 1.78, 1.78],
      },
      DEU: {
        '2007': [0, 2.89, 2.89],
        '2008': [-0.01, 0.89, 0.88],
        '2009': [0.01, -5.55, -5.55],
        '2010': [0, 4.14, 4.14],
        '2011': [-0.01, 3.78, 3.77],
      },
      NGA: {
        '2014': [0, 6.31, 6.31],
        '2015': [0, 2.65, 2.65],
        '2016': [0, -1.62, -1.62],
        '2017': [0, 0.81, 0.81],
        '2018': [0, 1.92, 1.92],
      },
      SAU: {
        '2014': [0, 4.02, 4.02],
        '2015': [0, 4.66, 4.66],
        '2016': [0, '1.70', '1.70'],
        '2017': [0, 1.18, 1.18],
        '2018': [0, 3.23, 3.23],
      },
      THA: {
        '1996': [0, 5.65, 5.65],
        '1997': [0, -2.75, -2.75],
        '1998': [0, -7.63, -7.63],
        '1999': [0, 4.57, 4.57],
        '2000': [0, 4.46, 4.46],
      },
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Between 10000000000 and 25000000000000, and within 25% of the year before',
  )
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
    'Eurostat nama_10_gdp, chain linked volumes of 2015 in euros, times the average exchange rate of 2015 (1.1095 dollars, ert_bil_eur_a). Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percent; 3 or less counts as agreeing.',
    from.eurostatNamaEpisodes,
  ).with(['value', 'off'], {
    ESP: { '2007': [1236432000000, 0], '2013': [1141722000000, 0] },
    GRC: { '2008': [265021800000, 0], '2013': [193477500000, 0] },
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
    'Real GDP growth, World Bank constant prices against IMF WEO NGDP_RPCH. Ours {a}, second source {b}. Difference in percentage points; 0.7 or less counts as agreeing. Equal to the second decimal: both publishers pass on the same national figures, so this confirms that nothing was lost on the way, not the statistic itself.',
    from.imfOutlook,
  ).with(['off', 'a', 'b'], {
    ESP: {
      '2008': [0, 0.77, 0.77],
      '2009': [0, -3.77, -3.77],
      '2010': [0, 0.09, 0.09],
      '2011': [0, -0.64, -0.64],
      '2012': [0, -2.87, -2.87],
      '2013': [0, -1.43, -1.43],
      '2014': [0, 1.52, 1.52],
      '2015': [0, 4.06, 4.06],
    },
    GRC: {
      '2008': [0, 0.06, 0.06],
      '2009': [0, -4.12, -4.12],
      '2010': [0, -5.69, -5.69],
      '2011': [0, -9.88, -9.88],
      '2012': [0, -8.33, -8.33],
      '2013': [0, -2.27, -2.27],
      '2014': [0, 0.79, 0.79],
      '2015': [0, -0.23, -0.23],
    },
    USA: {
      '2008': [0, 0.11, 0.11],
      '2009': [0, -2.58, -2.58],
      '2010': [0, '2.70', '2.70'],
      '2011': [0, 1.56, 1.56],
      '2012': [0, 2.29, 2.29],
      '2013': [0, 2.12, 2.12],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    "BEA series A191RX, chained dollars, moved to the prices of 2015 with BEA's own GDP of 2015. Both come from the same national statistical office, so this checks the reading and the publication, not the measuring. Difference in percent; 3 or less counts as agreeing.",
    from.beaNipaAnnual,
  ).with(['value', 'off'], { USA: { '2007': [16312520000000, 0], '2009': [15910280000000, 0] } }),
];
