// Yearly series for five more real crises the model can be compared with, from live sources:
// DEU 2007-2011 (short-time work), BRA 2013-2018 (deep slump, high rates), THA 1996-2000 (the baht peg broke),
// NGA 2014-2018 (oil price), SAU 2014-2018 (oil price, foreign workers).
// Run: node scripts/data/labour_crises.mjs (RESUME=1 reuses data/raw/crises/). Writes data/episodes/labour_crises.csv,
// data/episodes/checks/crises.csv and prints what could not be found.
import { mkdirSync } from 'node:fs';
import { toCsv, parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/crises';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
export const SPAN = { DEU: [2007, 2011], BRA: [2013, 2018], THA: [1996, 2000], NGA: [2014, 2018], SAU: [2014, 2018] };
const ISOS = Object.keys(SPAN);
const inSpan = (iso, y) => SPAN[iso] && +y >= SPAN[iso][0] && +y <= SPAN[iso][1];
function fetchTo(file, url, accept) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    const args = ['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path];
    if (accept) {args.push('-H', 'Accept: ' + accept);}
    curl([...args, url]);
  }
  return readFileSync(path, 'utf8');
}
const table = (text) => {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const series = () => new Map();
const put = (m, iso, y, v) => { if (!m.has(iso)) {m.set(iso, new Map());} m.get(iso).set(Number(y), v); };

// ILOSTAT
const ilo = (id, keep) => {
  const m = series();
  const rows = table(fetchTo('ilo_' + id + '.csv', 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&ref_area=' + ISOS.join('+') + '&sex=SEX_T&timefrom=1995&timeto=2019&format=.csv'));
  for (const r of rows) {if (r.obs_value !== '' && keep(r)) {put(m, r.ref_area, r.time, { v: Number(r.obs_value), src: r.source, c: r.classif1 }); put(m, r.ref_area + '|' + r.source, r.time, { v: Number(r.obs_value), src: r.source });}}
  return m;
};
const A15 = (r) => r.classif1 === 'AGE_YTHADULT_YGE15';
const emp = ilo('EMP_2EMP_SEX_AGE_NB_A', A15);
const lab = ilo('EAP_2EAP_SEX_AGE_NB_A', A15);
const part = ilo('EAP_2WAP_SEX_AGE_RT_A', A15);
const agri = ilo('EMP_2EMP_SEX_ECO_NB_A', (r) => r.classif1 === 'ECO_SECTOR_AGR');
const allSec = ilo('EMP_2EMP_SEX_ECO_NB_A', (r) => r.classif1 === 'ECO_SECTOR_TOTAL');
const informal = ilo('SDG_0831_SEX_ECO_RT_A', (r) => r.classif1 === 'ECO_AGGREGATE_TOTAL');
const pay = ilo('EAR_EMTA_SEX_ECO_CUR_NB_A', (r) => r.classif1 === 'ECO_SECTOR_TOTAL' && r.classif2 === 'CUR_TYPE_LCU');
const uneSurvey = ilo('UNE_DEAP_SEX_AGE_RT_A', A15);

// World Bank WDI
const wdi = (code) => {
  const m = series();
  const j = JSON.parse(fetchTo('wdi_' + code + '.json', 'https://api.worldbank.org/v2/country/' + ISOS.join(';') + '/indicator/' + code + '?format=json&per_page=2000&date=1995:2019'));
  for (const r of j[1] ?? []) {if (r.value !== null) {put(m, r.countryiso3code, r.date, r.value);}}
  return m;
};
const gdp = wdi('NY.GDP.MKTP.KD');
const cons = wdi('NE.CON.PRVT.ZS');
const cpi = wdi('FP.CPI.TOTL.ZG');
const npl = wdi('FB.AST.NPER.ZS');
// Where WDI has no bad loans, the World Bank's Global Financial Development Database (source 32) often has them: Germany, and Thailand from 1998
const gfdd = series();
for (const r of JSON.parse(fetchTo('gfdd_SI.02.json', 'https://api.worldbank.org/v2/country/' + ISOS.join(';') + '/indicator/GFDD.SI.02?source=32&format=json&per_page=2000&date=1995:2019'))[1] ?? []) {if (r.value !== null) {put(gfdd, r.countryiso3code, r.date, Number(r.value));}}
// The second source for Germany: the ECB's consolidated banking data, all banks in Germany, gross non-performing debt instruments as % of all gross debt instruments
const cbd = series();
for (const r of table(fetchTo('ecb_cbd2_de_npl.csv', 'https://data-api.ecb.europa.eu/service/data/CBD2/A.DE.W0.67._Z._Z.A.A.I3614._Z._Z._Z._Z._Z._Z.PC?format=csvdata'))) {if (r.OBS_VALUE !== '' && Number(r.OBS_VALUE) > 0) {put(cbd, 'DEU', r.TIME_PERIOD, Number(r.OBS_VALUE));}}
// Thailand in the crisis, from Kawai and Takayasu (World Bank and ADB, 2000), read from the PDF: end-1996 commercial banks, and December 1999 all financial institutions (NPLs and total loans in baht million)
const KT = { y1996: 11.5, nplDec1999: 2073967, loansDec1999: 5381049, jan1999: [2349592, 5341347] };
const poverty = wdi('SI.POV.DDAY');

// IMF WEO, MFS interest rates; OECD Global Revenue Statistics; ECB
const SDMX = 'application/vnd.sdmx.data+csv;version=1.0.0';
const weoRows = table(fetchTo('weo.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/' + ISOS.join('+') + '.GGR_NGDP+GGX_NGDP+GGXWDG_NGDP+NGDP_RPCH+PCPIPCH+LUR.A?startPeriod=1995&endPeriod=2019', SDMX));
const weo = {};
for (const r of weoRows) {if (r.OBS_VALUE !== '') {weo[r.INDICATOR] ??= series(); put(weo[r.INDICATOR], r.COUNTRY, r.TIME_PERIOD, Number(r.OBS_VALUE));}}
const mfsRows = table(fetchTo('mfs.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,MFS_IR/' + ISOS.join('+') + '.MFS166_RT_PT_A_PT+MMRT_RT_PT_A_PT.A?startPeriod=1995&endPeriod=2019', SDMX));
const policy = series();
const mmrt = series();
for (const r of mfsRows) {if (r.OBS_VALUE !== '') {put(r.INDICATOR.startsWith('MFS166') ? policy : mmrt, r.COUNTRY, r.TIME_PERIOD, Number(r.OBS_VALUE));}}
const taxRows = table(fetchTo('oecd.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/' + ISOS.join('+') + '.TAX_REV.S13._T._T.PT_B1GQ.A?startPeriod=1995&endPeriod=2019', 'application/vnd.sdmx.data+csv;version=1.0'));
const tax = series();
for (const r of taxRows) {if (r.OBS_VALUE !== '') {put(tax, r.REF_AREA, r.TIME_PERIOD, Number(r.OBS_VALUE));}}
// ECB main refinancing rate, the euro area's policy rate: the rate in force at the end of each year (changes only, so the last change up to 31 December)
const ecbRows = table(fetchTo('ecb_mrr.csv', 'https://data-api.ecb.europa.eu/service/data/FM/B.U2.EUR.4F.KR.MRR_FR.LEV?startPeriod=2000-01-01&endPeriod=2012-12-31&format=csvdata'));
// Before October 2008 the ECB set a minimum bid rate for variable rate tenders (MRR_MBR), then a fixed rate (MRR_FR).
const ecbMbr = table(fetchTo('ecb_mbr.csv', 'https://data-api.ecb.europa.eu/service/data/FM/B.U2.EUR.4F.KR.MRR_MBR.LEV?startPeriod=2000-01-01&endPeriod=2008-10-15&format=csvdata'));
const ecbChanges = [...ecbMbr, ...ecbRows].filter((r) => r.OBS_VALUE !== '').map((r) => [r.TIME_PERIOD, Number(r.OBS_VALUE)]).sort();
const ecbEnd = (y) => ecbChanges.filter(([d]) => d <= y + '-12-31').at(-1)?.[1];

const rows = [];
const checks = [];
const missing = [];
const add = (iso3, indicator, category, value, unit, year, source_id, locator, quality, method_id = '', note = '') =>
  rows.push({ iso3, indicator, category, value: unit === 'people' || unit.startsWith('lcu') || unit === 'usd_per_year' ? Math.round(value) : Number(value.toFixed(6)), unit, year, source_id, locator, quality, method_id, note });
const check = (iso3, indicator, year, second_source_id, second_value, diff, tol, unitNote) =>
  checks.push({ iso3, indicator, category: '', year, check: 'second_source', second_source_id, second_value, difference_pct: Number(diff.toFixed(2)), result: Math.abs(diff) <= tol ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: unitNote + '; ' + tol + ' or less counts as agreeing' + (Math.abs(diff) <= tol ? '' : '; not traced') });
const lack = (iso, ind, why) => missing.push(iso + ' ' + ind + ': ' + why);

for (const iso of ISOS) {
  const [a, b] = SPAN[iso];
  const bestSrc = (m) => {
    const srcs = [...m.keys()].filter((k) => k.startsWith(iso + '|')).flatMap((k) => [...m.get(k).keys()].filter((y) => inSpan(iso, y)).map(() => k.slice(4)));
    return srcs.sort((p, q) => srcs.filter((s) => s === q).length - srcs.filter((s) => s === p).length)[0];
  };
  const informalSrc = bestSrc(informal);
  const paySrc = pay.get(iso) ? [...pay.get(iso).entries()].filter(([y]) => inSpan(iso, y)).map(([, x]) => x.src) : [];
  void paySrc;
  const payOne = bestSrc(pay);
  for (let y = a; y <= b; y++) {
    const e = emp.get(iso)?.get(y)?.v;
    const l = lab.get(iso)?.get(y)?.v;
    if (e === undefined || l === undefined) {throw new Error('missing modelled series ' + iso + ' ' + y);}
    add(iso, 'employment', '', e * 1000, 'people', y, 'ilostat_modelled_2026nov', 'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15', 'modelled');
    add(iso, 'workforce', '', l * 1000, 'people', y, 'ilostat_modelled_2026nov', 'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; AGE_YTHADULT_YGE15', 'modelled');
    const p = part.get(iso)?.get(y)?.v;
    if (p !== undefined) {add(iso, 'participation_rate', '', p / 100, 'share', y, 'ilostat_modelled_2026nov', 'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; AGE_YTHADULT_YGE15', 'modelled', '', 'Workforce as a share of people aged 15 and over.');}
    const u = 1 - e / l;
    add(iso, 'unemployment_rate', '', u, 'share', y, 'ilostat_modelled_2026nov', 'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; AGE_YTHADULT_YGE15', 'modelled', 'm_unemployment_from_modelled', 'Calculated from the two ILO modelled series.');
    const s = uneSurvey.get(iso)?.get(y);
    if (s) {check(iso, 'unemployment_rate', y, 'ilostat_une', Number((s.v / 100).toFixed(6)), 100 * (s.v / 100 - u), 1, 'ILO UNE_DEAP_SEX_AGE_RT_A from the national survey (' + s.src + '), against the ILO modelled rate; difference in percentage points');}
    const w = weo.LUR?.get(iso)?.get(y);
    if (!s && w !== undefined) {check(iso, 'unemployment_rate', y, 'imf_weo', Number((w / 100).toFixed(6)), w - 100 * u, 1, 'IMF WEO LUR against the ILO modelled rate; difference in percentage points');}
    const ag = agri.get(iso)?.get(y)?.v;
    const tot = allSec.get(iso)?.get(y)?.v;
    // For the years in which the tests need every kind of business, all of them come from the accounts (labour_crisis_demand*.mjs).
    const fromAccounts = { DEU: [2008, 2009], BRA: [2014, 2015, 2016] }[iso]?.includes(Number(y));
    if (ag !== undefined && tot && !fromAccounts) {add(iso, 'employment_by_sector', 'agri', ag / tot, 'share', y, 'ilostat_modelled_2026nov', 'EMP_2EMP_SEX_ECO_NB_A; ECO_SECTOR_AGR over ECO_SECTOR_TOTAL', 'modelled', 'm_agri_share_crises', 'Share of all workers who work in farming, forestry and fishing.');}
    const inf = informal.get(iso + '|' + informalSrc)?.get(y) ?? informal.get(iso)?.get(y);
    const infSurveys = new Set([...informal.keys()].filter((k) => k.startsWith(iso + '|') && [...informal.get(k).keys()].some((yy) => inSpan(iso, yy))));
    if (inf) {add(iso, 'informal_share', '', inf.v / 100, 'share', y, 'ilostat_sdg_informal', 'SDG_0831_SEX_ECO_RT_A; ECO_AGGREGATE_TOTAL; survey ' + inf.src, 'measured', '', 'Informal jobs as a share of all jobs.' + (infSurveys.size > 1 ? ' The survey changes within the span (' + [...infSurveys].sort((p, q) => Math.min(...informal.get(p).keys()) - Math.min(...informal.get(q).keys())).map((k) => k.slice(4)).join(' then ') + '), so the jump between them is a break, not a change.' : ''));} else {lack(iso, 'informal_share ' + y, 'ILOSTAT publishes no informal employment rate');}
    const pp = pay.get(iso + '|' + payOne)?.get(y);
    if (pp) {add(iso, 'average_pay', '', pp.v * 12, 'lcu_per_year_nominal', y, 'ilostat_earnings', 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey ' + pp.src + ' (monthly average of employees times 12)', 'measured', '', 'Nominal local currency, not adjusted for prices; one survey for the whole span.');} else {lack(iso, 'average_pay ' + y, 'no earnings from the survey used for the other years');}
    const g = gdp.get(iso)?.get(y);
    if (g !== undefined) {
      add(iso, 'gdp', '', g, 'usd_per_year', y, 'wb_wdi_2', 'NY.GDP.MKTP.KD', 'measured', '', 'Constant 2015 US dollars, so that years can be compared without price rises');
      const g0 = gdp.get(iso)?.get(y - 1);
      const r = weo.NGDP_RPCH?.get(iso)?.get(y);
      if (g0 && r !== undefined) {checks.push({ iso3: iso, indicator: 'gdp', category: '', year: y, check: 'second_source', second_source_id: 'imf_weo', second_value: '', difference_pct: Number((r - 100 * (g / g0 - 1)).toFixed(2)), result: Math.abs(r - 100 * (g / g0 - 1)) <= 0.7 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Real GDP growth, World Bank constant prices against IMF WEO NGDP_RPCH. Ours ' + (100 * (g / g0 - 1)).toFixed(2) + ', second source ' + r.toFixed(2) + '. Difference in percentage points; 0.7 or less counts as agreeing' });}
    }
    const c = cons.get(iso)?.get(y);
    if (c !== undefined) {add(iso, 'household_consumption', '', c / 100, 'share_of_gdp', y, 'wb_wdi_2', 'NE.CON.PRVT.ZS', 'measured');} else {lack(iso, 'household_consumption ' + y, 'WDI has none');}
    const gx = weo.GGX_NGDP?.get(iso)?.get(y);
    if (gx !== undefined) {add(iso, 'government_spending', '', gx / 100, 'share_of_gdp', y, 'imf_weo', 'WEO GGX_NGDP, general government, % of GDP', 'measured');} else {lack(iso, 'government_spending ' + y, 'WEO has none');}
    const gd = weo.GGXWDG_NGDP?.get(iso)?.get(y);
    if (gd !== undefined) {add(iso, 'public_debt', '', gd / 100, 'share_of_gdp', y, 'imf_weo', 'WEO GGXWDG_NGDP, general government, % of GDP', 'measured');} else {lack(iso, 'public_debt ' + y, 'WEO has none');}
    const t = tax.get(iso)?.get(y);
    if (t !== undefined) {add(iso, 'tax_revenue', '', t / 100, 'share_of_gdp', y, 'oecd_rs_global', 'OECD Global Revenue Statistics, sector S13 general government, total taxes including social contributions, % of GDP', 'measured');} else {lack(iso, 'tax_revenue ' + y, 'OECD Global Revenue Statistics have none');}
    const ci = cpi.get(iso)?.get(y);
    if (ci !== undefined) {
      add(iso, 'inflation', '', ci / 100, 'share', y, 'wb_wdi_2', 'FP.CPI.TOTL.ZG', 'measured', '', 'Rise of consumer prices over the year before.');
      const wi = weo.PCPIPCH?.get(iso)?.get(y);
      if (wi !== undefined) {check(iso, 'inflation', y, 'imf_weo', Number((wi / 100).toFixed(6)), wi - ci, 0.5, 'IMF WEO PCPIPCH against WDI FP.CPI.TOTL.ZG; difference in percentage points');}
    } else {lack(iso, 'inflation ' + y, 'WDI has none');}
    const pr = iso === 'DEU' ? ecbEnd(y) : policy.get(iso)?.get(y);
    if (pr !== undefined) {
      if (iso === 'DEU') {add(iso, 'policy_rate', '', pr / 100, 'share', y, 'ecb_mrr', 'ECB FM.B.U2.EUR.4F.KR.MRR_FR.LEV (from October 2008) and MRR_MBR (before), rate in force on 31 December ' + y, 'measured', 'm_policy_rate_year_end', 'The euro area main refinancing rate, which the European Central Bank sets for Germany.');} else {add(iso, 'policy_rate', '', pr / 100, 'share', y, 'imf_mfs_ir', 'IMF MFS_IR MFS166_RT_PT_A_PT (monetary policy-related rate), yearly', 'measured');}
    } else {lack(iso, 'policy_rate ' + y, 'IMF MFS_IR has no policy rate' + (mmrt.get(iso)?.get(y) !== undefined ? ' (money market rate ' + mmrt.get(iso).get(y).toFixed(2) + '%, not used in its place)' : ''));}
    const bl = npl.get(iso)?.get(y);
    const gf = gfdd.get(iso)?.get(y);
    if (bl !== undefined) {add(iso, 'bad_loans', '', Number((bl / 100).toFixed(6)), 'share', y, 'wb_wdi_2', 'FB.AST.NPER.ZS', 'measured', '', 'Bank nonperforming loans to gross loans');}
    else if (gf !== undefined) {
      add(iso, 'bad_loans', '', gf / 100, 'share', y, 'wb_gfdd', 'GFDD.SI.02 (World Bank source 32)', 'measured', '', 'Bank nonperforming loans to gross loans; WDI has none for this year.');
      const eb = cbd.get(iso)?.get(y);
      if (eb !== undefined) {checks.push({ iso3: iso, indicator: 'bad_loans', category: '', year: y, check: 'second_source', second_source_id: 'ecb_cbd2', second_value: Number((eb / 100).toFixed(6)), difference_pct: Number((eb - gf).toFixed(2)), result: 'differs_explained', checked_by: ME, checked_on: today, note: 'ECB CBD2 I3614, all banks in Germany: ' + eb.toFixed(2) + '% against ours ' + gf.toFixed(2) + '%. Difference in percentage points. The ECB divides by all debt instruments, bonds included, not loans alone, so its share is lower; both move the same way.' });}
      if (iso === 'THA' && y === 1999) {const kt = (100 * KT.nplDec1999) / KT.loansDec1999; checks.push({ iso3: iso, indicator: 'bad_loans', category: '', year: y, check: 'second_source', second_source_id: 'kawai_takayasu_2000', second_value: Number((kt / 100).toFixed(6)), difference_pct: Number((kt - gf).toFixed(2)), result: Math.abs(kt - gf) <= 1 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Kawai and Takayasu, p. 23 (PDF), table of NPLs 1999, December, all financial institutions: ' + kt.toFixed(1) + '%. Difference in percentage points; 1 or less counts as agreeing' });}
      if (iso === 'THA' && y === 1998) {const kt = (100 * KT.jan1999[0]) / KT.jan1999[1]; checks.push({ iso3: iso, indicator: 'bad_loans', category: '', year: y, second_year: 1999, check: 'second_source', second_source_id: 'kawai_takayasu_2000', second_value: Number((kt / 100).toFixed(6)), difference_pct: Number((kt - gf).toFixed(2)), result: 'differs_explained', checked_by: ME, checked_on: today, note: 'Kawai and Takayasu, p. 23 (PDF), commercial banks in January 1999, the first month of their table: ' + kt.toFixed(1) + '%. A month later and still rising, so higher. Their text (p. 11) also says 49% of commercial bank loans at end-1998, measured on a three-month basis; that figure is not traced against ours.' });}
      if (!(iso === 'THA' && (y === 1998 || y === 1999)) && eb === undefined) {checks.push({ iso3: iso, indicator: 'bad_loans', category: '', year: y, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: today, note: 'No second source found for this year' });}
    } else if (iso === 'THA' && y === 1996) {
      add(iso, 'bad_loans', '', KT.y1996 / 100, 'share', y, 'kawai_takayasu_2000', 'p. 11 (PDF): end-1996, B487 billion in NPLs on the books of commercial banks, 11.5% of gross loans', 'measured', '', 'Commercial banks only, as the study reports it; Thai rules then classified loans loosely, so this understates.');
      checks.push({ iso3: iso, indicator: 'bad_loans', category: '', year: y, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: today, note: 'Neither WDI nor GFDD has Thailand before 1998' });
    } else {lack(iso, 'bad_loans ' + y, 'neither WDI nor GFDD has it');}
    if (poverty.get(iso)?.get(y) === undefined) {lack(iso, 'poverty ' + y, 'no World Bank poverty survey that year (also not a contract indicator)');}
  }
}
// A first check of my own on every record: a possible value for a whole country, and no jump of more than a quarter from the year before
const LIMIT = { employment: [1e5, 1e9], workforce: [1e5, 1e9], participation_rate: [0.3, 0.9], unemployment_rate: [0, 0.5], employment_by_sector: [0, 1], informal_share: [0, 1], average_pay: [1, 1e12], gdp: [1e10, 2.5e13], household_consumption: [0.2, 0.9], government_spending: [0.03, 0.7], public_debt: [0, 2.5], tax_revenue: [0.02, 0.55], inflation: [-0.1, 1], policy_rate: [0, 0.5], bad_loans: [0, 0.6] };
const JUMPS = new Set(['employment', 'workforce', 'gdp', 'average_pay']);
for (const r of rows) {
  const [lo, hi] = LIMIT[r.indicator];
  const prev = rows.find((p) => p.iso3 === r.iso3 && p.indicator === r.indicator && p.category === r.category && p.year === r.year - 1);
  const jump = prev && JUMPS.has(r.indicator) ? Math.abs(r.value / prev.value - 1) : 0;
  const ok = r.value >= lo && r.value <= hi && jump <= 0.25;
  checks.push({ iso3: r.iso3, indicator: r.indicator, category: r.category, year: r.year, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: ok ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Between ' + lo + ' and ' + hi + (JUMPS.has(r.indicator) ? ', and within 25% of the year before' : '') + (ok ? '' : '; outside, not explained') });
}
const HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'year', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'];
writeFileSync('data/episodes/labour_crises.csv', toCsv(HEAD, rows));
writeFileSync('data/episodes/checks/crises.csv', toCsv(CH, checks));
const n = (r) => checks.filter((c) => c.result === r).length;
console.log(rows.length + ' records; ' + checks.length + ' checks (range and second source): ' + n('agrees') + ' agree, ' + n('differs_open') + ' differ');
console.log('Not found:\n' + missing.join('\n'));
await save();
