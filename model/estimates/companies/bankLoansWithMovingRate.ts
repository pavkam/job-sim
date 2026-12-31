/** Of what companies owe to banks in the money of the country, the part whose rate moves with the central bank’s, or that runs for up to a year. */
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
  BRA: estimated(
    share(0.29),
    method.loansMovingRateContract,
    from.bcbScrData.at(
      'scrdata_202610.csv, cliente PJ, indexador Flutuantes over all but loans for trade abroad with another indexador, carteira_ativa',
      2026,
      'Loans of companies tied to the rate of the central bank or to the rate between banks for a day. Another 19.9% is tied to other rates, such as those of the state bank for development or rates abroad. The file doesn’t say which',
    ),
  ),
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
  GBR: estimated(
    share(0.839),
    method.companyLoansFollow,
    from.boeBankstatsG14.at(
      'Table G1.4, private non-financial companies, stock rates: HSDC, BI58 and BJ76, October 2025 to September 2026',
      2026,
      'Calculated from what companies pay on all loans, on those with a floating rate and on those with a fixed one. Loans in pounds, without overdrafts, which follow too',
    ),
  ),
  JPN: estimated(
    share(0.564),
    method.companyLoansFollow,
    from.bojFsr202610.at(
      'Chart III-1-12, end of March 2026, bars measured; weights: loans by group of banks (boj_principal_figures), November 2026',
      2026,
      'Loans tied to market rates or to the short-term prime rate: 62.9% at the largest banks, 53.6% at regional banks, 44.7% at cooperative (shinkin) banks. The weights are all loans, as those to companies alone aren’t published by group. Loans tied to the long-term prime rate aren’t counted. With them it would be 58.8%',
    ),
  ),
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
  NOR: estimated(
    share(0.975),
    method.loansFollowNordic,
    from.ssbLoanRates.at(
      'Table 10746, repayment loans in total, sector 03: all, up to 3 months and more than 3 months, 24 months to October 2026',
      2026,
      'Calculated from average rates. Companies also have credit lines, which nearly all float and aren’t in it, so the true part is a little higher',
    ),
  ),
  SWE: estimated(
    share(0.752),
    method.loansFollowNordic,
    from.scbLendingFixation.at(
      'Table FM5001AterstRtebind, counterparty sector 20, original fixation period up to three months over all accounts, 2026M11',
      2026,
      'Companies owe 3,175 billion kronor to banks, 2,389 of it at a rate that was fixed for three months at most',
    ),
  ),
  TUR: estimated(
    share(0.531),
    method.loansMovingRateRule,
    from.tcmbFsr20262.at(
      'Finansal İstikrar Raporu 2026-II, p. 63: 46.9% of loans in lira have a fixed rate, September 2026',
      2026,
      'The part of loans in lira without a fixed rate, for people and companies together',
    ),
  ),
  USA: estimated(
    share(0.843),
    method.companyLoansFollow,
    from.fedNoteCompanyDebt2017.at(
      'Table 1: 2,188 of 2,596 billion dollars that companies owe large banks have a floating rate, March 2017',
      2017,
      'From the register of loans of large banks. We take the same part for smaller banks, which may lend more at a fixed rate. The rates that such loans follow move about one for one with the rate of the Federal Reserve',
    ),
  ),
} satisfies ByCountry;
