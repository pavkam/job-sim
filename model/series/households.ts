/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const livesAs = measures(
  'share',
  from.iloHouseholdPeople,
  words(
    'GED_TWAP_HHT_NB, BA:15715, ',
    {
      alone: 'HHT_AGGREGATE_O,',
      couple_children: 'HHT_AGGREGATE_K,',
      couple: 'HHT_AGGREGATE_C,',
      parent_alone: 'HHT_AGGREGATE_L,',
      wider: 'HHT_AGGREGATE_E,',
    },
    ' {year}',
  ),
  { error: noneKnown, note: note.householdKind, method: method.householdKind },
);
export const atWorkByHousehold = measures(
  'share',
  from.iloHouseholdWork,
  words(
    'GED_PEPR_SEX_HHT_CHL_RT, BA:15715, ',
    {
      'men.alone': 'SEX_M, HHT_AGGREGATE_O,',
      'men.couple_children': 'SEX_M, HHT_AGGREGATE_K,',
      'men.couple': 'SEX_M, HHT_AGGREGATE_C,',
      'men.parent_alone': 'SEX_M, HHT_AGGREGATE_L,',
      'men.wider': 'SEX_M, HHT_AGGREGATE_E,',
      'women.alone': 'SEX_F, HHT_AGGREGATE_O,',
      'women.couple_children': 'SEX_F, HHT_AGGREGATE_K,',
      'women.couple': 'SEX_F, HHT_AGGREGATE_C,',
      'women.parent_alone': 'SEX_F, HHT_AGGREGATE_L,',
      'women.wider': 'SEX_F, HHT_AGGREGATE_E,',
    },
    ' {year}',
  ),
  { error: noneKnown, note: note.atWorkByHouseholdKind },
);
export const electricity = measures('share', from.wbElectricity, 'EG.ELC.ACCS.ZS, {year}', {
  error: noneKnown,
  note: note.electricityAccess,
});
export const online = measures('share', from.wbInternet, 'IT.NET.USER.ZS, {year}', {
  error: noneKnown,
  note: note.internetUse,
});
export const povertyLine = models(
  'dollars a year',
  from.wbPipLine,
  'PIP pip endpoint, year {year}, fill_gaps, column spl: 3 international dollars of 2021 a day',
  {
    error: noneKnown,
    note: '3.00 a day in international dollars of 2021, the lowest line used anywhere. The newest survey is of 2022, and the World Bank carries it on to {year}. What one person lives on, after taxes and help from the state; pay is before tax, and one pay often feeds a family.',
    method: method.povertyLine,
  },
);
export const belowPovertyLine = models(
  'share',
  from.wbPipLine,
  'PIP pip endpoint, year {year}, fill_gaps, column spr',
  {
    error: noneKnown,
    note: 'Share of all people whose household has less than the line for each of its members. The newest survey is of 2023, and the World Bank carries it on to {year}.',
  },
);
export const inequality = measures(
  'share',
  from.incomeSurveys,
  'PIP pip endpoint, survey EU-SILC {year}, welfare_type=income; gini',
  { error: noneKnown, note: note.gini2 },
);
export const income = measures(
  'share',
  from.incomeSurveys,
  words('PIP pip endpoint, survey EU-SILC {year}, welfare_type=income; ', {
    d1: 'decile1',
    d2: 'decile2',
    d3: 'decile3',
    d4: 'decile4',
    d5: 'decile5',
    d6: 'decile6',
    d7: 'decile7',
    d8: 'decile8',
    d9: 'decile9',
    d10: 'decile10',
  }),
  { error: noneKnown, note: note.incomeShareByBand2 },
);
export const spend = {
  incomeSurveys: measures(
    'share',
    from.incomeSurveys,
    words(
      'PIP pip endpoint, survey HBS {year}, welfare_type=consumption; ',
      {
        d1: 'decile1',
        d2: 'decile2',
        d3: 'decile3',
        d4: 'decile4',
        d5: 'decile5',
        d6: 'decile6',
        d7: 'decile7',
        d8: 'decile8',
        d9: 'decile9',
        d10: 'decile10',
      },
      ' of consumption',
    ),
    { error: noneKnown, note: note.consumptionShareByBand3 },
  ),
  oecdDna: models(
    'share',
    from.oecdDna,
    words(
      'OECD Distributional National Accounts: DF_INC_INC B6G (disposable income) and DF_CONS_INC P31DC (consumption), unit XDC, income group ',
      { 'd3 d4': 'QG2;', 'd5 d6': 'QG3;', 'd7 d8': 'QG4;', 'd9 d10': 'QG5;', rest: 'QG1;' },
      ' share of household consumption, divided over its two tenths by their income',
    ),
    { error: noneKnown, note: note.consumptionShareByBand2, method: method.quintileToDecile },
  ),
};
export const cannotPayAMonthOfBasics = measures(
  'share',
  from.eurostatSilcBill,
  'Eurostat ilc_mdes04, A.TOTAL.TOTAL.PC, {code}, {year}',
  { error: noneKnown, note: note.cannotPayAMonthOfBasics },
);
export const rent = {
  eurostatRentsPaid: measures(
    'share',
    from.eurostatRentsPaid,
    'nama_10_co3_p3, CP041, over nama_10_gdp, P31_S14_S15, CP_MNAC, {year}',
    { error: noneKnown, note: note.actualRentShare, method: method.actualRentAccounts },
  ),
  oecdRentsPaid: measures(
    'share',
    from.oecdRentsPaid,
    'Actual rentals for housing (CP041, COICOP 2018), over final consumption of households and those that serve them (P3, S1M), current prices, {year}',
    { error: noneKnown, note: note.actualRentShare, method: method.actualRentAccounts },
  ),
};
export const wealth = measures(
  'share',
  from.oecdWealthDb,
  'OECD Wealth Distribution Database, DF_WEALTH: SH_TOP10 (share of net wealth of the top 10%) and SH_BOT40 (bottom 40%), top tenth as published',
  { error: noneKnown },
);
export const save = models(
  'share',
  from.oecdDna,
  words(
    'OECD Distributional National Accounts: DF_INC_INC B6G (disposable income) and DF_CONS_INC P31DC (consumption), unit XDC, income group ',
    { 'd3 d4': 'QG2;', 'd5 d6': 'QG3;', 'd7 d8': 'QG4;', 'd9 d10': 'QG5;', rest: 'QG1;' },
    ' 1 - consumption / disposable income',
  ),
  { error: noneKnown, note: note.savingRateByBand2, method: method.quintileToDecile },
);
export const otherDebt = models(
  'of GDP',
  from.imfGdd,
  'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.1215 of GDP, times one minus the share of home loans',
  {
    error: noneKnown,
    note: 'Loans for homes are 77.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    method: method.householdSplit,
  },
);
export const owns = {
  oecdHouseholdAccounts: measures(
    'of GDP',
    from.oecdHouseholdAccounts,
    'DSD_NASEC20@DF_T720R_A, {code}, S1M, assets, end of {year}; homes: DSD_NASEC10@DF_TABLE9B, over World Bank NY.GDP.MKTP.CN, {year}',
    { error: noneKnown, note: note.householdWealth, method: method.wealthLarge },
  ),
  eurostatHouseholdBalanceSheets: measures(
    'of GDP',
    from.eurostatHouseholdBalanceSheets,
    'nasa_10_f_bs and nama_10_nfa_bs, S14_S15, the six kinds of wealth_by_asset, over nama_10_gdp B1GQ, CP_MNAC, {year}',
    { error: noneKnown, note: note.householdWealth, method: method.householdWealth },
  ),
};
export const holds = {
  oecdHouseholdAccounts: measures(
    'share',
    from.oecdHouseholdAccounts,
    'DSD_NASEC20@DF_T720R_A, {code}, S1M, assets, end of {year}; homes: DSD_NASEC10@DF_TABLE9B',
    {
      error: noneKnown,
      note: {
        equity_listed: 'Investment funds are counted here although some hold bonds',
        housing: 'With all land of households, also a little that is not under homes',
        rest: '',
      },
      method: method.wealthLarge,
    },
  ),
  eurostatHouseholdBalanceSheets: measures(
    'share',
    from.eurostatHouseholdBalanceSheets,
    {
      bonds: 'nasa_10_f_bs S14_S15 ASS NCO: F3 debt securities, {year}',
      business_unlisted:
        'nasa_10_f_bs S14_S15 ASS NCO: F512 unlisted shares + F519 other equity, {year}',
      deposits: 'nasa_10_f_bs S14_S15 ASS NCO: F2 currency and deposits, {year}',
      equity_listed:
        'nasa_10_f_bs S14_S15 ASS NCO: F511 listed shares + F52 investment fund shares, {year}',
      housing: 'nama_10_nfa_bs S14_S15: N111N dwellings + N211N land, {year}',
      pensions:
        'nasa_10_f_bs S14_S15 ASS NCO: F62 life insurance + F63_F64_F65 pension entitlements and claims, {year}',
    },
    {
      error: noneKnown,
      note: {
        equity_listed: 'Investment fund shares are counted here although some funds hold bonds',
        housing:
          'Dwellings and all land of households, including a little land that is not under homes',
        rest: '',
      },
      method: method.wealthByAsset,
    },
  ),
};
export const debtService = measures('share', from.bisDsr, 'WS_DSR; borrowers H; {year}-Q2', {
  error: noneKnown,
  note: 'Households: interest and principal paid as a share of income, quarter {year}-Q2',
});
export const mortgages = models(
  'of GDP',
  from.imfGdd,
  'IMF Global Debt Database GDD, F3T4_S14_POGDP_PT (household loans and debt securities, % of GDP): all household debt 1.1215 of GDP, times the share of home loans',
  {
    error: noneKnown,
    note: 'Loans for homes are 77.8% of all that households owe on loans, to every lender (OECD table 7HH, F4B long-term over F4), 2025-Q4',
    method: method.householdSplit,
  },
);
export const payTaxes = models(
  'share',
  from.oecdDna,
  words(
    'OECD Distributional National Accounts DF_INC_INC, national currency, income group ',
    { 'd3 d4': 'QG2,', 'd5 d6': 'QG3,', 'd7 d8': 'QG4,', 'd9 d10': 'QG5,', rest: 'QG1,' },
    ' D5 current taxes on income and wealth paid',
  ),
  { error: noneKnown, note: note.taxShareByBand, method: method.quintileToDecile },
);
export const loansGrew = measures(
  'share',
  from.ecbBsiGrowth,
  'BSI.M.AT.N.A.A20T.A.I.U2.2250.Z01.A, {year}-10',
  {
    error: noneKnown,
    note: 'Loans of people from banks in the twelve months to {year}-10, with loans that banks have sold. What they wrote off doesn’t count as paid back',
  },
);
export const rentByIncome = measures(
  'share',
  from.eurostatHbs,
  words(
    'Eurostat hbs_str_t223, {year}, fifth ',
    { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
    ' of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth',
  ),
  { error: noneKnown, method: method.actualRentShare },
);
export const mortgagesUnpaid = measures(
  'share',
  from.ebaRiskDashboard,
  'EBA Risk Dashboard Q3 {year}, Statistical Annex T23_3 (NPL ratio, households, of which mortgages), Sep-26',
  { error: noneKnown, note: note.mortgageDefaultRate4 },
);
export const rentContract = measures(
  'months',
  from.oecdPh61,
  'PH6.1, table PH6.1.2, {country}, typical minimum duration',
  { error: noneKnown, note: note.rentContractMonths },
);
