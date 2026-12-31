// Which currencies a money is held to where it is a mix, and with what weights. Only Morocco and Botswana publish them.
// Each stands on one sentence of the central bank, looked up again in its text word for word.
// Fiji's bank names its five currencies without weights, and Kuwait's keeps them secret. Vietnam's we haven't found.
// Run: node scripts/data/currency_mixes.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const METHOD = 'm_currency_mix';
const RAW = 'data/raw/currency_aim/';
mkdirSync(RAW, { recursive: true });
const TEXTS = {
  bkam_regime: ['Bank Al-Maghrib', 'Cadre stratégique: présentation (in French)', 'https://www.bkam.ma/fr/Politique-monetaire/Cadre-strategique/Presentation'],
  bob_review_2026_08: ['Bank of Botswana', 'Press release on monetary policy, August 2026', 'https://www.bankofbotswana.bw/sites/default/files/press-release-files/Press%20Release%20-%20Monetary%20Policy%20Committee%20Decision%20August%202026_1.pdf'],
};
const FOUND = [
  { iso3: 'MAR', year: 2026, source: 'bkam_regime', weights: { EUR: 0.6, USD: 0.4 }, sentence: 'composé de l’euro (EUR) et du dollar américain (USD) à hauteur respectivement de 60% et 40%', note: 'The dirham may move by 5% to either side of this mix' },
  { iso3: 'BWA', year: 2026, source: 'bob_review_2026_08', weights: { ZAR: 0.5, XDR: 0.5 }, sentence: 'the currency basket weights (50:50 South African rand and IMF Special Drawing Rights)', note: 'The special drawing rights of the IMF are a mix themselves. The pula loses 2.76% a year against this mix, by plan' },
];
const plain = text => text.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&rsquo;|&#8217;|'/g, '’').replace(/\[\[p\d+\]\]/g, ' ').replaceAll('\u200b', '').replace(/\s+/g, ' ');
for (const { iso3, source, sentence } of FOUND) {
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
console.log(FOUND.length, 'mixes, each found in its text');
if (process.env.DRY !== '1') {
  const facts = FOUND.flatMap(({ iso3, year, source, weights, sentence, note }) =>
    Object.entries(weights).map(([category, value]) => ({ iso3, indicator: 'basket_weight', category, value, unit: 'share', year, source_id: source, locator: `“${sentence}”`, quality: 'measured', method_id: METHOD, note })),
  );
  await keep({
    by: WHO,
    mine: row => row.indicator === 'basket_weight',
    facts,
    checks: facts.map(({ iso3, indicator, category }) => ({ iso3, indicator, category, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', checked_by: WHO, checked_on: READ, note: 'The weights add up to the whole. No second source read yet' })),
    sources: Object.entries(TEXTS).map(([source_id, [publisher, title, url]]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings, one sentence of an official text' })),
    methods: [
      {
        method_id: METHOD,
        title: 'Which currencies a mix is made of',
        explanation: 'Some central banks hold their money to a mix of currencies and not to a single one. We read what the bank itself writes about the mix and take over its weights.\n\nWhat to keep in mind\nWe know the weights only of Morocco and Botswana. Other banks name the currencies without weights, or keep them secret.',
        formula: 'weight = part of the currency in the mix, as the bank states it',
        inputs: '',
      },
    ],
    formulas: [{ method_id: METHOD, formula_tex: String.raw`\sum_k w_k = 1`, where: 'w_k: part of currency k in the mix', numbers_tex: '', values: '' }],
  });
}
