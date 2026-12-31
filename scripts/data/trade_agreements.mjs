// Which countries share a trade agreement on goods, of which kind and since when: in_trade_agreement, one row for each
// agreement and member, and the agreements themselves in model/agreements.ts.
// From the World Trade Organization's list of regional agreements. Blocs are written out as their members, so between two
// countries the deepest agreement counts: a customs union before free trade before a partial agreement.
// The agreements of the European Union and the United Kingdom come from their own open lists, by trade_agreements_eu.mjs and
// trade_agreements_uk.mjs, those of the USA and New Zealand mostly from their pages, by trade_agreements_usa_nz.mjs. They are left alone here. The World Trade
// Organization reserves all rights to its list, so nothing new is taken from it: don't run this without its leave.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { agreementName, isOfTheUk, isOfTheUnion, isOfUsaOrNz, knownAgreements, writeAgreements } from './lib/agreements.mjs';
import { toCsv } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/trade_agreements';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const LIST = 'https://rtais.wto.org/UI/ExportAllRTAList.aspx';
const EC = 'https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/mercosur/eu-mercosur-agreement/factsheet-provisional-application-eu-mercosur-agreement-how-export-agricultural-goods_en';
const PAGES = {
  wto_preference_use: ['wto_blog.html', 'https://www.wto.org/english/blogs_e/data_blog_e/blog_dta_21jan25_e.htm', '17 per cent benefited from PTAs', '5 per cent of MFN dutiable trade was potentially eligible for preferential tariffs but did not utilize them'],
  uk_preference_use: ['uk_pur.html', 'https://www.gov.uk/government/statistics/preference-utilisation-of-uk-trade-in-goods-2024/preference-utilisation-of-uk-goods-in-2024', '87.8% of goods imported into the UK made use of preferences where one was available'],
};
mkdirSync(RAW, { recursive: true });
const file = RAW + '/rta_all.xlsx';
if (process.env.RESUME !== '1' || !existsSync(file)) {
  curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', file, LIST]);
}
const [head, ...body] = readXlsx(file, 'xl/worksheets/sheet1.xml');
const col = new Map(head.map((h, i) => [String(h), i]));
const get = (r, name) => {
  if (!col.has(name)) {
    throw new Error('The list has no column ' + name);
  }
  return String(r[col.get(name)] ?? '').trim();
};
// Names of the World Trade Organization that differ from ours. '' is left out: a dependent area that the app doesn't show
const ALIAS = {
  'Eswatini': 'SWZ', 'Cabo Verde': 'CPV', 'Congo': 'COG', 'Sao Tomé and Principe': 'STP', 'Bolivia, Plurinational State of': 'BOL', 'Venezuela, Bolivarian Republic of': 'VEN',
  'Korea, Republic of': 'KOR', "Korea, Democratic People's Republic of": 'PRK', "Lao People's Democratic Republic": 'LAO', 'Moldova, Republic of': 'MDA', 'Hong Kong, China': 'HKG',
  'Macao, China': 'MAC', 'Viet Nam': 'VNM', 'Kosovo (under UNSC res. 1244)': 'XKX', 'Kyrgyz Republic': 'KGZ', 'United States of America': 'USA', 'Slovak Republic': 'SVK', 'Türkiye': 'TUR',
  'Lebanese Republic': 'LBN', 'Faroe Islands': 'FRO', 'Syrian Arab Republic': 'SYR', 'Chinese Taipei': 'TWN', 'Bahrain, Kingdom of': 'BHR', 'Kuwait, the State of': 'KWT',
  'Saudi Arabia, Kingdom of': 'SAU', 'Micronesia, Federated States of': 'FSM', 'Virgin Islands, British': '', 'Falkland Islands (Islas Malvinas)': '',
  'South Georgia and the South Sandwich Islands': '', 'French Southern Territories': '', 'Netherlands Antilles': '', 'Netherlands, Kingdom of, with respect to Aruba': 'ABW', 'Pitcairn': '',
  'British Overseas Territory of Saint Helena, Ascension and Tristan da Cunha': '',
};
const countries = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.name, c.iso3]));
const BLOCS = {
  'European Union': '120', 'Southern Common Market (MERCOSUR)': '130', 'European Free Trade Association (EFTA)': '', 'Pacific Alliance': '', 'ASEAN Free Trade Area (AFTA)': '',
  'Eurasian Economic Union (EAEU)': '', 'Gulf Cooperation Council (GCC)': '17', 'Southern African Customs Union (SACU)': '',
};
const dateOf = (serial) => (/^\d+$/.test(serial) ? new Date(Date.UTC(1899, 11, 30) + Number(serial) * 864e5).toISOString().slice(0, 10) : '');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (s) => {
  const m = s.trim().match(/^(\d\d)-(\w{3})-(\d{4})$/);
  return m ? m[3] + '-' + String(MONTHS.indexOf(m[2]) + 1).padStart(2, '0') + '-' + m[1] : '';
};
const all = body.map((r) => ({
  id: get(r, 'RTA ID'), name: get(r, 'RTA Name').replace(/\s+/g, ' '), type: get(r, 'Type'), goods: get(r, 'Coverage').includes('Goods'), live: /^In force/i.test(get(r, 'Status')),
  start: dateOf(get(r, 'Date of Entry into Force (G)')), joins: get(r, 'Accession?') !== 'No',
  now: get(r, 'Current signatories').split(';').map((x) => x.trim()).filter(Boolean), first: get(r, 'Original signatories').split(';').map((x) => x.trim()).filter(Boolean),
  // "Norway(01-Nov-2026 - )", "United Kingdom( - 31-Dec-2020)"; the year 9999 stands for a member where it is not in force yet
  dates: new Map([...get(r, 'Specific Entry/Exit dates').matchAll(/([^;]+?)\(\s*(\d\d-\w{3}-\d{4})?\s*-\s*(\d\d-\w{3}-\d{4})?\s*\)(?=;|$)/g)].map((m) => [m[1].trim(), { from: day(m[2] ?? ''), to: day(m[3] ?? '') }])),
}));
const live = all.filter((a) => a.live && a.goods);
const blocOf = new Map(Object.keys(BLOCS).map((name) => {
  const found = name === 'European Union' ? live.find((a) => a.name === 'EU Treaty') : live.find((a) => a.name === name);
  if (!found) {
    throw new Error('No agreement of the bloc ' + name);
  }
  return [name, found];
}));
const unknown = new Set();
const isoOf = (name) => {
  const iso3 = ALIAS[name] ?? countries.get(name);
  if (iso3 === undefined) {
    unknown.add(name);
  }
  return iso3;
};
// The members for whom an agreement is in force today, each with the day it began
const membersOf = (a) => {
  const out = new Map();
  for (const name of a.now) {
    const own = a.dates.get(name);
    // Nobody is in an agreement before it exists. Guinea-Bissau joined its union in 1997, the customs union began in 2000.
    const since = own?.from > a.start ? own.from : a.start;
    if (since > READ || (own?.to && own.to < READ)) {
      continue;
    }
    if (blocOf.has(name)) {
      for (const [iso3, joined] of blocMembers(name)) {
        const special = [...a.dates].find(([n]) => isoOf(n) === iso3)?.[1];
        const from = special?.from || (joined > since ? joined : since);
        if (from <= READ && !(special?.to && special.to < READ)) {
          out.set(iso3, from);
        }
      }
    } else if (isoOf(name)) {
      out.set(isoOf(name), since);
    }
  }
  return out;
};
const cache = new Map();
const blocMembers = (name) => {
  if (!cache.has(name)) {
    cache.set(name, withJoined(blocOf.get(name)));
  }
  return cache.get(name);
};
// Later members of an agreement stand in records of their own ("EC (25) Enlargement", "CPTPP - Accession of the United Kingdom")
const PARENT = [
  [/^E[CU] \(\d+\) Enlargement/, 'EU Treaty'], [/^CACM - /, 'Central American Common Market (CACM)'], [/^COMESA - /, 'Common Market for Eastern and Southern Africa (COMESA)'],
  [/^CPTPP - /, 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP)'], [/^EAC - /, 'East African Community (EAC)'], [/^EAEU - /, 'Eurasian Economic Union (EAEU)'],
  [/^EFTA - Accession/, 'European Free Trade Association (EFTA)'], [/^LAIA - /, 'Latin American Integration Association (LAIA)'], [/^SADC - /, 'Southern African Development Community (SADC)'],
  [/^SAFTA - /, 'South Asian Free Trade Agreement (SAFTA)'], [/^APTA - /, 'Asia Pacific Trade Agreement (APTA)'], [/^EU - Colombia and Peru - /, 'EU - Colombia, Ecuador and Peru'],
  [/^EU - Eastern and Southern Africa States - /, 'EU - Eastern and Southern Africa States'], [/^EU - Pacific States - /, 'EU - Pacific States'], [/^United Kingdom - Pacific States - /, 'United Kingdom - Pacific States'],
];
// Three countries left the Economic Community of West African States, but its trade rules still hold for them
const LEFT = new Set(['BFA', 'MLI', 'NER']);
const ECOWAS = 'https://www.ecowas.int/wp-content/uploads/2025/01/FINAL_Press-Statement-_-ECOWAS-_-Withdrawal-BURKINA_MALI_NIGER.pdf';
{
  const path = RAW + '/ecowas.pdf';
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '120', '-A', UA, '-o', path, ECOWAS]);
  }
  if (!pdfText(path).replace(/\s+/g, ' ').includes('continue to treat goods and services coming from the three countries in accordance with the ECOWAS Trade Liberalization Scheme')) {
    throw new Error('The statement of ECOWAS reads differently');
  }
}
const joinedLater = new Map();
const orphans = [];
for (const a of live.filter((x) => x.joins)) {
  const parent = PARENT.find(([re]) => re.test(a.name))?.[1];
  const to = parent && live.find((x) => x.name === parent);
  if (to) {
    joinedLater.set(to.id, [...(joinedLater.get(to.id) ?? []), a]);
  } else {
    orphans.push(a.name);
  }
}
const withJoined = (a) => {
  const out = membersOf(a);
  const first = new Set(a.first.map((n) => ALIAS[n] ?? countries.get(n)));
  const later = (joinedLater.get(a.id) ?? []).toSorted((x, y) => (x.start < y.start ? -1 : 1));
  for (const step of later) {
    for (const [iso3] of membersOf(step)) {
      const written = [...a.dates].some(([n, d]) => d.from && isoOf(n) === iso3);
      if (!first.has(iso3) && !written && !joinedAt.has(a.id + iso3)) {
        joinedAt.add(a.id + iso3);
        out.set(iso3, step.start);
      }
    }
  }
  return out;
};
const joinedAt = new Set();
const KIND = (type) => (type.startsWith('CU') ? 'customs_union' : type.startsWith('FTA') ? 'free_trade' : type.startsWith('PSA') ? 'partial' : '');
const KIND_WORDS = { customs_union: 'a customs union', free_trade: 'free trade in goods', partial: 'lower customs on some goods' };
const list = [];
const facts = [];
const sheet = 'Export of all agreements, sheet 1';
const add = (a, members, source_id, locator, note) => {
  list.push({ name: a.key, title: a.name, kind: a.kind, since: a.start, source: source_id, wto: a.wto });
  for (const [iso3, since] of [...members].toSorted()) {
    facts.push({ iso3, indicator: 'in_trade_agreement', category: a.key, value: since.slice(0, 4), unit: 'calendar_year', year: '2026', source_id, locator, quality: 'measured', method_id: '', note });
  }
};
for (const a of live.filter((x) => !x.joins)) {
  joinedAt.clear();
  const kind = KIND(a.type);
  if (!kind) {
    throw new Error('Unknown kind ' + a.type + ' of ' + a.name);
  }
  const members = withJoined(a);
  if (members.size > 1) {
    add({ key: agreementName(a.name), wto: a.id, name: a.name, kind, start: a.start }, members, 'wto_rta', sheet + ', RTA ID ' + a.id + ', columns Current signatories, Type and Entry into Force', a.name + ': ' + KIND_WORDS[kind] + '.');
    if (a.name.includes('(ECOWAS)')) {
      for (const f of facts.filter((x) => x.category === agreementName(a.name) && LEFT.has(x.iso3))) {
        f.source_id = 'ecowas_withdrawal';
        f.note += ' Left the community on 29 January 2025. The community told its members to go on treating goods from here by its trade scheme until something else is agreed, so the agreement still counts. The list of the World Trade Organization also still has it.';
      }
    }
  }
}
// The list lacks the interim agreement of the European Union with MERCOSUR, applied since 1 May 2026
if (live.some((a) => a.name.startsWith('EU - MERCOSUR'))) {
  throw new Error('The list now has the agreement of the European Union with MERCOSUR: drop the one added by hand');
}
{
  const page = RAW + '/ec_mercosur.html';
  if (process.env.RESUME !== '1' || !existsSync(page)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '120', '-A', UA, '-o', page, EC]);
  }
  const words = 'From 1 May 2026, the EU-Mercosur interim trade agreement provisionally applies';
  if (!readFileSync(page, 'utf8').replace(/<[^>]+>/g, ' ').replaceAll('&nbsp;', ' ').replace(/\s+/g, ' ').replaceAll(' ,', ',').includes(words)) {
    throw new Error('The European Commission no longer says: ' + words);
  }
  const both = [...blocMembers('European Union').keys(), ...blocMembers('Southern Common Market (MERCOSUR)').keys()];
  add({ key: 'eu_mercosur', name: 'EU - MERCOSUR (interim agreement)', kind: 'free_trade', start: '2026-05-01' }, new Map(both.map((c) => [c, '2026-05-01'])), 'ec_mercosur_interim', '"' + words + '"',
    'EU - MERCOSUR: free trade in goods. Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet. Not yet in the list of the World Trade Organization.');
}
if (unknown.size > 0) {
  throw new Error('Names without a country: ' + [...unknown].join(' | '));
}
if (process.argv.includes('--show')) {
  const pick = ['BRA', 'USA', 'DEU', 'IND', 'SAU', 'ECU'];
  const by = new Map();
  for (const f of facts) {
    by.set(f.category, [...(by.get(f.category) ?? []), f]);
  }
  console.log(list.length + ' agreements, ' + facts.length + ' rows, ' + new Set(facts.map((f) => f.iso3)).size + ' countries; joined but no parent: ' + orphans.join(' | '));
  for (const [i, a] of pick.entries()) {
    for (const b of pick.slice(i + 1)) {
      const both = list.filter((l) => by.get(l.name)?.some((f) => f.iso3 === a) && by.get(l.name).some((f) => f.iso3 === b));
      console.log(a, b, both.map((l) => l.title + ' [' + l.kind + ' ' + l.since.slice(0, 4) + ']').join('; ') || '-');
    }
  }
  for (const n of ['EU Treaty', 'Southern Common Market (MERCOSUR)', 'Gulf Cooperation Council (GCC)', 'Eurasian Economic Union (EAEU)', 'East African Community (EAC)', 'Common Market for Eastern and Southern Africa (COMESA)', 'EFTA - MERCOSUR', 'Andean Community (CAN)', 'EU - CARIFORUM States']) {
    const l = list.find((x) => x.title === n);
    console.log(n + ': ' + (l ? by.get(l.name).map((f) => f.iso3 + ' ' + f.value).join(' ') : 'none'));
  }
}
const HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CHECK = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
/** Agreements that come from an open source. */
const isOpen = (name) => isOfTheUnion(name) || isOfTheUk(name) || isOfUsaOrNz(name);
const byMember = facts.filter((f) => !isOpen(f.category)).toSorted((a, b) => (a.iso3 + a.category < b.iso3 + b.category ? -1 : 1));
await writeAgreements([...list.filter(({ name }) => !isOpen(name)), ...knownAgreements().filter(({ name }) => isOpen(name))]);
writeFileSync('data/facts/trade_agreements.csv', toCsv(HEAD, byMember));
writeFileSync('data/checks/trade_agreements.csv', toCsv(CHECK, byMember.map((f) => ({ iso3: f.iso3, indicator: f.indicator, category: f.category, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-3', checked_on: READ, note: 'The year lies between 1948 and today, and the member is one of our countries. Only the World Trade Organization keeps such a list.' }))));
writeFileSync('data/sources/trade_agreements.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'wto_rta', title: 'Regional Trade Agreements Database, export of all agreements', publisher: 'World Trade Organization', url: LIST, accessed: READ, licence: 'quoted for facts: names, members, kinds and dates; the WTO allows no commercial use of its data without asking' },
  { source_id: 'ecowas_withdrawal', title: 'Press statement on the withdrawal of Burkina Faso, Mali and Niger, 29 January 2025', publisher: 'ECOWAS Commission', url: ECOWAS, accessed: READ, licence: 'quoted for a single rule' },
  { source_id: 'wto_preference_use', title: 'Over 80 per cent of global merchandise trade is on most-favoured-nation basis', publisher: 'World Trade Organization', url: PAGES.wto_preference_use[1], accessed: READ, licence: 'quoted for two figures' },
  { source_id: 'uk_preference_use', title: 'Preference utilisation of UK trade in goods, 2024', publisher: 'UK Department for Business and Trade', url: PAGES.uk_preference_use[1], accessed: READ, licence: 'quoted for a single figure; Open Government Licence' },
  { source_id: 'ec_mercosur_interim', title: 'Provisional application of the EU-Mercosur agreement', publisher: 'European Commission', url: EC, accessed: READ, licence: 'quoted for a single date; free to reuse with the source named' },
]));
// How much of the trade that could use a lower rate does use it. No country but a few publishes it, so there is one number for the world
const quotes = [];
for (const [name, url, ...words] of Object.values(PAGES)) {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '120', '-A', UA, '-o', path, url]);
  }
  const text = readFileSync(path, 'utf8').replace(/<[^>]+>/g, ' ').replaceAll('&nbsp;', ' ').replace(/\s+/g, ' ').replaceAll('( ', '(');
  for (const w of words) {
    if (!text.includes(w)) {
      throw new Error(name + ' does not say: ' + w);
    }
    quotes.push('"' + w + '"');
  }
}
writeFileSync('data/effects/trade_agreements.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], [
  { effect_id: 'agreement_use', cause: 'trade_agreement', outcome: 'imports_at_lower_customs', form: 'share', default: 0.77, low: 0.75, high: 0.88, unit: 'share of the goods that could come in at the lower customs of an agreement and do', lag_months: 0, applies_to: 'WLD', source_ids: 'wto_preference_use|uk_preference_use',
    locator: 'World Trade Organization, imports of 2022: ' + quotes[0] + ', ' + quotes[1] + '. United Kingdom, 2024: ' + quotes[2], confidence: 'medium',
    note: 'One number for the whole world, not the country\'s own: 17 of 22 percent of world imports. The low is what the rounding of the two shares allows, the high is the United Kingdom, one of the few that count it. The rest pays the full customs, because papers that prove where a thing was made cost money. In the American rates of the facts this is already inside, as they are customs that were really counted. The rates of the World Bank assume that everybody uses the agreement.' },
]));
console.log(list.length + ' agreements, ' + facts.length + ' rows, ' + new Set(facts.map((f) => f.iso3)).size + ' countries');
for (const f of facts) {
  if (!(Number(f.value) >= 1948 && Number(f.value) <= 2026)) {
    throw new Error('Year out of range: ' + JSON.stringify(f));
  }
}
await save();
