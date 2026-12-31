// In which money the states owe their debt: state_debt_in_currency, as shares of all debt of the state.
// Eurostat for the European Union and Norway, the World Bank's public sector debt statistics for others.
// Where the own money is the dollar or the euro it stands under USD or EUR and there is no row for own, as in the facts on
// debt owed abroad. Places that use the dollar or the euro without a say in it are left out: the source counts it as foreign or own.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/debt_holders';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const ES = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_dcur?format=JSON&lang=EN&sinceTimePeriod=2022';
const wb = (series) => 'https://api.worldbank.org/v2/sources/20/country/all/series/' + series + '/time/all?format=json&per_page=30000';
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return JSON.parse(readFileSync(path, 'utf8'));
};
const places = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3));
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR' };
// Whose own money is the euro. Bulgaria took it on 1 January 2026, so what it owed in euros is in its own money since then
const EURO = new Set(['BEL', 'BGR', 'DEU', 'EST', 'IRL', 'GRC', 'ESP', 'FRA', 'HRV', 'ITA', 'CYP', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'AUT', 'PRT', 'SVN', 'SVK', 'FIN']);

const cube = load('es_dcur.json', ES);
const cell = (at) => {
  let i = 0;
  for (const [n, d] of cube.id.entries()) {
    i = i * cube.size[n] + cube.dimension[d].category.index[at[d]];
  }
  return cube.value[i];
};
const found = new Map();
for (const [geo, iso3] of Object.entries(ISO)) {
  const year = ['2025', '2024', '2023'].find((time) => cell({ freq: 'A', sector: 'S13', na_item: 'GD', unit: 'MIO_EUR', geo, time, currency: 'NAC' }) !== undefined);
  if (!year) {
    continue;
  }
  const v = (currency) => cell({ freq: 'A', sector: 'S13', na_item: 'GD', unit: 'MIO_EUR', geo, time: year, currency });
  const all = v('NAC') + v('FOR');
  const euro = EURO.has(iso3);
  const own = iso3 === 'BGR' ? v('EUR') + v('NAC') : euro ? v('EUR') : v('NAC');
  const eur = euro ? undefined : v('EUR');
  const usd = v('USD');
  found.set(iso3, { year, source: 'eurostat_debt_currency', locator: 'gov_10dd_dcur, S13, GD, ' + geo + ', ' + year + ', currency of issue NAC, FOR, EUR, USD', parts: { ...(euro ? { EUR: own / all } : { own: own / all }), ...(eur > 0 ? { EUR: eur / all } : {}), ...(usd > 0 ? { USD: usd / all } : {}) },
    note: { other: usd === undefined && all - own - (eur ?? 0) > 0 ? 'Dollars are in here too: the country does not report them apart.' : '', EUR: iso3 === 'BGR' ? 'In euros or in leva. The euro is its money since 1 January 2026.' : '', ...(iso3 === 'NOR' ? { any: 'Of the whole state with its fund, which owns far more abroad than the state owes. Eurostat does not say who borrowed in foreign money.' } : {}) } });
}

const series = (name, id) => {
  const out = new Map();
  for (const d of load(name, wb(id)).source.data) {
    const at = Object.fromEntries(d.variable.map((x) => [x.concept, x.id]));
    if (d.value !== null) {
      out.set(at.Country + '|' + at.Time.replace(/^YR/, ''), d.value);
    }
  }
  return out;
};
// They use the dollar or the euro and make none of it
const BORROWS = new Set(['ECU', 'SLV', 'PAN', 'XKX', 'MNE', 'PRI', 'GUM', 'TLS', 'ZWE']);
// All the debt of the state by the IMF: a table whose two parts are far from it is broken
const one = (file, indicator) => new Map(readTable(file).filter((x) => x.indicator === indicator).map((x) => [x.iso3, Number(x.value)]));
const debt = one('data/facts/economy_imf.csv', 'public_debt');
const gdp = one('data/facts/economy.csv', 'gdp');
const broken = [];
const worldBank = new Map();
for (const [level, words] of [['GG', 'general government'], ['CG', 'central government']]) {
  const foreign = series(level === 'GG' ? 'qpsd_FC.json' : 'qpsd_CG_FC.json', 'DP.DOD.DECF.CR.' + level + '.CD');
  const home = series(level === 'GG' ? 'qpsd_DC.json' : 'qpsd_CG_DC.json', 'DP.DOD.DECN.CR.' + level + '.CD');
  for (const iso3 of places) {
    const time = [...foreign.keys()].filter((k) => k.startsWith(iso3 + '|') && home.has(k)).map((k) => k.slice(4)).toSorted().at(-1);
    if (!time || time < '2021' || worldBank.has(iso3) || BORROWS.has(iso3)) {
      continue;
    }
    const f = foreign.get(iso3 + '|' + time);
    const h = home.get(iso3 + '|' + time);
    const ratio = (f + h) / (debt.get(iso3) * gdp.get(iso3));
    if (!(ratio > 0.5 && ratio < 2)) {
      broken.push(iso3 + ' ' + ratio.toFixed(2));
    } else if (f + h > 0) {
      worldBank.set(iso3, { year: time.slice(0, 4), source: 'wb_public_debt_currency', locator: 'Quarterly Public Sector Debt, DP.DOD.DECN.CR.' + level + '.CD and DP.DOD.DECF.CR.' + level + '.CD, ' + time, parts: { [iso3 === 'USA' ? 'USD' : 'own']: h / (f + h) }, sum: f + h, note: { other: 'All foreign money together: the source does not split it.', any: level === 'CG' ? 'Debt of the ' + words + ' only.' : '' } });
    }
  }
}
for (const [iso3, w] of worldBank) {
  if (!found.has(iso3)) {
    found.set(iso3, w);
  }
}
const facts = [];
const checks = [];
let open = 0;
for (const [iso3, c] of [...found].toSorted()) {
  const rest = 1 - Object.values(c.parts).reduce((s, x) => s + x, 0);
  if (rest < -0.002) {
    throw new Error(iso3 + ': more than the whole');
  }
  const parts = { ...c.parts, ...(rest > 0.0005 ? { other: rest } : {}) };
  const w = c.source === 'eurostat_debt_currency' ? worldBank.get(iso3) : undefined;
  for (const [category, value] of Object.entries(parts)) {
    facts.push({ iso3, indicator: 'state_debt_in_currency', category, value: Number(value.toFixed(5)), unit: 'share', year: c.year, source_id: c.source, locator: c.locator, quality: 'measured', method_id: 'm_state_debt_currency', note: [c.note[category], c.note.any].filter(Boolean).join(' ') });
    const row = { iso3, indicator: 'state_debt_in_currency', category, checked_by: 'researcher-3', checked_on: READ };
    if (w && (category === 'own' || (EURO.has(iso3) && category === 'EUR'))) {
      const near = Math.abs((w.parts.own ?? w.parts.EUR) - value) <= 0.05;
      open += near ? 0 : 1;
      checks.push({ ...row, check: 'second_source', second_source_id: 'wb_public_debt_currency', second_value: Number((w.parts.own ?? w.parts.EUR).toFixed(5)), difference_pct: Number((100 * (value - (w.parts.own ?? w.parts.EUR)) / (w.parts.own ?? w.parts.EUR)).toFixed(1)), result: near ? 'agrees' : 'differs_open', second_year: w.year, note: 'Public sector debt statistics of the World Bank, ' + w.locator.split(', ').at(-1) + '.' });
    } else {
      checks.push({ ...row, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', second_year: '', note: 'The parts add up to all the debt.' });
    }
  }
}
writeFileSync('data/facts/economy_state_debt_currency.csv', toCsv(['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts));
writeFileSync('data/checks/economy_state_debt_currency.csv', toCsv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'second_year', 'note'], checks));
writeFileSync('data/sources/economy_state_debt_currency.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'eurostat_debt_currency', title: 'Government debt by currency of issue', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_dcur/default/table', accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'wb_public_debt_currency', title: 'Quarterly Public Sector Debt, by currency', publisher: 'World Bank', url: 'https://databank.worldbank.org/source/quarterly-public-sector-debt', accessed: READ, licence: 'CC BY 4.0' },
]));
writeFileSync('data/methods/economy_state_debt_currency.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_state_debt_currency', title: 'In which money the state owes its debt', explanation: 'We divide what the state owes in one money by all its debt, at home and abroad. Own is the money that people use in the country. A member of the euro area owes in its own money when it owes in euros, but it cannot make that money by itself.', formula: 'share = debt in this money / all debt of the state', inputs: 'state_debt_in_currency' },
]));
console.log('left out, parts and whole debt too far apart: ' + broken.join(', '));
console.log(found.size + ' countries, ' + facts.length + ' rows, open ' + open);
console.log([...found].toSorted().map(([c, x]) => c + ' ' + (100 * (x.parts.own ?? x.parts.EUR ?? x.parts.USD)).toFixed(0)).join(' '));
console.log(checks.filter((k) => k.check === 'second_source').map((k) => k.iso3 + ' ' + k.difference_pct + ' ' + k.result).join('; '));
await save();
