/** Pay of all employees in a crisis year against the last year before, over the prices of GDP: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, EL, D1 over the prices of B1GQ, {year} against 2008',
    { note: 'Pay of employees with what employers pay for them', method: method.crisisIncome },
  ).of({
    GRC: { 2009: -0.0012942, 2010: -0.042382, 2011: -0.12364, 2012: -0.19702, 2013: -0.24813 },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, ES, D1 over the prices of B1GQ, {year} against 2007',
    { note: 'Pay of employees with what employers pay for them', method: method.crisisIncome },
  ).of({
    ESP: {
      2008: 0.045314,
      2009: 0.01694,
      2010: 0.0085579,
      2011: -0.014941,
      2012: -0.073778,
      2013: -0.10411,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, DE, D1 over the prices of B1GQ, {year} against 2008',
    { note: 'Pay of employees with what employers pay for them', method: method.crisisIncome },
  ).of({ DEU: { 2009: -0.013994 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 1 by income, D1 over the prices of GDP, {year} against {a}',
    { note: 'Pay of employees with what employers pay for them', method: method.crisisIncome },
  ).with(['a'], {
    USA: { 2008: [0.0033957, 2007], 2009: [-0.040018, 2007] },
    BRA: { 2015: [-0.012443, 2014], 2016: [-0.041884, 2014] },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At most half; no second source for this year',
  )
    .own()
    .of({ GRC: every(5), ESP: every(6), DEU: '2009', 'USA BRA': every(2) }),
];
