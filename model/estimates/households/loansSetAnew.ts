/** Part of the loans of households with a rate that stays which gets a new rate within a year. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ecbMirSigned,
  'MIR.M.AT.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of {year}-Q3 that do not follow the bank',
  {
    error: noneKnown,
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 57.8% were for homes',
    method: method.loansSetAnew,
  },
);

export const loansSetAnew = {
  AUT: list.of(0.274, 2026),
  BEL: list.of(0.177, 2026, {
    at: 'MIR.M.BE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 82.4% were for homes',
  }),
  BRA: estimated(
    share(0.367),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PF, all but indexador Flutuantes, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      '31.1% of what is owed at other rates is due within a year, 10.2% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
  CYP: list.of(0.726, 2026, {
    at: 'MIR.M.CY.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 81.2% were for homes',
  }),
  DEU: list.of(0.175, 2026, {
    at: 'MIR.M.DE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 59.0% were for homes',
  }),
  ESP: list.of(0.377, 2026, {
    at: 'MIR.M.ES.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 53.8% were for homes',
  }),
  FRA: list.of(0.169, 2026, {
    at: 'MIR.M.FR.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 69.1% were for homes',
  }),
  GRC: list.of(0.381, 2026, {
    at: 'MIR.M.GR.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 51.4% were for homes. Loans for other ends are not published and left out',
  }),
  IRL: list.of(0.246, 2026, {
    at: 'MIR.M.IE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 86.1% were for homes. Loans for other ends are not published and left out',
  }),
  ITA: list.of(0.273, 2026, {
    at: 'MIR.M.IT.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 39.2% were for homes',
  }),
  NLD: list.of(0.199, 2026, {
    at: 'MIR.M.NL.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 96.9% were for homes. Loans for consumption are not published and left out',
  }),
  PRT: list.of(0.519, 2026, {
    at: 'MIR.M.PT.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 71.0% were for homes',
  }),
  SVN: list.of(0.358, 2026, {
    at: 'MIR.M.SI.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, so one month has a twelfth of it. Of those signed, 48.4% were for homes',
  }),
  TUR: estimated(
    share(0.808),
    method.loansSetAnewDue,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 63: loans in lira with a fixed rate still run for 11.7 months on average, September 2026',
      2026,
      'The report has one figure for people and companies together. We take the loans to be repaid in equal parts',
    ),
  ),
} satisfies ByCountry;
