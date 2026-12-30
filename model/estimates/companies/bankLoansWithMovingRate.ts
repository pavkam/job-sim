/** Part of all that companies owe to banks whose rate moves with the central bank’s, or that runs for up to a year. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ecbBsiResets,
  'BSI.Q.AT.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to {year}-Q3',
  {
    error: noneKnown,
    note: 'Loans of companies from banks, mean of four quarters, from 69.6% to 70.6%',
    method: method.loansMovingRate,
  },
);

export const bankLoansWithMovingRate = {
  AUT: list.of(0.7, 2026),
  BEL: list.of(0.453, 2026, {
    at: 'BSI.Q.BE.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 44.6% to 45.8%',
  }),
  CYP: list.of(0.815, 2026, {
    at: 'BSI.Q.CY.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 79.7% to 82.8%',
  }),
  DEU: list.of(0.387, 2026, {
    at: 'BSI.Q.DE.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 37.9% to 39.2%',
  }),
  ESP: list.of(0.762, 2026, {
    at: 'BSI.Q.ES.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 74.8% to 76.9%',
  }),
  FRA: list.of(0.483, 2026, {
    at: 'BSI.Q.FR.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 47.7% to 48.8%',
  }),
  LUX: list.of(0.654, 2026, {
    at: 'BSI.Q.LU.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 64.3% to 66.9%',
  }),
  MLT: list.of(0.896, 2026, {
    at: 'BSI.Q.MT.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 89.1% to 90.2%',
  }),
  NLD: list.of(0.509, 2026, {
    at: 'BSI.Q.NL.N.A.A20.KF, KKF, HL and HHL.1.U2.2240.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of companies from banks, mean of four quarters, from 49.4% to 52.2%',
  }),
  TUR: estimated(
    share(0.271),
    method.loansMovingRateRule,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 63: 46.9% of loans in lira have a fixed rate, September 2026; p. 19, table III.2.1: banks here lent companies 35.7% of all they owe in lira and 34.2% in foreign money, August 2026',
      2026,
      'The part with a fixed rate is for people and companies together. 48.9% of what companies owe to banks here is in foreign money, which doesn’t follow the bank here',
    ),
  ),
} satisfies ByCountry;
