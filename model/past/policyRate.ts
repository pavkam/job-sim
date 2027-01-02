/** The interest rate the central bank sets, a year: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.policyRates,
    'BIS WS_CBPOL, M.XM, {year}-12, end of period in percent a year divided by 100. Release of 22 December 2026 read on 2 January 2027.',
    {
      note: 'Euro area main refinancing operations. The minimum bid rate applied before October 2008 and the fixed rate thereafter.',
    },
  ).of({
    GRC: {
      '2008': 0.025,
      '2009': 0.01,
      '2010': 0.01,
      '2011': 0.01,
      '2012': 0.0075,
      '2013': 0.0025,
    },
  }),
  ...past(
    'measured',
    from.policyRates,
    'BIS WS_CBPOL, M.XM, {year}-12, end of period in percent a year divided by 100. Release of 22 December 2026 read on 2 January 2027.',
    {
      note: 'Euro area main refinancing operations. The minimum bid rate applied before October 2008 and the fixed rate thereafter.',
    },
  ).of({
    ESP: {
      '2007': 0.04,
      '2008': 0.025,
      '2009': 0.01,
      '2010': 0.01,
      '2011': 0.01,
      '2012': 0.0075,
      '2013': 0.0025,
    },
  }),
  ...past(
    'measured',
    from.policyRates,
    'BIS WS_CBPOL, M.US, {year}-12, end of period in percent a year divided by 100. Release of 22 December 2026 read on 2 January 2027.',
    {
      note: 'Federal funds target in 2007 and the midpoint of the target range from December 2008.',
    },
  ).of({ USA: { '2007': 0.0425, '2008': 0.00125, '2009': 0.00125 } }),
  ...past(
    'measured',
    from.policyRates,
    'BIS WS_CBPOL, M.SA, {year}-12, end of period in percent a year divided by 100. Release of 22 December 2026 read on 2 January 2027.',
    { note: 'Saudi Central Bank repo rate. The reverse repo rate is a separate instrument.' },
  ).of({ SAU: { '2016': 0.02, '2017': 0.02, '2018': 0.03 } }),
  ...past(
    'measured',
    from.imfMfsIr,
    'IMF MFS_IR MFS166_RT_PT_A_PT (monetary policy-related rate), yearly',
  ).of({
    BRA: { 2013: 0.1, 2014: 0.1175, 2015: 0.1425, 2016: 0.1375, 2017: 0.07, 2018: 0.065 },
    NGA: { 2014: 0.13, 2015: 0.11, 2016: 0.14, 2017: 0.14, 2018: 0.14 },
  }),
  ...past(
    'measured',
    from.ecbMrr,
    'ECB FM.B.U2.EUR.4F.KR.MRR_FR.LEV (from October 2008) and MRR_MBR (before), rate in force on 31 December {year}',
    {
      note: 'The euro area main refinancing rate, which the European Central Bank sets for Germany.',
      method: method.policyRateYearEnd,
    },
  ).of({ DEU: { 2007: 0.04, 2009: 0.01, 2010: 0.01, 2011: 0.01 } }),
  ...past(
    'measured',
    from.ecbMrr,
    'ECB FM.B.U2.EUR.4F.KR.MRR_FR.LEV (from October {year}) and MRR_MBR (before), rate in force on 31 December {year}',
    {
      note: 'The euro area main refinancing rate, which the European Central Bank sets for Germany.',
      method: method.policyRateYearEnd,
    },
  ).of({ DEU: { 2008: 0.025 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'lead',
    '2027-01-02',
    'The BIS December value is in annual percent. Dividing by 100 gives the saved fraction, within 0 and 0.5.',
  )
    .own()
    .of({ GRC: every(6), ESP: every(7), 'USA SAU': every(3) }),
  check(
    'second_source',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Last main refinancing rate in force on 31 December. Minimum bid until October 2008, then fixed rate. Checked against the central bank dates, including intervening years with no change.',
    from.ecbMainDates,
  ).with(['value', 'off'], {
    ESP: {
      '2007': [0.04, 0],
      '2008': [0.025, 0],
      '2009': [0.01, 0],
      '2010': [0.01, 0],
      '2011': [0.01, 0],
      '2012': [0.0075, 0],
      '2013': [0.0025, 0],
    },
    GRC: {
      '2008': [0.025, 0],
      '2009': [0.01, 0],
      '2010': [0.01, 0],
      '2011': [0.01, 0],
      '2012': [0.0075, 0],
      '2013': [0.0025, 0],
    },
  }),
  check(
    'second_source',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Federal funds target of 4.25% on 11 December 2007. From 16 December 2008 the range was 0 to 0.25% through 2009, with midpoint 0.125%.',
    from.fedTargetDates,
  ).with(['value', 'off'], {
    USA: { '2007': [0.0425, 0], '2008': [0.00125, 0], '2009': [0.00125, 0] },
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'BIS M.SA matched the last numerical daily repo rate in each year, on 29 December 2016 and 31 December 2017 and 2018. Annual percent, units, normal status. The same publisher supplies both series.',
    from.policyRates,
  ).with(['value', 'off'], { SAU: { '2016': [0.02, 0], '2017': [0.02, 0], '2018': [0.03, 0] } }),
  check(
    'second_source',
    'no_second_source',
    'lead',
    '2027-01-02',
    'No other publisher was available through the source reader for these Saudi repo rates.',
  )
    .own()
    .of({ SAU: every(3) }),
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 0.5')
    .own()
    .of({ BRA: every(6), 'DEU NGA': every(5) }),
];
