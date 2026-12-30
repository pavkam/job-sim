/** Profits in a crisis year against the last year before, over the prices of GDP: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, EL, B2A3G over the prices of B1GQ, {year} against 2008',
    { note: 'Profits, with what people earn who work for themselves', method: method.crisisIncome },
  ).of({
    GRC: { 2009: -0.048069, 2010: -0.12765, 2011: -0.22867, 2012: -0.29539, 2013: -0.28978 },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, ES, B2A3G over the prices of B1GQ, {year} against 2007',
    { note: 'Profits, with what people earn who work for themselves', method: method.crisisIncome },
  ).of({
    ESP: {
      2008: 0.013082,
      2009: -0.0039116,
      2010: -0.035367,
      2011: -0.017582,
      2012: -0.028325,
      2013: -0.039342,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, DE, B2A3G over the prices of B1GQ, {year} against 2008',
    { note: 'Profits, with what people earn who work for themselves', method: method.crisisIncome },
  ).of({ DEU: { 2009: -0.1075 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 1 by income, B2A3G over the prices of GDP, {year} against {a}',
    { note: 'Profits, with what people earn who work for themselves', method: method.crisisIncome },
  ).with(['a'], {
    USA: { 2008: [-0.032507, 2007], 2009: [-0.03183, 2007] },
    BRA: { 2015: [-0.061206, 2014], 2016: [-0.084417, 2014] },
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
