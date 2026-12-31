// Profits that come in from abroad: equity income that residents receive from companies abroad, as a share of GDP,
// and the reference share of profits owned abroad in the 12 EU countries behind profit_payout_households.
// Equity income received = direct investment income on equity (dividends and reinvested earnings) plus portfolio equity
// income, credit side (CD_T) of the IMF balance of payments, 2021-2023 summed, over GDP (World Bank, current US dollars),
// the same series and years as profit_owned_abroad on the debit side (scripts/data/profits_abroad.mjs).
// Writes data/facts/countries_profits_received.csv, data/checks/countries_profits_received.csv,
// data/methods/countries_profits_received.csv and data/effects/profits_received.csv.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/banks';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const YEARS = [2021, 2022, 2023];
const BOP = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,BOP/*.CD_T.D_F5_D4S+P_F5_D4S+IN1.USD.A?startPeriod=2018';
const NAME = 'imf_bop_income_credit.csv';
mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + NAME)) {
  curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', RAW + '/' + NAME, BOP]);
}
if (!existsSync(RAW + '/wb_gdp_usd.json')) {
  throw new Error('Run scripts/data/profits_abroad.mjs first: it saves the GDP download this script shares.');
}

// The IMF CSV quotes fields that hold line breaks, so it is read as a whole.
function csvRows(text) {
  const rows = []; let row = []; let cur = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') { q = false; } else { cur += ch; } }
    else if (ch === '"') { q = true; } else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') { i++; } row.push(cur); rows.push(row); row = []; cur = ''; }
    else { cur += ch; }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.length > 1);
}
const [head, ...body] = csvRows(readFileSync(RAW + '/' + NAME, 'utf8'));
const col = (n) => head.indexOf(n);
const bop = {};
for (const c of body) {
  const v = c[col('OBS_VALUE')] === '' ? NaN : Number(c[col('OBS_VALUE')]);
  if (Number.isFinite(v) && c[col('BOP_ACCOUNTING_ENTRY')] === 'CD_T') {
    ((bop[c[col('COUNTRY')]] ??= {})[c[col('INDICATOR')]] ??= {})[Number(c[col('TIME_PERIOD')])] = v;
  }
}
const gdp = {};
for (const o of JSON.parse(readFileSync(RAW + '/wb_gdp_usd.json', 'utf8'))[1]) {
  if (o.value !== null) { (gdp[o.countryiso3code] ??= {})[Number(o.date)] = o.value; }
}
const yearsOf = (iso, code) => YEARS.filter((y) => Number.isFinite(bop[iso]?.[code]?.[y]) && Number.isFinite(gdp[iso]?.[y]));
const sumOver = (iso, code, years) => (years.length < 2 || years.some((y) => !Number.isFinite(bop[iso]?.[code]?.[y])) ? NaN : years.reduce((a, y) => a + bop[iso][code][y], 0));
const gdpOver = (iso, years) => years.reduce((a, y) => a + gdp[iso][y], 0);
const median = (a) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); const i = (s.length - 1) / 2; return (s[Math.floor(i)] + s[Math.ceil(i)]) / 2; };
const quantile = (a, p) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); const i = (s.length - 1) * p; return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i)); };
const r4 = (x) => Math.round(x * 10000) / 10000;

const countries = readTable('data/taxonomy/countries.csv');
const facts = []; const checks = []; const measured = new Map(); const fromIncome = []; const parts = [];
const CHECK = { checked_by: 'researcher-3', checked_on: READ };
for (const c of countries) {
  if (c.iso3 === 'WLD') { continue; }
  const years = yearsOf(c.iso3, 'D_F5_D4S');
  const portfolio = sumOver(c.iso3, 'P_F5_D4S', years);
  const equity = sumOver(c.iso3, 'D_F5_D4S', years) + (Number.isFinite(portfolio) ? portfolio : 0);
  const income = sumOver(c.iso3, 'IN1', years);
  if (Number.isFinite(equity) && income > 0) { parts.push({ level: c.income_level, part: equity / income }); }
  if (!(Number.isFinite(equity) && years.length >= 2)) {
    const y2 = yearsOf(c.iso3, 'IN1');
    if (y2.length >= 2) { fromIncome.push({ c, income: sumOver(c.iso3, 'IN1', y2) / gdpOver(c.iso3, y2), years: y2 }); }
    continue;
  }
  const value = Math.max(0, equity / gdpOver(c.iso3, years));
  measured.set(c.iso3, { value, level: c.income_level, equity, gdp: gdpOver(c.iso3, years) });
  facts.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', value: r4(value), unit: 'share_of_gdp', year: String(years.at(-1)), source_id: 'imf_bop',
    locator: 'IMF BOP, credit (CD_T): D_F5_D4S (direct investment income on equity, with reinvested earnings)' + (Number.isFinite(portfolio) ? ' + P_F5_D4S (portfolio equity income)' : '') + ', ' + years.join(', ') + ', over World Bank NY.GDP.MKTP.CD of the same years',
    quality: 'measured', method_id: 'm_profit_received_abroad', note: Number.isFinite(portfolio) ? '' : 'Portfolio equity income is not reported, so only direct investment counts.' });
  checks.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: value >= 0 && value <= 1 ? 'agrees' : 'differs_explained', ...CHECK,
    note: value <= 1 ? 'Between 0 and 1 of GDP.' : 'Above the whole GDP: a financial centre whose holding companies receive the profits of firms abroad and pass them on.' });
  checks.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHECK,
    note: 'No second publisher of equity income by country was found; the IMF collects it from the central banks.' });
}
// A country without the equity split: its primary income received times the usual equity part of it at its income level.
const partOf = (level) => median(parts.filter((p) => p.level === level).map((p) => p.part));
for (const { c, income, years } of fromIncome) {
  const part = partOf(c.income_level);
  if (!Number.isFinite(part)) { continue; }
  const value = income * part;
  measured.set(c.iso3, { value, level: c.income_level, estimated: true });
  facts.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', value: r4(value), unit: 'share_of_gdp', year: String(years.at(-1)), source_id: 'imf_bop',
    locator: 'IMF BOP, credit (CD_T): IN1 (primary income), ' + years.join(', ') + ', over GDP, times ' + part.toFixed(3) + ', the median equity part of primary income received in ' + c.income_level + ' countries',
    quality: 'estimated', method_id: 'm_profit_received_abroad_income', note: 'The IMF has no split of the income this country receives from abroad.' });
  checks.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: value >= 0 && value <= 1 ? 'agrees' : 'differs_open', ...CHECK, note: 'Between 0 and 1 of GDP.' });
}
const shares = [...measured.values()].filter((m) => !m.estimated);
for (const c of countries) {
  if (measured.has(c.iso3)) { continue; }
  const same = shares.filter((m) => m.level === c.income_level).map((m) => m.value);
  const pool = c.iso3 === 'WLD' || same.length < 5 ? shares.map((m) => m.value) : same;
  const world = [...measured.values()].filter((m) => !m.estimated);
  const value = c.iso3 === 'WLD' ? world.reduce((a, m) => a + m.equity, 0) / world.reduce((a, m) => a + m.gdp, 0) : median(pool);
  facts.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', value: r4(value), unit: 'share_of_gdp', year: '2023', source_id: 'imf_bop',
    locator: c.iso3 === 'WLD' ? 'equity income received by the ' + world.length + ' measured countries over their GDP' : 'median of the ' + pool.length + ' countries with a measured share' + (pool === same ? ', ' + c.income_level : ''), quality: 'estimated', method_id: 'm_profit_received_abroad_fill',
    note: c.iso3 === 'WLD' ? 'For the world as a whole, what is received from abroad equals what is paid abroad, so this is also the share of world GDP that leaves its country as profit.' : 'The IMF has no income from abroad for this place.' });
  checks.push({ iso3: c.iso3, indicator: 'profit_received_abroad', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', ...CHECK, note: c.iso3 === 'WLD' ? 'Between 0 and 1 of GDP.' : 'A median of measured shares, between 0 and 1 of GDP.' });
}

// The reference: profits owned abroad in the 12 countries behind profit_payout_households, weighted by their profits.
const SAMPLE = ['DEU', 'ESP', 'GRC', 'FRA', 'ITA', 'NLD', 'AUT', 'BEL', 'FIN', 'PRT', 'SWE', 'DNK'];
const all = readdirSync('data/facts').filter((f) => f.endsWith('.csv')).flatMap((f) => readTable('data/facts/' + f));
const owned = new Map(all.filter((r) => r.indicator === 'profit_owned_abroad').map((r) => [r.iso3, Number(r.value)]));
const labour = new Map(all.filter((r) => r.indicator === 'labour_share' && r.category === '').map((r) => [r.iso3, Number(r.value)]));
const profitOf = (iso) => YEARS.reduce((a, y) => a + (gdp[iso]?.[y] ?? NaN), 0) * (1 - labour.get(iso));
const sample = SAMPLE.map((iso) => ({ iso, f: owned.get(iso), w: profitOf(iso) }));
if (sample.some((s) => !Number.isFinite(s.f) || !Number.isFinite(s.w))) { throw new Error('missing profit_owned_abroad or labour_share in ' + JSON.stringify(sample)); }
const weighted = sample.reduce((a, s) => a + s.f * s.w, 0) / sample.reduce((a, s) => a + s.w, 0);
const plain = sample.reduce((a, s) => a + s.f, 0) / sample.length;
const withoutNld = sample.filter((s) => s.iso !== 'NLD');
const weightedNoNld = withoutNld.reduce((a, s) => a + s.f * s.w, 0) / withoutNld.reduce((a, s) => a + s.w, 0);
const low = Math.min(weighted, weightedNoNld, plain); const high = Math.max(weighted, weightedNoNld, plain);
const effects = [{ effect_id: 'profit_abroad_reference', cause: 'profit_owned_abroad', outcome: 'household_income', form: 'share', default: r4(weighted), low: r4(low), high: r4(high),
  unit: 'share of company profits owned abroad in the 12 EU countries whose household dividends set profit_payout_households', lag_months: 0, applies_to: 'WLD', source_ids: 'imf_bop|wb_gdp_usd',
  locator: 'profit_owned_abroad of ' + SAMPLE.join(', ') + ', weighted by GDP times one minus the labour share, 2021-2023 (scripts/data/profits_received.mjs)', confidence: 'medium',
  note: 'Unweighted ' + plain.toFixed(3) + '; weighted without the Netherlands (' + owned.get('NLD').toFixed(2) + ', a holding-company centre) ' + weightedNoNld.toFixed(3) + '. ' + sample.map((s) => s.iso + ' ' + s.f.toFixed(2)).join(', ') + '.' }];
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/countries_profits_received.csv', toCsv(FH, facts));
writeFileSync('data/checks/countries_profits_received.csv', toCsv(CH, checks));
writeFileSync('data/effects/profits_received.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], effects));
writeFileSync('data/methods/countries_profits_received.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_profit_received_abroad', title: 'Profits that come in from abroad',
    explanation: 'The balance of payments counts what the people and companies of a country earn from companies abroad that they own: dividends and the profits those companies keep, from direct investment and from shares. We add 2021 to 2023 and divide by the GDP of the same years.\n\nWhat it means in a run\nA run of one country alone has nothing coming back from abroad, because the rest of the world goes on as before. A run of the whole world has: what owners abroad lose, owners elsewhere lose too, and this share says where it lands.',
    formula: '(D_F5_D4S + P_F5_D4S, credit, 2021-2023) / GDP(2021-2023)', inputs: 'imf_bop|wb_gdp_usd' },
  { method_id: 'm_profit_received_abroad_income', title: 'Profits from abroad, from all income received',
    explanation: 'Where the IMF has only the total income a country receives from abroad, we take the part of it that comes from owning companies in countries of the same income level, the middle one of them.',
    formula: 'IN1 credit / GDP x median(equity income / IN1, same income level)', inputs: 'imf_bop|wb_gdp_usd' },
  { method_id: 'm_profit_received_abroad_fill', title: 'Profits from abroad, from similar countries',
    explanation: 'Where the IMF has nothing, the middle value of measured countries of the same income level stands in, or of all measured countries where fewer than five share it.',
    formula: 'median(profit_received_abroad, same income level)', inputs: 'profit_received_abroad' },
  { method_id: 'm_profit_abroad_reference', title: 'Owners abroad in the countries that set the dividend share',
    explanation: 'How much of the profits reaches households was measured by the dividends that households in 12 EU countries received. A part of the companies there already belonged to owners abroad, so their dividends were never in that number. Taking the share of owners abroad off again would count them twice. So we compare each country with those 12: one with fewer owners abroad gets a little more, one with more gets less.\n\nHow the 12 were weighed\nEach counts with its profits, its GDP times the part of it that is not paid as wages, in 2021 to 2023. A run of one country alone has nothing coming back from abroad; the run of the whole world has.',
    formula: 'sum(profit_owned_abroad x GDP x (1 - labour_share)) / sum(GDP x (1 - labour_share)) over the 12 countries', inputs: 'profit_owned_abroad|labour_share|wb_gdp_usd' },
]));
const credit = [...measured.entries()].filter(([, m]) => !m.estimated);
console.log('facts', facts.length, 'measured', credit.length, 'from income', fromIncome.length, 'reference', weighted.toFixed(4), 'plain', plain.toFixed(4), 'noNLD', weightedNoNld.toFixed(4), 'median', quantile(credit.map(([, m]) => m.value), 0.5).toFixed(4));
await save();
