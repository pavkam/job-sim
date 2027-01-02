// What customs the United States takes on goods, by the country they come from: customs_rate_paid. Duties counted over the
// worth of imports, by the Census Bureau, as USAFacts prints them. RESUME=1 uses the saved download. It is parsed, never executed.
// Customs of other countries are not here: the tables we had may not be passed on (see data/LICENCES.md).
import { mkdirSync } from 'node:fs';
import {customsRows,customsFact,customsMethod} from './lib/us-customs.mjs';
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

const usa=customsRows(readFileSync(path,'utf8'),readTable('data/taxonomy/countries.csv'));
if(usa.size!==195){throw new Error('Unexpected USAFacts coverage: '+usa.size);}
const facts=[];
const checks=[];
for(const [partner,amounts] of [...usa].toSorted()){
  facts.push(customsFact(partner,amounts));
  checks.push({iso3:'USA',indicator:'customs_rate_paid',category:partner, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'review', checked_on: READ, note: 'No other table of American customs by country that we may pass on has been found.' });
}
writeFileSync('data/facts/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts));
writeFileSync('data/checks/trade_customs.csv', toCsv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks));
writeFileSync('data/sources/trade_customs.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'usafacts_customs', title: 'What is the average US tariff rate? By country, from the US Census Bureau', publisher: 'USAFacts', url: FACTS_USA, accessed: READ, licence: 'CC BY-SA 4.0; the numbers are from the US Census Bureau, whose work belongs to everyone' },
]));
writeFileSync('data/methods/trade_customs.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  customsMethod,
]));
console.log(facts.length+' partners with an August 2026 rate');
await save();
