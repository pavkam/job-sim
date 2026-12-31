// Money between countries: remittances that people working abroad send home, and that people working here send out.
// Run: node scripts/data/flows.mjs   (RESUME=1 reuses the raw copies in data/raw/flows/)
// Facts: data/facts/flows.csv; first checks: data/checks/flows.csv.
// Main source: World Bank WDI BX.TRF.PWKR.DT.GD.ZS (received, % of GDP) and BM.TRF.PWKR.CD.DT (paid, US dollars) over NY.GDP.MKTP.CD.
// Second source: IMF balance of payments D752_S1W personal transfers + D1 compensation of employees, credit and debit, US dollars. The World Bank builds its series
// from the same IMF data plus its own staff estimates, so the comparison shows where the World Bank estimated, not an independent count.
import { mkdirSync } from 'node:fs';
import { toCsv, parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/flows';
const today = new Date().toISOString().slice(0, 10);
const ME = 'researcher-1';
mkdirSync(RAW, { recursive: true });

function fetchTo(file, url, accept) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME && existsSync(path))) {
    const args = ['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path];
    if (accept) {args.push('-H', 'Accept: ' + accept);}
    curl([...args, url]);
  }
  return readFileSync(path, 'utf8');
}
const LISTED = {
  'BX.TRF.PWKR.DT.GD.ZS': /^Personal remittances, received \(% of GDP\)$/,
  'BM.TRF.PWKR.CD.DT': /^Personal remittances, paid \(current US\$\)$/,
  'NY.GDP.MKTP.CD': /^GDP \(current US\$\)$/,
};
function wb(code) {
  const meta = JSON.parse(fetchTo(code + '.meta.json', 'https://api.worldbank.org/v2/indicator/' + code + '?format=json'));
  const name = meta[1]?.[0]?.name ?? '';
  if (!LISTED[code].test(name)) {throw new Error(code + ' is listed as: ' + name);}
  const j = JSON.parse(fetchTo(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2015:2025'));
  const out = new Map();
  for (const r of j[1] ?? []) {
    if (r.value === null || !r.countryiso3code) {continue;}
    if (!out.has(r.countryiso3code)) {out.set(r.countryiso3code, new Map());}
    out.get(r.countryiso3code).set(Number(r.date), r.value);
  }
  return out;
}
const recvPct = wb('BX.TRF.PWKR.DT.GD.ZS');
const paidUsd = wb('BM.TRF.PWKR.CD.DT');
const gdp = wb('NY.GDP.MKTP.CD');

const imfText = fetchTo('imf_bop_remittances.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,BOP/*.CD_T+DB_T.D752_S1W+D1.USD.A?startPeriod=2015', 'application/vnd.sdmx.data+csv;version=1.0.0');
const lines = imfText.split(/\r?\n/).filter(Boolean);
const head = parseLine(lines[0]);
const [cC, cE, cI, cY, cV] = ['COUNTRY', 'BOP_ACCOUNTING_ENTRY', 'INDICATOR', 'TIME_PERIOD', 'OBS_VALUE'].map((n) => head.indexOf(n));
// Personal remittances = personal transfers (D752_S1W) + compensation of employees (D1), as the World Bank defines them.
// A year counts only when both parts are published; a country whose parts are all zero is taken as not reporting.
const parts = { CD_T: new Map(), DB_T: new Map() };
const imf = { CD_T: new Map(), DB_T: new Map() };
for (const l of lines.slice(1)) {
  const c = parseLine(l);
  const v = Number(c[cV]);
  if (c[cV] === '' || !Number.isFinite(v) || !imf[c[cE]]) {continue;}
  const key = c[cC] + '|' + c[cY];
  const m = parts[c[cE]];
  if (!m.has(key)) {m.set(key, {});}
  m.get(key)[c[cI]] = v;
}
for (const entry of ['CD_T', 'DB_T']) {
  for (const [key, p] of parts[entry]) {
    if (p.D752_S1W === undefined || p.D1 === undefined) {continue;}
    const [iso, y] = key.split('|');
    if (!imf[entry].has(iso)) {imf[entry].set(iso, new Map());}
    imf[entry].get(iso).set(Number(y), p.D752_S1W + p.D1);
  }
}
for (const entry of ['CD_T', 'DB_T']) {
  for (const [iso, years] of imf[entry]) {
    if ([...years.values()].every((v) => v === 0)) {imf[entry].delete(iso);}
  }
}

const countries = new Set(readFileSync('data/taxonomy/countries.csv', 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((l) => parseLine(l)[0]));
const facts = [];
const checks = [];
const round = (x) => Number(x.toPrecision(6));
const add = (iso3, indicator, share, y, locator, method_id, imfMap, wbOf) => {
  facts.push({ iso3, indicator, category: '', value: round(share), unit: 'share_of_gdp', year: y, source_id: 'wb_wdi_2', locator, quality: 'measured', method_id, note: '' });
  checks.push({ iso3, indicator, category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: share >= 0 && share <= 0.6 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Between 0 and 60% of GDP; Tajikistan is the highest at about 58%' });
  // Compare in the newest year that both publish
  const im = imfMap.get(iso3);
  const common = im ? [...im.keys()].filter((yy) => wbOf(yy) !== undefined && gdp.get(iso3)?.has(yy)).sort((a, b) => b - a) : [];
  if (common.length === 0) {
    checks.push({ iso3, indicator, category: '', check: 'second_source', second_source_id: 'imf_bop_remittances', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: today, note: 'The IMF balance of payments has no personal transfers and compensation of employees for this country in a year the World Bank also covers' });
    return;
  }
  const yy = common[0];
  const g = gdp.get(iso3).get(yy);
  const o = im.get(yy) / g;
  const mine = wbOf(yy);
  const diff = mine === 0 ? 0 : (100 * (o - mine)) / mine;
  checks.push({ iso3, indicator, category: '', check: 'second_source', second_source_id: 'imf_bop_remittances', second_value: round(o), difference_pct: Number(diff.toFixed(2)), result: Math.abs(diff) <= 5 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'IMF BOP D752_S1W personal transfers + D1 compensation of employees, ' + (indicator.endsWith('in_share_gdp') ? 'credit' : 'debit') + ' ' + yy + ' over WDI GDP, against the World Bank share of ' + round(mine) + ' that year' + (yy === y ? '' : ' (the fact is of ' + y + ')') + '. The World Bank builds on the same IMF data, so agreement is expected; a gap means one of them revised or the World Bank estimated' + (Math.abs(diff) <= 5 ? '' : ' (not traced)') });
};
for (const iso3 of [...countries].sort()) {
  const r = recvPct.get(iso3);
  if (r) {
    const y = Math.max(...r.keys());
    add(iso3, 'remittances_in_share_gdp', r.get(y) / 100, y, 'WDI BX.TRF.PWKR.DT.GD.ZS ' + y + ', divided by 100', '', imf.CD_T, (yy) => (r.has(yy) ? r.get(yy) / 100 : undefined));
  }
  const p = paidUsd.get(iso3);
  const g = gdp.get(iso3);
  if (p && g) {
    const ys = [...p.keys()].filter((y) => g.has(y));
    if (ys.length) {
      const y = Math.max(...ys);
      add(iso3, 'remittances_out_share_gdp', p.get(y) / g.get(y), y, 'WDI BM.TRF.PWKR.CD.DT ' + y + ' divided by WDI NY.GDP.MKTP.CD ' + y, 'm_remittances_out_share', imf.DB_T, (yy) => (p.has(yy) && g.has(yy) ? p.get(yy) / g.get(yy) : undefined));
    }
  }
}
// Currency shares of the world's foreign exchange reserves: IMF COFER, world (G001), allocated reserves AFXRA, share SHRO_PT, newest quarter.
// Since 2025Q3 the IMF assigns every reserve to a currency (the unallocated part is 0) and publishes how much it imputed (TFXRA_IMP).
const cofText = fetchTo('imf_cofer.csv', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,COFER/G001.*.*.*.Q?startPeriod=2025-Q1', 'application/vnd.sdmx.data+csv;version=1.0.0');
const cof = cofText.split(/\r?\n/).filter(Boolean);
const ch = parseLine(cof[0]);
const at = (n) => ch.indexOf(n);
const cofRows = cof.slice(1).map(parseLine).filter((c) => c[at('TIME_PERIOD')] && c[at('OBS_VALUE')] !== '');
const quarter = cofRows.filter((c) => c[at('INDICATOR')] === 'AFXRA' && c[at('TYPE_OF_TRANSFORMATION')] === 'SHRO_PT' && c[at('FXR_CURRENCY')] === 'CI_T').map((c) => c[at('TIME_PERIOD')]).sort().at(-1);
const inQ = (ind, tr, cur) => cofRows.find((c) => c[at('INDICATOR')] === ind && c[at('TYPE_OF_TRANSFORMATION')] === tr && c[at('FXR_CURRENCY')] === cur && c[at('TIME_PERIOD')] === quarter);
const shareOf = (cur) => {const c = inQ('AFXRA', 'SHRO_PT', cur); return c ? Number(c[at('OBS_VALUE')]) / 100 : 0;};
const unallocated = Number(inQ('UFXRA', 'SHRO_PT', 'CI_T')?.[at('OBS_VALUE')] ?? NaN);
const imputed = Number(inQ('TFXRA_IMP', 'SHRO_PT', 'CI_T')?.[at('OBS_VALUE')] ?? NaN);
const NAMED = ['USD', 'EUR', 'JPY', 'GBP', 'CNY'];
const allCur = [...new Set(cofRows.filter((c) => c[at('TIME_PERIOD')] === quarter && c[at('INDICATOR')] === 'AFXRA' && c[at('TYPE_OF_TRANSFORMATION')] === 'SHRO_PT').map((c) => c[at('FXR_CURRENCY')]))].filter((c) => c !== 'CI_T');
const others = allCur.filter((c) => !NAMED.includes(c.slice(3)));
const reserveShares = [...NAMED.map((cur) => [cur, shareOf('CI_' + cur), 'COFER G001 AFXRA CI_' + cur + ' SHRO_PT ' + quarter + ', divided by 100', '']), ['other', others.reduce((s, c) => s + shareOf(c), 0), 'COFER G001 AFXRA SHRO_PT ' + quarter + ', sum of ' + others.join(' ') + ', divided by 100', 'm_reserve_other']];
const qYear = Number(quarter.slice(0, 4));
const resNote = 'Share of allocated reserves at the end of ' + quarter + '; unallocated reserves are ' + unallocated + '% since the IMF assigned all reserves to a currency in 2025Q3, and ' + imputed + '% of the total is the IMF\'s own imputation';
for (const [cur, v, locator, method_id] of reserveShares) {
  facts.push({ iso3: 'WLD', indicator: 'reserve_currency_share', category: cur, value: round(v), unit: 'share', year: qYear, source_id: 'imf_cofer', locator, quality: 'measured', method_id, note: resNote });
}
const resSum = reserveShares.reduce((s, r) => s + r[1], 0);
for (const [cur] of reserveShares) {
  checks.push({ iso3: 'WLD', indicator: 'reserve_currency_share', category: cur, check: 'total', second_source_id: 'imf_cofer', second_value: round(resSum), difference_pct: Number((100 * (resSum - 1)).toFixed(3)), result: Math.abs(resSum - 1) <= 0.005 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'The six shares of ' + quarter + ' add up to ' + round(resSum) + '; COFER publishes no second count of reserves by currency' });
}

// public_debt_held_abroad: share of the state's gross debt owed to creditors abroad.
// Main: World Bank Quarterly Public Sector Debt (source 20), general government, external creditors over external plus domestic creditors,
// nominal value in US dollars, newest quarter with both; central government where general government is missing.
// EU countries the World Bank lacks, and the second source for the rest of the EU: Eurostat gov_10dd_ggd, consolidated gross debt (GD)
// of general government (S13) held by the rest of the world (S2) over all holders (S1_S2), yearly, face value.
const qpsd = (code) => {
  const j = JSON.parse(fetchTo(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?source=20&format=json&per_page=20000&date=2023Q1:2026Q4'));
  const m = new Map();
  for (const r of j[1] ?? []) {
    if (r.value === null || !r.countryiso3code) {continue;}
    if (!m.has(r.countryiso3code)) {m.set(r.countryiso3code, new Map());}
    m.get(r.countryiso3code).set(r.date, r.value);
  }
  return m;
};
const debtShare = (ext, dom, level) => {
  const out = new Map();
  for (const [iso3, xs] of ext) {
    const ds = dom.get(iso3);
    const q = ds ? [...xs.keys()].filter((k) => ds.has(k)).sort().at(-1) : undefined;
    if (q && xs.get(q) + ds.get(q) > 0) {out.set(iso3, { v: xs.get(q) / (xs.get(q) + ds.get(q)), q, level });}
  }
  return out;
};
const series = { GG: [qpsd('DP.DOD.DECX.CR.GG.CD'), qpsd('DP.DOD.DECD.CR.GG.CD')], CG: [qpsd('DP.DOD.DECX.CR.CG.CD'), qpsd('DP.DOD.DECD.CR.CG.CD')] };
const ggShare = debtShare(...series.GG, 'GG');
const cgShare = debtShare(...series.CG, 'CG');
const shareAt = (iso3, level, q) => {
  const x = series[level][0].get(iso3)?.get(q);
  const d = series[level][1].get(iso3)?.get(q);
  return x !== undefined && d !== undefined && x + d > 0 ? x / (x + d) : undefined;
};
const esDebt = JSON.parse(fetchTo('eurostat_gov_10dd_ggd.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_ggd?sinceTimePeriod=2022&na_item=GD&sector=S13&maturity=TOTAL&unit=MIO_EUR&sector2=S2&sector2=S1_S2'));
const wbC = JSON.parse(fetchTo('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'))[1];
const iso2 = new Map(wbC.map((c) => [c.iso2Code, c.id]));
iso2.set('EL', 'GRC');
const dimPos = (d) => esDebt.id.indexOf(d);
const sizes = esDebt.size;
const idxOf = (coords) => coords.reduce((acc, c, i) => acc * sizes[i] + c, 0);
const cat = (d) => esDebt.dimension[d].category.index;
const euDebt = new Map();
for (const [g, gi] of Object.entries(cat('geo'))) {
  const iso3 = iso2.get(g);
  if (!iso3 || !countries.has(iso3)) {continue;}
  for (const [t, ti] of Object.entries(cat('time')).sort((a, b) => b[1] - a[1])) {
    const at2 = (s2) => {
      const coords = esDebt.id.map((d) => (d === 'geo' ? gi : d === 'time' ? ti : d === 'sector2' ? cat('sector2')[s2] : 0));
      return esDebt.value[String(idxOf(coords))];
    };
    const abroad = at2('S2');
    const all = at2('S1_S2');
    if (abroad !== undefined && all > 0) {euDebt.set(iso3, { v: abroad / all, y: Number(t) }); break;}
  }
}
void dimPos;
const DEBT_NOTE = 'Share of the state\'s gross debt owed to people, banks, funds and governments abroad';
const debtRows = new Map();
for (const iso3 of countries) {
  const w = ggShare.get(iso3) ?? cgShare.get(iso3);
  const e = euDebt.get(iso3);
  if (w) {
    const lvl = w.level === 'GG' ? 'general government' : 'central government';
    const code = 'DP.DOD.DECX.CR.' + w.level + '.CD / (DP.DOD.DECX.CR.' + w.level + '.CD + DP.DOD.DECD.CR.' + w.level + '.CD)';
    debtRows.set(iso3, { v: w.v, y: Number(w.q.slice(0, 4)), src: 'wb_qpsd', locator: 'World Bank Quarterly Public Sector Debt, ' + code + ', ' + lvl + ', ' + w.q, method_id: 'm_debt_abroad_share', note: DEBT_NOTE + (w.level === 'CG' ? '; central government only, the World Bank has no general government figure' : '') });
  } else if (e) {
    debtRows.set(iso3, { v: e.v, y: e.y, src: 'eurostat_gov_10dd_ggd', locator: 'Eurostat gov_10dd_ggd, GD, S13, held by S2 over S1_S2, MIO_EUR, ' + e.y, method_id: 'm_debt_abroad_share', note: DEBT_NOTE });
  }
}
for (const [iso3, r] of [...debtRows].sort()) {
  facts.push({ iso3, indicator: 'public_debt_held_abroad', category: '', value: round(r.v), unit: 'share', year: r.y, source_id: r.src, locator: r.locator, quality: 'measured', method_id: r.method_id, note: r.note });
  checks.push({ iso3, indicator: 'public_debt_held_abroad', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: r.v >= 0 && r.v <= 1 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Between 0 and 1' });
  const e = euDebt.get(iso3);
  const lvl = (ggShare.get(iso3) ? 'GG' : 'CG');
  const same = e ? shareAt(iso3, lvl, e.y + 'Q4') : undefined;
  if (r.src === 'wb_qpsd' && e && same !== undefined) {
    const diffPts = 100 * (e.v - same);
    checks.push({ iso3, indicator: 'public_debt_held_abroad', category: '', check: 'second_source', second_source_id: 'eurostat_gov_10dd_ggd', second_value: round(e.v), difference_pct: Number(((100 * (e.v - same)) / same).toFixed(2)), result: Math.abs(diffPts) <= 3 ? 'agrees' : 'differs_open', checked_by: ME, checked_on: today, note: 'Eurostat ' + e.y + ' (face value, holders by sector) against the World Bank at the end of ' + e.y + ' (' + round(same) + ', nominal value, creditors by residence); agrees means within 3 percentage points; gap ' + diffPts.toFixed(1) + ' points' + (Math.abs(diffPts) <= 3 ? '' : ', not traced') });
  } else {
    checks.push({ iso3, indicator: 'public_debt_held_abroad', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: today, note: r.src === 'wb_qpsd' ? 'Outside the EU; no second open source by holder was found' : 'The World Bank has no figure for this country' });
  }
}

const FACT_COLS = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CHECK_COLS = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/flows.csv', toCsv(FACT_COLS, facts));
writeFileSync('data/checks/flows.csv', toCsv(CHECK_COLS, checks));
const n = (r) => checks.filter((c) => c.check === 'second_source' && c.result === r).length;
console.log(facts.length + ' facts; second source ' + n('agrees') + ' agree, ' + n('differs_open') + ' differ, ' + n('no_second_source') + ' without');
await save();
