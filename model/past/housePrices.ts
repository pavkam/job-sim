/** House prices: what it was in past crises. */
import { check, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';

import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.oecdHpi,
    'OECD DF_RHPI_TARGET: RHPI, unit IX (2015 = 100), annual, vintage/dwellings _T _T',
    {
      note: 'House price index in current prices (not corrected for inflation); dwellings covered: all. Only one publisher series was read',
      unit: 'index',
    },
  ).of({
    ESP: {
      2007: 148.79,
      2008: 146.663,
      2009: 136.974,
      2010: 134.554,
      2011: 124.264,
      2012: 105.906,
      2013: 96.239,
      2014: 96.537,
    },
  }),
  ...past(
    'measured',
    from.oecdHpi,
    'OECD DF_RHPI_TARGET: RHPI, unit IX ({year} = 100), annual, vintage/dwellings _T _T',
    {
      note: 'House price index in current prices (not corrected for inflation); dwellings covered: all. Only one publisher series was read',
      unit: 'index',
    },
  ).of({ ESP: { 2015: 100 } }),
  ...past(
    'measured',
    from.oecdHpi,
    'OECD DF_RHPI_TARGET: RHPI, unit IX (2015 = 100), annual, vintage/dwellings _T MULTI_F',
    {
      note: 'House price index in current prices (not corrected for inflation); dwellings covered:  t multi_f, the series this country publishes. Only one publisher series was read',
      unit: 'index',
    },
  ).of({
    GRC: {
      2007: 163.776,
      2008: 166.538,
      2009: 160.344,
      2010: 152.88,
      2011: 144.523,
      2012: 127.671,
      2013: 113.816,
      2014: 105.32,
    },
  }),
  ...past(
    'measured',
    from.oecdHpi,
    'OECD DF_RHPI_TARGET: RHPI, unit IX ({year} = 100), annual, vintage/dwellings _T MULTI_F',
    {
      note: 'House price index in current prices (not corrected for inflation); dwellings covered:  t multi_f, the series this country publishes. Only one publisher series was read',
      unit: 'index',
    },
  ).of({ GRC: { 2015: 100 } }),
  ...past(
    'measured',
    from.oecdHpi,
    'OECD DF_RHPI_TARGET: RHPI, unit IX (2015 = 100), annual, vintage/dwellings EXISTING SINGLE_F',
    {
      note: 'House price index in current prices (not corrected for inflation); dwellings covered: existing single f, the series this country publishes. Only one publisher series was read',
      unit: 'index',
    },
  ).of({
    USA: {
      2007: 106.061,
      2008: 100.605,
      2009: 95.019,
      2010: 91.139,
      2011: 87.611,
      2012: 87.372,
      2013: 90.634,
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
];
