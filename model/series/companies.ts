/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const loanRate = {
  wbLendingRate: measures(
    'share',
    from.wbLendingRate,
    'World Bank WDI FR.INR.LEND, lending interest rate (%), {year}',
    { error: noneKnown, note: note.lendingRateCompanies5 },
  ),
  ecbMirCompanies: measures(
    'share',
    from.ecbMirCompanies,
    'ECB MIR.M.AT.B.A2I.AM.R.A.2240.EUR.N, cost of borrowing for corporations, new business, mean of 12 months of {year}',
    { error: noneKnown, note: note.lendingRateCompanies6, method: method.lendingRateMean },
  ),
};
export const debt = measures(
  'of GDP',
  from.imfGddCompanies,
  'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)',
  { error: noneKnown },
);
export const profitsOwnedAbroad = measures(
  'share',
  from.imfPayments,
  'IMF BOP, debit: D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income) when reported for every year, 2021, 2022, {year}, 0.0437 of GDP (World Bank NY.GDP.MKTP.CD); over GDP times one minus the labour share (0.5603 of GDP)',
  { error: noneKnown, note: note.profitOwnedAbroad, method: method.profitOwnedAbroad },
);
export const profitsFromAbroad = measures(
  'of GDP',
  from.imfPayments,
  'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings) + P_F5_D4S (portfolio equity income), 2021, 2022, {year}, over World Bank NY.GDP.MKTP.CD of the same years',
  { error: noneKnown, method: method.profitReceivedAbroad },
);
export const profitTax = measures(
  'share',
  from.oecdProfitTaxLaw,
  'DSD_TAX_CIT@DF_CIT, {code}, CIT_C, ST, {year}',
  { error: noneKnown, note: note.profitTaxRate2 },
);
export const newCapitalTax = models(
  'ratio',
  from.oecdEffectiveTax,
  'DSD_ETR@DF_ETR_BASELINE, {code}, EMTR, FIXED, COMPOSITE, {year}',
  { error: noneKnown, note: note.newCapitalTax5 },
);
export const ownersAskForRisk = models(
  'share',
  from.damodaranCountryRisk,
  'Damodaran, Country Default Spreads and Risk Premiums, January 5, {year}, column Equity Risk Premium, row {country}',
  { error: noneKnown, note: note.ownersAskForRisk2, method: method.ownersAskRisk },
);
export const cash = {
  eurostatFinAccounts: measures(
    'of GDP',
    from.eurostatFinAccounts,
    'Eurostat nasa_10_f_bs, S11, F2 (currency and deposits), assets, non-consolidated, {year}, over nama_10_gdp B1GQ CP_MNAC',
    { error: noneKnown, note: note.companyCash, method: method.companyCash },
  ),
  oecdFinBs: measures(
    'of GDP',
    from.oecdFinBs,
    'OECD DSD_NASEC20@DF_T720R_A, {code}, S11, F2 (currency and deposits), assets, non-consolidated, {year}, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
    { error: noneKnown, note: note.companyCash, method: method.companyCash },
  ),
};
export const machinesFromAbroad = measures(
  'share',
  from.eurostatFigaroIi,
  'naio_10_fcp_ii4; c_dest=AL; ind_ava=J62_63+C26+C28; all ind_use; {year}',
  {
    error: noneKnown,
    note: 'Imported over all use of software and computer services, computers and electronics, and machinery (J62_63 0.24, C26 0.96, C28 0.95)',
    method: method.machineImportShare,
  },
);
export const marketValue = measures(
  'of GDP',
  from.worldBank,
  'WDI CM.MKT.LCAP.GD.ZS (World Federation of Exchanges), {year}, divided by 100',
  { error: noneKnown },
);
export const pricePerProfit = measures(
  'ratio',
  from.damodaranCountryAverages,
  'Damodaran, Country Averages (data as of January {year}), column median(Trailing PE), row {country}',
  {
    error: noneKnown,
    note: 'Median of the trailing price-to-earnings ratios of 50 listed companies; a median of companies, not the price of the whole market over its profits',
  },
);
export const bankLoansOfSmall = measures(
  'share',
  from.oecdSmeScoreboard,
  'DF_SMEE_SCOREBOARD, {code}, LOAN, SME, OUTSTANDING, PT_LOAN_OUT, {year}',
  { error: noneKnown, note: note.smallCompanyLoans },
);
export const borrowed = measures(
  'share',
  from.oecdCompanySheets,
  'DSD_NASEC20@DF_T710R_A, {code}, S11, liabilities F3, F4 and F5, {year}',
  { error: noneKnown, note: note.companyCapitalBorrowed2, method: method.capitalBorrowed },
);
export const capital = {
  oecdFixedAssets: measures(
    'ratio',
    from.oecdFixedAssets,
    'OECD DSD_NAMAIN10@DF_TABLE9A, {code}, S1, total activity, N11N less N111N, current prices, {year}, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
    { error: noneKnown, note: note.businessCapitalToGdp, method: method.businessCapital },
  ),
  eurostatNfaIndustry: measures(
    'ratio',
    from.eurostatNfaIndustry,
    'Eurostat nama_10_nfa_st, TOTAL, N11N less N111N, CRC_MNAC, {year}, over nama_10_gdp B1GQ CP_MNAC',
    { error: noneKnown, note: note.businessCapitalToGdp, method: method.businessCapital },
  ),
};
export const debtService = measures('share', from.bisDsr, 'WS_DSR; borrowers N; {year}-Q2', {
  error: noneKnown,
  note: 'Companies outside finance: interest and principal paid as a share of income, quarter {year}-Q2',
});
export const bankLoans = measures(
  'of GDP',
  from.ecbBsiCompanies,
  'ECB BSI.M.AT.N.A.A20.A.1.U2.2240.Z01.E, loans to companies by banks, December {year}, over GDP (Eurostat nama_10_gdp, B1GQ, CP_MEUR)',
  { error: noneKnown, note: note.bankLoansCompanies3, method: method.bankLoansCompaniesEcb },
);
export const loansFromMonetaryInstitutions = measures(
  'share',
  from.eurostatCompanyCreditors,
  'Eurostat, {code}, {year} Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 403913 and bonds 36245. Local monetary institutions lent 216008 in loans. Their holdings of bonds stay with other lenders.',
  { error: noneKnown, note: note.companyMonetaryLoanShare, method: method.companyCreditorShare },
);
export const borrowingFromAbroad = measures(
  'share',
  from.eurostatCompanyCreditors,
  'Eurostat, {code}, {year} Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans 403913 and bonds 36245. Deduct loans of 326797 and bonds of 8050 held here from the combined total.',
  { error: noneKnown, note: note.companyForeignCreditorShare, method: method.companyCreditorShare },
);
export const employersCloseBySize = measures(
  'share',
  from.eurostatBdSalge1Size,
  words(
    'bd_salge1_size, {code}, B-S_X_O_S94, ',
    { '1_4': '1-4,', '5_9': '5-9,', '10_plus': 'GE10,', all: 'TOTAL,' },
    ' 2022, {year}',
  ),
  {
    error: noneKnown,
    note: 'Companies with employees. Closing is the end of the last employee, with or without the end of the company. Sold or merged is not closed. Mean of 2022, {year}',
    method: method.closingBySize,
  },
);
export const staffInClosingBySize = measures(
  'share',
  from.eurostatBdSalge1Size,
  words(
    'bd_salge1_size, {code}, B-S_X_O_S94, ',
    { '1_4': '1-4,', '5_9': '5-9,', '10_plus': 'GE10,', all: 'TOTAL,' },
    ' 2022, {year}',
  ),
  {
    error: noneKnown,
    note: 'The staff of the companies that close, over the staff of all in this class. A class with much larger and much smaller companies closes more of the smaller ones, so this is below the share of companies. Mean of 2022, {year}',
    method: method.closingBySize,
  },
);
export const employersLeftAfter5 = measures(
  'share',
  from.eurostatBd9fhSzClR2,
  words(
    'bd_9fh_sz_cl_r2, ',
    {
      mfg_food: 'C10-C12,',
      construction: 'F,',
      wholesale: 'G46,',
      retail: 'G45 + G47,',
      transport: 'H49 + H50 + H51,',
      food_service: 'I56,',
      info_comms: 'J,',
      banking: 'K64_X_K642 + K66,',
      real_estate: 'L,',
      legal_account: 'M69,',
      prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
      admin_support: 'N,',
    },
    ' BE, opened 2014, counted {year}',
  ),
  {
    error: noneKnown,
    note: 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2014, counted in {year}',
    method: method.businessSurvival,
  },
);
export const employersLeftAfter1 = measures(
  'share',
  from.oecdBusinessDemography,
  '{code}, A, YS1 of {year} over B of 2015',
  {
    error: noneKnown,
    note: 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2018, counted in {year}',
    method: method.businessSurvival,
  },
);
export const businessesLeftAfter5 = measures(
  'share',
  from.eurostatBd9bdSzClR2,
  words(
    'bd_9bd_sz_cl_r2, ',
    {
      construction: 'F,',
      wholesale: 'G46,',
      retail: 'G45 + G47,',
      hotels: 'I55,',
      food_service: 'I56,',
      info_comms: 'J,',
      real_estate: 'L,',
      legal_account: 'M69,',
      prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
      admin_support: 'N,',
    },
    ' IS, opened 2014, counted {year}',
  ),
  {
    error: noneKnown,
    note: 'All businesses, people who work alone too. Those that opened in 2014, counted in {year}',
    method: method.businessSurvival,
  },
);
export const employersLeftAfter3 = measures(
  'share',
  from.eurostatBdSalge1Size,
  words(
    'bd_salge1_size, ',
    {
      construction: 'F,',
      wholesale: 'G46,',
      retail: 'G45 + G47,',
      food_service: 'I56,',
      info_comms: 'J,',
      real_estate: 'L,',
      prof_other: 'M70 + M71 + M72 + M73 + M74 + M75,',
      admin_support: 'N,',
    },
    ' LU, opened 2021, counted {year}',
  ),
  {
    error: noneKnown,
    note: 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business. Those that opened in 2021, counted in {year}',
    method: method.businessSurvival,
  },
);
