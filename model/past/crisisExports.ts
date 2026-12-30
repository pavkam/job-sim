/** Sold abroad in a crisis year against the last year before, as a share of GDP then: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_gdp, EL, P6, {year} against 2008', {
    note: 'What is sold abroad',
    method: method.crisisDemand,
  }).of({
    GRC: { 2009: -0.039344, 2010: -0.030716, 2011: -0.029627, 2012: -0.025585, 2013: -0.022034 },
  }),
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_gdp, ES, P6, {year} against 2007', {
    note: 'What is sold abroad',
    method: method.crisisDemand,
  }).of({
    ESP: {
      2008: -0.0023119,
      2009: -0.030047,
      2010: -0.0094696,
      2011: 0.011026,
      2012: 0.01358,
      2013: 0.025282,
    },
  }),
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_gdp, DE, P6, {year} against 2008', {
    note: 'What is sold abroad',
    method: method.crisisDemand,
  }).of({ DEU: { 2009: -0.059357 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 1, P6, {year} against {a}', {
    note: 'What is sold abroad',
    method: method.crisisDemand,
  }).with(['a'], {
    USA: { 2008: [0.0066372, 2007], 2009: [-0.0034438, 2007] },
    BRA: { 2015: [0.0075097, 2014], 2016: [0.008525, 2014] },
  }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Less than a quarter of GDP; no second source for this year',
  )
    .own()
    .of({ GRC: every(5), ESP: every(6), DEU: '2009', 'USA BRA': every(2) }),
];
