// Central banks without a target for prices and without a fixed rate: what their law or they themselves name as the aim,
// who has the last word, and whether they move a rate or an amount. Each answer is one sentence, looked up again in the text word for word.
//   aim      prices, prices_first (then the economy), several (side by side), worth (of the money, without saying that prices are meant).
//            Steady banks and payments are the daily work of every central bank and don't count as an aim here.
//   decided  bank, or government where it has to agree
//   moves    rate, amount or both
// Without a sentence there is no answer.
// Run: node scripts/data/bank_laws.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const METHOD = 'm_bank_laws';
const RAW = 'data/raw/currency_aim/';
mkdirSync(RAW, { recursive: true });
const TEXTS = {
  china_bank_law: ['National People’s Congress of China', 'Law on the People’s Bank of China (in English)', 'http://www.npc.gov.cn/zgrdw/englishnpc/Law/2007-12/12/content_1383712.htm'],
  china_plan_2026: ['State Council of China', 'Main targets for development in 2026', 'https://english.www.gov.cn/news/202603/13/content_WS69b4b144c6d00ca5f9a09dfd.html'],
  argentina_bank_law: ['Banco Central de la República Argentina', 'Carta orgánica: law of the central bank (in Spanish)', 'https://www.bcra.gob.ar/carta-organica/'],
  bolivia_bank_law: ['Banco Central de Bolivia', 'Ley 1670 with its changes up to 2025 (in Spanish)', 'https://www.bcb.gob.bo/webdocs/normativa/Ley%201670%20BCB%202025_30_10_25.pdf'],
  ethiopia_statement_2026_07: ['National Bank of Ethiopia', 'Governor’s statement on monetary policy, July 2026', 'https://nbe.gov.et/wp-content/uploads/2026/07/Governors-Statement-MPC071326_English.pdf'],
  myanmar_bank_law: ['Myanmar National Trade Portal', 'Central Bank of Myanmar Law, 2013 (in English)', 'https://myanmartradeportal.gov.mm/uploads/legals/2018/5/Central%20Bank%20of%20Myanmar%20Law%202013(eng).pdf'],
  belarus_bank: ['President of the Republic of Belarus', 'National Bank of the Republic of Belarus', 'https://president.gov.by/en/statebodies/the-national-bank'],
  nigeria_bank_law: ['Central Bank of Nigeria', 'Central Bank of Nigeria Act, 2007', 'https://www.cbn.gov.ng/out/publications/bsd/2007/cbnact.pdf'],
  belarus_goals_2026: ['President of the Republic of Belarus', 'Decree 386 of 3 November 2025: targets of monetary policy for 2026', 'https://president.gov.by/en/documents/ukaz-no-386-ot-3-noabra-2025-g-1762243076'],
  laos_goal_2026: ['Lao News Agency', 'Bank of the Lao PDR: five measures to keep inflation below 7 percent, July 2026', 'https://kpl.gov.la/detail.aspx?id=102019'],
  vietnam_plan_2026: [
    'National Assembly of Vietnam',
    'Resolution 244/2025/QH15: plan for 2026 (in Vietnamese)',
    'https://faolex.fao.org/docs/pdf/vie248714.pdf',
  ],
  tajikistan_goal: ['National Bank of Tajikistan', 'Objective of monetary policy', 'https://nbt.tj/en/monetary_policy/maksad.php'],
  kyrgyz_report_2025: ['National Bank of the Kyrgyz Republic', 'Annual report for 2025', 'https://www.nbkr.kg/DOC/30062026/000000000067469.pdf'],
  gambia_mandate: ['Central Bank of The Gambia', 'About the bank', 'https://www.cbg.gm/about-cbg'],
  gambia_statement_2026_08: ['Central Bank of The Gambia', 'Statement of the committee on monetary policy, August 2026', 'https://www.cbg.gm/downloads-file/7a57e5cf-9cba-11f1-8725-02e599c15748'],
  angola_bank_law: ['Lex.ao', 'Lei 24/21: law of the Banco Nacional de Angola (in Portuguese)', 'https://lex.ao/docs/assembleia-nacional/2021/lei-n-o-24-21-de-18-de-outubro/'],
  algeria_mission: ['Banque d’Algérie', 'Rôles et missions (in French)', 'https://www.bank-of-algeria.dz/role-et-mission/'],
  mozambique_bank_law: ['Banco de Moçambique', 'Organic law of the bank (in English)', 'https://www.bancomoc.mz/media/fuqbhbzc/organic-law-of-the-banco-de-mo%C3%A7ambique.pdf'],
  solomon_stance_2026: ['Bank for International Settlements', 'Speech of the governor of the Central Bank of Solomon Islands on monetary policy in 2026', 'https://www.bis.org/speeches/20260312-2026-monetary-policy-stance'],
  vietnam_policy: ['State Bank of Vietnam', 'Monetary policy', 'https://sbv.gov.vn/en/monetary-policy'],
};
const CHINA = 'By the news agency Xinhua the parliament changed this law on 31 December 2026. The change holds from 1 April 2027, and we have not read its text';
const [AIM, DECIDED, MOVES, GOAL, OWN] = ['bank_aim_by_law', 'bank_decided_by', 'bank_moves', 'price_goal', 'bank_price_target'];
/** The two kinds of number: what a government or parliament names, and what the bank itself says that it is bound to. */
const NUMBERS = new Map([
  ['CHN', 0.02],
  ['BLR', 0.07],
  ['LAO', 0.07],
  ['VNM', 0.045],
  ['TJK', 0.05],
  ['KGZ', 0.06],
  ['GMB', 0.05],
]);
const ORDER = 'shall report its decisions to the State Council for approval concerning the annual money supply, interest rate, foreign exchange rates';
/** Country, what, answer, year of the text, text, sentence, what to keep in mind. */
const FOUND = [
  ['CHN', AIM, 'worth', 2003, 'china_bank_law', 'The aim of monetary policies shall be to maintain the stability of the value of the currency and thereby promote economic growth', `Article 3. ${CHINA}`],
  ['CHN', DECIDED, 'government', 2003, 'china_bank_law', ORDER, `Article 5. ${CHINA}`],
  ['CHN', MOVES, 'both', 2003, 'china_bank_law', ORDER, `Article 5 names the money supply beside the interest rate. ${CHINA}`],
  ['CHN', GOAL, '', 2026, 'china_plan_2026', 'CPI increase of around 2 percent', 'One of the yearly targets of the government, beside growth of 4.5 to 5% and unemployment of about 5.5% in the cities'],
  ['ARG', AIM, 'worth', 2026, 'argentina_bank_law', 'Es misión primaria y fundamental del Banco Central de la República Argentina preservar el valor de la moneda', 'Article 3, new since 9 December 2026'],
  ['BOL', AIM, 'prices', 2025, 'bolivia_bank_law', 'El objeto del BCB es procurar la estabilidad del poder adquisitivo interno de la moneda nacional', 'Article 2: what the money buys at home. By article 4 the bank takes the policy of the government into account'],
  ['BOL', MOVES, 'amount', 2025, 'bolivia_bank_law', 'regulará la cantidad de dinero y el volumen del crédito de acuerdo con su programa monetario', 'Article 6'],
  ['ETH', AIM, 'prices', 2026, 'ethiopia_statement_2026_07', 'The National Bank remains committed to its price stability mandate', 'In the words of the bank. We have not read its law'],
  ['ETH', MOVES, 'rate', 2026, 'ethiopia_statement_2026_07', 'now has a fully functioning interest-rate-based framework at its disposal', 'Since July 2026. Before that it put a cap on how much more banks may lend'],
  ['MMR', AIM, 'prices_first', 2013, 'myanmar_bank_law', 'The aim of the Central Bank shall be to preserve and maintain the domestic price stability', 'Section 5. Section 6 adds the economic policy of the government as a further aim'],
  ['MMR', DECIDED, 'bank', 2013, 'myanmar_bank_law', 'the Central Bank shall have autonomy and may exercise all the powers conferred upon', 'Section 7, by the law of 2013. We have not read what holds today'],
  ['BLR', AIM, 'prices', 2026, 'belarus_bank', 'Main objectives to maintain price stability', 'On the page of the president. We have not read its law'],
  ['BLR', GOAL, '', 2026, 'belarus_goals_2026', 'consumer price growth - not more than 7%', 'An upper end, set by decree of the president for 2026'],
  ['LAO', GOAL, '', 2026, 'laos_goal_2026', 'the National Assembly’s target of keeping average inflation below 7 percent in 2026', 'An upper end, set by the parliament for the average of 2026'],
  ['TJK', AIM, 'prices_first', 2026, 'tajikistan_goal', 'the primary objective of the National Bank of Tajikistan is achieving and maintaining a stable level of domestic prices (inflation) in the long term', 'Article 5 of its law, in the words of the bank. Further aims come after it'],
  ['TJK', OWN, '', 2026, 'tajikistan_goal', 'Inflation Target 5 % ± 2 p.p. (for 2026 )', 'The bank calls its own way “inflation targeting”. Two points more or less are allowed'],
  ['KGZ', AIM, 'prices', 2025, 'kyrgyz_report_2025', 'the main goal of the National Bank’s activity is to achieve and maintain price stability through appropriate monetary policy', 'What its law says, in the words of the bank'],
  ['KGZ', OWN, '', 2025, 'kyrgyz_report_2025', 'The monetary policy target is defined as keeping the inflation rate within 5- 7 percent in the medium term', 'The bank names a range of 5 to 7%. We write down its middle'],
  ['GMB', AIM, 'several', 2026, 'gambia_mandate', 'Achieve and maintain price stability. Promote and maintain the stability of the currency of The Gambia', 'By its law of 2018, in the words of the bank'],
  ['GMB', OWN, '', 2026, 'gambia_statement_2026_08', 'inflation remained above the Central Bank’s implicit target of 5.0 percent', 'The bank itself calls this target implicit, so it binds itself less than others do'],
  ['AGO', AIM, 'prices', 2021, 'angola_bank_law', 'tem como missão principal garantir a estabilidade de preços de forma a assegurar a preservação do valor da moeda nacional', 'Article 3'],
  ['DZA', AIM, 'prices', 2026, 'algeria_mission', 'a pour mission de veiller à la stabilité des prix en tant qu’objectif de la politique monétaire', 'In the words of the bank. We have not read its law'],
  ['MOZ', AIM, 'worth', 1992, 'mozambique_bank_law', 'The main objective of the Bank shall be to preserve the value of the national currency', 'Article 3, from the law of 1992. We have not checked whether it has changed since'],
  ['SLB', AIM, 'prices', 2026, 'solomon_stance_2026', 'its key mandate of maintaining price stability', 'In the words of the governor. We have not read its law'],
  ['SLB', MOVES, 'rate', 2026, 'solomon_stance_2026', 'the policy rate will serve as the Bank’s primary monetary policy', 'New in 2026. It began at 1.5%'],
  ['NGA', AIM, 'several', 2007, 'nigeria_bank_law', 'ensure monetary and price stability', 'Section 2 names it first of five aims. Another one is to safeguard the worth of the money abroad'],
  ['NGA', DECIDED, 'bank', 2007, 'nigeria_bank_law', 'The MPC shall have responsibility within the Bank for formulating monetary and credit policy', 'Section 12. Three of the twelve members are named by the president'],
  ['VNM', GOAL, '', 2026, 'vietnam_plan_2026', 'Tốc độ tăng chỉ số giá tiêu dùng (CPI) bình quân khoảng 4,5%', 'About 4.5% on average over 2026, set by the parliament beside growth of at least 10%'],
  ['VNM', AIM, 'prices', 2025, 'vietnam_policy', 'the goal of maintaining the stability of the national currency value, which is denoted by the inflation rate', 'The law speaks of the worth of the money and measures it by the rise in prices'],
];

const plain = text =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;|'/g, '’')
    .replace(/\[\[p\d+\]\]/g, ' ')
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
const missing = FOUND.filter(([, , , , text, sentence]) => !texts.get(text).includes(plain(sentence)));
if (missing.length > 0) {
  throw new Error(`Not in its text:\n${missing.map(([iso3, , , , , sentence]) => `${iso3}: ${sentence}`).join('\n')}`);
}
console.log(FOUND.length, 'answers of', new Set(FOUND.map(([iso3]) => iso3)).size, 'countries, each found in its text');

if (process.env.DRY !== '1') {
  // What the IMF writes about the same thing: whether a bank steers an amount of money.
  const steers = new Map((await records('facts')).filter(row => row.indicator === 'policy_steers').map(row => [row.iso3, row]));
  const base = { checked_by: WHO, checked_on: READ, second_value: '', difference_pct: '' };
  const checks = FOUND.map(([iso3, indicator, category]) => {
    const other = indicator === MOVES || indicator === OWN ? steers.get(iso3) : undefined;
    if (other === undefined) {
      return { ...base, iso3, indicator, category, check: 'second_source', second_source_id: '', result: 'no_second_source', note: 'The law or the bank itself is the only source that we have read' };
    }
    if (indicator === OWN) {
      return { ...base, iso3, indicator, category, check: 'second_source', second_source_id: other.source_id, second_year: other.year, result: 'differs_explained', note: `The IMF lists the bank as one without a target for prices (${other.category === 'money' ? 'it steers the amount of money' : 'it watches several things'}). The bank’s own page names one` };
    }
    const agrees = (other.category === 'money') === (category !== 'rate');
    return { ...base, iso3, indicator, category, check: 'second_source', second_source_id: other.source_id, second_year: other.year, result: agrees ? 'agrees' : 'differs_explained', note: agrees ? 'The IMF files it in the same way' : 'The IMF files it in another way than its own text says' };
  });
  const mine = new Set([AIM, DECIDED, MOVES, GOAL, OWN]);
  await keep({
    by: WHO,
    mine: row => mine.has(row.indicator),
    facts: FOUND.map(([iso3, indicator, category, year, source_id, sentence, note]) => ({ iso3, indicator, category, value: indicator === GOAL || indicator === OWN ? NUMBERS.get(iso3) : 1, unit: 'share', year, source_id, locator: `“${sentence}”`, quality: 'measured', method_id: METHOD, note })),
    checks,
    sources: Object.entries(TEXTS).map(([source_id, [publisher, title, url]]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings, single sentences of an official text' })),
    methods: [
      {
        method_id: METHOD,
        title: 'What the law tells a central bank',
        explanation: 'For central banks that have neither a target for prices nor a fixed exchange rate we read the law, or what the bank or the government itself writes. We keep the sentence and sort it.\n\nThe answers\nThe aim: steady prices, steady prices first and then the economy, several aims side by side, or the worth of the money. Who has the last word: the bank, or a government that has to agree. What it moves: an interest rate, the amount of money and loans, or both. Where a government or parliament names how much prices should rise, that number is kept too, also where it is only an upper end. A number that the bank itself names as its target is kept apart from it.\n\nWhat to keep in mind\nA law says what should be, not what is done. Steady banks and payments are not counted as an aim, since every central bank looks after them. Where the text says nothing, there is no answer. The year is that of the text.',
        formula: '1 = the answer that the text gives',
        inputs: '',
      },
    ],
    formulas: [{ method_id: METHOD, formula_tex: 'a_k = 1', where: 'a_k: the text gives answer k', numbers_tex: '', values: '' }],
  });
}
