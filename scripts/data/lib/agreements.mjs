// Trade agreements as code: a name for each that people can read, and model/agreements.ts, which holds what each of them is.
import { readFileSync } from 'node:fs';
import { format, put } from '../../world/write.mjs';
import { readTable } from './tables.mjs';

/** Names of countries as people say them, where the World Trade Organization writes them out. */
const SHORT = [
  [/Korea, Republic of/g, 'Korea'],
  [/United States/g, 'USA'],
  [/United Kingdom/g, 'UK'],
  [/Türkiye/g, 'Turkey'],
  [/Viet Nam/g, 'Vietnam'],
  [/Brunei Darussalam/g, 'Brunei'],
  [/Hong Kong, China/g, 'Hong Kong'],
  [/Macao, China/g, 'Macao'],
  [/Russian Federation/g, 'Russia'],
  [/Kyrgyz Republic/g, 'Kyrgyzstan'],
  [/Moldova, Republic of/g, 'Moldova'],
  [/Lao People's Democratic Republic/g, 'Laos'],
  [/Bolivia, Plurinational State of/g, 'Bolivia'],
  [/Venezuela, Bolivarian Republic of/g, 'Venezuela'],
  [/United Arab Emirates/g, 'Emirates'],
  [/Syrian Arab Republic/g, 'Syria'],
  [/Chinese Taipei/g, 'Taiwan'],
];
/** Where the rule gives a poor name. */
const BY_NAME = {
  'EU Treaty': 'european_union',
  'Andean Community (CAN)': 'andean_community',
  'Australia - New Zealand Closer Economic Relations Trade Agreement (ANZCERTA)': 'australia_new_zealand',
  'Australia - Papua New Guinea (PATCRA)': 'australia_papua_new_guinea',
  'United States-Mexico-Canada Agreement (USMCA/CUSMA/T-MEC)': 'usmca',
  'Dominican Republic - Central America - United States Free Trade Agreement (CAFTA-DR)': 'cafta_dr',
  'Trans-Pacific Strategic Economic Partnership': 'trans_pacific_p4',
  'Treaty on a Free Trade Area between members of the Commonwealth of Independent States (CIS)': 'cis_free_trade',
};

/** A bloc goes by its letters, as in efta_mercosur, and a country by its name, as in brazil_mexico. */
export function agreementName(title) {
  const name = title.replace(/\s+/g, ' ').trim();
  if (BY_NAME[name]) {
    return BY_NAME[name];
  }
  return SHORT.reduce((text, [long, short]) => text.replace(long, short), name)
    .replace(/\([^)]* - [^)]*\)/g, '')
    .split(' - ')
    .map((party) => /\(([A-Za-z]*[A-Z]{2}[A-Za-z ]*)\)/.exec(party)?.[1] ?? party.replace(/\([^)]*\)/g, ''))
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

/** The words of a page, a line for each paragraph or row, cells with | between them. */
export const wordsOf = (html) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/<\/(tr|li|p|h\d|div)>/g, '\n')
    .replace(/<\/t[dh]>/g, ' | ')
    .replace(/<[^>]+>/g, ' ')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('\u00A0', ' ')
    .replaceAll('&#039;', "'")
    .replaceAll('’', "'")
    .replaceAll('&amp;', '&')
    .replace(/[ \t]+/g, ' ');

/** Places as governments write them, where our own list writes them otherwise. */
const ALSO = {
  "Côte d'Ivoire": 'CIV',
  Eswatini: 'SWZ',
  'Palestinian Authority': 'PSE',
  Kosovo: 'XKX',
  'South Korea': 'KOR',
  Türkiye: 'TUR',
  Vietnam: 'VNM',
  Moldova: 'MDA',
  Czechia: 'CZE',
  Netherlands: 'NLD',
  Brunei: 'BRN',
  'St Kitts and Nevis': 'KNA',
  'St Lucia': 'LCA',
  'St Vincent and the Grenadines': 'VCT',
  'Wallis et Futuna Islands': 'WLF',
  'St. Pierre et Miquelon': 'SPM',
  'Faroe Islands': 'FRO',
};
/** The code of each place by its name. */
export const placeCodes = new Map([
  ...readTable('data/taxonomy/countries.csv').map((row) => [row.name, row.iso3]),
  ...Object.entries(ALSO),
]);
export function codeOfPlace(name) {
  const code = placeCodes.get(name);
  if (!code) {
    throw new Error('We know no place ' + name);
  }
  return code;
}

/** The agreements of the United Kingdom that scripts/data/trade_agreements_uk.mjs answers for. */
export const isOfTheUk = (name) => name.startsWith('uk_');

/** The agreements that scripts/data/trade_agreements_usa_nz.mjs answers for, from pages of the governments of the USA and New Zealand. */
const OF_USA_OR_NZ = new Set(
  (
    'usa_australia usa_bahrain usa_chile usa_colombia usa_israel usa_jordan usa_morocco usa_oman usa_panama usa_peru usa_singapore korea_usa usmca cafta_dr ' +
    'australia_new_zealand china_new_zealand hong_kong_new_zealand india_new_zealand new_zealand_malaysia new_zealand_emirates korea_new_zealand ' +
    'new_zealand_singapore thailand_new_zealand trans_pacific_p4 cptpp'
  ).split(' '),
);
export const isOfUsaOrNz = (name) => OF_USA_OR_NZ.has(name);

/** The agreements of the European Union that scripts/data/trade_agreements_eu.mjs answers for: all but the one with MERCOSUR. */
export const isOfTheUnion = (name) => name === 'european_union' || name === 'european_economic_area' || (name.startsWith('eu_') && name !== 'eu_mercosur');

/** The agreements of model/agreements.ts as writeAgreements takes them, for a script that answers for some of them only. */
export function knownAgreements() {
  const text = readFileSync('model/agreements.ts', 'utf8').replace(/\s+/g, ' ');
  const kinds = Object.fromEntries(Object.entries(KINDS).map(([kind, name]) => [name, kind]));
  const list = [...text.matchAll(/(\w+): (customsUnion|freeTrade|partialAgreement)\( ?('(?:[^'\\]|\\.)*'|"[^"]*"), \{ since: '([^']+)',(?: wto: '(\w+)',)? from: (\w+),? \}/g)].map(([, name, kind, title, since, wto, source]) => ({ name, kind: kinds[kind], title: title.slice(1, -1).replaceAll("\\'", "'"), since, wto, source }));
  const all = [...text.matchAll(/ since: '/g)].length;
  if (list.length !== all) {
    throw new Error('Read ' + list.length + ' of ' + all + ' agreements');
  }
  return list;
}

const KINDS = { customs_union: 'customsUnion', free_trade: 'freeTrade', partial: 'partialAgreement' };
const variable = (id) => id.replace(/_(\w)/g, (_, one) => one.toUpperCase());
/** Writes model/agreements.ts. Each has a name, title, kind, the day it began, its source and its number at the World Trade Organization. */
export async function writeAgreements(list) {
  const twice = [...Map.groupBy(list, ({ name }) => name)].filter(([, same]) => same.length > 1);
  if (twice.length > 0) {
    throw new Error('Two agreements with one name: ' + twice.map(([name, same]) => name + ' (' + same.map(({ title }) => title).join(', ') + ')').join('; '));
  }
  const sources = [...new Set(list.map(({ source }) => variable(source)))].sort();
  const lines = list
    .toSorted((a, b) => (a.name < b.name ? -1 : 1))
    .map(({ name, title, kind, since, source, wto }) => name + ': ' + KINDS[kind] + '(' + JSON.stringify(title.replace(/\s+/g, ' ')) + ', { since: ' + JSON.stringify(since) + ', ' + (wto ? 'wto: ' + JSON.stringify(wto) + ', ' : '') + 'from: ' + variable(source) + ' }),');
  put(
    'model/agreements.ts',
    await format(
      '/** Agreements on trade in goods. Who is in one, and since when, stands with each country. Written by scripts/data/trade_agreements.mjs. */\n' +
        "import { customsUnion, freeTrade, partialAgreement, type TradeAgreement } from './kit/agreement';\n" +
        "import type { Agreement } from './kit/names';\n" +
        'import { ' + sources.join(', ') + " } from './sources';\n\n" +
        'export const AGREEMENTS: Readonly<Record<Agreement, TradeAgreement>> = {\n' + lines.join('\n') + '\n};\n',
    ),
  );
}
