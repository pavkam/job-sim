// Who rents and what tenants pay, for places without a survey of their own by fifth of income.
// The share of households that rent comes from the census where the country reported it to the UN (UNdata, demographic statistics,
// table 304). The rest is filled: tenants by fifth, rent as a share of spending, tenants who moved, the rule for running contracts.
// RESUME=1 uses the saved download. It is parsed, never executed.
import { nationalRent, traceRent } from './lib/national-cases.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { compareRent, rentCaps } from './lib/rent-caps.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/undata';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const PAGE = 'https://data.un.org/Data.aspx?d=POP&f=tableCode%3a304';
const FILE = 'https://data.un.org/legacy/Handlers/DownloadHandler.ashx?DataMartId=POP&Format=csv&DataFilter=tableCode:304';
const FIFTHS = ['q1', 'q2', 'q3', 'q4', 'q5'];
const r4 = (x) => Number(x.toFixed(4));
const pct = (x) => (100 * x).toFixed(1) + '%';
const median = (list) => {
  const s = list.filter(Number.isFinite).sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&#39;|\u2019/g, "'").replace(/\(.*?\)/g, '').replace(/^the /i, '').toLowerCase().trim();

// The UN table was matched before these six additions. A newer list changes the donor medians.
const addedLater = new Set(['GIB','GLP','GUF','MTQ','REU','TKL']);
const countries = readTable('data/taxonomy/countries.csv').filter(p=>!addedLater.has(p.iso3));
const level = new Map(countries.map((r) => [r.iso3, r.income_level]));
const iso = new Map(countries.map((r) => [plain(r.name), r.iso3]));
Object.entries({ 'China, Hong Kong SAR': 'HKG', 'China, Macao SAR': 'MAC', Czechia: 'CZE', Eswatini: 'SWZ', 'Viet Nam': 'VNM', 'Cabo Verde': 'CPV', "Democratic People's Republic of Korea": 'PRK', 'United Republic of Tanzania': 'TZA', 'United Kingdom of Great Britain and Northern Ireland': 'GBR', 'State of Palestine': 'PSE', 'Republic of Moldova': 'MDA', Türkiye: 'TUR' }).forEach(([k, v]) => iso.set(plain(k), v));

// The censuses
mkdirSync(RAW, { recursive: true });
const path = RAW + '/pop304.zip';
if (process.env.RESUME !== '1' || !existsSync(path)) {
  curl(['-g', '-s', '-f', '-L', '-m', '200', '--retry', '3', '-A', UA, '-e', PAGE, '-o', path, FILE]);
}
const OWN = 'Member of household owns the housing unit';
const RENT = 'Member of household rents all or a part of the housing unit';
const counts = new Map();
for (const line of execFileSync('unzip', ['-p', path], { encoding: 'utf8', maxBuffer: 1e9 }).split('\n').slice(1)) {
  const c = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]);
  const code = c.length > 9 && iso.get(plain(c[0]));
  if (code) {
    const key = code + '|' + c[1];
    (counts.get(key) ?? counts.set(key, new Map()).get(key)).set(c[2] + '|' + c[3] + '|' + c[4], Number(c[8]));
  }
}
const census = new Map();
for (const [key, v] of counts) {
  const [code, year] = key.split('|');
  // The whole country and all homes; where that row is missing, the sum of its parts.
  const one = (area, type, tenure) => v.get(area + '|' + type + '|' + tenure);
  const homes = (area, tenure) => one(area, 'Total', tenure) ?? ['Conventional dwellings', 'Other housing units', 'Unknown (type of housing unit)'].map((t) => one(area, t, tenure)).filter(Number.isFinite).reduce((a, x) => (a ?? 0) + x, undefined);
  const land = (tenure) => homes('Total', tenure) ?? (Number.isFinite(homes('Urban', tenure)) && Number.isFinite(homes('Rural', tenure)) ? homes('Urban', tenure) + homes('Rural', tenure) : undefined);
  const [all, own, rent, unknown] = [land('Total'), land(OWN), land(RENT), land('Unknown') ?? 0];
  if (all > 0 && own > 0 && rent >= 0 && own + rent <= all * 1.01 && unknown < 0.15 * all && !(census.get(code)?.year > Number(year))) {
    census.set(code, { year: Number(year), rent: rent / (all - unknown) });
  }
}

// Two large countries that are missing there, or old: their own surveys of households
const SURVEY = {
  BRA: { source_id: 'ibge_pnad_homes', locator: 'IBGE, PNAD Contínua, table 6821, 2025, share of homes: Alugado' },
  IND: { source_id: nationalRent.source.source_id, locator: nationalRent.locator, year: 2018, rent: 0.131, note: nationalRent.note },
};
const pnad = RAW + '/pnad_6821.json';
if (process.env.RESUME !== '1' || !existsSync(pnad)) {
  curl(['-g', '-s', '-f', '-L', '--compressed', '-m', '100', '--retry', '3', '-A', UA, '-o', pnad, 'https://servicodados.ibge.gov.br/api/v3/agregados/6821/periodos/2025/variaveis/9784?localidades=N1[all]&classificacao=63[1055]']);
}
const brazil = JSON.parse(readFileSync(pnad, 'utf8'))[0].resultados[0];
if (brazil.classificacoes[0].categoria['1055'] !== 'Alugado') {
  throw new Error('PNAD 6821: not the rented homes');
}
Object.assign(SURVEY.BRA, { year: 2025, rent: Number(brazil.series[0].serie['2025']) / 100, note: '' });
Object.entries(SURVEY).forEach(([code, s]) => census.set(code, s));

// What is known by fifth of income
const known = readTable('data/facts/economy_rents.csv');
const paid = readTable('data/facts/labour_actual_rent.csv').filter((r) => r.indicator === 'actual_rent_share_by_income');
const tenants = new Map();
for (const r of known.filter((x) => x.indicator === 'home_tenure_by_income')) {
  const [q, tenure] = r.category.split('|');
  if (tenure.startsWith('rent_')) {
    const row = tenants.get(r.iso3) ?? tenants.set(r.iso3, Object.fromEntries(FIFTHS.map((f) => [f, 0]))).get(r.iso3);
    row[q] += Number(r.value);
  }
}
const total = new Map();
for (const r of known.filter((x) => x.indicator === 'home_tenure_share' && x.category.startsWith('rent_'))) {
  total.set(r.iso3, (total.get(r.iso3) ?? 0) + Number(r.value));
}
const paidOf = new Map();
for (const r of paid) {
  (paidOf.get(r.iso3) ?? paidOf.set(r.iso3, {}).get(r.iso3))[r.category] = Number(r.value);
}
const kind = new Map(readTable('data/facts/labour_buys.csv').filter((r) => r.indicator === 'spending_share_by_band' && r.category.endsWith('|rent') && r.value.trim() !== '').map((r) => [r.iso3 + r.category.split('|')[0], Number(r.value)]));
// Tenancy has its own support. Keep the 16 profiles whose cash spending limits were retired.
const previous = readTable('data/facts/economy_rent_fill.csv');
const places = [...new Set([...known,...previous].filter(p=>p.indicator==='home_tenure_share').map(p=>p.iso3))].sort();

const rich = (c) => level.get(c) === 'High income';
/** How many times the average share of tenants each fifth has: the middle country among the richer or the poorer ones. */
const profile = (isRich) => {
  const rows = [...tenants].filter(([c]) => rich(c) === isRich).map(([, v]) => FIFTHS.map((q) => (5 * v[q]) / FIFTHS.reduce((a, x) => a + v[x], 0)));
  const mid = FIFTHS.map((_, i) => median(rows.map((x) => x[i])));
  const sum = mid.reduce((a, x) => a + x, 0);
  return { n: rows.length, at: mid.map((x) => (5 * x) / sum) };
};
const PROFILE = { true: profile(true), false: profile(false) };
/** Rent as a share of all spending over the share of tenants, by fifth. */
const both = [...paidOf.keys()].filter((c) => tenants.has(c));
const costOf = (c, q) => paidOf.get(c)[q] / tenants.get(c)[q];
const COST = FIFTHS.map((q) => median(both.map((c) => costOf(c, q))));
const off = median(both.flatMap((c) => FIFTHS.map((q) => Math.abs(tenants.get(c)[q] * median(both.filter((x) => x !== c).map((x) => costOf(x, q))) - paidOf.get(c)[q]))));
const levelRent = (c) => {
  const same = [...census].filter(([x]) => level.get(x) === level.get(c)).map(([, v]) => v.rent);
  return same.length >= 7 ? { v: median(same), from: 'the middle of the ' + same.length + ' censuses of ' + level.get(c).toLowerCase() + ' countries' } : { v: median([...census.values()].map((x) => x.rent)), from: 'the middle of all ' + census.size + ' censuses' };
};
const moved = known.filter((r) => r.indicator === 'tenants_moved_share');
const movedMid = median(moved.map((r) => Number(r.value)));
const ruled = new Set(readTable('data/facts/economy_rent_rules.csv').filter((r) => r.indicator === 'rent_running_rule').map((r) => r.iso3));

const facts = [];
const checks = [];
const none = { second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '' };
const put = (row, note) => {
  const hired = row.iso3 === 'IND' && row.indicator === 'home_tenure_share';
  const extra = hired ? {quality:'estimated',method_id:nationalRent.method.method_id,note:nationalRent.note} : {note:traceRent(row.iso3,row.indicator,row.note)};
  facts.push({ unit: 'share', quality: 'estimated', source_id: 'ours_fill', ...row, ...extra });
  checks.push({ iso3: row.iso3, indicator: row.indicator, category: row.category, check: 'range', ...none, result: row.value >= 0 && row.value <= 1 ? 'agrees' : 'differs_open', ...CHK, note });
};
const count = { census: 0, middle: 0, cut: [] };
for (const c of places) {
  const cens = census.get(c);
  const mid = levelRent(c);
  const share = total.get(c) ?? cens?.rent ?? mid.v;
  const year = total.has(c) ? '2024' : String(cens?.year ?? 2024);
  const from = total.has(c) ? 'the OECD\u2019s count' : cens ? (cens.source_id ? 'a survey of ' : 'the census of ') + cens.year : mid.from;
  if (total.has(c) && cens) {
    const near = Math.abs(total.get(c) - cens.rent) <= 0.06;
    const category = 'rent_market';
    checks.push({ iso3: c, indicator: 'home_tenure_share', category, check: 'second_source', second_source_id: 'undata_census_homes', second_value: r4(cens.rent), difference_pct: r4((total.get(c) / cens.rent - 1) * 100), result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(cens.year), compared_value: r4(total.get(c)), note: 'All tenants, at the market price or a reduced one: ' + pct(total.get(c)) + ' in the survey, ' + pct(cens.rent) + ' in the census' + (near ? ', within 6 points.' : '.') });
  }
  if (!total.has(c)) {
    put(cens
      ? { iso3: c, indicator: 'home_tenure_share', category: 'rent_market', value: r4(cens.rent), year, source_id: cens.source_id ?? 'undata_census_homes', locator: cens.locator ?? 'UNdata, demographic statistics, table 304, ' + cens.year + ', whole country, all homes: rents all or a part, over all households whose answer is known', quality: 'measured', method_id: '', note: ('Reduced rents are not told apart. ' + (cens.note ?? '')).trim() }
      : { iso3: c, indicator: 'home_tenure_share', category: 'rent_market', value: r4(mid.v), year, locator: 'Filled: ' + mid.from, method_id: 'm_tenants_filled', note: '' }, cens ? 'Between 0 and 100%. No second source was read for this country.' : 'Between 0 and 100%. An estimate has no second source.');
    count[cens ? 'census' : 'middle'] += 1;
  }
  const at = (i) => Math.min(0.95, share * PROFILE[rich(c)].at[i]);
  if (!tenants.has(c)) {
    FIFTHS.forEach((q, i) => put({ iso3: c, indicator: 'home_tenure_by_income', category: q + '|rent_market', value: r4(at(i)), year, locator: 'Filled: ' + pct(share) + ' of all households, from ' + from + ', times ' + PROFILE[rich(c)].at[i].toFixed(2) + ' in this fifth', method_id: 'm_tenants_filled', note: '' }, 'Between 0 and 100%. An estimate has no second source.'));
  }
  const limits = rentCaps(kind, c);
  if (!paidOf.has(c) && limits) {
    FIFTHS.forEach((q, i) => {
      const t = tenants.get(c)?.[q] ?? at(i);
      const cap = limits[i];
      const want = t * COST[i];
      if (want > cap) {
        count.cut.push(c + q);
      }
      put({ iso3: c, indicator: 'actual_rent_share_by_income', category: q, value: r4(Math.min(want, cap)), year, locator: 'Filled: ' + pct(t) + ' tenants in this fifth, times ' + pct(COST[i]) + ' of spending', method_id: 'm_actual_rent_filled', note: want > cap ? 'Cut to all that this fifth spends on rent, with the rent that owners save.' : '' }, 'At most what this fifth spends on rents in all, ' + pct(cap) + '.');
    });
  }
  // A tenancy observation alone is no evidence for a price rule or annual moves on the map.
  if (!limits){continue;}
  if (!moved.some((r) => r.iso3 === c)) {
    put({ iso3: c, indicator: 'tenants_moved_share', category: '', value: r4(movedMid), year: '2024', locator: 'Filled: the middle of ' + moved.length + ' countries', method_id: 'm_tenants_moved_filled', note: '' }, 'Between 0 and 100%. An estimate has no second source.');
  }
  if (!ruled.has(c)) {
    put({ iso3: c, indicator: 'rent_running_rule', category: 'prices', value: 1, year: '2024', locator: 'Filled: the most usual rule among ' + ruled.size + ' countries', method_id: 'm_rent_rule_filled', note: '' }, 'An estimate has no second source.');
  }
}

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_rent_fill.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_rent_fill.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_rent_fill.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'undata_census_homes', title: 'Households in housing units by type of housing unit, tenure and urban or rural area', publisher: 'United Nations Statistics Division, as reported by each country', url: PAGE, accessed: READ, licence: 'UNdata terms of use: may be copied and distributed with UNdata named as the source' },
  { source_id: 'ibge_pnad_homes', title: 'Homes and the people in them, by who owns the home, continuous household survey', publisher: 'Brazilian Institute of Geography and Statistics (IBGE)', url: 'https://sidra.ibge.gov.br/tabela/6821', accessed: READ, licence: 'quoted for one figure; its terms of use could not be opened from here' },
  nationalRent.source,
]));
const names = [...tenants.keys()].filter((c) => !rich(c)).map((c) => countries.find((r) => r.iso3 === c).name);
writeFileSync('data/methods/economy_rent_fill.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  nationalRent.method,
  { method_id: 'm_tenants_filled', title: 'Tenants by fifth of income, filled', explanation: 'For this country nobody publishes how many households rent in each fifth of income. We begin with the share of all households that rent. It comes from the last census that the country reported to the UN, for Brazil and India from surveys of their own. Where there is none, we take the middle census of countries at the same level of income.\n\nWho rents\nIn rich countries the poor rent more often than the rich. In poorer ones this hardly differs, since tenants there live mostly in cities, where people earn more. So a rich country gets the pattern of the middle one of ' + PROFILE.true.n + ' rich countries, and a poorer one that of ' + names.join(', ') + '. Three countries are few, so take the split between the fifths as rough.', formula: 'tenants in a fifth = tenants among all households * how many times the average this fifth has elsewhere', inputs: 'home_tenure_share|home_tenure_by_income' },
  { method_id: 'm_actual_rent_filled', title: 'Rent that tenants pay, filled', explanation: 'No survey that we know shows this for the country. The more households rent, the more of all spending is rent. So we take the share of tenants in each fifth, times what rent takes for each tenant in the middle one of ' + both.length + ' countries that publish both. We tried it on those ' + both.length + ', each time without the country itself: the middle error is ' + pct(off).replace('%', '') + ' points of spending. Nearly all of them are rich, so elsewhere it can be further off.', formula: 'rent share = tenants in the fifth * rent share for each tenant elsewhere', inputs: 'home_tenure_by_income|actual_rent_share_by_income' },
  { method_id: 'm_tenants_moved_filled', title: 'Tenants who move in a year, filled', explanation: 'Nobody publishes it for this country, so it gets the middle value of the ' + moved.length + ' countries that do. Nearly all of them are in Europe.', formula: 'middle value of the countries that are known', inputs: 'tenants_moved_share' },
  { method_id: 'm_rent_rule_filled', title: 'What happens to a running rent, filled', explanation: 'We found no source that says what happens to the rent of tenants who stay in this country. We let it follow prices, as most countries with a known rule do.', formula: 'all leases follow prices', inputs: 'rent_running_rule' },
]));
const rules = {};
readTable('data/facts/economy_rent_rules.csv').filter((r) => r.indicator === 'rent_running_rule').forEach((r) => { rules[r.category] = (rules[r.category] ?? 0) + (Number(r.value) > 0.5 ? 1 : 0); });
console.log(places.length + ' places, ' + facts.length + ' rows; tenants by census ' + count.census + ', by the middle ' + count.middle + '; cut to the kind: ' + count.cut.length + ' ' + count.cut.slice(0, 40).join(' '));
console.log('profiles', PROFILE.true.at.map((x) => x.toFixed(2)).join(' '), '/', PROFILE.false.at.map((x) => x.toFixed(2)).join(' '), 'cost', COST.map((x) => x.toFixed(3)).join(' '), 'off', pct(off), 'moved', movedMid, 'rules', JSON.stringify(rules));
console.log('open', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.compared_value + '/' + c.second_value).join(', '));
const show = (c) => c + ' ' + FIFTHS.map((q) => pct(facts.find((f) => f.iso3 === c && f.indicator === 'actual_rent_share_by_income' && f.category === q)?.value ?? NaN)).join(' ');
console.log(['IND', 'CHN', 'NGA', 'KEN', 'IDN', 'CHE', 'QAT', 'ZAF'].map(show).join('\n'));
console.log('by the middle:', places.filter((c) => !census.has(c) && !total.has(c)).join(' '));
if(process.argv.includes('--verify')){compareRent(previous,facts);}else {await save();}
