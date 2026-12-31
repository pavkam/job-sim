// What customs the United States takes on goods, by the country they come from: customs_rate_paid. Duties counted over the
// worth of imports, by the Census Bureau, as USAFacts prints them. RESUME=1 uses the saved download. It is parsed, never executed.
// Customs of other countries are not here: the tables we had may not be passed on (see data/LICENCES.md).
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/trade_customs';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const FACTS_USA = 'https://usafacts.org/answers/what-is-the-average-us-tariff-rate-overall/country/united-states/';
mkdirSync(RAW, { recursive: true });
const path = RAW + '/usafacts.html';
if (process.env.RESUME !== '1' || !existsSync(path)) {
  curl(['-s', '-f', '-L', '--compressed', '-m', '120', '-A', UA, '-o', path, FACTS_USA]);
}

const NAMES = { Eswatini: 'SWZ', Brunei: 'BRN', Micronesia: 'FSM', Czechia: 'CZE', 'Cabo Verde': 'CPV', Russia: 'RUS', 'The Bahamas': 'BHS', Burma: 'MMR', 'South Korea': 'KOR', Laos: 'LAO' };
const names = readTable('data/taxonomy/countries.csv');
const byName = new Map(names.map((c) => [c.name, c.iso3]));
const page = readFileSync(path, 'utf8').replaceAll('\\', '');
const usa = new Map([...page.matchAll(/\{"2025":"([\d.e-]+)","Country":"([^"]+)","Recent month":"([\d.e-]+)"\}/g)].map((m) => [NAMES[m[2]] ?? byName.get(m[2]) ?? m[2], { last: Number(m[1]) * 100, now: Number(m[3]) * 100 }]));
if (usa.size < 150 || !page.includes('(August 2026 and 2025)')) {
  throw new Error('USAFacts: the table by country has changed, ' + usa.size + ' countries');
}

const places = new Set(names.map((c) => c.iso3).filter((c) => c !== 'WLD' && c !== 'USA'));
const facts = [];
const checks = [];
for (const [partner, u] of [...usa].filter(([p]) => places.has(p)).toSorted()) {
  if (!(u.now >= 0 && u.now <= 100)) {
    throw new Error('Rate out of range: ' + partner + ' ' + u.now);
  }
  const of = { iso3: 'USA', indicator: 'customs_rate_paid', category: partner };
  facts.push({ ...of, value: Number((u.now / 100).toFixed(5)), unit: 'share', year: '2026', source_id: 'usafacts_customs', locator: 'Table by country, August 2026', quality: 'measured', method_id: 'm_customs_usa', note: 'August 2026. The whole of 2025: ' + u.last.toFixed(1) + '%. These rates change fast.' });
  checks.push({ ...of, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'review', checked_on: READ, note: 'No other table of American customs by country that we may pass on has been found.' });
}
writeFileSync('data/facts/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts));
writeFileSync('data/checks/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks));
writeFileSync('data/sources/trade_customs.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'usafacts_customs', title: 'What is the average US tariff rate? By country, from the US Census Bureau', publisher: 'USAFacts', url: FACTS_USA, accessed: READ, licence: 'CC BY-SA 4.0; the numbers are from the US Census Bureau, whose work belongs to everyone' },
]));
writeFileSync('data/methods/trade_customs.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_customs_usa', title: 'American customs today', explanation: 'The United States raised its customs in 2025 and changed them several times since. Tables of rates are too old for that. So we take the customs that were counted at the border in one month and divide them by what the goods were worth.', formula: 'rate = customs counted in the month / worth of the goods', inputs: '' },
]));
console.log(facts.length + ' rows; in the table but not ours: ' + [...usa.keys()].filter((p) => !places.has(p)).join(', '));
await save();
