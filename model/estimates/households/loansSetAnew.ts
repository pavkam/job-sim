/** Of the loans that people already have in the money of the country at a rate that stays, the part that gets a new rate within a year. */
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
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 27.4%, less 2.0% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 57.8% were for homes',
    method: method.loansSetAnew,
  },
);

export const loansSetAnew = {
  AUT: list.of(0.255, 2026),
  BEL: list.of(0.142, 2026, {
    at: 'MIR.M.BE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 17.7%, less 3.5% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 82.4% were for homes',
  }),
  BRA: estimated(
    share(0.365),
    method.loansSetAnewDue,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PF, all but indexador Flutuantes and loans for trade abroad, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer',
      2026,
      '31.0% of what is owed at other rates is due within a year, 10.2% within 90 days. Purchases by card that cost no interest are left out',
    ),
  ),
  CYP: list.of(0.677, 2026, {
    at: 'MIR.M.CY.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 72.6%, less 5.0% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 81.2% were for homes',
  }),
  DEU: list.of(0.156, 2026, {
    at: 'MIR.M.DE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 17.5%, less 1.9% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 59.0% were for homes',
  }),
  ESP: list.of(0.328, 2026, {
    at: 'MIR.M.ES.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 37.7%, less 4.9% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 53.8% were for homes',
  }),
  FRA: list.of(0.155, 2026, {
    at: 'MIR.M.FR.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 16.9%, less 1.3% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 69.1% were for homes',
  }),
  GRC: list.of(0.356, 2026, {
    at: 'MIR.M.GR.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 38.1%, less 2.6% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 51.4% were for homes. Loans for other ends are not published and left out',
  }),
  IRL: list.of(0.197, 2026, {
    at: 'MIR.M.IE.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 24.6%, less 5.0% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 86.1% were for homes. Loans for other ends are not published and left out',
  }),
  ITA: list.of(0.245, 2026, {
    at: 'MIR.M.IT.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 27.3%, less 2.8% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 39.2% were for homes',
  }),
  NLD: list.of(0.149, 2026, {
    at: 'MIR.M.NL.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 19.9%, less 5.0% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 96.9% were for homes. Loans for consumption are not published and left out',
  }),
  PRT: list.of(0.424, 2026, {
    at: 'MIR.M.PT.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 51.9%, less 9.4% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 71.0% were for homes',
  }),
  SVN: list.of(0.281, 2026, {
    at: 'MIR.M.SI.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of 2026-Q3 that do not follow the bank',
    note: 'Loans signed during a year over the loans owed that don’t follow the bank, 35.8%, less 7.7% that only made what is owed larger. One month has a twelfth of the rest. Of those signed, 48.4% were for homes',
  }),
  SWE: estimated(
    share(0.725),
    method.loansSetAnewDue,
    from.scbLendingFixation.at(
      'Table FM5001AterstRtebind, counterparty sector 10, remaining fixation period up to three months and 3 months up to 1 year, less original period up to three months, 2026M11',
      2026,
      'Of the 1,044 billion kronor whose rate was fixed for longer, 52.6% get a new one within a year',
    ),
  ),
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
