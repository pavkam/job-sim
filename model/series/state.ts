/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const spends = {
  imfOutlook: measures(
    'of GDP',
    from.imfOutlook,
    'WEO GGX_NGDP: General government total expenditure, % of GDP',
    { error: noneKnown },
  ),
  imfOutlookModelled: models(
    'of GDP',
    from.imfOutlook,
    'WEO GGX_NGDP: General government total expenditure, % of GDP',
    { error: noneKnown, note: note.governmentSpending2 },
  ),
  eurostatEdp: measures(
    'of GDP',
    from.eurostatEdp,
    'Eurostat gov_10a_main TE, general government (S13), percent of GDP, {year}',
    {
      error: noneKnown,
      note: 'Taken from Eurostat because it holds the value notified by the country, where the IMF figure for this year is an estimate (found by the review)',
    },
  ),
};
export const onWelfare = measures(
  'of GDP',
  from.imfStateBooks,
  'IMF GFS_COFOG, GF10_T (Social protection (health is under its own heading)), sector S13 general government, % of GDP',
  { error: noneKnown },
);
export const onUnemployment = {
  imfStateBooks: measures(
    'of GDP',
    from.imfStateBooks,
    'IMF GFS_COFOG, GF1050_T (Unemployment benefits), sector S13 general government, % of GDP',
    { error: noneKnown },
  ),
  oecdSocx: measures(
    'of GDP',
    from.oecdSocx,
    'OECD Social Expenditure (DF_SOCX_AGG), public (ES10), all types of spending, TP71 Unemployment, % of GDP',
    { error: noneKnown, note: 'The IMF has no figure for this country' },
  ),
};
export const onHealth = measures('of GDP', from.worldBank, 'SH.XPD.GHED.GD.ZS', {
  error: noneKnown,
});
export const onPolice = measures(
  'of GDP',
  from.imfStateBooks,
  'IMF GFS_COFOG, GF0310_T (Police services), sector S13 general government, % of GDP',
  { error: noneKnown },
);
export const onPrisons = measures(
  'of GDP',
  from.imfStateBooks,
  'IMF GFS_COFOG, GF0340_T (Prisons), sector S13 general government, % of GDP',
  { error: noneKnown },
);
export const balance = {
  imfOutlook: measures(
    'of GDP',
    from.imfOutlook,
    'WEO GGXCNL_NGDP: General government net lending/borrowing, % of GDP',
    { error: noneKnown },
  ),
  imfOutlookModelled: models(
    'of GDP',
    from.imfOutlook,
    'WEO GGXCNL_NGDP: General government net lending/borrowing, % of GDP',
    { error: noneKnown, note: note.governmentBalance2 },
  ),
};
export const debt = {
  imfOutlook: measures(
    'of GDP',
    from.imfOutlook,
    'WEO GGXWDG_NGDP: General government gross debt, % of GDP',
    { error: noneKnown },
  ),
  imfOutlookModelled: models(
    'of GDP',
    from.imfOutlook,
    'WEO GGXWDG_NGDP: General government gross debt, % of GDP',
    { error: noneKnown, note: note.publicDebt2 },
  ),
  eurostatEdp: measures(
    'of GDP',
    from.eurostatEdp,
    'Eurostat gov_10dd_edpt1 GD, general government (S13), percent of GDP, {year}',
    {
      error: noneKnown,
      note: 'Taken from Eurostat because it holds the value notified by the country, where the IMF figure for this year is an estimate (found by the review)',
    },
  ),
};
export const interestPaid = {
  imfOutlook: measures(
    'share',
    from.imfOutlook,
    'Calculated from WEO GGXONLB_NGDP (primary balance) minus GGXCNL_NGDP (net lending), divided by GGXWDG_NGDP (gross debt), all {year}',
    {
      error: noneKnown,
      note: 'Interest bill 0.2% of GDP over gross debt, general government, after the interest the state receives. The World Bank has no interest payments for this country since 2019 to compare it with',
      method: method.interestRate,
    },
  ),
  worldBank: measures(
    'share',
    from.worldBank,
    'Calculated from World Bank GC.XPN.INTP.CN (interest payments of the central government, national currency), divided by gross debt: IMF WEO GGXWDG_NGDP times NGDP (GDP in national currency), all {year}',
    {
      error: noneKnown,
      note: "Interest paid by the central government, 0.3% of GDP over all gross debt. The IMF's bill after interest received is below zero here: the state earns more interest than it pays. What regions and towns pay is not in it",
      method: method.interestRate,
    },
  ),
};
export const invests = {
  wbInvestmentByOwner: measures(
    'of GDP',
    from.wbInvestmentByOwner,
    'World Bank NE.GDI.FTOT.ZS less NE.GDI.FPRV.ZS, {code}, {year}',
    { error: noneKnown, note: note.stateInvestmentShareGdp, method: method.stateInvestment },
  ),
  oecdGovernmentAccounts: measures(
    'of GDP',
    from.oecdGovernmentAccounts,
    'OECD DSD_NASEC10@DF_TABLE12_EXP, {code}, S13, P51G, current prices, {year}, over GDP in national currency (World Bank NY.GDP.MKTP.CN)',
    { error: noneKnown, note: note.stateInvestmentShareGdp2, method: method.stateInvestment },
  ),
};
export const income = {
  imfWorld: measures(
    'of GDP',
    from.imfWorld,
    'IMF WoRLD, sector S1311MIXED, 2024: taxes G11 + social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14, 10.87% of GDP; over IMF WoRLD revenue G1 2024 (18.84% of GDP): 57.7% of the state income; times the state income of the WEO, 20.39% of GDP ({year})',
    { error: noneKnown, note: note.taxRevenue2, method: method.stateTaxCoverage },
  ),
  oecdTaxes: measures(
    'of GDP',
    from.oecdTaxes,
    'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13, 2024, 7.66% of GDP; over IMF WoRLD revenue G1 2024 (16.70% of GDP): 45.8% of the state income; times the state income of the WEO, 14.93% of GDP ({year})',
    { error: noneKnown, note: note.taxRevenue3, method: method.stateTaxCoverage },
  ),
};
export const yearsUntilRepaid = models(
  'years',
  from.imfFm2026apr,
  'IMF Fiscal Monitor April {year}, Methodological and Statistical Appendix, Table A24, Average Term to Maturity, {year} (years), {country}',
  { error: noneKnown, note: note.debtMaturity3 },
);
export const assetsAbroad = measures(
  'of GDP',
  from.imfIip,
  'IMF IIP, assets, {code}, {year}: O_FL1_S13 + P_F3_S13_MV + P_F5_S13_MV',
  {
    error: noneKnown,
    note: 'End of {year}. loans and deposits 0.0, bonds 0.0, shares 0.0 billion dollars. A fund that the country counts outside the state is not in it, nor are the reserves of the central bank.',
    method: method.stateAbroad,
  },
);
export const fund = {
  usIcs2025: measures(
    'of GDP',
    from.usIcs2025,
    'section 6, Sovereign Wealth Funds, {code}: "the FSDEA reported total assets of $2.8 billion"',
    {
      error: noneKnown,
      note: 'Petroleum Fund. As the US State Department reports it.',
      method: method.swfShareGdp,
    },
  ),
  usIcs2025Measured: measures(
    'of GDP',
    from.usIcs2025,
    'section 6, Sovereign Wealth Funds, {code}: "{country} does not have a sovereign wealth fund."',
    { error: noneKnown, note: note.swfAssetsShareGdp },
  ),
};
export const debtHeldAbroad = {
  wbQpsd: measures(
    'share',
    from.wbQpsd,
    'World Bank Quarterly Public Sector Debt, DP.DOD.DECX.CR.GG.CD / (DP.DOD.DECX.CR.GG.CD + DP.DOD.DECD.CR.GG.CD), general government, {year}Q2',
    { error: noneKnown, note: note.publicDebtHeldAbroad, method: method.debtAbroadShare },
  ),
  eurostatGov10ddGgd: measures(
    'share',
    from.eurostatGov10ddGgd,
    'Eurostat gov_10dd_ggd, GD, S13, held by S2 over S1_S2, MIO_EUR, {year}',
    { error: noneKnown, note: note.publicDebtHeldAbroad, method: method.debtAbroadShare },
  ),
};
export const stateOwesTo = {
  imfMfs: measures(
    'share',
    from.imfMfs,
    'IMF MFS_CBS, MFS_ODC, MFS_OFC, {code}, {year}, claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: public_debt_held_abroad 2026',
    {
      error: noneKnown,
      note: {
        abroad: 'The record public_debt_held_abroad, 2026.',
        others: 'What is left of the debt.',
        rest: '',
      },
      method: method.debtHoldersBooks,
    },
  ),
  eurostatGov10ddGgd: measures(
    'share',
    from.eurostatGov10ddGgd,
    'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, AT, {year}, sector2 S2, S121, S122_S123, S124-S129 over S1_S2',
    { error: noneKnown, method: method.debtHolders },
  ),
};
export const stateOwesIn = {
  wbPublicDebtCurrency: measures(
    'share',
    from.wbPublicDebtCurrency,
    'Quarterly Public Sector Debt, DP.DOD.DECN.CR.GG.CD and DP.DOD.DECF.CR.GG.CD, {year}Q2',
    {
      error: noneKnown,
      note: { other: 'All foreign money together: the source does not split it.', own: '' },
      method: method.stateDebtCurrency,
    },
  ),
  eurostatDebtCurrency: measures(
    'share',
    from.eurostatDebtCurrency,
    'gov_10dd_dcur, S13, GD, AT, {year}, currency of issue NAC, FOR, EUR, USD',
    { error: noneKnown, method: method.stateDebtCurrency },
  ),
};
export const budgetRule = {
  imfFiscalRulesWb: measures(
    'share',
    from.imfFiscalRulesWb,
    'LU_Fiscal_Rules_Thru_2022.dta, {country}, {year}',
    { error: noneKnown, note: note.budgetRuleState2, method: method.budgetRules },
  ),
  euProtocol12: measures(
    'share',
    from.euProtocol12,
    'Article 1: "60 % for the ratio of government debt to gross domestic product at market prices"',
    { error: noneKnown, note: note.budgetRuleState7, method: method.budgetRules },
  ),
  cemac2024: measures(
    'share',
    from.cemac2024,
    'Results of the surveillance: "plafond communautaire de 70% du PIB"',
    { error: noneKnown, note: note.budgetRuleState7, method: method.budgetRules },
  ),
  eccb2026: measures(
    'share',
    from.eccb2026,
    'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    { error: noneKnown, note: note.budgetRuleState, method: method.budgetRules },
  ),
};
export const trusted = measures(
  'share',
  from.oecdTrustSurvey,
  'OECD Government at a Glance 2025, DF_GOV_TDG_2025, MEASURE=TRUST_NG, SCALE=HMH (high and moderately high)',
  { error: noneKnown, note: note.trustInGovernment15 },
);
export const rateOnNewDebt = measures(
  'share',
  from.oecdFinmark,
  'OECD DSD_STES@DF_FINMARK IRLT, {year}, percent a year divided by 100',
  { error: noneKnown, note: note.governmentBondYield10y },
);
export const ruleLimits = {
  eu20241263: measures(
    'of GDP',
    from.eu20241263,
    words(
      'Article 7: ',
      {
        'union.debt_fall_high':
          '"1 percentage point of GDP as long as the general government debt-to-GDP ratio exceeds',
        'union.debt_fall':
          '"0,5 percentage points of GDP as long as the general government debt-to-GDP ratio remains between 60 % and',
      },
      ' 90 %"',
    ),
    {
      error: noneKnown,
      note: words(
        'How much debt must fall a year, on average over the plan, when it is ',
        { 'union.debt_fall_high': 'above', 'union.debt_fall': 'between 60 and' },
        ' 90% of GDP',
      ),
      method: method.budgetRules,
    },
  ),
  euProtocol12: measures(
    'of GDP',
    from.euProtocol12,
    words(
      'Article 1: ',
      {
        'union.debt': '"60 % for the ratio of government debt',
        'union.deficit': '"3 % for the ratio of the planned or actual government deficit',
      },
      ' to gross domestic product at market prices"',
    ),
    {
      error: noneKnown,
      note: words('A reference ', {
        'union.debt': 'value: a country above it must bring its debt down, not at once',
        'union.deficit': 'value. A country above it gets a procedure and a date',
      }),
      method: method.budgetRules,
    },
  ),
  eu20241264: measures(
    'of GDP',
    from.eu20241264,
    'On the recommendations of the Council under Article 126(7) of the treaty: "minimum annual structural adjustment of at least 0,5 % of GDP as a benchmark"',
    { error: noneKnown, note: note.budgetRuleLimit5, method: method.budgetRules },
  ),
  cemac2024: measures(
    'of GDP',
    from.cemac2024,
    {
      'union.debt': 'Results of the surveillance: "plafond communautaire de 70% du PIB"',
      'union.deficit':
        'Criteria: "Ce critère est respecté lorsque le solde budgétaire de référence est supérieur ou égal à -1,5 % du PIB"',
    },
    {
      error: noneKnown,
      note: {
        'union.debt': 'Debt at home and abroad',
        'union.deficit':
          'The reference balance, which evens out what comes in from oil over the years. For the Central African Republic the balance with grants',
      },
      method: method.budgetRules,
    },
  ),
  eccb2026: measures(
    'of GDP',
    from.eccb2026,
    'Saint Lucia’s debt strategy, 7 July 2023, p. 9, and Antigua and Barbuda’s 2 March 2023 budget, published 6 March. ECCU public debt goal of 60% of GDP by 2035.',
    { error: noneKnown, note: note.budgetRuleLimit3, method: method.budgetRules },
  ),
};
export const ruleYears = measures(
  'years',
  from.eu20241263,
  'Article 5: "covering an adjustment period of four years and its possible extension by up to three years"',
  {
    error: noneKnown,
    note: {
      'union.plan_longest':
        'Four years and three more, for a country that commits to reforms and investment',
      'union.plan': 'Years to bring debt onto a path down',
    },
    method: method.budgetRules,
  },
);
export const dueWithinYear = measures(
  'share',
  from.ecbGfsDebtDue,
  '{year} Q4, ECB GD.TS, normal (A). Consolidated general government debt at face value, all original terms. Original and longer debt with at most a year left, as a share of the total.',
  { error: noneKnown, note: note.stateDebtDueYear },
);
