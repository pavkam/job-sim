// In which money a country owes abroad: foreign_debt_in_currency (all debt owed abroad, by the state, banks and companies) and
// state_foreign_debt_in_currency (long-term debt of the state abroad, or guaranteed by it). Categories USD, EUR, own, other.
//   1. All debt: IMF, Currency Composition of the International Investment Position (IIPCC), about 20 countries.
//   2. The state's: World Bank, International Debt Statistics, poorer and middle-income countries. It has no line for the
//      country's own money, so that sits in other.
// Where the own money is the dollar or the euro there is one row for it, under USD or EUR, and none under own.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/debt_holders';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const IMF = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,IIPCC/';
const WB = 'https://api.worldbank.org/v2/sources/6/country/all/series/';
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '600', '-A', UA, ...extra, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '', second_year: '' };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => (100 * x).toFixed(0) + '%';
const countries = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3));
// Bulgaria took the euro in 2026, after the years used here.
const EURO = new Set(['AND', 'AUT', 'BEL', 'CYP', 'DEU', 'ESP', 'EST', 'FIN', 'FRA', 'GRC', 'HRV', 'IRL', 'ITA', 'LTU', 'LUX', 'LVA', 'MLT', 'MNE', 'NLD', 'PRT', 'SVK', 'SVN', 'XKX']);
const DOLLAR = new Set(['ECU', 'FSM', 'MHL', 'PLW', 'SLV', 'TLS', 'USA']);

// 1. All debt owed abroad
const cc = new Map();
for (const l of get('iipcc.csv', IMF + '*.L_P.DLNRES_DIC.*.USD.A?startPeriod=2021', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']).split('\n').slice(1)) {
  const c = l.split(',');
  if (c[2] === 'L_P' && c[3] === 'DLNRES_DIC' && c[5] === 'USD' && c[6] === 'A' && c[8]) {
    const k = c[1] + '|' + c[7];
    cc.set(k, { ...cc.get(k), [c[4]]: Number(c[8]) });
  }
}
const all = new Map();
const skipped = [];
for (const iso3 of [...new Set([...cc.keys()].map((k) => k.slice(0, 3)))].sort()) {
  const year = ['2025', '2024', '2023', '2022', '2021'].find((y) => cc.get(iso3 + '|' + y)?._T > 0 && cc.get(iso3 + '|' + y).XDC !== undefined);
  if (!year || !countries.has(iso3)) {
    skipped.push(iso3);
    continue;
  }
  const q = cc.get(iso3 + '|' + year);
  const home = EURO.has(iso3) ? 'EUR' : DOLLAR.has(iso3) ? 'USD' : 'own';
  const parts = { [home]: q.XDC / q._T };
  for (const m of ['USD', 'EUR']) {
    if (m !== home && q[m] !== undefined) {
      parts[m] = q[m] / q._T;
    }
  }
  parts.other = 1 - Object.values(parts).reduce((a, b) => a + b, 0);
  all.set(iso3, parts);
  const missing = ['USD', 'EUR'].filter((m) => parts[m] === undefined);
  for (const [category, v] of Object.entries(parts)) {
    facts.push({ iso3, indicator: 'foreign_debt_in_currency', category, value: sig(v), unit: 'share', year, source_id: 'imf_iipcc', quality: 'measured', method_id: 'm_debt_currency',
      locator: 'IMF IIPCC, ' + iso3 + ', L_P, DLNRES_DIC, ' + (category === home ? 'XDC' : category === 'other' ? '_T less the others' : category) + ' over _T, USD, ' + year,
      note: ['Debt that the state, banks and companies owe abroad. Stakes in companies are not in it.', category === home && home !== 'own' ? 'This is its own money.' : '', category === 'other' && missing.length ? 'The country does not tell ' + missing.join(' and ') + ' apart, so they are in here.' : '', category === 'other' && q.UALLC / q._T > 0.01 ? pct(q.UALLC / q._T) + ' of the debt is in money that the country does not name.' : ''].filter(Boolean).join(' ') });
    checks.push({ iso3, indicator: 'foreign_debt_in_currency', category, ...CHK, check: 'total', result: parts.other > -0.005 && (q.FC === undefined || Math.abs((q.XDC + q.FC + (q.UALLC ?? 0)) / q._T - 1) < 0.01) ? 'agrees' : 'differs_open', note: 'Own money, foreign money and what is not named come to ' + (((q.XDC + (q.FC ?? 0) + (q.UALLC ?? 0)) / q._T) * 100).toFixed(1) + '% of the total.' });
  }
}

// 2. The state's long-term debt abroad
const SERIES = { USD: 'USDL', EUR: 'EURO', JPY: 'JYEN', OTH: 'OTHC', MUL: 'MULC', SDR: 'SDRW', GBP: 'UKPS', CHF: 'SWFR', FRF: 'FFRC', DEM: 'DMAK' };
const ids = new Map();
for (const [m, s] of Object.entries(SERIES)) {
  const j = JSON.parse(get('ids_' + s + '.json', WB + 'DT.CUR.' + s + '.ZS/counterpart-area/WLD/time/YR2023;YR2024;YR2025?format=json&per_page=20000'));
  if (j.source.data.length !== j.total) {
    throw new Error('International Debt Statistics: not all rows of ' + s);
  }
  for (const d of j.source.data.filter((x) => x.value !== null)) {
    const of = (concept) => d.variable.find((v) => v.concept === concept);
    const k = of('Country').id + '|' + of('Time').value;
    ids.set(k, { ...ids.get(k), [m]: d.value / 100 });
  }
}
const wrong = [];
let n = 0;
for (const iso3 of [...new Set([...ids.keys()].map((k) => k.split('|')[0]))].filter((c) => countries.has(c) && c !== 'WLD').sort()) {
  const year = ['2025', '2024', '2023'].find((y) => ids.has(iso3 + '|' + y));
  const q = ids.get(iso3 + '|' + year);
  const sum = Object.values(q).reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 1) > 0.01) {
    wrong.push(iso3 + ' ' + pct(sum));
    continue;
  }
  n++;
  const parts = { USD: q.USD ?? 0, EUR: q.EUR ?? 0 };
  parts.other = Math.max(0, 1 - parts.USD - parts.EUR);
  const home = EURO.has(iso3) ? 'EUR' : DOLLAR.has(iso3) ? 'USD' : '';
  for (const [category, v] of Object.entries(parts)) {
    facts.push({ iso3, indicator: 'state_foreign_debt_in_currency', category, value: sig(v), unit: 'share', year, source_id: 'wb_ids_currency', quality: 'measured', method_id: 'm_debt_currency',
      locator: 'International Debt Statistics, ' + (category === 'other' ? '1 less DT.CUR.USDL.ZS and DT.CUR.EURO.ZS' : 'DT.CUR.' + SERIES[category] + '.ZS') + ', ' + iso3 + ', ' + year,
      note: ['Long-term debt abroad of the state and public companies, and what the state guarantees.', category === home ? 'This is its own money.' : '', category === 'other' ? (q.JPY > 0.01 ? pct(q.JPY) + ' is in yen. ' : '') + (home ? '' : 'Debt in its own money, if any, is in here: the source has no line for it.') : ''].filter(Boolean).join(' ').trim() });
    checks.push({ iso3, indicator: 'state_foreign_debt_in_currency', category, ...CHK, check: 'total', result: 'agrees', note: 'All currencies in the source come to ' + (100 * sum).toFixed(1) + '%.' });
    const whole = all.get(iso3)?.[category];
    if (whole !== undefined && category !== 'other') {
      const gap = Math.abs(whole - v);
      checks.push({ iso3, indicator: 'state_foreign_debt_in_currency', category, ...CHK, check: 'second_source', second_source_id: 'imf_iipcc', second_value: sig(whole), second_year: facts.find((f) => f.iso3 === iso3 && f.indicator === 'foreign_debt_in_currency').year, difference_pct: v ? +((whole / v - 1) * 100).toFixed(1) : '', result: gap <= 0.05 ? 'agrees' : 'differs_explained', note: 'All debt owed abroad, by the IMF, has ' + pct(whole) + ' in this money.' + (gap <= 0.05 ? '' : ' It also counts banks and companies, short-term debt, and debt in the own money of the country, ' + pct(all.get(iso3).own ?? 0) + ' of the whole.') });
    } else {
      checks.push({ iso3, indicator: 'state_foreign_debt_in_currency', category, ...CHK, check: 'second_source', result: 'no_second_source', note: whole === undefined ? 'No second table by currency was found for this country.' : 'Not compared, as the two tables put different things in here.' });
    }
  }
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_foreign_debt_currency.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'imf_iipcc', title: 'Currency Composition of the International Investment Position', publisher: 'International Monetary Fund', url: IMF, accessed: READ, licence: 'IMF data terms: free to use with attribution' },
  { source_id: 'wb_ids_currency', title: 'International Debt Statistics, currency composition of public debt abroad', publisher: 'World Bank', url: 'https://databank.worldbank.org/source/international-debt-statistics', accessed: READ, licence: 'CC BY 4.0' },
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_debt_currency', title: 'In which money a country owes abroad', explanation: 'When a country owes dollars and its own money falls, the debt grows in its own money, though nobody borrowed more. A debt in its own money stays as it is, and the lender abroad bears the loss.\n\nThe source gives the debt in each currency. We divide by the whole. Other is what is left after the dollar, the euro and the own money.', formula: 'share = debt in the currency / all debt; other = 1 - dollar - euro - own money', inputs: 'foreign_debt_in_currency;state_foreign_debt_in_currency' },
]);
console.log(facts.length, 'facts;', all.size, 'countries with all debt,', n, 'with the debt of the state; left out as the shares do not add up:', wrong.join(', '), '| no own money given:', skipped.join(' '), '|', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3).join(' '), 'open');
await save();
