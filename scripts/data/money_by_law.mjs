// Whose money is used, or held on to, in four places that the yearly table of the IMF leaves out because they aren't members.
// Each stands on one sentence of the central bank or office concerned, looked up again in its text word for word.
// Cuba is missing: we found no text of its law that says it. Palestine is missing too: it uses the shekel by the Paris Protocol
// (https://www.nad.ps/en/node/4031), but model/money has no shekel yet that a second place could use.
// Run: node scripts/data/money_by_law.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const METHOD = 'm_money_by_law';
const RAW = 'data/raw/currency_aim/';
mkdirSync(RAW, { recursive: true });
const TEXTS = {
  nyfed_puerto_rico: ['Federal Reserve Bank of New York', 'Our commitment to Puerto Rico', 'https://www.newyorkfed.org/regional/puertorico'],
  sffed_district: ['Federal Reserve Bank of San Francisco', 'Our district', 'https://www.frbsf.org/our-district/'],
  ieom_60_years: ['Bank for International Settlements', 'Speech of the governor of the Banque de France on 60 years of the Institut d’émission d’outre-mer, December 2026', 'https://www.bis.org/speeches/20261217-60-years-ieom.pdf'],
  ieom_rates: ['Institut d’émission d’outre-mer', 'Main rates since 24 December 2026 (in French)', 'https://www.ieom.fr/'],
};
/** The franc of the Pacific has a bank and a rate of its own. Puerto Rico and Guam have the one of the Federal Reserve. */
const OWN_RATE = { source: 'ieom_rates', value: 0.0275, sentence: '2,75 % Taux de la facilité de dépôt', places: ['NCL', 'PYF'] };
const FED_RATE = ['PRI', 'GUM'];
const FED = 'It belongs to the United States and to a district of the Federal Reserve, so the dollar is its money and the rate is that of the Federal Reserve';
const PACIFIC = 'The French institute for the Pacific issues this franc for New Caledonia, French Polynesia and Wallis and Futuna';
/** Place, kind of money (kind, whose, union), text, sentence, note. */
const FOUND = [
  ['PRI', 'dollarised|USD|none', 'nyfed_puerto_rico', 'Puerto Rico is part of the Second District, which we represent in the Federal Reserve System', FED],
  ['GUM', 'dollarised|USD|none', 'sffed_district', 'plus American Samoa, Guam, and the Commonwealth of the Northern Mariana Islands', FED],
  ['NCL', 'peg|EUR|none', 'ieom_60_years', 'Backed by its fixed peg to the euro', PACIFIC],
  ['PYF', 'peg|EUR|none', 'ieom_60_years', 'Backed by its fixed peg to the euro', PACIFIC],
];

const plain = text => text.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\[\[p\d+\]\]/g, ' ').replaceAll('\u200b', '').replace(/\s+/g, ' ');
for (const [iso3, , source, sentence] of [...FOUND, ['NCL', '', OWN_RATE.source, OWN_RATE.sentence]]) {
  const path = RAW + source;
  if (!existsSync(path)) {
    curl(['-o', path, TEXTS[source][2]]);
  }
  const isPdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
  const text = isPdf ? [await pdfText(path)].flat().join(' ') : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  if (!plain(text).includes(sentence)) {
    throw new Error(`${iso3}: not in its text: ${sentence}`);
  }
}
console.log(FOUND.length, 'places, each found in its text');
if (process.env.DRY !== '1') {
  const places = new Set(FOUND.map(([iso3]) => iso3));
  const row = { value: 1, unit: 'share', year: 2026, quality: 'measured', method_id: METHOD };
  const check = { check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'The IMF’s table has no line for it' };
  const kinds = FOUND.map(([iso3, category, source_id, sentence, note]) => ({ ...row, iso3, indicator: 'monetary_regime', category, source_id, locator: `“${sentence}”`, note }));
  const dollar = (await records('facts')).find(one => one.iso3 === 'USA' && one.indicator === 'policy_rate');
  const rates = [
    ...OWN_RATE.places.map(iso3 => ({ ...row, iso3, indicator: 'policy_rate', category: '', value: OWN_RATE.value, source_id: OWN_RATE.source, locator: `“${OWN_RATE.sentence}”`, method_id: '', note: 'What the French institute for the Pacific pays banks on money left overnight, since 24 December 2026' })),
    ...FED_RATE.map(iso3 => ({ ...dollar, iso3, method_id: 'm_policy_rate_currency', note: 'People here pay with the US dollar, so this is the rate of the bank that issues it.' })),
  ];
  const facts = [...kinds, ...rates];
  const range = { check: 'range', note: 'Between -1% and 100% a year. No second source read yet' };
  await keep({
    by: WHO,
    mine: one => places.has(one.iso3) && (one.indicator === 'monetary_regime' || one.indicator === 'policy_rate'),
    facts,
    checks: facts.map(({ iso3, indicator, category }) => ({ ...check, ...(indicator === 'policy_rate' && range), iso3, indicator, category })),
    sources: Object.entries(TEXTS).map(([source_id, [publisher, title, url]]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings, one sentence of an official text' })),
    methods: [
      {
        method_id: METHOD,
        title: 'Whose money a place uses, where the IMF’s table has no line for it',
        explanation: 'The IMF’s yearly table covers its members. For four places outside it we read what the central bank or the office concerned writes, and keep the sentence. Puerto Rico and Guam use the US dollar. The franc of the French Pacific is held to the euro.\n\nWhat to keep in mind\nFor Cuba we found no such text. Palestine uses the shekel, which isn’t entered yet.',
        formula: '1 = the kind of money that the text names',
        inputs: '',
      },
    ],
    formulas: [{ method_id: METHOD, formula_tex: 'r_k = 1', where: 'r_k: the place has money of kind k', numbers_tex: '', values: '' }],
  });
}
