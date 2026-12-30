/** What banks pay a year on all the money that people and companies keep in them. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ecbMirSavings,
  'MIR.M.AT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.AT.N.A.L20, L21 and L22.A.1.U2, {year}-10',
  {
    error: noneKnown,
    note: 'People get 0.94% and companies 1.17%',
    method: method.bankSavingsEuro,
  },
);

export const paysSavers = {
  AUT: list.of(0.00997, 2026),
  BEL: list.of(0.00834, 2026, {
    at: 'MIR.M.BE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.BE.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.79% and companies 0.96%',
  }),
  CYP: list.of(0.00312, 2026, {
    at: 'MIR.M.CY.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.CY.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.34% and companies 0.26%',
  }),
  DEU: list.of(0.0102, 2026, {
    at: 'MIR.M.DE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.DE.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.91% and companies 1.37%',
  }),
  ESP: list.of(0.00567, 2026, {
    at: 'MIR.M.ES.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.ES.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.42% and companies 0.97%',
  }),
  EST: list.of(0.0125, 2026, {
    at: 'MIR.M.EE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.EE.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 1.31% and companies 1.15%',
  }),
  FIN: list.of(0.0103, 2026, {
    at: 'MIR.M.FI.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.FI.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.99% and companies 1.14%',
  }),
  FRA: list.of(0.014, 2026, {
    at: 'MIR.M.FR.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.FR.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 1.32% and companies 1.57%',
  }),
  GRC: list.of(0.00257, 2026, {
    at: 'MIR.M.GR.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.GR.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.28% and companies 0.19%. The rate is known for 99% of what people have',
  }),
  HRV: list.of(0.00453, 2026, {
    at: 'MIR.M.HR.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.HR.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.30% and companies 0.79%',
  }),
  IRL: list.of(0.00519, 2026, {
    at: 'MIR.M.IE.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.IE.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.47% and companies 0.61%',
  }),
  ITA: list.of(0.00774, 2026, {
    at: 'MIR.M.IT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.IT.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.71% and companies 0.94%',
  }),
  LTU: list.of(0.00735, 2026, {
    at: 'MIR.M.LT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LT.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.79% and companies 0.60%',
  }),
  LUX: list.of(0.0129, 2026, {
    at: 'MIR.M.LU.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LU.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 1.22% and companies 1.40%. The rate is known for 98% of what people have',
  }),
  LVA: list.of(0.00914, 2026, {
    at: 'MIR.M.LV.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.LV.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.84% and companies 1.03%. The rate is known for 91% of what people have',
  }),
  MLT: list.of(0.00414, 2026, {
    at: 'MIR.M.MT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.MT.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.46% and companies 0.17%',
  }),
  NLD: list.of(0.0133, 2026, {
    at: 'MIR.M.NL.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.NL.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 1.33% and companies 1.33%',
  }),
  PRT: list.of(0.00763, 2026, {
    at: 'MIR.M.PT.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.PT.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.72% and companies 0.87%. The rate is known for 99% of what people have',
  }),
  SVK: list.of(0.00747, 2026, {
    at: 'MIR.M.SK.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.SK.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.57% and companies 1.14%',
  }),
  SVN: list.of(0.00334, 2026, {
    at: 'MIR.M.SI.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.SI.N.A.L20, L21 and L22.A.1.U2, 2026-10',
    note: 'People get 0.28% and companies 0.47%',
  }),
} satisfies ByCountry;
