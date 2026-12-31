// Yearly economy series for the real episodes the model compares with: USA 2007-2013, ESP and GRC 2007-2015.
// Run: node scripts/data/economy_episodes.mjs. Reads live sources, writes data/episodes/economy.csv, data/methods/economy_episodes.csv.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const END = { USA: 2013, ESP: 2015, GRC: 2015 };
const ISOS = Object.keys(END);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const get = (url, headers = []) => {
  for (let a = 0; a < 4; a++) {
    try {
      return curl(['-s', '-f', '-m', '120', '-A', UA, ...headers, url], { maxBuffer: 1 << 28 }).toString();
    } catch {
      /* retry */
    }
  }
  throw new Error('download failed: ' + url);
};
function parseCsv(t) {
  const out = [];
  let row = [];
  let f = '';
  let inq = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inq) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else {
          inq = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      inq = true;
    } else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      out.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') {
      f += c;
    }
  }
  if (f || row.length) {
    row.push(f);
    out.push(row);
  }
  return out;
}
const table = (text) => {
  const rows = parseCsv(text);
  const h = rows[0] ?? [];
  return rows.slice(1).filter((r) => r.length === h.length).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
};
const range = () => {};
const noSecond = () => {};
const facts = [];
const methods = [];
const add = (iso, ind, cat, value, unit, year, source, locator, quality, method, note) => {
  if (year < 2007 || year > END[iso]) {
    return;
  }
  facts.push([iso, ind, cat, value, unit, year, source, locator, quality, method, note].map(q).join(','));
};

// 1. World Bank WDI, yearly
const WDI = [
  ['NY.GDP.MKTP.KD', 'gdp', 'usd_per_year', 1, 'Constant 2015 US dollars, so that years can be compared without price rises'],
  ['NE.CON.PRVT.ZS', 'household_consumption', 'share_of_gdp', 100, ''],
  ['NE.GDI.FTOT.ZS', 'investment', 'share_of_gdp', 100, ''],
  ['NE.EXP.GNFS.ZS', 'exports', 'share_of_gdp', 100, ''],
  ['NE.IMP.GNFS.ZS', 'imports', 'share_of_gdp', 100, ''],
  ['FB.AST.NPER.ZS', 'bad_loans', 'share', 100, 'Bank nonperforming loans to gross loans'],
];
const wdiVals = new Map();
for (const [code, ind, unit, div, note] of WDI) {
  const j = JSON.parse(get('https://api.worldbank.org/v2/country/' + ISOS.join(';') + '/indicator/' + code + '?format=json&per_page=500&date=2007:2015'));
  if (!Array.isArray(j) || !j[1]) {
    throw new Error('no data for ' + code);
  }
  for (const d of j[1]) {
    if (d.value === null) {
      continue;
    }
    const iso = d.countryiso3code;
    const v = +(d.value / div).toPrecision(10);
    wdiVals.set(iso + '|' + ind + '|' + d.date, v);
    add(iso, ind, '', v, unit, Number(d.date), 'wb_wdi_2', code, 'measured', '', note);
    range(iso, ind, v >= 0 && (unit !== 'share_of_gdp' || v < 3), 'Plausible range');
    noSecond(iso, ind, 'Only the World Bank series was read');
  }
}

// 1b. OECD Global Revenue Statistics: taxes and social contributions of the whole state
const rs = table(get('https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/' + ISOS.join('+') + '.TAX_REV.S13.._T.PT_B1GQ.A?startPeriod=2007&endPeriod=2015', ['-H', 'Accept: application/vnd.sdmx.data+csv']));
for (const r of rs) {
  if (r.STANDARD_REVENUE === '_T' && r.OBS_VALUE !== '' && r.SECTOR === 'S13') {
    add(r.REF_AREA, 'tax_revenue', '', +(Number(r.OBS_VALUE) / 100).toPrecision(6), 'share_of_gdp', Number(r.TIME_PERIOD), 'oecd_rs_global', 'OECD Global Revenue Statistics, sector S13 general government, total taxes including social contributions, % of GDP', 'measured', '', '');
  }
}

// 2. IMF WEO: public debt (second source for none), general government spending
const weo = table(get('https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/' + ISOS.join('+') + '.GGXWDG_NGDP+GGX_NGDP.A?startPeriod=2007&endPeriod=2015', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']));
for (const r of weo) {
  if (r.OBS_VALUE === '' || !r.COUNTRY) {
    continue;
  }
  const ind = r.INDICATOR === 'GGXWDG_NGDP' ? 'public_debt' : 'government_spending';
  const v = +(Number(r.OBS_VALUE) / 100).toPrecision(8);
  add(r.COUNTRY, ind, '', v, 'share_of_gdp', Number(r.TIME_PERIOD), 'imf_weo', 'WEO ' + r.INDICATOR + ', general government, % of GDP', 'measured', '', '');
  range(r.COUNTRY, ind, v > 0 && v < 3, 'Plausible range');
  noSecond(r.COUNTRY, ind, 'Only the IMF series was read');
}

// 3. IMF GFS COFOG: unemployment benefits spending
const cof = table(get('https://api.imf.org/external/sdmx/2.1/data/IMF.STA,GFS_COFOG/' + ISOS.join('+') + '.S13.G2MF.GF1050_T.POGDP_PT.A?startPeriod=2007&endPeriod=2015', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']));
for (const r of cof) {
  if (r.OBS_VALUE === '' || !r.COUNTRY) {
    continue;
  }
  const v = +(Number(r.OBS_VALUE) / 100).toPrecision(6);
  add(r.COUNTRY, 'unemployment_spending', '', v, 'share_of_gdp', Number(r.TIME_PERIOD), 'imf_gfs_cofog', 'IMF GFS_COFOG, GF1050_T (Unemployment benefits), S13 general government, % of GDP', 'measured', '', '');
  range(r.COUNTRY, 'unemployment_spending', v >= 0 && v < 0.2, 'Between 0 and 20% of GDP');
  noSecond(r.COUNTRY, 'unemployment_spending', 'Only the IMF series was read');
}

// 4. Gini from PIP, every survey year
const pip = JSON.parse(get('https://api.worldbank.org/pip/v1/pip?country=' + ISOS.join(',') + '&year=all&fill_gaps=false&format=json'));
for (const r of pip) {
  if (r.reporting_level !== 'national' || r.gini === null) {
    continue;
  }
  add(r.country_code, 'gini', '', +r.gini.toFixed(6), 'share', r.reporting_year, 'wb_pip', 'PIP pip endpoint, survey ' + r.survey_acronym + ' ' + r.survey_year + ', welfare_type=' + r.welfare_type + '; gini', 'measured', '', r.welfare_type === 'consumption' ? 'Survey measures consumption' : 'Survey measures income');
  range(r.country_code, 'gini', r.gini > 0.15 && r.gini < 0.7, 'Plausible range');
  noSecond(r.country_code, 'gini', 'Only the PIP series was read');
}

// 5. ILO: labour income share (all years) and unemployment benefit coverage (years available)
const ilo = table(get('https://rplumber.ilo.org/data/indicator/?id=LAP_2GDP_NOC_RT_A&lang=en&type=both&format=.csv&channel=ilostat'));
for (const r of ilo) {
  if (ISOS.includes(r.ref_area) && r.obs_value !== '') {
    const v = +(Number(r.obs_value) / 100).toFixed(6);
    add(r.ref_area, 'labour_share', '', v, 'share_of_gdp', Number(r.time), 'ilo_lis_modelled', 'ILOSTAT LAP_2GDP_NOC_RT_A, ILO modelled estimates', 'modelled', '', r.obs_status === 'I' ? 'Imputed by ILO, not national data' : '');
    range(r.ref_area, 'labour_share', v > 0.05 && v < 1, 'Plausible range');
    noSecond(r.ref_area, 'labour_share', 'Only the ILO series was read');
  }
}
const cov = table(get('https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&lang=en&type=both&format=.csv&channel=ilostat'));
for (const r of cov) {
  if (ISOS.includes(r.ref_area) && r.classif1 === 'SOC_CONTIG_UNE' && r.sex === 'SEX_T' && r.obs_value !== '') {
    const v = +(Number(r.obs_value) / 100).toFixed(6);
    add(r.ref_area, 'benefit_coverage', '', v, 'share', Number(r.time), 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE', 'measured', '', '');
    range(r.ref_area, 'benefit_coverage', v >= 0 && v <= 1, 'Between 0 and 1');
    noSecond(r.ref_area, 'benefit_coverage', 'Only the ILO series was read');
  }
}

// 6. OECD net replacement rates: single person, no children, average earnings, no earlier benefits, all years
const nrrText = get('https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR/' + ISOS.join('+') + '..........?startPeriod=2007&endPeriod=2015&dimensionAtObservation=AllDimensions', ['-H', 'Accept: application/vnd.sdmx.data+csv']);
writeFileSync('data/raw/economy/oecd_nrr_episodes.csv', nrrText);
const nrr = table(nrrText).filter((r) => r.HOUSEHOLD_TYPE === 'S_C0' && r.INCOME_PREV === 'AW100' && r.INCOME_PART === '_Z' && r.SOC_ASS_BENEFIT === 'YES' && r.HOUSE_BENEFIT === 'NO' && r.OBS_VALUE !== '');
const byYear = new Map();
for (const r of nrr) {
  const k = r.REF_AREA + '|' + r.TIME_PERIOD;
  if (!byYear.has(k)) {
    byYear.set(k, new Map());
  }
  byYear.get(k).set(Number(r.UNEMP_DURATION.slice(1)), Number(r.OBS_VALUE) / 100);
}
for (const [k, m] of byYear) {
  const [iso = '', y = ''] = k.split('|');
  const first = m.get(2) ?? m.get(1);
  if (first === undefined) {
    continue;
  }
  const loc = 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, unemployment duration month';
  add(iso, 'benefit_replacement', '', +first.toFixed(4), 'share', Number(y), 'oecd_nrr', loc + ' 2 (else 1); net of tax, with social assistance', 'modelled', '', 'Calculated by the OECD tax-benefit model from the rules in force');
  range(iso, 'benefit_replacement', first >= 0 && first <= 1.2, 'Between 0 and 1.2');
  noSecond(iso, 'benefit_replacement', 'Only the OECD tax-benefit model was read');
  const months = [...m.keys()].filter((d) => (m.get(d) ?? 0) >= 0.9 * first).reduce((a, b) => Math.max(a, b), 0);
  add(iso, 'benefit_months', '', months, 'months', Number(y), 'oecd_nrr', loc + 's 1 to 60; last month with a rate of at least 90% of the month-2 rate', 'modelled', 'm_benefit_months', 'Every month the OECD gives, from 1 to 60');
  range(iso, 'benefit_months', months >= 0 && months <= 60, 'Between 0 and 60 months');
  noSecond(iso, 'benefit_months', 'Only the OECD tax-benefit model was read');
  methods.push(true);
}

// 6. House prices: OECD national house price index, annual, 2015 = 100, all dwellings, new and existing, not adjusted for prices in general
const hpi = table(get('https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_RHPI_TARGET@DF_RHPI_TARGET,1.1/.' + ISOS.join('+') + '.......?startPeriod=2007&endPeriod=2015&dimensionAtObservation=AllDimensions', ['-H', 'Accept: application/vnd.sdmx.data+csv']));
const hpiPick = new Map(); // the series each country publishes: all dwellings if there is one, else what it has
for (const r of hpi) {
  if (r.FREQ === 'A' && r.UNIT_MEASURE === 'IX' && r.TRANSFORMATION === '_Z') {
    const rank = r.VINTAGE === '_T' && r.DWELLINGS === '_T' ? 0 : 1;
    if (!hpiPick.has(r.REF_AREA) || rank < hpiPick.get(r.REF_AREA)) {
      hpiPick.set(r.REF_AREA, rank);
    }
  }
}
for (const r of hpi) {
  const rank = r.VINTAGE === '_T' && r.DWELLINGS === '_T' ? 0 : 1;
  if (r.FREQ === 'A' && r.UNIT_MEASURE === 'IX' && r.TRANSFORMATION === '_Z' && rank === hpiPick.get(r.REF_AREA)) {
    const what = r.VINTAGE + ' ' + r.DWELLINGS;
    add(r.REF_AREA, 'house_prices', '', +Number(r.OBS_VALUE).toFixed(3), 'index', Number(r.TIME_PERIOD), 'oecd_hpi', 'OECD DF_RHPI_TARGET: RHPI, unit IX (2015 = 100), annual, vintage/dwellings ' + what, 'measured', '', 'House price index in current prices (not corrected for inflation); dwellings covered: ' + (rank === 0 ? 'all' : what.toLowerCase().replace('_', ' ') + ', the series this country publishes') + '. Only one publisher series was read');
  }
}

// Someone else checks these records, year by year, in data/episodes/checks.
writeFileSync('data/episodes/economy.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
console.log('episode facts', facts.length);
await save();
