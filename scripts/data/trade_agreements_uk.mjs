// The United Kingdom's trade agreements from its own list and its own law, which anybody may use with the source named (Open Government Licence).
// The list says with whom. It gives no dates. The regulation on lower customs says since when: what stands in it on 31 December 2020 has held since
// 2021, and a note beside each later agreement says when it was put in. They take the place of the rows from the list of the World Trade Organization.
// Run: node scripts/data/trade_agreements_uk.mjs (RESUME=1 reuses the downloads in data/raw/trade_agreements_uk, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { agreementName, codeOfPlace, isOfTheUk, knownAgreements, wordsOf, writeAgreements } from './lib/agreements.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/trade_agreements_uk/';
const IN = 'in_trade_agreement';
const LIST = 'https://www.gov.uk/guidance/uk-trade-agreements-in-effect';
const LAW = 'https://www.legislation.gov.uk/uksi/2020/1457/schedules';
mkdirSync(RAW, { recursive: true });
function get(name, url) {
  const file = RAW + name;
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-g', '-sS', '-L', '--compressed', '--fail', '--retry', '3', '--max-time', '120', '-o', file, url]);
  }
  return readFileSync(file, 'utf8');
}

/** Words of the list, our title, and the name of its tariff in the law. */
const AGREEMENTS = [
  [/^UK-Albania/, 'Albania', 'Albania'],
  [/^UK-Andean/, 'Colombia, Ecuador and Peru', 'Andean Countries'],
  [/^UK-Australia/, 'Australia', 'Australia'],
  [/^UK-Cameroon/, 'Cameroon', 'Cameroon'],
  [/^UK-Canada/, 'Canada', 'Canada'],
  [/^CARIFORUM/, 'CARIFORUM States', 'CARIFORUM'],
  [/^UK-Central America/, 'Central America', 'Central America'],
  [/^UK-Chile/, 'Chile', 'Chile'],
  [/^UK-Côte d'Ivoire/, "Côte d'Ivoire", "Côte d'Ivoire"],
  [/^Eastern and Southern Africa/, 'Eastern and Southern Africa States', 'Eastern and Southern African? States'],
  [/^UK-Egypt/, 'Egypt', 'Egypt'],
  [/^UK-Faroe/, 'Faroe Islands', 'Faroe Islands'],
  [/^UK-Georgia/, 'Georgia', 'Georgia'],
  [/^UK-Ghana/, 'Ghana', 'Ghana'],
  [/^Free Trade Agreement between the UK, Iceland/, 'Iceland, Liechtenstein and Norway', 'Iceland-Norway'],
  [/^UK.India/, 'India', 'India'],
  [/^UK-Israel/, 'Israel', 'Israel'],
  [/^UK-Japan/, 'Japan', 'Japan'],
  [/^UK-Jordan/, 'Jordan', 'Jordan'],
  [/^UK-Kenya/, 'Kenya', 'Kenya'],
  [/^UK-South Korea/, 'Korea, Republic of', '(?:Republic of )?Korea'],
  [/^UK-Kosovo/, 'Kosovo', 'Kosovo'],
  [/^UK-Lebanon/, 'Lebanon', 'Lebanon'],
  [/^UK-Mexico/, 'Mexico', 'Mexico'],
  [/^UK-Moldova/, 'Moldova, Republic of', 'Moldova'],
  [/^UK-Morocco/, 'Morocco', 'Morocco'],
  [/^UK-New Zealand/, 'New Zealand', 'New Zealand'],
  [/^UK-North Macedonia/, 'North Macedonia', 'North Macedonia'],
  [/^UK-Pacific/, 'Pacific States', 'Pacific States'],
  [/^UK-Palestinian/, 'Palestine', 'Palestinian Authority'],
  [/^SACUM/, 'SACU and Mozambique', 'Southern African Customs Union and Mozambique'],
  [/^UK-Serbia/, 'Serbia', 'Serbia'],
  [/^UK-Singapore/, 'Singapore', 'Singapore'],
  [/^UK-Switzerland/, 'Switzerland - Liechtenstein', 'Switzerland(?: and Liechtenstein)?'],
  [/^UK-Tunisia/, 'Tunisia', 'Tunisia'],
  [/^UK-Turkey/, 'Türkiye', 'Turkey'],
  [/^UK-Ukraine/, 'Ukraine', 'Ukraine'],
  [/^UK-Vietnam/, 'Viet Nam', 'Viet Nam'],
];
/** Who came later than its agreement, in the words of the law. */
const LATER = { MDG: [2024, 'signed by the Republic of Madagascar on 4th November 2021', /substituted \(1\.8\.2024\)/] };
/** Its goods come in under the agreement with Switzerland. No page says since when they do under this one. */
const NO_DATE = (iso3, title) => iso3 === 'LIE' && title.includes('Norway');

// 1. Since when, from the law
const now = wordsOf(get('law_now.html', LAW));
const first = wordsOf(get('law_2020-12-31.html', LAW + '/2020-12-31'));
const notes = new Map([...now.matchAll(/(F\d+)\s+((?:Words|Sch)[^\n]+)/g)].map(([, name, words]) => [name, words]));
function begins(tariff) {
  const named = new RegExp('The ' + tariff + ' Preferential Tariff');
  if (named.test(first)) {
    return 2021;
  }
  const line = now.split('\n').find((one) => named.test(one));
  const years = [...(line ?? '').matchAll(/\[ (F\d+)/g)].map(([, name]) => Number(/inserted.*?\(\d+\.\d+\.(\d{4})\)/.exec(notes.get(name) ?? '')?.[1])).filter((year) => year >= 2021);
  if (years.length === 0) {
    throw new Error('The law gives no date for ' + tariff);
  }
  return Math.min(...years);
}
for (const [iso3, [, words, date]] of Object.entries(LATER)) {
  const line = now.split('\n').find((one) => one.includes(words));
  if (first.includes(words) || ![...(line ?? '').matchAll(/\[ (F\d+)/g)].some(([, name]) => date.test(notes.get(name) ?? ''))) {
    throw new Error('The law reads differently on ' + iso3);
  }
}

// 2. With whom, from the list
const body = wordsOf(JSON.parse(get('list.json', LIST.replace('/guidance', '/api/content/guidance'))).details.body);
const facts = [];
const seen = new Map();
for (const line of body.split('\n')) {
  const [country, agreement, how] = line.split(' | ').map((cell) => cell.trim().replaceAll(/\s+/g, ' '));
  if (!how || agreement === 'Agreement' || agreement.startsWith('Comprehensive and Progressive')) {
    continue;
  }
  const found = AGREEMENTS.find(([pattern]) => pattern.test(agreement.replaceAll(/\s*-\s*/g, '-')));
  if (!found) {
    throw new Error('We know no agreement ' + agreement);
  }
  const title = 'United Kingdom - ' + found[1];
  if (!seen.has(title)) {
    seen.set(title, new Map([['GBR', begins(found[2])]]));
  }
  const iso3 = codeOfPlace(country);
  if (!NO_DATE(iso3, title)) {
    seen.get(title).set(iso3, LATER[iso3]?.[0] ?? seen.get(title).get('GBR'));
  }
}
if (seen.size !== AGREEMENTS.length) {
  throw new Error('Not in the list any more: ' + AGREEMENTS.filter(([, title]) => !seen.has('United Kingdom - ' + title)).map(([, title]) => title));
}

// 3. The rows
const list = [];
for (const [title, partners] of seen) {
  const category = agreementName(title);
  const since = partners.get('GBR');
  list.push({ name: category, title, kind: 'free_trade', since: String(since), source: 'uk_preferential_tariffs' });
  for (const [iso3, value] of partners) {
    facts.push({ iso3, indicator: IN, category, value: String(value), unit: 'calendar_year', year: '2026', source_id: 'uk_preferential_tariffs', locator: 'Schedule 1, in the text of 31 December 2020 and in the text of today with its notes', quality: 'measured', method_id: '', note: title + ': free trade in goods.' + (value === 2021 ? ' Lower customs that began on 1 January 2021 are in the law since the evening before.' : '') });
  }
}
const mine = (row) => row.indicator === IN && isOfTheUk(row.category);
const before = (await records('facts')).filter(mine);
const old = new Map(before.map((row) => [row.iso3 + ' ' + row.category, row.value]));
const next = new Map(facts.map((row) => [row.iso3 + ' ' + row.category, row.value]));
console.log(list.length + ' agreements, ' + facts.length + ' rows in place of ' + before.length);
console.log('gone:', [...old.keys()].filter((key) => !next.has(key)).join(', '), '| new:', [...next.keys()].filter((key) => !old.has(key)).join(', '));
console.log('other year:', [...next].filter(([key, value]) => old.has(key) && old.get(key) !== value).map(([key, value]) => key + ' ' + old.get(key) + ' -> ' + value).join(', '));
if (process.env.DRY !== '1') {
  await writeAgreements([...knownAgreements().filter(({ name }) => !isOfTheUk(name)), ...list]);
  const source = (source_id, title, url) => ({ source_id, title, publisher: 'Government of the United Kingdom', url, accessed: READ, licence: 'Open Government Licence v3.0' });
  await keep({
    by: WHO,
    mine,
    facts,
    checks: facts.map(({ iso3, indicator, category }) => ({ iso3, indicator, category, check: 'second_source', second_source_id: 'uk_trade_agreements', result: 'agrees', checked_by: WHO, checked_on: READ, note: 'The list of agreements in effect names the same partner. It gives no year' })),
    sources: [source('uk_preferential_tariffs', 'The Customs Tariff (Preferential Trade Arrangements) (EU Exit) Regulations 2020, No. 1457, schedules', LAW), source('uk_trade_agreements', 'UK trade agreements in effect', LIST)],
  });
}
