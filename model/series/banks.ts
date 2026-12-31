/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const countryOwesAbroadWithinAYear = {
  wbIdsShort: measures(
    'of GDP',
    from.wbIdsShort,
    'DT.DOD.DSTC.CD, {year} / NY.GDP.MKTP.CD, {year}',
    { error: noneKnown, note: note.shortDebtAbroadShareGdp, method: method.shortDebtAbroad },
  ),
  wbQeds: measures('of GDP', from.wbQeds, 'DT.DOD.DSTC.CD.US, {year}Q4 / NY.GDP.MKTP.CD, {year}', {
    error: noneKnown,
    note: note.shortDebtAbroadShareGdp,
    method: method.shortDebtAbroad,
  }),
};
export const badLoans = measures('share', from.worldBank, 'FB.AST.NPER.ZS', { error: noneKnown });
export const countryOwesBanksAbroad = measures(
  'dollars',
  from.bisLbs,
  'WS_LBS_D_PUB, {year}-Q4, stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty AF',
  { error: noneKnown, note: note.owesBanksAbroad },
);
export const capital = measures(
  'share',
  from.wbBankCapital,
  'World Bank FB.BNK.CAPA.ZS, {year} (from the IMF Financial Soundness Indicators)',
  { error: noneKnown, note: note.bankCapitalToAssets },
);
export const paysTimeSavers = {
  wbDepositRate: measures(
    'share',
    from.wbDepositRate,
    'World Bank WDI FR.INR.DPST, {code}, {year}',
    { error: noneKnown, note: note.timeSavingsRate },
  ),
  ecbMirSavings: measures(
    'share',
    from.ecbMirSavings,
    'MIR.M.AT.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.AT.N.A.L22.A.1.U2, {year}-10',
    { error: noneKnown, note: note.timeSavingsRate2, method: method.bankSavingsEuro },
  ),
};
export const capitalForRisk = measures(
  'share',
  from.wbGfddCapital,
  'World Bank GFDD.SI.05, {year} (from the IMF Financial Soundness Indicators)',
  { error: noneKnown, note: note.bankCapitalToRiskAssets },
);
export const loansInForeignMoney = measures(
  'share',
  from.ecbBsiLoans,
  {
    companies: 'BSI.M.AT.N.A.A20.A.1.U6.2240.Z06.E / BSI.M.AT.N.A.A20.A.1.U6.2240.Z01.E, {year}-11',
    households:
      'BSI.M.AT.N.A.A20.A.1.U6.2250.Z06.E / BSI.M.AT.N.A.A20.A.1.U6.2250.Z01.E, {year}-11',
  },
  {
    error: noneKnown,
    note: note.loansInForeignCurrencyByBorrower2,
    method: method.loansForeignMoney,
  },
);
export const moneyKeptForTime = measures(
  'share',
  from.oecdMoneyKept,
  'OECD DSD_NASEC20@DF_T720R_A, {code}, S11 and S1M, assets, F29 over F22 and F29, {year}',
  {
    error: noneKnown,
    note: 'Of companies’ money 35%, of people’s 38%',
    method: method.bankMoneyKept,
  },
);
