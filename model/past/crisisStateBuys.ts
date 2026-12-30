/** Bought by the state in a crisis year against the last year before, as a share of GDP then: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, EL, P3_S13, and gov_10a_main, S13, P51G, {year} against 2008',
    {
      note: 'What the state uses and invests. Its investment in the prices of all investment',
      method: method.crisisDemand,
    },
  ).of({
    GRC: { 2009: 0.0053115, 2010: -0.02612, 2011: -0.054592, 2012: -0.064947, 2013: -0.070389 },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, ES, P3_S13, and gov_10a_main, S13, P51G, {year} against 2007',
    {
      note: 'What the state uses and invests. Its investment in the prices of all investment',
      method: method.crisisDemand,
    },
  ).of({
    ESP: {
      2008: 0.009687,
      2009: 0.021745,
      2010: 0.018921,
      2011: 0.010069,
      2012: -0.0036849,
      2013: -0.014922,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_gdp, DE, P3_S13, and gov_10a_main, S13, P51G, {year} against 2008',
    {
      note: 'What the state uses and invests. Its investment in the prices of all investment',
      method: method.crisisDemand,
    },
  ).of({ DEU: { 2009: 0.007029 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 1, P3 of S13, and Table 12, P51G of S13, {year} against {a}',
    {
      note: 'What the state uses and invests. Its investment in the prices of all investment',
      method: method.crisisDemand,
    },
  ).with(['a'], {
    USA: { 2008: [0.0054597, 2007], 2009: [0.013228, 2007] },
    BRA: { 2015: [-0.010675, 2014], 2016: [-0.013316, 2014] },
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
