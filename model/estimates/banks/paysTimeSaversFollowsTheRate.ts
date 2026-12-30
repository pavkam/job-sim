/** How many points the rate on money put away for a fixed time moves in a year for each point that the central bank moves its own. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWbDepositRate = guesses(
  'ratio',
  from.wbDepositRate,
  'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years 2005 to {year}',
  {
    error: noneKnown,
    note: 'Changes from year to year, 20 pairs, correlation 0.97',
    method: method.bankSavingsFollow,
  },
);
const listEcbMirSavings = guesses(
  'ratio',
  from.ecbMirSavings,
  'MIR.M.AT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.AT.N.A.L22.A.1.U2, 2013-01 to {year}-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
  {
    error: noneKnown,
    note: 'Changes over twelve months, 154 pairs, correlation 0.88',
    method: method.bankSavingsFollow,
  },
);

export const paysTimeSaversFollowsTheRate = {
  ARG: listWbDepositRate.of(0.843, 2025, {
    at: 'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years 2010 to 2025',
    note: 'Changes from year to year, 14 pairs, correlation 0.98',
  }),
  AUT: listEcbMirSavings.of(0.464, 2026, {
    note: 'Changes over twelve months, 154 pairs, correlation 0.87',
  }),
  BEL: listEcbMirSavings.of(0.596, 2026, {
    at: 'MIR.M.BE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.BE.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.92',
  }),
  BRA: listWbDepositRate.of(0.969, 2024, {
    note: 'Changes from year to year, 19 pairs, correlation 0.97',
  }),
  CHE: listWbDepositRate.of(0.718, 2025, {
    at: 'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years 2008 to 2025',
    note: 'Changes from year to year, 17 pairs, correlation 0.97',
  }),
  CHL: listWbDepositRate.of(1.02, 2024, {
    note: 'Changes from year to year, 19 pairs, correlation 1.00',
  }),
  COL: listWbDepositRate.of(0.951, 2025),
  CZE: listWbDepositRate.of(0.232, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.84',
  }),
  DEU: listEcbMirSavings.of(0.374, 2026, {
    at: 'MIR.M.DE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.DE.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
  }),
  ESP: listEcbMirSavings.of(0.389, 2026, {
    at: 'MIR.M.ES.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.ES.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.75',
  }),
  EST: listEcbMirSavings.of(0.517, 2026, {
    at: 'MIR.M.EE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.EE.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.83',
  }),
  FIN: listEcbMirSavings.of(0.474, 2026, {
    at: 'MIR.M.FI.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.FI.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
  }),
  FRA: listEcbMirSavings.of(0.282, 2026, {
    at: 'MIR.M.FR.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.FR.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.81',
  }),
  HKG: listWbDepositRate.of(0.31, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.76',
  }),
  HUN: listWbDepositRate.of(1.1, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.99',
  }),
  IDN: listWbDepositRate.of(0.863, 2025, {
    at: 'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years 2006 to 2025',
    note: 'Changes from year to year, 19 pairs, correlation 0.76',
  }),
  IRL: listEcbMirSavings.of(0.56, 2026, {
    at: 'MIR.M.IE.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.IE.N.A.L22.A.1.U2, 2014-12 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 131 pairs, correlation 0.91',
  }),
  ITA: listEcbMirSavings.of(0.453, 2026, {
    at: 'MIR.M.IT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.IT.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.82',
  }),
  KOR: listWbDepositRate.of(0.898, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.93',
  }),
  KWT: listWbDepositRate.of(0.68, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.83',
  }),
  LTU: listEcbMirSavings.of(0.471, 2026, {
    at: 'MIR.M.LT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LT.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.77',
  }),
  LUX: listEcbMirSavings.of(0.624, 2026, {
    at: 'MIR.M.LU.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LU.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 152 pairs, correlation 0.93',
  }),
  LVA: listEcbMirSavings.of(0.493, 2026, {
    at: 'MIR.M.LV.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.LV.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.82',
  }),
  MAR: listWbDepositRate.of(0.308, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.61',
  }),
  MEX: listWbDepositRate.of(0.581, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.94',
  }),
  MKD: listWbDepositRate.of(0.291, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.61',
  }),
  MLT: listEcbMirSavings.of(0.218, 2026, {
    at: 'MIR.M.MT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.MT.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.64',
  }),
  MYS: listWbDepositRate.of(0.811, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.96',
  }),
  NLD: listEcbMirSavings.of(0.262, 2026, {
    at: 'MIR.M.NL.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.NL.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.76',
  }),
  NOR: listWbDepositRate.of(0.657, 2025, {
    at: 'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years 2013 to 2025',
    note: 'Changes from year to year, 12 pairs, correlation 0.93',
  }),
  NZL: listWbDepositRate.of(0.801, 2025),
  ROU: listWbDepositRate.of(0.892, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.75',
  }),
  RUS: listWbDepositRate.of(0.793, 2024, {
    note: 'Changes from year to year, 19 pairs, correlation 0.89',
  }),
  SVK: listEcbMirSavings.of(0.37, 2026, {
    at: 'MIR.M.SK.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.SK.N.A.L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 152 pairs, correlation 0.84',
  }),
  THA: listWbDepositRate.of(0.958, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.95',
  }),
  TUR: listWbDepositRate.of(0.895, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.80',
  }),
  ZAF: listWbDepositRate.of(0.904, 2025, {
    note: 'Changes from year to year, 20 pairs, correlation 0.95',
  }),
} satisfies ByCountry;
