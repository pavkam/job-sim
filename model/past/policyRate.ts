/** The interest rate the central bank sets, a year: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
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
  ...past(
    'measured',
    from.imfMfsIr,
    'IMF MFS_IR MFS166_RT_PT_A_PT (monetary policy-related rate), yearly',
  ).of({
    BRA: { 2013: 0.1, 2014: 0.1175, 2015: 0.1425, 2016: 0.1375, 2017: 0.07, 2018: 0.065 },
    NGA: { 2014: 0.13, 2015: 0.11, 2016: 0.14, 2017: 0.14, 2018: 0.14 },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 0.5')
    .own()
    .of({ 'DEU NGA': every(5), BRA: every(6) }),
];
