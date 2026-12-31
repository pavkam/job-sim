// The state's savings and stabilisation funds: size over GDP, share abroad, share in shares, and the rule for taking
// money out, each from the fund's own report or its government's, read from the pages saved in data/raw/funds. Every
// figure is found again in the downloaded text by a pattern, so a changed page stops the script instead of passing an old
// number. GDP from the IMF World Economic Outlook, in the fund's currency. The IMF's international investment position
// (the state's holdings abroad) is the second source. A country without a row in either file is unknown, not without a fund: a rule for
// writing 0 was tried and dropped, as 13 of the 32 countries that it picked do have a fund (Peru, Colombia, Uganda, Namibia).
// Further funds, those that publish no size, and countries without one are in economy_state_wealth.mjs. RESUME=1 uses the saved downloads.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { slim } from './lib/imf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/funds';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '180', '-A', UA, ...extra, '-o', path, url]);
  }
  return path;
};
const text = (path) => {
  if (path.endsWith('.pdf')) {
    return execFileSync('pdftotext', ['-layout', path, '-'], { maxBuffer: 1 << 28 }).toString().replace(/\s+/g, ' ');
  }
  return readFileSync(path, 'utf8').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
};
const num = (s) => Number(s.replace(/[ ,]/g, ''));
const numEs = (s) => Number(s.replace(/\./g, '').replace(',', '.'));
function find(t, re, what) {
  const m = t.match(re);
  if (!m) {
    throw new Error('Not found any more: ' + what);
  }
  return m;
}

// GDP, IMF WEO (newest edition), national currency (NGDP) or US dollars (NGDPD)
function weo(iso, code, year) {
  const path = get('weo_' + iso + '_' + code + '.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/' + iso + '.' + code + '.A?startPeriod=2024&endPeriod=2026', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']);
  for (const l of readFileSync(path, 'utf8').split('\n')) {
    const c = l.split(',');
    const i = c.indexOf(String(year));
    if (i > 0 && Number(c[i + 1]) > 0) {
      return Number(c[i + 1]);
    }
  }
  throw new Error('WEO ' + iso + ' ' + code + ' ' + year);
}

const FUNDS = [];
{ // Norway
  const t = text(get('nbim_value.html', 'https://www.nbim.no/en/investments/the-funds-value/'));
  const mv = find(t, /Market value of investment portfolio 1 ([\d,]+) ([\d,]+)/, 'NBIM market value');
  const eq = find(t, /Equity investments ([\d,]+) ([\d,]+)/, 'NBIM equity investments');
  const g = text(get('nbim_gov.html', 'https://www.nbim.no/en/about-us/about-the-fund/'));
  find(g, /real return on the fund, which is estimated to be around 3 percent per year/, 'NBIM fiscal rule');
  find(g, /the fund should only be invested abroad/, 'NBIM invested abroad');
  const v = num(mv[2]);
  FUNDS.push({ iso3: 'NOR', fund: 'Government Pension Fund Global', source: 'nbim_fund', year: 2025, value: v, gdp: weo('NOR', 'NGDP', 2025) / 1e9, unit: 'billion kroner',
    locator: 'NBIM, The fund\'s value, key figures, market value of investment portfolio at end of 2025: ' + mv[2] + ' billion kroner',
    abroad: 1, abroadLoc: 'NBIM, About the fund: "the fund should only be invested abroad"',
    equity: num(eq[2]) / v, equityLoc: 'NBIM key figures 2025: equity investments ' + eq[2] + ' of ' + mv[2] + ' billion kroner',
    rate: 0.03, rateLoc: 'NBIM, About the fund: the government is to spend on average the real return on the fund, "estimated to be around 3 percent per year"',
    rateNote: 'The fiscal rule: on average the budget takes the expected real return, about 3% of the fund a year, more in hard times and less in good ones.' });
}
{ // Saudi Arabia
  const t = text(get('sau_pif_fara2.pdf', 'https://efile.fara.gov/docs/7252-Informational-Materials-20260817-56.pdf'));
  find(t, /Assets under management exceed \$900 billion/, 'PIF assets under management');
  FUNDS.push({ iso3: 'SAU', fund: 'Public Investment Fund', source: 'pif_ar_2025', year: 2025, value: 900, gdp: weo('SAU', 'NGDPD', 2025) / 1e9, unit: 'billion US dollars',
    locator: 'PIF release on its 2025 annual report, as filed with the US FARA register on 17 August 2026: "Assets under management exceed $900 billion"',
    note: 'The fund gives only a lower bound, "more than 900 billion dollars". Most of it is invested in Saudi Arabia; the share abroad is not published.' });
}
{ // Kazakhstan
  const t = text(get('kaz_nbk_2026_11.pdf', 'https://nationalbank.kz/file/download/139455'));
  const m = find(t, /USD ([\d.]+) billion in assets of the National Fund/, 'National Fund assets');
  find(t, /As of the end of the first ten months of 2026/, 'National Fund date');
  FUNDS.push({ iso3: 'KAZ', fund: 'National Fund of the Republic of Kazakhstan', source: 'nbk_national_fund', year: 2026, value: Number(m[1]), gdp: weo('KAZ', 'NGDPD', 2026) / 1e9, unit: 'billion US dollars',
    locator: 'National Bank of Kazakhstan, 10 November 2026: "USD ' + m[1] + ' billion in assets of the National Fund", end of October 2026',
    note: 'End of October 2026 over the IMF\'s GDP for 2026, an estimate of the IMF.' });
}
{ // Azerbaijan
  const t = text(get('aze_recent.html', 'https://oilfund.az/en/report-and-statistics/recent-figures'));
  const m = find(t, /Information as of September 30 , 2026 SOFAZ&rsquo;s assets: USD ([\d ]+\.\d) mln/, 'SOFAZ assets');
  FUNDS.push({ iso3: 'AZE', fund: 'State Oil Fund of the Republic of Azerbaijan', source: 'sofaz_figures', year: 2026, value: num(m[1]) / 1000, gdp: weo('AZE', 'NGDPD', 2026) / 1e9, unit: 'billion US dollars',
    locator: 'SOFAZ, Recent figures, as of 30 September 2026: assets USD ' + m[1] + ' million',
    note: 'End of September 2026 over the IMF\'s GDP for 2026, an estimate of the IMF.' });
}
{ // Chile
  const t = text(get('chl_dipres_2026_10.pdf', 'https://www.dipres.gob.cl/598/articles-440628_doc_pdf.pdf'));
  find(t, /REPORTE ACTIVOS CONSOLIDADOS DEL TESORO PÚBLICO Octubre 2026/, 'Dipres report October 2026');
  const m = find(t, /Fondos soberanos \* ([\d.,]+) ([\d.,]+)(?: [\d.,]+){9} ([\d.,]+)/, 'Chile sovereign funds');
  FUNDS.push({ iso3: 'CHL', fund: 'Pension Reserve Fund and Economic and Social Stabilization Fund', source: 'dipres_assets', year: 2026, value: numEs(m[3]) / 1000, gdp: weo('CHL', 'NGDPD', 2026) / 1e9, unit: 'billion US dollars',
    locator: 'Dipres, Reporte activos consolidados del Tesoro Público, octubre 2026: Fondos soberanos US$ ' + m[3] + ' million at end of October 2026',
    note: 'Both funds together, end of October 2026, over the IMF\'s GDP for 2026. The stabilisation fund pays for deficits when copper or growth fall short, the pension fund for pensions; neither has a fixed share a year.' });
}
{ // Botswana
  const t = text(get('bwa_ar_2025.pdf', 'https://www.bankofbotswana.bw/sites/default/files/publications/Annual%20Report%202025.pdf'));
  const m = find(t, /Pula Fund 1\.2 ([\d ]{6,12}) ([\d ]{6,12}) /, 'Pula Fund balance');
  FUNDS.push({ iso3: 'BWA', fund: 'Pula Fund', source: 'bob_ar_2025', year: 2025, value: num(m[1]) / 1e6, gdp: weo('BWA', 'NGDP', 2025) / 1e9, unit: 'billion pula',
    locator: 'Bank of Botswana, Annual Report 2025, statement of financial position at 31 December 2025, note 1.2 Pula Fund: P\'000 ' + m[1].trim(),
    note: 'The Pula Fund is part of the foreign exchange reserves of the Bank of Botswana: it is counted in the reserves too. It fell from P' + (num(m[2]) / 1e6).toFixed(1) + ' billion a year earlier.' });
}

// IIP: the state's holdings abroad (portfolio and other investment of general government)
const iip = new Map();
{
  const raw = get('iip_all.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IIP/*.A_P+L_P+NETAL_P.IIP+NIIP+R+P_F3_S13_MV+P_F5_S13_MV+O_FL1_S13.USD.A?startPeriod=2022', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']);
  await slim(raw, RAW + '/iip_slim.csv', ['COUNTRY', 'BOP_ACCOUNTING_ENTRY', 'INDICATOR', 'TIME_PERIOD', 'OBS_VALUE']);
  const L = readFileSync(RAW + '/iip_slim.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  for (const [c, e, i, t, x] of L) {
    if (x === '' || e !== 'A_P' || !['P_F3_S13_MV', 'P_F5_S13_MV', 'O_FL1_S13'].includes(i)) { continue; }
    const k = c + '|' + t; const o = iip.get(k) ?? { sum: 0, n: 0 }; o.sum += Number(x); o.n++; iip.set(k, o);
  }
}
const gdpUsd = new Map();
for (const f of readdirSync('data/facts')) {
  for (const l of readFileSync('data/facts/' + f, 'utf8').split('\n')) { const c = l.split(','); if (c[1] === 'gdp' && c[2] === '' && c[4] === 'usd_per_year') { gdpUsd.set(c[0] + '|' + c[5], Number(c[3])); } }
}
const stateAbroad = (iso) => { for (const y of ['2025', '2024']) { const o = iip.get(iso + '|' + y); const g = gdpUsd.get(iso + '|' + y); if (o && o.n === 3 && g) { return { v: o.sum / g, y }; } } return undefined; };

const facts = []; const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const fact = (o) => facts.push({ category: '', unit: 'share', quality: 'measured', method_id: '', note: '', ...o });
for (const f of FUNDS) {
  const share = f.value / f.gdp;
  fact({ iso3: f.iso3, indicator: 'swf_assets_share_gdp', value: sig(share), unit: 'share_of_gdp', year: f.year, source_id: f.source, locator: f.locator, method_id: 'm_swf_share_gdp',
    note: f.fund + ': ' + f.value.toLocaleString('en', { maximumFractionDigits: 1 }) + ' ' + f.unit + ' against a GDP of ' + f.gdp.toLocaleString('en', { maximumFractionDigits: 0 }) + '. ' + (f.note ?? '') });
  checks.push({ iso3: f.iso3, indicator: 'swf_assets_share_gdp', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: share > 0 && share < 20 ? 'agrees' : 'differs_open', ...CHK, note: 'Between 0 and 20 times GDP.' });
  const s = stateAbroad(f.iso3);
  if (s) {
    const d = (s.v / share - 1) * 100;
    checks.push({ iso3: f.iso3, indicator: 'swf_assets_share_gdp', category: '', check: 'second_source', second_source_id: 'imf_iip', second_value: sig(s.v), difference_pct: +d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', ...CHK, second_year: s.y,
      note: 'The IMF\'s investment position has the state holding ' + (100 * s.v).toFixed(0) + '% of GDP in shares, bonds, loans and deposits abroad, end of ' + s.y + '. ' + (Math.abs(d) <= 15 ? 'Close to the fund.' : s.v < share ? 'Less than the fund: the IIP leaves out what the fund holds at home, and funds the country counts outside the state.' : 'More than the fund: the state holds more abroad than this fund, or the fund is counted with the central bank.') });
  } else {
    checks.push({ iso3: f.iso3, indicator: 'swf_assets_share_gdp', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'The IMF\'s investment position does not give the state\'s holdings abroad for this country.' });
  }
  if (f.abroad !== undefined) {
    fact({ iso3: f.iso3, indicator: 'swf_abroad_share', value: f.abroad, year: f.year, source_id: f.source, locator: f.abroadLoc, note: f.fund + '.' });
    checks.push({ iso3: f.iso3, indicator: 'swf_abroad_share', category: '', check: 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Read again in the saved page.' });
  }
  if (f.equity !== undefined) {
    fact({ iso3: f.iso3, indicator: 'swf_equity_share', value: sig(f.equity), year: f.year, source_id: f.source, locator: f.equityLoc, method_id: 'm_swf_equity_share', note: f.fund + ': listed and unlisted shares over the whole fund; real estate and infrastructure are not counted as shares.' });
    checks.push({ iso3: f.iso3, indicator: 'swf_equity_share', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: f.equity > 0 && f.equity < 1 ? 'agrees' : 'differs_open', ...CHK, note: 'Between 0 and 1.' });
  }
  if (f.rate !== undefined) {
    fact({ iso3: f.iso3, indicator: 'swf_withdrawal_rate', value: f.rate, year: f.year, source_id: f.source, locator: f.rateLoc, note: f.rateNote });
    checks.push({ iso3: f.iso3, indicator: 'swf_withdrawal_rate', category: '', check: 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Read again in the saved page.' });
  }
}

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'];
writeFileSync('data/facts/economy_state_funds.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_state_funds.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_state_funds.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'nbim_fund', title: "The fund's value, and About the fund", publisher: 'Norges Bank Investment Management', url: 'https://www.nbim.no/en/investments/the-funds-value/', accessed: READ, licence: 'quoted for single figures; its site allows copies for personal non-commercial use only' },
  { source_id: 'pif_ar_2025', title: 'Release on the 2025 annual report of the Public Investment Fund, as filed with the US register of foreign agents', publisher: 'Public Investment Fund of Saudi Arabia', url: 'https://efile.fara.gov/docs/7252-Informational-Materials-20260817-56.pdf', accessed: READ, licence: 'quoted for single figures; a public filing in the US register of foreign agents' },
  { source_id: 'nbk_national_fund', title: 'Asset management of the National Fund and of pension assets, 10 November 2026', publisher: 'National Bank of Kazakhstan', url: 'https://nationalbank.kz/file/download/139455', accessed: READ, licence: 'quoted for single figures; no terms found on its site' },
  { source_id: 'sofaz_figures', title: 'Recent figures', publisher: 'State Oil Fund of the Republic of Azerbaijan', url: 'https://oilfund.az/en/report-and-statistics/recent-figures', accessed: READ, licence: 'quoted for single figures; the fund keeps the copyright' },
  { source_id: 'dipres_assets', title: 'Reporte activos consolidados del Tesoro Público, octubre 2026', publisher: 'Dirección de Presupuestos, Chile', url: 'https://www.dipres.gob.cl/598/articles-440628_doc_pdf.pdf', accessed: READ, licence: 'quoted for single figures; property of the state of Chile under its law on public information' },
  { source_id: 'bob_ar_2025', title: 'Annual Report 2025', publisher: 'Bank of Botswana', url: 'https://www.bankofbotswana.bw/sites/default/files/publications/Annual%20Report%202025.pdf', accessed: READ, licence: 'quoted for single figures; its site allows short extracts and non-commercial use with the source named' },
  { source_id: 'imf_iip', title: 'International Investment Position, general government and reserve assets, US dollars, annual', publisher: 'International Monetary Fund', url: 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IIP/', accessed: READ, licence: 'IMF data terms: free to use with attribution' },
]));
writeFileSync('data/methods/economy_state_funds.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_swf_share_gdp', title: 'How large the fund is next to the economy', explanation: "The fund's own value at market prices, from its own report or its government's, or as the US State Department reports it, divided by what the country produces in a year (GDP, from the IMF), both in the same currency. Where the fund reports during 2026, the IMF's GDP for 2026 is its own estimate.", formula: 'fund value / GDP', inputs: 'swf_assets_share_gdp' },
  { method_id: 'm_swf_equity_share', title: 'How much of the fund is in shares', explanation: "The shares the fund holds, listed and unlisted, divided by the whole fund. Property and wind and solar farms are not counted as shares.", formula: 'shares / fund value', inputs: 'swf_equity_share' },
]));
console.log(FUNDS.map((f) => f.iso3 + ' ' + (f.value / f.gdp).toFixed(3)).join(', '));
await save();
