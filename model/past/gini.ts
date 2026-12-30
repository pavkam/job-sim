/** Inequality of income after tax and transfers: 0 if all are equal, 100 if one person has it all: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.incomeSurveys,
    'PIP pip endpoint, survey EU-SILC {year}, welfare_type=income; gini',
    { note: 'Survey measures income' },
  ).of({
    ESP: {
      2007: 0.3414,
      2008: 0.3422,
      2009: 0.3492,
      2010: 0.3524,
      2011: 0.3569,
      2012: 0.354,
      2013: 0.3618,
      2014: 0.3605,
      2015: 0.3618,
    },
    GRC: {
      2007: 0.3395,
      2008: 0.3359,
      2009: 0.3361,
      2010: 0.341,
      2011: 0.3484,
      2012: 0.3625,
      2013: 0.3613,
      2014: 0.358,
      2015: 0.36,
    },
  }),
  ...past(
    'measured',
    from.incomeSurveys,
    'PIP pip endpoint, survey CPS-ASEC-LIS {year}, welfare_type=income; gini',
    { note: 'Survey measures income' },
  ).of({
    USA: {
      2007: 0.4109,
      2008: 0.4109,
      2009: 0.4085,
      2010: 0.4024,
      2011: 0.4116,
      2012: 0.4116,
      2013: 0.4087,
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
    'differs_open',
    'reviewer-1',
    '2026-12-29',
    'Gini of income, World Bank PIP (income year) against Eurostat ilc_di12 (disposable income, equivalised) of the following survey year, whose income is that of the year before. Ours {a}, second source {b}. Difference in percentage points; 1 or less counts as agreeing. We found no reason for the gap.',
    from.eurostatIlcDi12Review,
  ).with(['value', 'off', 'a', 'b'], {
    ESP: {
      '2008': [0.329, 1.32, 34.22, '32.90'],
      '2009': [0.335, 1.42, 34.92, '33.50'],
      '2010': [0.34, 1.24, 35.24, '34.00'],
      '2011': [0.342, 1.49, 35.69, '34.20'],
      '2012': [0.337, 1.7, '35.40', '33.70'],
      '2014': [0.346, 1.45, 36.05, '34.60'],
      '2015': [0.345, 1.68, 36.18, '34.50'],
    },
    GRC: {
      '2012': [0.344, 1.85, 36.25, '34.40'],
      '2014': [0.342, 1.6, '35.80', '34.20'],
      '2015': [0.343, 1.7, '36.00', '34.30'],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-1',
    '2026-12-29',
    'Gini of income, World Bank PIP (income year) against Eurostat ilc_di12 (disposable income, equivalised) of the following survey year, whose income is that of the year before. Ours {a}, second source {b}. Difference in percentage points; 1 or less counts as agreeing.',
    from.eurostatIlcDi12Review,
  ).with(['value', 'off', 'a', 'b'], {
    GRC: {
      '2007': [0.334, 0.55, 33.95, '33.40'],
      '2009': [0.329, 0.71, 33.61, '32.90'],
      '2010': [0.335, 0.6, '34.10', '33.50'],
      '2011': [0.343, 0.54, 34.84, '34.30'],
    },
  }),
  check(
    'second_source',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    "Eurostat ilc_di12, survey of 2009. Eurostat's year is that of the survey, which asks for the income of the year before; the World Bank files the same survey under the year of the income (its PIP methodology handbook says so). So Eurostat's 2009 belongs to our 2008. Same survey (EU-SILC), another way of counting: the World Bank divides the income of a household by its members, Eurostat takes into account that people who live together need less each. From 2008 to 2013 inequality rises by 2.5 points in our record and by 1.4 at Eurostat. Difference in percentage points; 1 or less counts as agreeing.",
    from.eurostatIlcDi12,
  ).with(['value', 'off'], { GRC: { '2008': [0.331, 0.49] } }),
  check(
    'second_source',
    'differs_explained',
    'reviewer-2',
    '2026-12-29',
    "Eurostat ilc_di12, survey of {a}. Eurostat's year is that of the survey, which asks for the income of the year before; the World Bank files the same survey under the year of the income (its PIP methodology handbook says so). So Eurostat's {b} belongs to our {c}. Same survey (EU-SILC), another way of counting: the World Bank divides the income of a household by its members, Eurostat takes into account that people who live together need less each. From {d} to 2013 inequality rises by {e} points in our record and by {f} at Eurostat. Difference in percentage points; 1 or less counts as agreeing.",
    from.eurostatIlcDi12,
  ).with(['value', 'off', 'a', 'b', 'c', 'd', 'e', 'f'], {
    GRC: { '2013': [0.345, 1.63, 2014, 2014, 2013, 2008, 2.5, 1.4] },
    ESP: {
      '2007': [0.324, 1.74, 2008, 2008, 2007, 2007, '2.0', 2.3],
      '2013': [0.347, 1.48, 2014, 2014, 2013, 2007, '2.0', 2.3],
    },
  }),
  check(
    'second_source',
    'differs_explained',
    'reviewer-2',
    '2026-12-29',
    'OECD Income Distribution Database, income after taxes and transfers, whole population. Another way of counting: the World Bank divides the income of a household by its members, the OECD takes into account that people who live together need less each. The direction differs too: from 2007 to 2009 our record falls by 0.2 points, the OECD rises by 0.3. The Census Bureau, before taxes, has a rise of 1.3 (report P60-238, table A-3). Difference in percentage points; 1 or less counts as agreeing.',
    from.oecdIdd,
  ).with(['value', 'off'], { USA: { '2007': [0.376, 3.49], '2009': [0.379, 2.95] } }),
];
