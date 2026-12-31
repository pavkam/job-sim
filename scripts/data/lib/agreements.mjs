// Trade agreements as code: a name for each that people can read, and model/agreements.ts, which holds what each of them is.
import { format, put } from '../../world/write.mjs';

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
