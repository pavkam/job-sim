/** Retrieval routes for the definition pages reviewed in January. Keep the date of the
 * actual reading. It is not necessarily the date when a provider revised its series. */
type Route = 'ilo' | 'indicators' | 'ids' | 'qpsd' | 'qeds' | 'data360';
const catalog: readonly (readonly [string, Route, string, string, string])[] = [
  [
    'wb_wdi_trade',
    'indicators',
    'TX.VAL.FOOD.ZS.UN TX.VAL.FUEL.ZS.UN TX.VAL.MMTL.ZS.UN TM.VAL.FOOD.ZS.UN TM.VAL.FUEL.ZS.UN TM.VAL.MMTL.ZS.UN TX.VAL.MRCH.CD.WT TM.VAL.MRCH.CD.WT NY.GDP.MKTP.CD',
    'commodity_prices.mjs',
    '',
  ],
  ['wb_wdi_nga_remittances', 'indicators', 'BX.TRF.PWKR.DT.GD.ZS', '', 'IMF and World Bank'],
  ['wb_ids_short', 'indicators', 'DT.DOD.DSTC.CD', 'bank_currency.mjs', ''],
  ['wb_electricity', 'indicators', 'EG.ELC.ACCS.ZS', 'workplaces.mjs', ''],
  [
    'wb_npl_gdp',
    'indicators',
    'FB.AST.NPER.ZS',
    'bank_rescues.mjs labour_spans.mjs household_credit_supply.mjs',
    'IMF',
  ],
  [
    'wb_bank_capital',
    'indicators',
    'FB.BNK.CAPA.ZS',
    'labour_banks.mjs check_bank_series.mjs',
    'IMF',
  ],
  ['wb_bank_credit', 'indicators', 'FD.AST.PRVT.GD.ZS', 'labour_banks.mjs', ''],
  ['wb_reserves', 'indicators', 'FI.RES.TOTL.CD', 'bank_currency.mjs', 'IMF'],
  ['wb_deposit_rate', 'indicators', 'FR.INR.DPST', 'bank_savings.mjs', 'IMF'],
  ['wb_lending_rate', 'indicators', 'FR.INR.LEND', 'labour_banks.mjs company_loan_gap.mjs', 'IMF'],
  ['wb_private_credit', 'indicators', 'FS.AST.PRVT.GD.ZS', 'bank_rescues.mjs', ''],
  [
    'wb_wdi_taxes',
    'indicators',
    'GC.TAX.YPKG.RV.ZS GC.TAX.GSRV.RV.ZS GC.TAX.INTT.RV.ZS GC.TAX.OTHR.RV.ZS',
    'undivided_taxes.mjs',
    'IMF',
  ],
  ['wb_internet', 'indicators', 'IT.NET.USER.ZS', 'workplaces.mjs', 'ITU'],
  [
    'wb_investment_by_owner',
    'indicators',
    'NE.GDI.FPRV.ZS NE.GDI.FTOT.ZS',
    'check_state_capital.mjs labour_state_investment.mjs',
    '',
  ],
  ['wb_manf', 'indicators', 'NV.IND.MANF.ZS', 'economy_sectors_tiva.mjs', ''],
  ['wb_wdi_unido_food', 'indicators', 'NV.MNF.FBTO.ZS.UN', 'economy_food_factories.mjs', 'UNIDO'],
  ['wb_unido_food', 'indicators', 'NV.MNF.FBTO.ZS.UN', 'check_split_sectors.mjs', 'UNIDO'],
  ['wb_wear', 'indicators', 'NY.ADJ.DKAP.GN.ZS', 'check_world_bank.mjs wear_without_homes.mjs', ''],
  ['wb_gdp_usd', 'indicators', 'NY.GDP.MKTP.CD', 'profits_abroad.mjs economy_sectors_tiva.mjs', ''],
  ['wb_gdp_lcu', 'indicators', 'NY.GDP.MKTP.CN', 'labour_banks.mjs', ''],
  ['wb_gdp_national', 'indicators', 'NY.GDP.MKTP.CN', 'wealth_more.mjs', ''],
  ['wdi_wld_growth', 'indicators', 'NY.GDP.MKTP.KD.ZG', 'commodity_prices.mjs', ''],
  ['wb_growth_history', 'indicators', 'NY.GDP.MKTP.KD.ZG', 'labour_slumps.mjs', ''],
  [
    'wb_gdp_person_ppp',
    'indicators',
    'NY.GDP.PCAP.PP.CD',
    'check_world_bank.mjs short_of_money.mjs',
    '',
  ],
  [
    'wb_wdi_rents',
    'indicators',
    'NY.GDP.TOTL.RT.ZS NY.GDP.PETR.RT.ZS NY.GDP.NGAS.RT.ZS NY.GDP.COAL.RT.ZS NY.GDP.MINR.RT.ZS NY.GDP.FRST.RT.ZS',
    'commodity_prices.mjs',
    '',
  ],
  ['wb_wdi_suicide', 'indicators', 'SH.STA.SUIC.P5', 'society.ts', 'WHO'],
  ['wb_wdi_crises', 'indicators', 'SL.UEM.TOTL.NE.ZS FP.CPI.TOTL.ZG', 'price_crises.mjs', ''],
  [
    'wb_net_migration',
    'indicators',
    'SM.POP.NETM SP.POP.TOTL',
    'migrants.mjs',
    'UN Population Division',
  ],
  [
    'wb_migrants_of_all',
    'indicators',
    'SM.POP.TOTL.ZS',
    'households.mjs',
    'UN Population Division',
  ],
  ['wb_migrant_stock', 'indicators', 'SM.POP.TOTL.ZS', 'migrants.mjs', 'UN Population Division'],
  [
    'wb_wdi_adult_mortality',
    'indicators',
    'SP.DYN.AMRT.FE SP.DYN.AMRT.MA',
    'society.ts',
    'UN Population Division',
  ],
  [
    'wb_wdi_infant',
    'indicators',
    'SP.DYN.IMRT.IN SP.DYN.IMRT.FE.IN SP.DYN.IMRT.MA.IN SP.DYN.CBRT.IN SP.POP.BRTH.MF',
    'infant_deaths.mjs',
    'UN agencies',
  ],
  [
    'wb_wdi_life_expectancy',
    'indicators',
    'SP.DYN.LE00.IN',
    'society.ts',
    'UN Population Division',
  ],
  ['wb_wdi_homicide', 'indicators', 'VC.IHR.PSRC.P5', 'society.ts', 'UNODC'],
  [
    'wb_ids_currency',
    'ids',
    'DT.CUR.USDL.ZS DT.CUR.EURO.ZS DT.CUR.JYEN.ZS DT.CUR.OTHC.ZS DT.CUR.MULC.ZS DT.CUR.SDRW.ZS DT.CUR.UKPS.ZS DT.CUR.SWFR.ZS DT.CUR.FFRC.ZS DT.CUR.DMAK.ZS',
    'economy_foreign_debt_currency.mjs',
    '',
  ],
  ['wb_qeds', 'qeds', 'DT.DOD.DSTC.CD.US', 'bank_currency.mjs', ''],
  [
    'wb_qeds_currency',
    'qeds',
    'DT.DOD.DECT.CD.DC.US DT.DOD.DECT.CD.FC.US',
    'currency_shares.mjs',
    '',
  ],
  ['wb_qeds_state', 'qeds', 'DT.DOD.DECT.CD.GG.AR.US', 'economy_debt_holders.mjs', ''],
  [
    'wb_public_debt_currency',
    'qpsd',
    'DP.DOD.DECN.CR.CG.CD DP.DOD.DECF.CR.CG.CD DP.DOD.DECN.CR.GG.CD DP.DOD.DECF.CR.GG.CD',
    'economy_state_debt_currency.mjs check_trade_debt.mjs',
    '',
  ],
  [
    'wb_world_price_goods',
    'indicators',
    'TX.VAL.FOOD.ZS.UN TX.VAL.FUEL.ZS.UN TX.VAL.MMTL.ZS.UN TM.VAL.FOOD.ZS.UN TM.VAL.FUEL.ZS.UN TM.VAL.MMTL.ZS.UN TX.VAL.MRCH.CD.WT TM.VAL.MRCH.CD.WT BM.GSR.GNFS.CD BX.GSR.GNFS.CD',
    'economy_world_price_share.mjs',
    '',
  ],
  [
    'wb_trade_accounts',
    'indicators',
    'NE.EXP.GNFS.CD NE.IMP.GNFS.CD',
    'economy_world_price_share.mjs',
    '',
  ],
  [
    'ilostat_state_employs',
    'ilo',
    'EMP_TEMP_SEX_ECO_INS_NB_A',
    'state_employs.mjs check_ilo_surveys.mjs',
    '',
  ],
  ['ilostat_emp_age', 'ilo', 'EMP_TEMP_SEX_AGE_NB_A', 'retire_after_job_loss.mjs', ''],
  ['ilo_lis_modelled', 'ilo', 'LAP_2GDP_NOC_RT_A', 'economy_ilo.mjs economy_episodes.mjs', ''],
  [
    'ilo_siq',
    'ilo',
    'SDG_0131_SEX_SOC_RT_A',
    'economy_ilo.mjs support.ts economy_episodes.mjs check_social_cover.mjs retire_after_job_loss.mjs',
    '',
  ],
  ['ilostat_ocu_ec2', 'ilo', 'EMP_TEMP_SEX_OCU_EC2_NB_A', 'economy_costs.mjs', ''],
  [
    'ilostat_informal',
    'ilo',
    'EMP_NIFL_SEX_NB_A EMP_NIFL_SEX_NB_Q EMP_TEMP_SEX_AGE_NB_A EMP_TEMP_SEX_AGE_NB_Q',
    'informal_absorption.mjs',
    '',
  ],
  [
    'ilostat_informal_employees',
    'ilo',
    'EES_TEES_SEX_IFL_OCU_NB_A',
    'informal_employees.mjs check_ilo_surveys.mjs',
    '',
  ],
  [
    'ilostat_minimum_and_average',
    'ilo',
    'EAR_INEE_NOC_NB_A EAR_EMTA_SEX_ECO_NB_A',
    'minimum_from_average.mjs',
    '',
  ],
  ['ilostat_earnings_occupation', 'ilo', 'EAR_EMTA_SEX_OCU_NB_A', 'pay_of_rich_countries.mjs', ''],
  [
    'ilostat_status_kind',
    'ilo',
    'EMP_TEMP_SEX_STE_EC2_NB_A EMP_TEMP_SEX_STE_ECO_NB_A',
    'labour_kind_pay.mjs',
    '',
  ],
  [
    'ilo_pay_spread',
    'ilo',
    'EAR_EMTA_SEX_NB_A EAR_EMTM_SEX_NB_A EAR_EMTG_SEX_NB_A EAR_EHRG_SEX_OCU_NB_A',
    'labour_pay_spread.mjs',
    '',
  ],
  ['ilo_labour_income_tenths', 'ilo', 'LAP_2LID_QTL_RT_A', 'labour_pay_spread.mjs', ''],
  ['ilostat_foreign_born', 'ilo', 'EMP_TEMP_SEX_OCU_CBR_NB_A', 'migrants.mjs', ''],
  [
    'ilostat_hours',
    'ilo',
    'HOW_XEES_SEX_OC2_NB_A HOW_XEES_SEX_OCU_NB_A EES_TEES_SEX_OC2_NB_A EES_TEES_SEX_HOW_NB_A',
    'hours_by_occupation.mjs',
    '',
  ],
  ['ilostat_noncitizen', 'ilo', 'EMP_TEMP_SEX_OCU_CCT_NB_A', 'migrants.mjs', ''],
  ['ilostat_age_citizenship', 'ilo', 'EMP_TEMP_SEX_AGE_CCT_NB_A', 'moving_home.mjs', ''],
  ['ilostat_age', 'ilo', 'EMP_TEMP_SEX_AGE_NB_A', 'moving_home.mjs', ''],
  ['ilostat_minimum_wage', 'ilo', 'EAR_INEE_NOC_NB_A EAR_EMTM_SEX_NB_A', 'pay_floor.mjs', ''],
  ['ilostat_agreements', 'ilo', 'ILR_CBCT_NOC_RT_A', 'pay_floor.mjs', ''],
  [
    'ilostat_contracts',
    'ilo',
    'EES_TEES_SEX_IND_JBC_NB_A EES_TEES_SEX_OCU_NB_A EMP_TEMP_SEX_OCU_NB_A EMP_TEMP_SEX_OC2_NB_A',
    'temporary_jobs.mjs',
    '',
  ],
  ['ilostat_temporary', 'ilo', 'EES_XTMP_SEX_RT_A', 'temporary_jobs.mjs', ''],
  [
    'worldbank_wdi_via_data360',
    'data360',
    'SL.UEM.TOTL.ZS SL.TLF.CACT.ZS SL.TLF.TOTL.IN SL.EMP.TOTL.SP.ZS SL.AGR.EMPL.ZS SL.IND.EMPL.ZS SL.SRV.EMPL.ZS',
    '',
    'ILO modelled estimates',
  ],
];

export const series = new Map(
  catalog.map(([id, route, codes, files, partner]) => [
    id,
    { route, codes: codes.split(' '), loaders: files ? files.split(' ') : [], partner },
  ]),
);
const paths: Record<Route, string> = {
  ilo: 'rplumber.ilo.org/data/indicator/?id=',
  indicators: 'api.worldbank.org/v2/country/all/indicator/',
  ids: 'api.worldbank.org/v2/sources/6/country/all/series/',
  qeds: 'api.worldbank.org/v2/sources/22/country/all/series/',
  qpsd: 'api.worldbank.org/v2/sources/20/country/all/series/',
  data360: 'data360api.worldbank.org/data360/data?DATABASE_ID=WB_WDI',
};

export function serviceOf(id: string) {
  const match = series.get(id);
  if (!match) {
    return undefined;
  }
  const { route, partner, codes, loaders } = match;
  const service = paths[route];
  const rights = partner
    ? 'Check the terms of the original provider too (' + partner + ').'
    : route === 'ilo'
      ? 'Check the release date and any separate rights on survey tables.'
      : 'Check the terms for each series, including those of outside providers.';
  return { service, codes, rights, ...(loaders.length === 0 && { archived: true }) };
}
