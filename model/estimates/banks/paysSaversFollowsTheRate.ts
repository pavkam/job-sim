/** How many points the rate on all money in banks moves in a year for each point that the central bank moves its own. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'ratio',
  from.ecbMirSavings,
  'MIR.M.AT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.AT.N.A.L20, L21 and L22.A.1.U2, 2013-01 to {year}-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
  {
    error: noneKnown,
    note: 'Changes over twelve months, 154 pairs, correlation 0.82',
    method: method.bankSavingsFollow,
  },
);

export const paysSaversFollowsTheRate = {
  AUT: list.of(0.28, 2026),
  BEL: list.of(0.166, 2026, {
    at: 'MIR.M.BE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.BE.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.73',
  }),
  DEU: list.of(0.193, 2026, {
    at: 'MIR.M.DE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.DE.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.79',
  }),
  EST: list.of(0.285, 2026, {
    at: 'MIR.M.EE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.EE.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.78',
  }),
  FIN: list.of(0.249, 2026, {
    at: 'MIR.M.FI.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.FI.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.88',
  }),
  FRA: list.of(0.253, 2026, {
    at: 'MIR.M.FR.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.FR.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.87',
  }),
  ITA: list.of(0.138, 2026, {
    at: 'MIR.M.IT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.IT.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.78',
  }),
  LTU: list.of(0.164, 2026, {
    at: 'MIR.M.LT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LT.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.70',
  }),
  LUX: list.of(0.41, 2026, {
    at: 'MIR.M.LU.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LU.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.90',
  }),
  LVA: list.of(0.173, 2026, {
    at: 'MIR.M.LV.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LV.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 154 pairs, correlation 0.69',
  }),
  NLD: list.of(0.274, 2026, {
    at: 'MIR.M.NL.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.NL.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
  }),
  SVK: list.of(0.121, 2026, {
    at: 'MIR.M.SK.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.SK.N.A.L20, L21 and L22.A.1.U2, 2013-01 to 2026-10, against the main rate of the ECB (BIS WS_CBPOL, XM)',
    note: 'Changes over twelve months, 152 pairs, correlation 0.68',
  }),
} satisfies ByCountry;
