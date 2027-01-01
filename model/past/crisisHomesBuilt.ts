/** Homes built in a crisis year against the last year before, as a share of GDP then: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'estimated',
    from.oecdCrisisAccounts,
    'OECD Table 1 by asset, N111G, {year} against 2014',
    {
      note: 'Homes built new and repaired. No prices of their own are published, so those of all investment stand in',
      method: method.crisisDemand,
    },
  ).of({ BRA: { 2015: -0.0030333, 2016: -0.0064277 } }),
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_an6, DE, N111G, {year} against 2008', {
    note: 'Homes built new and repaired',
    method: method.crisisDemand,
  }).of({ DEU: { 2009: -0.0016064 } }),
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_an6, ES, N111G, {year} against 2007', {
    note: 'Homes built new and repaired',
    method: method.crisisDemand,
  }).of({
    ESP: {
      2008: -0.0096949,
      2009: -0.030661,
      2010: -0.041559,
      2011: -0.050509,
      2012: -0.054002,
      2013: -0.058667,
    },
  }),
  ...past('measured', from.eurostatCrisisAccounts, 'nama_10_an6, EL, N111G, {year} against 2008', {
    note: 'Homes built new and repaired',
    method: method.crisisDemand,
  }).of({
    GRC: { 2009: -0.01612, 2010: -0.032753, 2011: -0.039958, 2012: -0.055991, 2013: -0.064157 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 1 by asset, N111G, {year} against 2007',
    { note: 'Homes built new and repaired', method: method.crisisDemand },
  ).of({
    USA: { 2008: -0.011471, 2009: -0.019276, 2010: -0.020197, 2011: -0.020403, 2012: -0.017038 },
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
    .of({ BRA: every(2), USA: '2008 2009', DEU: '2009', ESP: every(6), GRC: every(5) }),
  check(
    'range',
    'agrees',
    'job-shock-lead',
    '2027-01-01',
    'Less than a quarter of 2007 GDP. The same calculation also reproduces 2008 and 2009. No second source for this year.',
  )
    .own()
    .of({ USA: '2010 2011 2012' }),
  check(
    'recalculated',
    'agrees',
    'job-shock-research',
    '2027-01-01',
    'Independently recomputed from the same OECD extract. No separate check of the underlying series.',
  ).of({ USA: '2010 2011 2012' }),
];
