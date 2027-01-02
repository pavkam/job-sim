// The European Union's trade agreements from its own lists, which anybody may use with the source named (CC BY 4.0): who is in the union since
// when, and with whom it trades at lower customs. The one with
// MERCOSUR is applied for the time being, until every member state has agreed. Agreements of others stay as they are.
// The Commission's list names the year an agreement came into force in full. Where its page on the country says that lower customs began earlier,
// that year counts. Agreements that lower no customs are left out, as it says of Azerbaijan and Iraq.
// Run: node scripts/data/trade_agreements_eu.mjs (RESUME=1 reuses the downloads in data/raw/trade_agreements_eu, DRY=1 writes nothing)
import assert from 'node:assert/strict';
import { accessions, andean, memberDate, pairYear } from './lib/agreement-years.mjs';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import {
  agreementName,
  codeOfPlace,
  isOfTheUnion,
  knownAgreements,
  placeCodes,
  wordsOf,
  writeAgreements,
} from './lib/agreements.mjs';
import { curl } from './lib/download.mjs';
import { readTable } from './lib/tables.mjs';

// --apply-dates uses archived pages only and updates the four accessions and dated partner records.
const dated = process.argv.includes('--apply-dates');
const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/trade_agreements_eu/';
const IN = 'in_trade_agreement';
const TRADE = 'https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/';
const PAGES = {
  list: TRADE + 'negotiations-and-agreements_en',
  members: 'https://neighbourhood-enlargement.ec.europa.eu/enlargement-policy/6-27-members_en',
  territories:
    'https://international-partnerships.ec.europa.eu/countries/overseas-countries-and-territories_en',
};
mkdirSync(RAW, { recursive: true });
/** The words of a page, a line for each paragraph or row, cells with | between them. */
function page(name, url) {
  const file = RAW + name + '.html';
  if (dated && !existsSync(file)) {throw new Error('Review requires the archived page ' + file);}
  if (!dated && !(process.env.RESUME === '1' && existsSync(file))) {
    curl([
      '-g',
      '-sS',
      '-L',
      '--compressed',
      '--fail',
      '--retry',
      '3',
      '--max-time',
      '120',
      '-o',
      file,
      url,
    ]);
  }
  return wordsOf(readFileSync(file, 'utf8'));
}

// 1. Who is in the union, and since when
const history = page('members', PAGES.members).replace(/\s+/g, ' ');
if (!history.includes('the United Kingdom is no longer part of the European Union')) {
  throw new Error('The page on the history of the union reads differently');
}
const joined = accessions(history, placeCodes);
if (joined.size !== 27) {
  throw new Error(
    'The union has 27 members, its page names ' + joined.size + ': ' + [...joined].join(' '),
  );
}

// 2. When lower customs began, where the page on a country says that it was before the year of the list, or the list has none
const BEGAN = {
  KEN: ['east-african-community-eac', 'entered into force on 1 July 2024', 2024],
  KOR: ['south-korea', 'provisionally applied since July 2011', 2011],
  GEO: ['georgia', 'The DCFTA has been provisionally applied since 1 September 2014', 2014],
  MDA: ['moldova', "Since the Agreement's provisional application since September 2014", 2014],
  UKR: ['ukraine', 'The DCFTA has provisionally applied since 1 January 2016', 2016],
  COL: ['andean-community', 'with Colombia since ' + andean.COL, 2013],
  PER: ['andean-community', 'with Peru since ' + andean.PER, 2013],
  ECU: ['andean-community', 'has been provisionally applied since 1 January 2017', 2017],
  PNG: ['pacific', 'the entry into force of the agreement with Papua New Guinea in 2009', 2009],
};
const HOLDS = {
  AZE: ['azerbaijan', 'The PCA does not include tariff preferences'],
  IRQ: ['iraq', 'is a non-preferential trade agreement'],
  ZAF: ['southern-african-development-community-sadc', 'repealed the trade component of the TDCA'],
  CHE: ['switzerland', 'ree trade agreement'],
  FRO: ['faroe-islands', 'ree trade agreement'],
};
for (const [code, [name, words]] of [...Object.entries(BEGAN), ...Object.entries(HOLDS)]) {
  if (
    !page(name, TRADE + 'countries-and-regions/' + name + '_en')
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .includes(words.toLowerCase())
  ) {
    throw new Error('The page on ' + code + ' no longer says: ' + words);
  }
}

// 3. The list, by agreement
/** One agreement with several countries: what stands in brackets in the list, and the title. */
const TOGETHER = [
  [/CARIFORUM/, 'EU - CARIFORUM States'],
  [/Central America/, 'EU - Central America'],
  [/Pacific/, 'EU - Pacific States'],
  [/ESA/, 'EU - Eastern and Southern Africa States'],
  [/SADC|^South Africa$/, 'EU - SADC'],
  [/Colombia|Ecuador|Peru/, 'EU - Colombia, Ecuador and Peru'],
  [/Mercosur/, 'EU - MERCOSUR (interim agreement)'],
];
const TITLES = {
  "Côte d'Ivoire": "EU - Côte d'Ivoire",
  'South Korea': 'EU - Korea',
  'Palestinian Authority': 'EU - Palestine',
};
/** Partnership agreements that lower no customs. The Commission says so of the first two, and the others are of the same kind. */
const NO_LOWER_CUSTOMS =
  /Partnership and Cooperation Agreement|Comprehensive and Enhanced Partnership Agreement/;
const place = page('list', PAGES.list)
  .split('Agreements in place')[1]
  .split('Agreements being adopted or ratified')[0];
const agreements = new Map();
const leftOut = [];
for (const line of place.split('\n')) {
  const [where, name, ...rest] = line.split(' | ').map(cell => cell.trim());
  const status = rest.find(cell => /in force|applied/i.test(cell));
  if (!status || where.startsWith('Country')) {
    continue;
  }
  const country = where.replace(/\(.*\)|\*/g, '').trim();
  const code = codeOfPlace(country);
  if (NO_LOWER_CUSTOMS.test(name)) {
    leftOut.push(country);
    continue;
  }
  const since = BEGAN[code]?.[2] ?? Number(/since (\d{1,2} \w+ )?(\d{4})/.exec(status)?.[2]);
  if (!(since >= 1958 && since <= 2026)) {
    throw new Error('No year for ' + line);
  }
  const title = /Economic Area/.test(name)
    ? 'European Economic Area'
    : (TOGETHER.find(([pattern]) => pattern.test(where))?.[1] ??
      TITLES[country] ??
      'EU - ' + country);
  const one =
    agreements.get(title) ??
    agreements
      .set(title, {
        title,
        kind: /customs union/i.test(name) ? 'customs_union' : 'free_trade',
        partners: new Map(),
        source: 'ec_trade_agreements',
      })
      .get(title);
  one.partners.set(code, since);
}
const territories = page('territories', PAGES.territories);
if (
  !territories.replace(/\s+/g, ' ').includes('duty-free and quota-free access to the EU market')
) {
  throw new Error('The page on the territories reads differently');
}
const known = new Set(
  readTable('data/taxonomy/countries.csv')
    .filter(row => row.region)
    .map(row => row.iso3),
);
const linked = [...territories.matchAll(/linked to (?:Denmark|Netherlands|France): ([^\n]+)/g)]
  .flatMap(([, names]) =>
    names
      .replace('Sint Eustatius Sint Maarten', 'Sint Eustatius, Sint Maarten')
      .split(',')
      .map(name => name.trim()),
  )
  .filter(name => placeCodes.has(name))
  .map(codeOfPlace)
  .filter(code => known.has(code));
agreements.set('EU - Overseas Countries and Territories (OCT)', {
  title: 'EU - Overseas Countries and Territories (OCT)',
  kind: 'free_trade',
  partners: new Map(linked.map(code => [code, 2021])),
  source: 'ec_overseas_territories',
});
agreements.set('EU Treaty', {
  title: 'EU Treaty',
  kind: 'customs_union',
  partners: new Map(),
  source: 'eu_members',
});

// 4. The rows
const KIND = { customs_union: 'a customs union', free_trade: 'free trade in goods' };
const facts = [];
const extra = [];
const observed = { CZE: 2004, BGR: 2007, ROU: 2007, HRV: 2013 };
const noteAndean =
  ' The first pair applied from March 2013. For each partner use the later of the two dates. Peru joined on 1 March 2013, Colombia on 1 August 2013 and Ecuador on 1 January 2017.';
const list = [];
for (const { title, kind, partners, source } of agreements.values()) {
  const category = agreementName(title);
  const since = partners.size > 0 ? Math.min(...partners.values()) : 1958;
  list.push({ name: category, title, kind, since: String(since), source });
  const early = [...partners.keys()]
    .filter(code => BEGAN[code])
    .map(
      code =>
        TRADE.replace('https://', '') +
        'countries-and-regions/' +
        BEGAN[code][0] +
        '_en, "' +
        BEGAN[code][1] +
        '"',
    );
  const locator = {
    ec_trade_agreements:
      'Table "Agreements in place"' + (early.length > 0 ? '; ' + early.join('; ') : ''),
    ec_overseas_territories:
      '"As of 1 February 2020, they are", and the decision of 5 October 2021 that holds now',
    eu_members: 'The days on which members joined',
  }[source];
  const note = title.replace('EU Treaty', 'European Union') + ': ' + KIND[kind] + '.';
  const waits = /MERCOSUR/.test(title)
    ? ' Applied for the time being, until every member state has agreed. Most customs fall in steps over years, so little has changed yet.'
    : '';
  for (const iso3 of [...partners.keys(), ...joined.keys()]) {
    const member = joined.has(iso3);
    const date = member
      ? memberDate(iso3, category, joined.get(iso3), since)
      : { year: partners.get(iso3) };
    const scope =
      member && source !== 'eu_members' && !date.evidence
        ? ' A member of the union is in it since it joined the union, or since the agreement began.'
        : '';
    const details = category === 'eu_colombia_ecuador_and_peru' ? noteAndean : '';
    const evidence = date.evidence ? ' ' + date.evidence : '';
    const start =
      observed[iso3] && source !== 'eu_members' ? ', EU accession ' + joined.get(iso3) : '';
    const fact = {
      iso3,
      indicator: IN,
      category,
      value: String(date.year),
      unit: 'calendar_year',
      year: '2026',
      source_id: source,
      locator: locator + start + evidence,
      quality: 'measured',
      method_id: '',
      note: note + scope + evidence + waits + details,
    };
    facts.push(fact);
    if (date.evidence) {
      const id = category === 'eu_korea' ? 'eu_korea_protocol_hrv' : 'eea_enlargement';
      extra.push({
        iso3,
        indicator: IN,
        category,
        check: 'source_reread',
        checked_by: 'lead',
        checked_on: '2027-01-02',
        seen_value: date.year,
        second_value: date.year,
        result: 'agrees',
        second_source_id: id,
        note: date.evidence,
      });
    }
  }
}
const mine = row => row.indicator === IN && isOfTheUnion(row.category);
const before = (await records('facts')).filter(mine);
const old = new Map(before.map(row => [row.iso3 + ' ' + row.category, row.value]));
const now = new Map(facts.map(row => [row.iso3 + ' ' + row.category, row.value]));
const partner = key => !joined.has(key.slice(0, 3));
console.log(
  list.length +
    ' agreements, ' +
    facts.length +
    ' rows in place of ' +
    before.length +
    '; left out, no lower customs: ' +
    leftOut.join(', '),
);
console.log(
  'gone:',
  [...old.keys()].filter(key => partner(key) && !now.has(key)).join(', '),
  '| new:',
  [...now.keys()].filter(key => partner(key) && !old.has(key)).join(', '),
);
console.log(
  'other year:',
  [...now]
    .filter(([key, value]) => partner(key) && old.has(key) && old.get(key) !== value)
    .map(([key, value]) => key + ' ' + old.get(key) + ' -> ' + value)
    .join(', '),
);
console.log(
  'places without a region in our list:',
  [...new Set(facts.map(row => row.iso3))].filter(code => !known.has(code)).join(' '),
);
const supplemented = [
  {
    source_id: 'eea_enlargement',
    publisher: 'European Free Trade Association',
    title: 'EEA Legal Texts, enlargements of the European Economic Area',
    url: 'https://www.efta.int/about-efta/legal-documents/eea-legal-texts',
  },
  {
    source_id: 'eu_korea_protocol_hrv',
    publisher: 'Official Journal of the European Union',
    title: 'Additional protocol to the EU–Korea agreement on the accession of Croatia, Article 9',
    url: 'https://eur-lex.europa.eu/eli/prot/2014/257/oj/eng',
  },
].map(r => ({ ...r, accessed: '2027-01-02', licence: 'Effective dates, with attribution' }));
if (dated) {
  const wanted = r =>
    mine(r) && (Object.hasOwn(observed, r.iso3) || r.category === 'eu_colombia_ecuador_and_peru');
  const changed = facts.filter(wanted);
  assert.equal(now.size, old.size);
  assert.deepEqual(new Set(now.keys()), new Set(old.keys()));
  assert.equal(extra.length, 5);
  for (const [code, year] of Object.entries(observed)) {
    const selected = changed.filter(r => r.iso3 === code);
    assert.equal(joined.get(code), year);
    assert.equal(selected.length, 45);
    const whenJoined = selected.filter(r => Number(r.value) === year).length;
    assert.equal(whenJoined, { CZE: 15, BGR: 17, ROU: 17, HRV: 25 }[code]);
    assert(selected.every(r => Number(r.value) >= year));
    const moved = selected.filter(r => old.get(code + ' ' + r.category) !== r.value);
    console.log(
      code,
      'at accession',
      whenJoined,
      'later',
      45 - whenJoined,
      'changed',
      moved.length,
    );
    for (const [partner, date] of Object.entries(andean)) {
      const treaty = ' eu_colombia_ecuador_and_peru';
      const first = pairYear(Number(now.get(code + treaty)), Number(now.get(partner + treaty)));
      assert.equal(first, Math.max(year, Number(date.slice(-4))));
    }
  }
  for (const [key, value] of now)
    {if (!Object.hasOwn(observed, key.slice(0, 3))) {assert.equal(value, old.get(key), key);}}
  if (process.env.DRY !== '1')
    {await keep({ by: 'lead', mine: wanted, facts: changed, checks: extra, sources: supplemented });}
} else if (process.env.DRY !== '1') {
  await writeAgreements([...knownAgreements().filter(({ name }) => !isOfTheUnion(name)), ...list]);
  const source = (source_id, title, url) => ({
    source_id,
    title,
    publisher: 'European Commission',
    url,
    accessed: READ,
    licence: 'CC BY 4.0',
  });
  await keep({
    by: WHO,
    mine,
    facts,
    checks: [
      ...extra,
      ...facts.map(({ iso3, indicator, category }) => ({
        iso3,
        indicator,
        category,
        check: 'range',
        result: 'no_second_source',
        checked_by: WHO,
        checked_on: READ,
        note: 'The year lies between 1958 and today. The European Union speaks for itself here',
      })),
    ],
    sources: [
      ...supplemented,
      source(
        'ec_trade_agreements',
        'Negotiations and agreements: the trade agreements of the European Union that are in place',
        PAGES.list,
      ),
      source('eu_members', 'History of enlargement: from 6 to 27 members', PAGES.members),
      source('ec_overseas_territories', 'Overseas Countries and Territories', PAGES.territories),
    ],
  });
}
