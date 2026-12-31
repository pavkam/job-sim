/** Of what households owe to banks in the money of the country, the part whose rate moves with the central bank’s, or that runs for up to a year. */
import { estimated, noneKnown, share } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listEcbBsiResets = guesses(
  'share',
  from.ecbBsiResets,
  'BSI.Q.AT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to {year}-Q3',
  {
    error: noneKnown,
    note: 'Loans of people from banks, mean of four quarters, from 39.1% to 41.3%',
    method: method.loansMovingRate,
  },
);
const listEcbRaiMoving = guesses(
  'share',
  from.ecbRaiMoving,
  'RAI.M.BG.SVLHPHH.EUR and U1.MIR.Z, 237 months from 2007-01 to {year}-10',
  { error: noneKnown, note: note.householdLoansMovingRate, method: method.loansFollowByYears },
);

export const loansWithMovingRate = {
  AUT: listEcbBsiResets.of(0.402, 2026),
  BEL: listEcbBsiResets.of(0.0456, 2026, {
    at: 'BSI.Q.BE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 4.3% to 4.8%',
  }),
  BGR: listEcbRaiMoving
    .of(0.98, 2026)
    .between(
      { low: 0.79, high: 0.98 },
      'In nine of ten countries where the part is known our sum is at most 19 points off. The upper end is what ends or gets a new rate within 12 months in another table: it can’t be more',
    ),
  CYP: listEcbBsiResets.of(0.722, 2026, {
    at: 'BSI.Q.CY.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 67.9% to 75.9%',
  }),
  CZE: listEcbRaiMoving
    .of(0.06, 2026, { at: 'RAI.M.CZ.SVLHPHH.EUR and U1.MIR.Z, 188 months from 2004-02 to 2026-09' })
    .between(
      { low: 0, high: 0.25 },
      'In nine of ten countries where the part is known our sum is at most 19 points off',
    ),
  DEU: listEcbBsiResets.of(0.054, 2026, {
    at: 'BSI.Q.DE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 5.3% to 5.6%',
  }),
  DNK: listEcbRaiMoving
    .of(0.36, 2026, { at: 'RAI.M.DK.SVLHPHH.EUR and U1.MIR.Z, 181 months from 2003-01 to 2026-07' })
    .between(
      { low: 0.17, high: 0.54 },
      'In nine of ten countries where the part is known our sum is at most 19 points off',
    ),
  ESP: listEcbBsiResets.of(0.468, 2026, {
    at: 'BSI.Q.ES.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 43.9% to 50.1%',
  }),
  EST: listEcbBsiResets.of(0.937, 2026, {
    at: 'BSI.Q.EE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 93.4% to 93.9%',
  }),
  FIN: listEcbBsiResets.of(0.944, 2026, {
    at: 'BSI.Q.FI.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 94.2% to 94.5%',
  }),
  FRA: listEcbBsiResets.of(0.0361, 2026, {
    at: 'BSI.Q.FR.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 3.5% to 3.7%',
  }),
  GRC: listEcbBsiResets.of(0.676, 2026, {
    at: 'BSI.Q.GR.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 64.2% to 71.2%',
  }),
  HRV: listEcbRaiMoving
    .of(0.22, 2026, { at: 'RAI.M.HR.SVLHPHH.EUR and U1.MIR.Z, 179 months from 2011-12 to 2026-10' })
    .between(
      { low: 0.04, high: 0.41 },
      'In nine of ten countries where the part is known our sum is at most 19 points off',
    ),
  HUN: listEcbRaiMoving
    .of(0.2, 2026, { at: 'RAI.M.HU.SVLHPHH.EUR and U1.MIR.Z, 257 months from 2003-01 to 2026-10' })
    .between(
      { low: 0.02, high: 0.39 },
      'In nine of ten countries where the part is known our sum is at most 19 points off',
    ),
  IRL: listEcbBsiResets.of(0.263, 2026, {
    at: 'BSI.Q.IE.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 24.7% to 27.9%',
  }),
  ITA: listEcbBsiResets.of(0.273, 2026, {
    at: 'BSI.Q.IT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 27.0% to 27.8%',
  }),
  LTU: listEcbBsiResets.of(0.827, 2026, {
    at: 'BSI.Q.LT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 81.0% to 84.7%',
  }),
  LUX: listEcbBsiResets.of(0.435, 2026, {
    at: 'BSI.Q.LU.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 42.6% to 44.6%',
  }),
  LVA: listEcbBsiResets.of(0.849, 2026, {
    at: 'BSI.Q.LV.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 84.6% to 85.2%',
  }),
  MLT: listEcbBsiResets.of(0.82, 2026, {
    at: 'BSI.Q.MT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 80.7% to 83.6%',
  }),
  NLD: listEcbBsiResets.of(0.0601, 2026, {
    at: 'BSI.Q.NL.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 5.1% to 6.5%',
  }),
  NOR: estimated(
    share(0.94),
    method.loansFollowNordic,
    from.ssbLoanRates.at(
      'Table 10746, repayment loans in total, sector 04b: all, up to 3 months and more than 3 months, 24 months to October 2026',
      2026,
      'Calculated from average rates. People also have credit lines, which nearly all float and aren’t in it, so the true part is a little higher',
    ),
  ),
  POL: listEcbRaiMoving
    .of(0.64, 2026, { at: 'RAI.M.PL.SVLHPHH.EUR and U1.MIR.Z, 215 months from 2005-01 to 2026-10' })
    .between(
      { low: 0.46, high: 0.83 },
      'In nine of ten countries where the part is known our sum is at most 19 points off',
    ),
  PRT: listEcbBsiResets.of(0.551, 2026, {
    at: 'BSI.Q.PT.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 53.0% to 57.6%',
  }),
  ROU: listEcbRaiMoving
    .of(0.63, 2026, { at: 'RAI.M.RO.SVLHPHH.EUR and U1.MIR.Z, 195 months from 2007-02 to 2026-10' })
    .between(
      { low: 0.43, high: 0.82 },
      'In nine of ten countries where the part is known our sum is at most 19 points off. The lower end is what comes out when each month counts by the money lent in it, 43%',
    ),
  SVK: listEcbRaiMoving
    .of(0.06, 2026, { at: 'RAI.M.SK.SVLHPHH.EUR and U1.MIR.Z, 274 months from 2004-01 to 2026-10' })
    .between(
      { low: 0, high: 0.14 },
      'In nine of ten countries where the part is known our sum is at most 19 points off. The upper end is what ends or gets a new rate within 12 months in another table: it can’t be more',
    ),
  SVN: listEcbBsiResets.of(0.187, 2026, {
    at: 'BSI.Q.SI.N.A.A20.KF, KKF, HL and HHL.1.U2.2250.EUR.E, with loans made for up to a year (F) and all loans (A), 2025-Q4 to 2026-Q3',
    note: 'Loans of people from banks, mean of four quarters, from 17.3% to 20.2%',
  }),
  SWE: estimated(
    share(0.803),
    method.loansFollowNordic,
    from.scbLendingFixation.at(
      'Table FM5001AterstRtebind, counterparty sector 10, original fixation period up to three months over all accounts, 2026M11',
      2026,
      'People owe 5,307 billion kronor to banks, 4,263 of it at a rate that was fixed for three months at most',
    ),
  ),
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
