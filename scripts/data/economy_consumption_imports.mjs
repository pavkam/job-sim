// What households buy from abroad, and to whom each kind of business sells, from Eurostat's FIGARO inter-country
// input-output tables (industry by industry, basic prices, million euro, 64 industries, newest year), read for each
// country as everything that flows into it (c_dest): the industries of every origin, and value added (origin DOM).
// consumption_import_share: households' direct imports, plus residents' purchases abroad, plus the imports inside the
// home-made products they buy, m'(I - A_d)^-1 f_d, over all they buy, less what visitors buy in the country.
// Countries without FIGARO: the OECD's (TiVA 2026) foreign share of value added in all domestic final demand, which also
// counts the state and investment (modelled, low for households); the rest the median of similar countries (estimated).
// sector_state_share, sector_investment_share: final consumption of the state and of non-profits (P3_S13 + P3_S15) and
// fixed investment (P51G) of the country's own products, over the output of the industries, like sector_household_share in
// figaro.mjs. Changes in inventories (P5M) are left out. Only for FIGARO countries: elsewhere no row.
// Writes data/facts, checks, methods/economy_consumption_imports.csv. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/figaro';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_fcp_ii4?format=JSON&lang=EN';
const YEARS = ['2024', '2023', '2022'];
const ISO3 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', CH: 'CHE', UK: 'GBR', ME: 'MNE', MK: 'MKD', AL: 'ALB', RS: 'SRB', TR: 'TUR', RU: 'RUS', ZA: 'ZAF', CA: 'CAN', US: 'USA', MX: 'MEX', AR: 'ARG', BR: 'BRA', CN: 'CHN', JP: 'JPN', KR: 'KOR', IN: 'IND', ID: 'IDN', SA: 'SAU', AU: 'AUS' };
const FINAL = new Set(['P3_S13', 'P3_S14', 'P3_S15', 'P5M', 'P51G']);
const PRIM = new Set(['B2A3G', 'D1', 'D21X31', 'D29X39', 'OP_RES', 'OP_NRES']);
mkdirSync(RAW, { recursive: true });

function table(iso2) {
  for (const year of YEARS) {
    const path = RAW + '/into_' + iso2 + '_' + year + '.json';
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      curl(['-s', '-f', '-m', '400', '-A', UA, '-o', path, API + '&c_dest=' + iso2 + '&time=' + year]);
    }
    const j = JSON.parse(readFileSync(path, 'utf8'));
    if (Object.keys(j.value ?? {}).length > 10000) {
      return { year, j };
    }
  }
  throw new Error('FIGARO: no table into ' + iso2);
}

// Our kinds of business in ISIC divisions, and the divisions of a FIGARO code such as C10-12, J59_60 or F (as figaro.mjs).
const SECTION_DIVS = { A: [1, 2, 3], B: [5, 6, 7, 8, 9], C: Array.from({ length: 24 }, (_, i) => 10 + i), D: [35], E: [36, 37, 38, 39], F: [41, 42, 43], G: [45, 46, 47], H: [49, 50, 51, 52, 53], I: [55, 56], J: [58, 59, 60, 61, 62, 63], K: [64, 65, 66], L: [68], M: [69, 70, 71, 72, 73, 74, 75], N: [77, 78, 79, 80, 81, 82], O: [84], P: [85], Q: [86, 87, 88], R: [90, 91, 92, 93], S: [94, 95, 96], T: [97, 98], U: [99] };
const SECTORS = readTable('data/taxonomy/sectors.csv');
const SECTOR_DIVS = Object.fromEntries(SECTORS.map((s) => [s.id, String(s.isic ?? s.isic4 ?? s.divisions ?? '').split(';').filter(Boolean).map((x) => Number(x.slice(1)))]));
const SECT = Object.keys(SECTOR_DIVS);
if (SECT.length !== 28 || SECT.some((s) => SECTOR_DIVS[s].length === 0)) { throw new Error('sectors.csv: unexpected columns'); }
const divs = (code) => { const nums = [...code.matchAll(/\d\d/g)].map((m) => Number(m[0])); if (nums.length === 0) { return SECTION_DIVS[code[0]] ?? []; } return code.includes('-') && nums.length === 2 ? Array.from({ length: nums[1] - nums[0] + 1 }, (_, i) => nums[0] + i) : nums; };
const overlap = (code, s) => { const d = divs(code); return d.length ? d.filter((x) => SECTOR_DIVS[s].includes(x)).length / d.length : 0; };
const spans = (code, s) => overlap(code, s) > 0 && divs(code).some((x) => !SECTOR_DIVS[s].includes(x));

/** x' = b' M^-1 for a square M, by Gauss-Jordan on M'. */
function leftSolve(Mt, b) {
  const n = b.length; const A = Mt.map((r) => r.slice()); const y = b.slice();
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) { if (Math.abs(A[r][c]) > Math.abs(A[p][c])) { p = r; } }
    [A[c], A[p]] = [A[p], A[c]]; [y[c], y[p]] = [y[p], y[c]];
    if (Math.abs(A[c][c]) < 1e-12) { continue; }
    for (let r = 0; r < n; r++) { if (r !== c && A[r][c] !== 0) { const f = A[r][c] / A[c][c]; for (let k = c; k < n; k++) { A[r][k] -= f * A[c][k]; } y[r] -= f * y[c]; } }
  }
  return y.map((v, i) => (Math.abs(A[i][i]) < 1e-12 ? 0 : v / A[i][i]));
}

const facts = []; const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const figaro = new Map();
const report = [];
for (const [iso2, iso3] of Object.entries(ISO3)) {
  const { year, j } = table(iso2);
  const D = j.id; const S = j.size;
  const K = D.map((d) => { const a = []; for (const [k, v] of Object.entries(j.dimension[d].category.index)) { a[v] = k; } return a; });
  const inds = K[D.indexOf('ind_use')].filter((u) => !FINAL.has(u));
  if (inds.length !== 64) { throw new Error('FIGARO ' + iso2 + ': ' + inds.length + ' industries'); }
  const at = Object.fromEntries(inds.map((u, i) => [u, i]));
  const n = inds.length;
  const Zd = inds.map(() => new Float64Array(n)); const imp = new Float64Array(n); const x = new Float64Array(n);
  const own = Object.fromEntries([...FINAL].map((f) => [f, new Float64Array(n)]));
  let hhImports = 0; const hhPrim = {};
  for (const [k, v] of Object.entries(j.value)) {
    let r = Number(k); const c = {};
    for (let i = D.length - 1; i >= 0; i--) { c[D[i]] = K[i][r % S[i]]; r = Math.floor(r / S[i]); }
    const prim = PRIM.has(c.ind_ava);
    if (FINAL.has(c.ind_use)) {
      if (prim) { if (c.ind_use === 'P3_S14') { hhPrim[c.ind_ava] = (hhPrim[c.ind_ava] ?? 0) + v; } }
      else if (c.c_orig === iso2) { own[c.ind_use][at[c.ind_ava]] += v; }
      else if (c.ind_use === 'P3_S14') { hhImports += v; }
      continue;
    }
    const u = at[c.ind_use];
    x[u] += v;
    if (!prim) { if (c.c_orig === iso2) { Zd[at[c.ind_ava]][u] += v; } else { imp[u] += v; } }
  }
  // Households
  const m = Array.from(imp, (v, i) => (x[i] > 0 ? v / x[i] : 0));
  const Mt = inds.map((_, r) => inds.map((_, c) => (r === c ? 1 : 0) - (x[r] > 0 ? Zd[c][r] / x[r] : 0)));
  const y = leftSolve(Mt, m);
  const fd = own.P3_S14;
  const fdAll = fd.reduce((a, b) => a + b, 0);
  const abroad = hhPrim.OP_RES ?? 0; const visitors = hhPrim.OP_NRES ?? 0;
  const homeMade = fdAll + visitors;
  const inside = fd.reduce((a, f, i) => a + f * y[i], 0) * (homeMade / fdAll);
  const share = (hhImports + abroad + inside) / (homeMade + hhImports + abroad);
  figaro.set(iso3, share);
  facts.push({ iso3, indicator: 'consumption_import_share', category: '', value: sig(share), unit: 'share', year, source_id: 'eurostat_figaro',
    locator: 'FIGARO naio_10_fcp_ii4, ' + year + ', c_dest ' + iso2 + ', column P3_S14 (households), with the imports of every industry for the content of home-made products',
    quality: 'measured', method_id: 'm_consumption_import_figaro',
    note: 'Of what households buy, ' + (100 * (hhImports + abroad) / (homeMade + hhImports + abroad)).toFixed(1) + '% is imported as it is or bought abroad and ' + (100 * inside / (homeMade + hhImports + abroad)).toFixed(1) + '% is the imported part of things made at home. At basic prices, without taxes on products.' });
  checks.push({ iso3, indicator: 'consumption_import_share', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: share > 0 && share < 1 ? 'agrees' : 'differs_open', ...CHK, note: 'Between 0 and 1.' });
  report.push(iso3 + ' ' + share.toFixed(3));
  // To whom each kind of business sells
  for (const s of SECT) {
    let d = 0; let spanning = false; const num = { state: 0, inv: 0, hh: 0, stock: 0 };
    for (const a of inds) {
      const w = overlap(a, s);
      if (w > 0) {
        const i = at[a];
        d += x[i] * w;
        num.state += (own.P3_S13[i] + own.P3_S15[i]) * w; num.inv += own.P51G[i] * w; num.hh += own.P3_S14[i] * w; num.stock += own.P5M[i] * w;
        spanning = spanning || spans(a, s);
      }
    }
    if (!(d > 0)) { continue; }
    const loc = (cols) => 'FIGARO naio_10_fcp_ii4, ' + year + ', ' + iso2 + ': ' + cols + ' of ' + iso2 + ' products in ' + iso2 + ' over the output of the industries';
    const q = spanning ? 'modelled' : 'measured';
    const why = spanning ? 'FIGARO gives this kind of business together with another; both get the figure of the group. ' : '';
    facts.push({ iso3, indicator: 'sector_state_share', category: s, value: sig(Math.max(0, num.state / d)), unit: 'share', year, source_id: 'eurostat_figaro', locator: loc('final consumption of the state and of non-profits serving households (P3_S13 + P3_S15)'), quality: q, method_id: 'm_sector_final_use_figaro',
      note: why + 'Non-profits serving households count with the state, as sector_household_share counts only what households pay themselves.' });
    facts.push({ iso3, indicator: 'sector_investment_share', category: s, value: sig(Math.max(0, num.inv / d)), unit: 'share', year, source_id: 'eurostat_figaro', locator: loc('gross fixed capital formation (P51G)'), quality: q, method_id: 'm_sector_final_use_figaro',
      note: why + 'Without changes in inventories, ' + (100 * num.stock / d).toFixed(1) + '% of output here.' });
    const total = (num.state + num.inv + num.hh) / d;
    for (const ind of ['sector_state_share', 'sector_investment_share']) {
      checks.push({ iso3, indicator: ind, category: s, check: 'total', second_source_id: '', second_value: sig(total), difference_pct: '', result: total <= 1.001 ? 'agrees' : 'differs_open', ...CHK,
        note: 'Households ' + (100 * num.hh / d).toFixed(1) + '%, state ' + (100 * num.state / d).toFixed(1) + '%, investment ' + (100 * num.inv / d).toFixed(1) + '% of the output, together ' + (100 * total).toFixed(1) + '%; the rest goes to other businesses and abroad.' });
    }
  }
}

// TiVA: foreign value added in all domestic final demand, 2022
const tiva = new Map();
{
  const L = readFileSync('data/raw/tiva/dfd_fva.csv', 'utf8').split(/\r?\n/);
  const h = parseLine(L[0]); const c = (k) => h.indexOf(k);
  const v = {};
  for (const l of L.slice(1)) { if (!l) { continue; } const r = parseLine(l); if (r[c('ACTIVITY')] !== '_T' || r[c('OBS_VALUE')] === '') { continue; } (v[r[c('REF_AREA')]] ??= {})[r[c('MEASURE')]] = Number(r[c('OBS_VALUE')]); }
  for (const [iso, o] of Object.entries(v)) { if (o.DFD_FVA > 0 && o.FD_VA > 0 && /^[A-Z]{3}$/.test(iso)) { tiva.set(iso, o.DFD_FVA / o.FD_VA); } }
}
for (const [iso3, share] of figaro) {
  const t = tiva.get(iso3);
  if (t === undefined) { checks.push({ iso3, indicator: 'consumption_import_share', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'The OECD trade tables have no figure for this country.' }); continue; }
  checks.push({ iso3, indicator: 'consumption_import_share', category: '', check: 'second_source', second_source_id: 'oecd_tiva_2026', second_value: sig(t), difference_pct: +((t / share - 1) * 100).toFixed(1), result: 'differs_explained', ...CHK, second_year: '2022',
    note: 'The OECD has ' + (100 * t).toFixed(1) + '% of the value added in all that is bought in the country from abroad, with the state and investment, against ' + (100 * share).toFixed(1) + '% for households here. The state buys mostly services made at home, so the OECD figure tends to be lower; investment in machines can make it higher.' });
}

// The rest
const meta = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, { region: r.region, income: r.income_level }]));
let nT = 0; let nF = 0;
for (const iso3 of [...meta.keys()].sort()) {
  if (figaro.has(iso3)) { continue; }
  const t = tiva.get(iso3);
  if (t !== undefined) {
    nT++;
    facts.push({ iso3, indicator: 'consumption_import_share', category: '', value: sig(t), unit: 'share', year: '2022', source_id: 'oecd_tiva_2026', locator: 'OECD TiVA 2026, DF_MAINLV: DFD_FVA over FD_VA, ACTIVITY _T, 2022', quality: 'modelled', method_id: 'm_consumption_import_tiva',
      note: 'The foreign share of all that is bought in the country, by the state and for investment too: no table of households alone. Likely on the low side for households.' });
    checks.push({ iso3, indicator: 'consumption_import_share', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'FIGARO does not cover this country.' });
    continue;
  }
  const r = donors(iso3, figaro, meta);
  const v = median(r.d.map((p) => p.v));
  if (v === undefined) { continue; }
  nF++;
  facts.push({ iso3, indicator: 'consumption_import_share', category: '', value: sig(v), unit: 'share', year: '2024', source_id: 'ours_fill', locator: 'Median of ' + r.d.length + ' countries: ' + (r.level === 'all' ? 'all countries with a FIGARO table' : r.label), quality: 'estimated', method_id: 'm_fill_median',
    note: 'Neither FIGARO nor the OECD trade tables cover this country. Small countries buy more from abroad than the middle of their group, so this is likely on the low side.' });
  checks.push({ iso3, indicator: 'consumption_import_share', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Estimated from other countries.' });
}

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'];
writeFileSync('data/facts/economy_consumption_imports.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_consumption_imports.csv', toCsv(CH, checks));
writeFileSync('data/methods/economy_consumption_imports.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_consumption_import_figaro', title: 'How much of what households buy comes from abroad', explanation: "Eurostat's tables show who sells to whom, between all industries of 50 economies. From them we take what households buy from abroad as it is, what they buy on trips abroad, and the imported part of what they buy at home: a loaf of bread made here holds imported wheat, fuel and machines. That last part we follow back through all the industries that supplied each other.\n\nWhat visitors from abroad buy in the country is left out. Taxes on products are left out too, so it is a share at the prices the sellers get.", formula: '(imports + bought abroad + m\'(I - A_d)^-1 f_d) / everything households buy', inputs: 'eurostat_figaro' },
  { method_id: 'm_consumption_import_tiva', title: 'How much of what is bought comes from abroad, OECD', explanation: "For countries that Eurostat's tables leave out, the OECD's trade tables say how much of the value of everything bought in the country was made abroad: by households, the state and for investment together. The state buys mostly services made at home, so for households alone the share is likely somewhat higher.", formula: 'foreign value added in domestic final demand / value added in final demand', inputs: 'oecd_tiva_2026' },
  { method_id: 'm_sector_final_use_figaro', title: 'Who buys what each kind of business makes', explanation: "Eurostat's tables show what the state and non-profits buy for the public (schools, hospitals, offices) and what is bought to invest (buildings, machines, software), product by product. We divide each by all the country's businesses of that kind make.", formula: 'purchases by the state or for investment of home-made products / output', inputs: 'eurostat_figaro' },
]));
console.log(report.join(', '));
console.log('TiVA', nT, 'fill', nF);
await save();
