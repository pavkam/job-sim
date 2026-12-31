/** Of what households owe to banks in the money of the country, the part whose rate moves with the central bank’s, or that runs for up to a year. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ecbBsiResets,
  'BSI.Q.AT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to {year}-Q3',
  {
    error: noneKnown,
    note: 'Loans of people from banks, mean of four quarters, from 39.1% to 41.3%',
    method: method.loansMovingRate,
  },
);

export const loansWithMovingRate = {
  AUT: list.of(0.402, 2026),
  BEL: list.of(0.0456, 2026, {
    at: 'BSI.Q.BE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 4.3% to 4.8%',
  }),
  CYP: list.of(0.722, 2026, {
    at: 'BSI.Q.CY.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 67.9% to 75.9%',
  }),
  DEU: list.of(0.054, 2026, {
    at: 'BSI.Q.DE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 5.3% to 5.6%',
  }),
  ESP: list.of(0.468, 2026, {
    at: 'BSI.Q.ES.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 43.9% to 50.1%',
  }),
  EST: list.of(0.937, 2026, {
    at: 'BSI.Q.EE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 93.4% to 93.9%',
  }),
  FIN: list.of(0.944, 2026, {
    at: 'BSI.Q.FI.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 94.2% to 94.5%',
  }),
  FRA: list.of(0.0361, 2026, {
    at: 'BSI.Q.FR.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 3.5% to 3.7%',
  }),
  GRC: list.of(0.676, 2026, {
    at: 'BSI.Q.GR.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 64.2% to 71.2%',
  }),
  IRL: list.of(0.263, 2026, {
    at: 'BSI.Q.IE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 24.7% to 27.9%',
  }),
  ITA: list.of(0.273, 2026, {
    at: 'BSI.Q.IT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 27.0% to 27.8%',
  }),
  LTU: list.of(0.827, 2026, {
    at: 'BSI.Q.LT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 81.0% to 84.7%',
  }),
  LUX: list.of(0.435, 2026, {
    at: 'BSI.Q.LU.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 42.6% to 44.6%',
  }),
  LVA: list.of(0.849, 2026, {
    at: 'BSI.Q.LV.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 84.6% to 85.2%',
  }),
  MLT: list.of(0.82, 2026, {
    at: 'BSI.Q.MT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 80.7% to 83.6%',
  }),
  NLD: list.of(0.0601, 2026, {
    at: 'BSI.Q.NL.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 5.1% to 6.5%',
  }),
  PRT: list.of(0.551, 2026, {
    at: 'BSI.Q.PT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 53.0% to 57.6%',
  }),
  SVN: list.of(0.187, 2026, {
    at: 'BSI.Q.SI.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 17.3% to 20.2%',
  }),
  TUR: estimated(
    share(0.642),
    method.loansMovingRateRule,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 9, table III.1.1: cards 47.0%, overdrafts 13.2%, all from banks and finance companies 93.8% of what households owe, September 2026; p. 30 on their rates',
      2026,
      'Cards and overdrafts, whose highest rate moves with the bank’s by rule. Loans for homes, cars and other needs count as fixed',
    ),
  ),
  USA: estimated(
    share(0.0979),
    method.runningLoansUsa,
    from.fedG19.at(
      'G.19, revolving and nonrevolving credit, seasonally adjusted, latest month; home loans from the National Mortgage Database, 2026Q3',
      2026,
      '7.1% is owed on cards, whose rate mostly moves. Loans for cars and studies count as fixed',
    ),
  ),
} satisfies ByCountry;
