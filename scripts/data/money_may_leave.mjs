// May people and companies take money out of the country? For the countries whose bank holds its money close to another
// and has no goal for prices: only where money leaves freely is the bank's rate the one of the bank that it follows.
//   permit    the central bank or another office has to say yes
//   limit     freely up to a sum a year or a day, above it somebody has to say yes
//   rationed  no law forbids it, but there are too few dollars, so people and companies wait for them
//   free      no law, no sum and no lack of dollars that the text names
// Each answer is one sentence, looked up again in the text word for word. Which of the four it is, is our reading.
// Without a sentence there is no answer: Afghanistan, Solomon Islands and Sudan have none.
// Run: node scripts/data/money_may_leave.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const ID = 'money_may_leave';
const METHOD = 'm_money_may_leave';
const RAW = 'data/raw/money_may_leave/';
mkdirSync(RAW, { recursive: true });

/** The reports of the US State Department on the climate for investment, 2025: how each country is called in their address. */
const REPORTS = {
  AGO: ['angola', 'Angola'], AZE: ['azerbaijan', 'Azerbaijan'], BDI: ['burundi', 'Burundi'], BGD: ['bangladesh', 'Bangladesh'], BOL: ['bolivia', 'Bolivia'],
  CHN: ['china', 'China'], DZA: ['algeria', 'Algeria'], GIN: ['guinea', 'Guinea'], GMB: ['the-gambia', 'The Gambia'], HTI: ['haiti', 'Haiti'],
  KGZ: ['kyrgyz-republic', 'Kyrgyz Republic'], LAO: ['laos', 'Laos'], MMR: ['burma', 'Burma'], MOZ: ['mozambique', 'Mozambique'], MRT: ['mauritania', 'Mauritania'],
  MWI: ['malawi', 'Malawi'], PNG: ['papua-new-guinea', 'Papua New Guinea'], RWA: ['rwanda', 'Rwanda'], SLE: ['sierra-leone', 'Sierra Leone'],
  TJK: ['tajikistan', 'Tajikistan'], TUN: ['tunisia', 'Tunisia'], WSM: ['samoa', 'Samoa'],
};
const report = iso3 => `us_state_climate_${iso3.toLowerCase()}`;
const TEXTS = {
  safe_individuals_2007: ['State Administration of Foreign Exchange (China)', 'Press conference on the rules for the foreign money of individuals, 5 January 2007', 'https://www.safe.gov.cn/en/2007/0105/819.html'],
  algeria_rule_2014_04: ['Banque d’Algérie', 'Règlement 2014-04: transfers of capital for investing abroad (in French)', 'https://www.bank-of-algeria.dz/stoodroa/2021/03/reglement201404.pdf'],
  angola_notice_2026_04: ['Lex.ao', 'Aviso 4/26 of the Banco Nacional de Angola (in Portuguese)', 'https://lex.ao/docs/banco-nacional-de-angola/2026/aviso-n-o-4-26-de-25-de-maio/'],
  mozambique_notice_2024_04: ['Banco de Moçambique', 'Aviso 4/GBM/2024: which transfers of capital are free (in Portuguese)', 'https://www.bancomoc.mz/media/4hpn3emd/aviso-n-%C2%BA-4-gbm-2024-liberaliza%C3%A7%C3%A3o-de-opera%C3%A7%C3%B5es-de-capitais-e-outras-e-aviso-n-%C2%BA-5-gbm-2024-repatriamento-e-convers%C3%A3o-de-receitas-de-exporta%C3%A7%C3%A3o.pdf'],
  ...Object.fromEntries(Object.entries(REPORTS).map(([iso3, [slug, name]]) => [report(iso3), ['US Department of State', `Investment climate statement 2025: ${name}`, `https://www.state.gov/reports/2025-investment-climate-statements/${slug}/`]])),
};
/** Country, answer, year of the text, text, sentence, what to keep in mind. */
const FOUND = [
  ['CHN', 'permit', 2007, 'safe_individuals_2007', 'any transfers of foreign exchange items under the capital account shall be subject to examination and verification', 'People may also buy 50,000 dollars a year for what they spend abroad. An old text, but the report of 2025 says the same'],
  ['BGD', 'permit', 2025, report('BGD'), 'Outward foreign direct investment is generally restricted by Bangladesh Bank, under the Foreign Exchange Regulation Act (1947)', 'We have not read the law itself, whose pages are closed to programs'],
  ['DZA', 'permit', 2014, 'algeria_rule_2014_04', 'sont soumis à l’autorisation préalable du Conseil de la monnaie et du Crédit', 'Article 3, for companies that invest abroad. Article 4 leaves out money that only looks for a return'],
  ['TUN', 'permit', 2025, report('TUN'), 'capital transfer abroad is tightly controlled by the Central Bank', 'We have not read its law, whose page is closed to programs'],
  ['MMR', 'permit', 2025, report('MMR'), 'particularly in the form of license requirements to purchase dollars from private banks, make official outward investment from Burma exceedingly difficult', 'The report also names a lack of dollars'],
  ['WSM', 'permit', 2025, report('WSM'), 'controls all foreign exchange transactions as well as matters relating to monetary stability and supply of money within the country', 'Our least certain reading: the report also says that the government does not seem to restrict investing abroad'],
  ['AGO', 'limit', 2026, 'angola_notice_2026_04', 'o valor das transferências bancárias unilaterais não pode exceder USD 150.000,00', 'For each person and year. Before May 2026 it was 250,000'],
  ['MOZ', 'limit', 2024, 'mozambique_notice_2024_04', 'investimento no estrangeiro, no valor máximo equivalente a USD 1.000.000,00', 'Article 4: up to a million dollars a year no approval is needed'],
  ['PNG', 'limit', 2025, report('PNG'), 'BPNG needs to approve annual remittances over K500,000 ($123,000)', 'The report also says that foreign companies wait months for foreign money'],
  ['RWA', 'limit', 2025, report('RWA'), 'regulations specify limits for sending money outside the country; the BNR must approve any transaction exceeding these limits', 'The report does not name the sum'],
  ['BOL', 'rationed', 2025, report('BOL'), 'severe dollar shortages that began in early 2023 have made this increasingly difficult in practice', 'The report describes the spring of 2025'],
  ['BDI', 'rationed', 2025, report('BDI'), 'companies report receiving only a fraction of what they have requested', 'The central bank hands foreign money to some industries first'],
  ['GIN', 'rationed', 2025, report('GIN'), 'it is difficult to obtain foreign exchange in Guinea', ''],
  ['LAO', 'rationed', 2025, report('LAO'), 'Banks often require individuals to provide documentation or proof that the funds are for specific purposes', 'Our reading. The report says that investing abroad is not restricted, but names formal limits on changing money'],
  ['MWI', 'rationed', 2025, report('MWI'), 'Forex scarcity is delaying forex remittances and wait times can be several months long', 'Pension funds may not invest abroad at all'],
  ['MRT', 'rationed', 2025, report('MRT'), 'shortages may require recourse to the Central Bank, which prioritizes government transfers and may introduce delays', 'Our reading, and not a certain one: the report also says that banks mostly have foreign money'],
  ['TJK', 'rationed', 2025, report('TJK'), 'investors find it difficult in practice to conduct large currency transactions due to limited availability of foreign currency in the domestic financial market', 'The report names no legal limit on transfers'],
  ['AZE', 'free', 2025, report('AZE'), 'Azerbaijan does not impose any statutory restrictions on converting, transferring, or repatriating funds associated with investments', 'Whoever sends money has to say where it comes from'],
  ['GMB', 'free', 2025, report('GMB'), 'Domestic investors have no limitations on investing abroad', ''],
  ['HTI', 'free', 2025, report('HTI'), 'nor is there a cap on the amount that residents can transfer overseas', 'Banks ask where large sums come from. Only cash is short'],
  ['KGZ', 'free', 2025, report('KGZ'), 'Post is not aware of the government restricting domestic investors from investing abroad', 'Only cash is limited, to 10,000 dollars for citizens'],
  ['SLE', 'free', 2025, report('SLE'), 'There are no restrictions on converting or transferring funds associated with investments', 'Our reading, and not a certain one: for large sums the report also speaks of an approval by the central bank'],
];
/** What a second text says about the same thing, where the first one is the law or the word of the bank. */
const ALSO = [
  ['CHN', 'agrees', 'restrict them from directly transferring RMB abroad without prior approval', 'The report says that people need the approval of the State Administration of Foreign Exchange'],
  ['MOZ', 'agrees', 'an increase in the limit for FDI and other investments from $250,000 to $1 million annually without prior authorization', 'The report names the same sum'],
  ['DZA', 'differs_explained', 'the heavily regulated process for accessing foreign currency creates barriers to Algerian investment abroad', 'The report sees no ban on investing abroad, but says that the way to foreign money is a barrier. The rule itself asks for an approval'],
  ['AGO', 'differs_explained', 'Due to a shortage of foreign exchange, remittances of funds abroad can take up to three months', 'The report is older than the notice and speaks of a lack of foreign money. Both hold money back'],
];

const ENTITIES = { nbsp: ' ', amp: '&', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', quot: '"', ndash: '–', aacute: 'á', eacute: 'é', atilde: 'ã', ccedil: 'ç' };
const plain = text =>
  text
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
    .replace(/&([a-z]+);/gi, (all, name) => ENTITIES[name] ?? all)
    .replaceAll("'", '’')
    .replaceAll('\u200b', '')
    .replace(/\s+/g, ' ');
const texts = new Map();
for (const [id, [, , url]] of Object.entries(TEXTS)) {
  const path = RAW + id;
  if (!existsSync(path)) {
    curl(['-o', path, url]);
  }
  const isPdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
  const text = isPdf ? [await pdfText(path)].flat().join(' ') : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  texts.set(id, plain(text));
}
const missing = [...FOUND.map(([iso3, , , text, sentence]) => [iso3, text, sentence]), ...ALSO.map(([iso3, , sentence]) => [iso3, report(iso3), sentence])].filter(([, text, sentence]) => !texts.get(text).includes(plain(sentence)));
if (missing.length > 0) {
  throw new Error(`Not in its text:\n${missing.map(one => one.join(' | ')).join('\n')}`);
}
console.log(FOUND.length, 'countries, each sentence found:', [...Map.groupBy(FOUND, one => one[1])].map(([kind, all]) => `${kind} ${all.length}`).join(', '));

if (process.env.DRY !== '1') {
  const also = new Map(ALSO.map(([iso3, result, , note]) => [iso3, { result, note }]));
  await keep({
    by: WHO,
    mine: row => row.indicator === ID,
    facts: FOUND.map(([iso3, category, year, source_id, sentence, note]) => ({ iso3, indicator: ID, category, value: 1, unit: 'share', year, source_id, locator: `“${sentence}”`, quality: 'measured', method_id: METHOD, note })),
    checks: FOUND.map(([iso3, category]) => {
      const base = { iso3, indicator: ID, category, check: 'second_source', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
      return also.has(iso3)
        ? { ...base, second_source_id: report(iso3), second_year: 2025, ...also.get(iso3) }
        : { ...base, second_source_id: '', result: 'no_second_source', note: 'This report is the only text that we have read' };
    }),
    sources: Object.entries(TEXTS).map(([source_id, [publisher, title, url]]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings, single sentences of an official text' })),
    methods: [
      {
        method_id: METHOD,
        title: 'Who may take money out of a country',
        explanation: 'We read a law, a rule of the central bank or a report of the US State Department on the climate for investment, and keep the sentence that says whether people and companies may take money out. Then we sort it.\n\nThe four answers\nOnly if the central bank says yes. Freely up to a sum a year or a day. Free by law, but there are too few dollars, so people and companies wait for them. Freely.\n\nWhat to keep in mind\nWhich answer fits is our reading of the text. The reports are written for foreign companies and say more about profits taken home than about the savings of residents. How strictly a rule is kept, and how much leaves by other ways, no text shows.',
        formula: '1 = the answer that the text gives',
        inputs: '',
      },
    ],
    formulas: [{ method_id: METHOD, formula_tex: 'a_k = 1', where: 'a_k: the text gives answer k', numbers_tex: '', values: '' }],
  });
}
