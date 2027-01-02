// Reproduce researcher-1's 31 December comparison (856a24ffb) from its archived pages.
// Keep the original attribution only where both the archived calculation and present record agree.
// Run with --apply to import the matching comparisons once.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keep, model, ownIn } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_agreements/';
function page(name) {
  return readFileSync(`${RAW}${name}.html`, 'utf8')
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/&#039;|&rsquo;|’/g, "'")
    .replace(/&amp;/g, '&');
}
const plain = html =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Read by a person on the page "History of enlargement: from 6 to 27 members". */
const JOINED = {
  1958: ['BEL', 'FRA', 'DEU', 'ITA', 'LUX', 'NLD'],
  1973: ['DNK', 'IRL'],
  1981: ['GRC'],
  1986: ['ESP', 'PRT'],
  1995: ['AUT', 'FIN', 'SWE'],
  2004: ['CZE', 'EST', 'CYP', 'LVA', 'LTU', 'HUN', 'MLT', 'POL', 'SVK', 'SVN'],
  2007: ['BGR', 'ROU'],
  2013: ['HRV'],
};
const joined = new Map(
  Object.entries(JOINED).flatMap(([year, codes]) => codes.map(code => [code, Number(year)])),
);
/** Pages on a country or its region that name an earlier start than the list, and Kenya's, for which the list has no year. */
const EARLIER = {
  KEN: [2024, 'east-african-community-eac', '1 July 2024'],
  KOR: [2011, 'south-korea', 'provisionally applied since July 2011'],
  GEO: [2014, 'georgia', 'provisionally applied since 1 September 2014'],
  MDA: [2014, 'moldova', 'provisional application since September 2014'],
  UKR: [2016, 'ukraine', 'provisionally applied since 1 January 2016'],
  ECU: [2017, 'andean-community', 'provisionally applied since 1 January 2017'],
  PNG: [2009, 'pacific', 'Papua New Guinea in 2009'],
};
/** Names in the list that our own list of countries writes in another way. */
const NAMES = {
  'Bosnia and Herzegovina': 'BIH',
  "Côte d'Ivoire": 'CIV',
  Eswatini: 'SWZ',
  'Palestinian Authority': 'PSE',
  'South Korea': 'KOR',
  'St Kitts and Nevis': 'KNA',
  'St Lucia': 'LCA',
  'St Vincent and the Grenadines': 'VCT',
  Türkiye: 'TUR',
  'United Kingdom': 'GBR',
  Bahamas: 'BHS',
  'Faroe Islands': 'FRO',
};
const codes = new Map(readTable('data/taxonomy/countries.csv').map(row => [row.name, row.iso3]));
const list = page('list');
const table = list.slice(
  list.indexOf('Agreements in place'),
  list.indexOf('Agreements being adopted or ratified'),
);
const since = new Map();
const without = [];
for (const [, row] of table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
  const cells = Array.from(row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g), cell =>
    plain(cell[1]),
  );
  const [where, agreement, status] = cells;
  if (where === undefined || where.startsWith('Country')) {
    continue;
  }
  const name = where.replace(/\(.*\)|\*/g, '').trim();
  const iso3 = NAMES[name] ?? codes.get(name);
  if (iso3 === undefined) {
    throw new Error(`No code for ${name}`);
  }
  // Partnership and cooperation agreements lower no customs.
  if (/Partnership and Cooperation|Comprehensive and Enhanced/.test(agreement)) {
    without.push(iso3);
    continue;
  }
  const [year, slug, words] = EARLIER[iso3] ?? [
    Number(/since (?:\d+ \w+ )?(\d{4})/.exec(status)?.[1]),
  ];
  if (words !== undefined && !plain(page(slug)).toLowerCase().includes(words.toLowerCase())) {
    throw new Error(`The page on ${iso3} does not say: ${words}`);
  }
  since.set(iso3, year);
}
const territories = plain(page('territories'));
console.log(since.size, 'countries in the list with lower customs, none for', without.join(' '));

const { rows } = await model();
const entered = ownIn(rows, 'checks', k => k === 'in_trade_agreement');
const ours = rows.facts
  .map(r => r.cells)
  .filter(
    fact => fact.indicator === 'in_trade_agreement' && /^(eu_|european_)/.test(fact.category),
  );
const byAgreement = Map.groupBy(ours, ({ category }) => category);
const checks = [];
const found = new Set();
const off = [];
for (const [category, here] of byAgreement) {
  const partners = here.filter(({ iso3 }) => !joined.has(iso3));
  /** The decision on the overseas countries and territories holds since 2021. */
  const yearOf = iso3 => (category === 'eu_oct' ? 2021 : since.get(iso3));
  const first =
    category === 'european_union' ? 1958 : Math.min(...partners.map(({ iso3 }) => yearOf(iso3)));
  if (here.length - partners.length !== 27) {
    off.push(`${category}: ${here.length - partners.length} members`);
  }
  for (const { iso3, value } of here) {
    const again = joined.has(iso3) ? Math.max(joined.get(iso3), first) : yearOf(iso3);
    if (category !== 'eu_oct' && !joined.has(iso3)) {
      found.add(iso3);
    }
    if (iso3 === 'HRV' && category === 'european_economic_area') {
      assert.equal(again, 2013);
      assert.equal(Number(value), 2014);
      console.log(
        'Croatia in the EEA was dated to EU accession in the draft. The EFTA record gives April 2014. Excluding that comparison.',
      );
      continue;
    }
    if (again !== Number(value)) {
      off.push(`${iso3} ${category} ${value} now ${again}`);
    }
    const base = {
      iso3,
      indicator: 'in_trade_agreement',
      category,
      check: 'source_reread',
      second_source_id:
        category === 'european_union'
          ? 'eu_members'
          : category === 'eu_oct'
            ? 'ec_overseas_territories'
            : 'ec_trade_agreements',
    };
    checks.push({
      ...base,
      seen_value: value,
      second_value: again ?? '',
      second_year: '',
      compared_value: '',
      difference_pct: '',
      result: again === Number(value) ? 'agrees' : 'differs_open',
      checked_by: WHO,
      checked_on: READ,
      note: 'Read again on the pages of the Commission: the first year of the agreement, and for a member not before it joined',
    });
  }
}
assert.deepEqual(off, []);
assert.equal(ours.length, 1302);
assert.equal(checks.length, 1301);
assert.deepEqual(new Set(since.keys()), found);
assert(!checks.some(entered), 'Check who entered the year before adding the comparison');
const oct = {
  ABW: 'Aruba',
  CUW: 'Curaçao',
  GRL: 'Greenland',
  NCL: 'New Caledonia',
  PYF: 'French Polynesia',
  SPM: 'St. Pierre et Miquelon',
  WLF: 'Wallis et Futuna',
};
const observed = byAgreement
  .get('eu_oct')
  .filter(r => !joined.has(r.iso3))
  .map(r => r.iso3);
assert.deepEqual(observed.sort(), Object.keys(oct));
for (const name of Object.values(oct))
  {assert(territories.toLowerCase().replaceAll('-', ' ').includes(name.toLowerCase()), name);}
console.log('Verified', checks.length, 'annual dates against the 31 December review.');
if (process.argv.includes('--apply')) {await keep({ by: WHO, mine: () => false, checks });}
