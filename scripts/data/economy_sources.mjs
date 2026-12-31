// Writes data/sources/economy.csv: one row per World Bank source series that appears in data/facts/economy.csv,
// read from the live indicator listing saved by scripts/data/economy.mjs, plus the second sources used in checks.
import { readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';
const RAW = 'data/raw/economy';
const q = (s) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
const rows = new Map();
for (const f of readdirSync(RAW).filter(f => /^[A-Z]{2}\./.test(f) && f.endsWith('.json'))) {
    const j = JSON.parse(readFileSync(RAW + '/' + f, 'utf8'));
    if (!j.meta) {
    continue;
  }
  const s = j.meta.source;
    const id = 'wb_wdi_' + s.id;
    if (rows.has(id))
        {continue;}
    rows.set(id, [id, 'World Development Indicators database, series from: ' + s.value, 'World Bank (with the original data owner named in each indicator note)',
        'https://api.worldbank.org/v2/sourceIndicator?source=' + s.id + '&format=json', j.accessed, 'CC BY 4.0']);
}
rows.set('wb_pip', ['wb_pip', 'Poverty and Inequality Platform, pip endpoint (most recent survey per country)', 'World Bank', 'https://api.worldbank.org/pip/v1/pip', new Date().toISOString().slice(0, 10), 'CC BY 4.0']);
rows.set('ilo_lis_modelled', ['ilo_lis_modelled', 'Labour income share as a percent of GDP, ILO modelled estimates (LAP_2GDP_NOC_RT_A)', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', new Date().toISOString().slice(0, 10), 'CC BY 4.0']);
rows.set('ilo_siq', ['ilo_siq', 'SDG indicator 1.3.1: population covered by social protection, by function (SDG_0131_SEX_SOC_RT_A), ILO Social Security Inquiry', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', new Date().toISOString().slice(0, 10), 'CC BY 4.0']);
rows.set('imf_gfs_cofog', ['imf_gfs_cofog', 'Government Finance Statistics, expenditure by function of government (dataflow IMF.STA:GFS_COFOG)', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,GFS_COFOG/', new Date().toISOString().slice(0, 10), 'IMF data terms: free to use with attribution']);
rows.set('ours_fill', ['ours_fill', 'Our own gap filling: median of similar countries (method m_fill_median)', 'If AI Works research team', 'docs/research/economy.md', new Date().toISOString().slice(0, 10), 'Own work']);
rows.set('oecd_nrr', ['oecd_nrr', 'Net replacement rates in unemployment (dataflow OECD.ELS.JAI:DSD_TAXBEN_NRR@DF_NRR)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('oecd_rs_global', ['oecd_rs_global', 'Global Revenue Statistics (dataflow OECD.CTP.TPS:DSD_REV_COMP_GLOBAL@DF_RSGLOBAL)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('oecd_dna', ['oecd_dna', 'Distributional National Accounts: household income, saving and consumption by income quintile (DSD_EGDNA_INC_INC, DSD_EGDNA_CONS_INC)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('imf_imts', ['imf_imts', 'International Merchandise Trade Statistics (dataflow IMF.STA:IMTS)', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IMTS/', new Date().toISOString().slice(0, 10), 'IMF data terms: free to use with attribution']);
rows.set('oecd_namain10', ['oecd_namain10', 'Annual GDP and components, output approach (DSD_NAMAIN10@DF_TABLE1_OUTPUT)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE1_OUTPUT/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('imf_gdd', ['imf_gdd', 'Global Debt Database, household debt (dataflow IMF.FAD:GDD)', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,GDD/', new Date().toISOString().slice(0, 10), 'IMF data terms: free to use with attribution']);
rows.set('ecb_bsi', ['ecb_bsi', 'Monetary financial institutions balance sheet items: loans to households by purpose (dataflow BSI)', 'European Central Bank', 'https://data-api.ecb.europa.eu/service/data/BSI/', new Date().toISOString().slice(0, 10), 'ECB reuse policy: free with attribution']);
rows.set('oecd_tiva', ['oecd_tiva', 'Trade in Value Added (TiVA) 2025 edition, main indicators in levels (DSD_TIVA_MAINLV@DF_MAINLV)', 'OECD', 'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('oecd_hpi', ['oecd_hpi', 'National and regional house price indices, headline indicators (DSD_RHPI_TARGET@DF_RHPI_TARGET)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_RHPI_TARGET@DF_RHPI_TARGET,1.1/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('eurostat_naio', ['eurostat_naio', 'Symmetric input-output table at basic prices, product by product (naio_10_cp1700)', 'Eurostat', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_cp1700', new Date().toISOString().slice(0, 10), 'Eurostat reuse policy: free with attribution']);
rows.set('eurostat_nama', ['eurostat_nama', 'National accounts by 64 industries (nama_10_a64) and GDP (nama_10_gdp)', 'Eurostat', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64', new Date().toISOString().slice(0, 10), 'Eurostat reuse policy: free with attribution']);
rows.set('oecd_nasu', ['oecd_nasu', 'Supply and use tables: use, value added and its components by activity (DSD_NASU@DF_USEVA_T1600)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('oecd_wealth_db', ['oecd_wealth_db', 'Wealth Distribution Database (DSD_WEALTH@DF_WEALTH)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('oecd_nasu_use', ['oecd_nasu_use', 'Supply and use tables: domestic use at basic prices (DSD_NASU@DF_USEBP_T1611)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEBP_T1611/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('eurostat_lfs', ['eurostat_lfs', 'Unemployment by sex and age (une_rt_a) and employed persons (lfsa_egan), EU labour force survey', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/', new Date().toISOString().slice(0, 10), 'Eurostat reuse policy: free reuse with attribution']);
rows.set('wiod_2016', ['wiod_2016', 'World Input-Output Database, November 2016 release: national input-output tables (NIOT), 2000-2014, million US dollars', 'Groningen Growth and Development Centre, University of Groningen', 'https://www.rug.nl/ggdc/valuechain/wiod/wiod-2016-release', new Date().toISOString().slice(0, 10), 'CC BY 4.0']);
rows.set('dgbas_na', ['dgbas_na', 'National Statistics Database: GDP by expenditure (A018102030) and fixed capital formation (A018401010)', 'Directorate-General of Budget, Accounting and Statistics, Taiwan', 'https://nstatdb.dgbas.gov.tw/dgbasall/webMain.aspx?k=dgmain', new Date().toISOString().slice(0, 10), 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution']);
rows.set('mof_tw_tax', ['mof_tw_tax', 'Finance statistics database: taxes and social contributions by OECD class (i0804) and as a share of GDP (i0801)', 'Ministry of Finance, Taiwan', 'https://web02.mof.gov.tw/njswww/webMain.aspx?k=defjspf2', new Date().toISOString().slice(0, 10), 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution']);
rows.set('oecd_socx', ['oecd_socx', 'Social Expenditure Database, aggregated data (dataflow OECD.ELS.SPD:DSD_SOCX_AGG@DF_SOCX_AGG)', 'OECD', 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_SOCX_AGG@DF_SOCX_AGG/', new Date().toISOString().slice(0, 10), 'OECD terms: free to use with attribution']);
rows.set('imf_weo', ['imf_weo', 'World Economic Outlook database (SDMX dataflow IMF.RES:WEO)', 'International Monetary Fund',
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/', new Date().toISOString().slice(0, 10), 'IMF data terms: free to use with attribution']);
writeFileSync('data/sources/economy.csv', 'source_id,title,publisher,url,accessed,licence\n' + [...rows.values()].map(r => r.map(q).join(',')).join('\n') + '\n');
console.log([...rows.keys()].join(' '));
await save();
