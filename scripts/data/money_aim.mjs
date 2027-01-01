// What each central bank says that it does about its exchange rate, or what a law or a treaty makes it do.
// Six kinds, set before the pages were read:
//   law      a law, a decree or a treaty holds the money at a rate
//   promise  the bank itself says that it keeps a rate or a band, and could end that
//   steered  the bank moves the rate on purpose, without a promised rate
//   level    the market sets it, but the bank says that it may move it when it is too high or too low for the country
//   calm     the market sets it, and the bank says that it only steps in against wild swings
//   market   the market sets it, and the page names no reason to step in
// Each sentence is looked up again in the page, word for word. Without a sentence there is no record.
// Run: node scripts/data/money_aim.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const ID = 'money_aim';
const METHOD = 'm_money_aim';
const RAW = 'data/raw/currency_aim/';
mkdirSync(RAW, { recursive: true });

const FRANCS = ['BEN', 'BFA', 'CIV', 'CMR', 'CAF', 'COG', 'GAB', 'GNB', 'GNQ', 'MLI', 'NER', 'SEN', 'TCD', 'TGO'];
const CARIBBEAN = ['ATG', 'DMA', 'GRD', 'KNA', 'LCA', 'VCT'];
const BIS = 'https://www.bis.org/';
/** Paper 73 of 2013: central banks write there themselves why they buy or sell foreign money. */
const PAPER = 'bis_paper_73';
const written = (page, more = '') => `Written in 2013 for the Bank for International Settlements, page ${page}. The bank may see it in another way today${more}`;
const EURO = (await records('facts')).filter(row => row.indicator === 'monetary_regime' && /^union\|.*\|EMU$/.test(row.category)).map(row => row.iso3);
const LAW_UNREAD = 'We have not read its law, which may say the same';
/** Countries, kind, year of the page, source, publisher, title, address, sentence, and what to keep in mind. */
const FOUND = [
  [FRANCS, 'law', 2026, 'bdf_francs', 'Banque de France', 'Africa-France partnerships', 'https://www.banque-france.fr/en/banque-de-france/africa-france-partnerships', 'pegged at 1 euro = 655.957 CFA francs (XAF/XOF)', 'Held by the agreements of the countries with France, whose treasury guarantees that the francs can be changed into euros without limit'],
  [['COM'], 'law', 2026, 'bdf_francs', '', '', '', '1 euro = 491.968 Comorian francs (KMF)', 'Held by an agreement with France, whose treasury guarantees that the francs can be changed into euros without limit'],
  [['KWT'], 'law', 2026, 'cbk_exchange', 'Central Bank of Kuwait', 'Exchange rate policy', 'https://www.cbk.gov.kw/en/monetary-policy/exchange-rate-policy', '147/2007, the KD exchange rate was repegged to an undisclosed weighted basket of international currencies', 'Held by a decree of 2007 against a mix of currencies that the bank does not publish'],
  [['HKG'], 'promise', 2026, 'hkma_link', 'Hong Kong Monetary Authority', 'How does the LERS work?', 'https://www.hkma.gov.hk/eng/key-functions/money/linked-exchange-rate-system/how-does-the-lers-work/', 'the HKMA commits to sell Hong Kong dollars upon request by banks at the strong-side CU of HK$7.75 per US dollar, and to buy Hong Kong dollars upon request by banks at the weak-side CU of HK$7.85 per US dollar', `Without a limit on how much. ${LAW_UNREAD}`],
  [['DNK'], 'promise', 2026, 'dnb_fixed', 'Danmarks Nationalbank', 'Learn about inflation, interest rates and the fixed exchange rate policy', 'https://www.nationalbanken.dk/en/what-we-do/stable-prices-monetary-policy-and-the-danish-economy/learn-about-inflation-interest-rates-and-the-fixed-exchange-rate-policy', 'enables Danmarks Nationalbank to keep the krone exchange rate fixed against the euro', 'It buys and sells kroner and moves its own rate to keep it there'],
  [['SAU'], 'promise', 2020, 'sama_peg', 'Saudi Central Bank', 'SAMA affirms commitment to exchange rate policy', 'https://sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx', 'committed to maintaining the exchange rate at the official rate of 3.75 riyals to the dollar', LAW_UNREAD],
  [['ARE'], 'promise', 2026, 'cbuae_framework', 'Central Bank of the United Arab Emirates', 'About the framework', 'https://centralbank.ae/en/our-operations/monetary-policy-and-domestic-markets/about-the-framework/', 'the overriding monetary policy objective of maintaining the UAE Dirham peg to the US Dollar', LAW_UNREAD],
  [['BHR'], 'promise', 2026, 'cbb_policy', 'Central Bank of Bahrain', 'Monetary policy', 'https://www.cbb.gov.bh/monetary-policy/', 'Bahrain maintains an exchange rate peg at 0.376 Bahraini dinars to the US dollar', LAW_UNREAD],
  [['OMN'], 'promise', 2026, 'cbo_peg', 'Central Bank of Oman', 'The fixed peg of the RO to the US dollar', 'https://cbo.gov.om/Pages/FixedPeg.aspx', 'the fixed peg has remained unchanged at USD 2.6008 per RO', LAW_UNREAD],
  [CARIBBEAN, 'promise', 2017, 'eccb_peg', 'Eastern Caribbean Central Bank', 'The ECCB observes 41st year of EC dollar peg to US dollar', 'https://www.eccb-centralbank.org/news/the-eccb-observes-41st-year-of-ec-dollar-peg-to-us-dollar', 'pegged to the US Dollar at a fixed rate of EC$2.70 to US$1.00', 'One bank for all countries of the Eastern Caribbean dollar. We have not read their agreement, which may say the same'],
  [['BRB'], 'promise', 2021, 'cbbarbados_peg', 'Central Bank of Barbados', 'The what, why, and how of maintaining Barbados’ exchange rate', 'https://centralbank.org.bb/news/general-press-release/the-what-why-and-how-of-maintaining-barbados-exchange-rate', 'it’s one US dollar equals two Barbados dollars, every day', LAW_UNREAD],
  [['BHS'], 'promise', 2018, 'bahamas_peg', 'Bank for International Settlements', 'Remarks of the governor of the Central Bank of The Bahamas, 20 November 2018', `${BIS}review/r181121h.htm`, 'we have a commitment to maintain a fixed exchange rate, at one to one against the US dollar', LAW_UNREAD],
  [['MAR'], 'promise', 2026, 'bkam_regime', 'Bank Al-Maghrib', 'Cadre stratégique: présentation (in French)', 'https://www.bkam.ma/fr/Politique-monetaire/Cadre-strategique/Presentation', 'la parité du dirham est déterminée à l’intérieur d’une bande de fluctuation de +/- 5%', 'Held within a band around a mix of 60% euro and 40% dollar. Morocco has widened the band twice, on the way to a rate that moves more'],
  [['NPL'], 'promise', 2026, 'nrb_framework', 'Nepal Rastra Bank', 'Monetary policy framework and transmission channels', 'https://www.nrb.org.np/monetary-policy-framework-and-transmission-channels/', 'The intermediate target, the pegged exchange rate, also effectively anchors the belief of the public', 'Held against the Indian rupee'],
  [['SWZ'], 'promise', 2024, 'eswatini_goal', 'Bank for International Settlements', 'Address of the governor of the Central Bank of Eswatini, 13 June 2024', `${BIS}speeches/20240814-annual-monetary-policy-statement-address`, 'the intermediate goal for monetary policy in Eswatini is to maintain the fixed exchange rate with the South African Rand', ''],
  [['FJI'], 'promise', 2026, 'rbf_basket', 'Reserve Bank of Fiji', 'The impact of exchange rate movements on trade', 'https://www.rbf.gov.fj/the-impact-of-exchange-rate-movements-on-trade-2/', 'The Fiji dollar is pegged to a weighted basket of currencies of Fiji’s main trading partners', 'Held against a mix of five currencies'],
  [['BRN'], 'promise', 2026, 'bdcb_framework', 'Brunei Darussalam Central Bank', 'Monetary policy framework', 'https://www.bdcb.gov.bn/monetary-policy/monetary-policy-framework', 'the local currency is pegged to the Singapore dollar at par', LAW_UNREAD],
  [['MAC'], 'promise', 2022, 'macao_link', 'Government of Macao', 'Announcement of the Monetary Authority of Macao, 15 December 2022', 'https://www.gov.mo/en/news/289146/', 'As the pataca is linked to the Hong Kong dollar', LAW_UNREAD],
  [['BIH'], 'promise', 2026, 'cbbh_board', 'Central Bank of Bosnia and Herzegovina', 'Statement on the currency board', 'https://cbbh.ba/press/ShowNews/1385?lang=en', 'As KM is tied to the “peg” currency, euro, the purchase of KM is carried out at the fixed exchange rate', 'At 1.95583 marks to the euro. The page also speaks of its law, which we have not read'],
  [['SGP'], 'steered', 2026, 'mas_framework', 'Monetary Authority of Singapore', 'Monetary policy framework, questions and answers, section 2', 'https://www.mas.gov.sg/monetary-policy/singapores-monetary-policy-framework/faqs/section-2', 'centred on managing the Singapore dollar against a basket of currencies along a typically appreciating path or crawl within a policy band', 'It calls this its only form of monetary policy'],
  [['BWA'], 'steered', 2026, 'bob_crawl', 'Bank of Botswana', 'Current exchange rate framework', 'https://www.bankofbotswana.bw/content/current-exchange-rate-framework', 'The crawling band exchange rate regime is implemented through continuous and gradual adjustment (crawling)', 'The authorities set anew each year how fast it moves'],
  [['CHN'], 'steered', 2019, 'safe_managed', 'State Administration of Foreign Exchange (China)', 'Statement of 6 August 2019', 'https://www.safe.gov.cn/en/2019/0806/1542.html', 'keeping the RMB exchange rate basically stable at an equilibrium and adaptive level', 'It calls this a managed floating rate, by the market and a mix of currencies'],
  [['CHE'], 'level', 2024, 'snb_speech_2024', 'Swiss National Bank', 'Interest rates and foreign exchange interventions, speech of 9 April 2024', 'https://www.snb.ch/en/publications/communication/speeches/2024/ref_20240409_msl', 'primarily by setting the SNB policy rate as well as by intervening in the foreign exchange market if necessary', 'It bought foreign money from 2009 to 2021 so that prices would not fall. The purchases stand in its own books, and its result swings with them'],
  [['ISR'], 'level', 2026, 'boi_fx', 'Bank of Israel', 'Activity in the foreign exchange market', 'https://boi.org.il/en/economic-roles/financial-markets/monetary-instruments/activity-in-the-foreign-exchange-market/', 'in order to moderate the negative impact of an appreciation of the shekel on inflation and economic activity', 'The bank buys by itself'],
  [['CZE'], 'level', 2026, 'cnb_commitment', 'Czech National Bank', 'What was the exchange rate commitment', 'https://www.cnb.cz/en/faq/What-was-the-exchange-rate-commitment', 'decided to use the exchange rate as a monetary policy instrument', 'It did so from 2013 to 2017, when its own rate was near zero. Today it lets the koruna float'],
  [['JPN'], 'calm', 2026, 'boj_intervention', 'Bank of Japan', 'What is foreign exchange intervention?', 'https://www.boj.or.jp/en/about/education/oshiete/intl/g19.htm', 'Foreign exchange intervention is intended to contain excessive fluctuations in foreign exchange rates and to stabilize them', 'The finance minister decides, and it is done with a fund of the state. The bank only carries it out. So a loss is the state’s'],
  [['THA'], 'calm', 2026, 'bot_fx', 'Bank of Thailand', 'Foreign exchange market', 'https://www.bot.or.th/en/our-roles/financial-markets/Foreign-Exchange-Market.html', 'the BOT may intervene in the foreign exchange market when the baht experiences excessive volatility', 'It names no rate that it aims at'],
  [['KOR'], 'calm', 2025, 'bok_speech', 'Bank for International Settlements', 'Speech of the governor of the Bank of Korea, published on 9 January 2025', `${BIS}review/r250109b.pdf`, 'foreign exchange intervention is aimed not at targeting a specific level, but at controlling the speed of depreciation', ''],
  [['TWN'], 'calm', 2025, 'cbc_report_2025', 'Central Bank of the Republic of China (Taiwan)', 'Annual report 2025: foreign exchange management', 'https://www.cbc.gov.tw/dl-225846-905d3e594a524e47987afb5abb5bf0ee.html', 'adopts a managed float exchange rate regime to contain sharp exchange rate fluctuations', 'It calls this leaning against the wind'],
  [['COL'], 'calm', 2026, 'banrep_fx', 'Banco de la República (Colombia)', 'Foreign exchange intervention', 'https://www.banrep.gov.co/en/monetary-exchange-policies/foreign-exchange-intervention', 'is not intended to set or target a specific exchange rate level', 'It may also buy to build up its reserves, and act when the rate does not go with how the economy does'],
  [['TUR'], 'market', 2026, 'tcmb_policy', 'Central Bank of the Republic of Türkiye', 'Exchange rate policy', 'https://tcmb.gov.tr/wps/wcm/connect/EN/TCMB+EN/Main+Menu/Core+Functions/Exchange+Rate+Policy', 'the CBRT does not set any nominal or real exchange rate target', 'The government and the bank choose together how the rate is made'],
  [['HUN'], 'market', 2026, 'mnb_regime', 'Magyar Nemzeti Bank', 'Exchange rate regime', 'https://mnb.hu/en/monetary-policy/monetary-policy-framework/exchange-rate-regime', 'the forint exchange rate has been floating freely', 'Since February 2008. The government chooses how the rate is made, together with the bank'],
  [['MEX'], 'market', 2025, 'banxico_speech', 'Bank for International Settlements', 'Speech of a deputy governor of Banco de México, 8 October 2025', `${BIS}speeches/20251106-monetary-and-exchange-rate-regimes-mexico1925-2025`, 'a free-floating exchange rate regime was adopted', 'Since the 1990s'],
  [['NOR'], 'market', 2023, 'norges_speech', 'Norges Bank', 'The role of the krone exchange rate under flexible inflation targeting, speech of 2 February 2023', 'https://www.norges-bank.no/en/news-events/news/Speeches/2023/2023-02-02-bech-moen/', 'A floating krone exchange rate is what enables us to some extent to choose our own path', ''],
  [EURO, 'market', 2026, 'ecb_fx', 'European Central Bank', 'ECB foreign exchange interventions', 'https://www.ecb.europa.eu/stats/balance_of_payments_and_external/international_reserves/fx_interventions/html/index.en.html', 'The exchange rate of the euro is not a policy target for the ECB', 'One bank for all countries with the euro. It has stepped in twice, in 2000 and 2011'],
  [['GBR'], 'market', 2026, 'boe_who_sets', 'Bank of England', 'Who sets exchange rates?', 'https://www.bankofengland.co.uk/explainers/who-sets-exchange-rates', 'We do not set the exchange rate', 'The foreign money of the country belongs to the finance ministry, and the bank looks after it. So a loss is the state’s'],
  [['SWE'], 'market', 2019, 'riksbank_floating', 'Sveriges Riksbank', 'Inflation target and floating exchange rate have worked well in Sweden, 27 March 2019', 'https://www.riksbank.se/en-gb/press-and-published/notices-and-press-releases/notices/2019/ingves-inflation-target-and-floating-exchange-rate-have-worked-well-in-sweden/', 'a floating exchange rate means that its value is freely determined on the market', 'In January 2016 it made ready to step in, because a dearer krona would have held prices down'],
  [['NGA'], 'market', 2026, 'cbn_fx_market', 'Central Bank of Nigeria', 'FX structure and management', 'https://www.cbn.gov.ng/IntOps/FXStructureAndManagement.html', 'strengthening the role of demand and supply in exchange rate formation process', 'Since June 2023. Before that it held several rates side by side'],
  [['USA'], 'calm', 2026, 'nyfed_fx', 'Federal Reserve Bank of New York', 'Foreign exchange operations', 'https://www.newyorkfed.org/markets/international-market-operations/foreign-exchange-operations', 'may intervene in the FX market when required to counter disorderly market conditions', 'Both the central bank and the finance ministry may decide it, each with money of its own'],
  [['BRA'], 'calm', 2013, PAPER, 'Bank for International Settlements', 'Paper 73: Market volatility and foreign exchange intervention in emerging market economies', 'https://www.bis.org/publications/paper-73-market-volatility-and-foreign-exchange-intervention-emes-what-has-changed.pdf', 'preserving the smooth adjustment of the exchange rate to economic fundamentals while resisting a disorderly currency depreciation and excessive volatility', written(75)],
  [['CHL'], 'calm', 2013, PAPER, '', '', '', 'has intervened the exchange market on a few exceptional occasions', written(81, '. It wanted to build up reserves and to calm the market')],
  [['IDN'], 'level', 2013, PAPER, '', '', '', 'stabilizing the exchange rate along its fundamental', written(177, '. It works out itself which rate would be right')],
  [['IND'], 'calm', 2013, PAPER, '', '', '', 'intervenes occasionally, only for maintaining orderly conditions in the market by curbing excessive volatility', written(170)],
  [['MYS'], 'calm', 2013, PAPER, '', '', '', 'limited to maintaining orderly foreign exchange market conditions with a view to avoiding extreme movements in the ringgit exchange rate', written(217)],
  [['PER'], 'calm', 2013, PAPER, '', '', '', 'The main purpose of foreign exchange intervention in Peru is to reduce the volatility of the exchange rate and to accumulate international reserves', written(246, '. Many loans there are in dollars')],
  [['PHL'], 'calm', 2013, PAPER, '', '', '', 'The role of the BSP in the FX market is principally to ensure orderly conditions in the market', written(266)],
  [['POL'], 'market', 2013, PAPER, '', '', '', 'the National Bank of Poland does not target any particular exchange rate level', written(281, '. It keeps the right to step in')],
  [['ZAF'], 'calm', 2013, PAPER, '', '', '', 'stands ready to become involved in the foreign exchange market to smooth out abrupt adjustments', written(323)],
];

const ENTITIES = { nbsp: ' ', amp: '&', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', quot: '"', eacute: 'é', agrave: 'à', egrave: 'è', ndash: '–', lrm: '' };
const plain = text =>
  text
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
    .replace(/&([a-z]+);/gi, (all, name) => ENTITIES[name] ?? all)
    .replaceAll('\u200b', '')
    .replaceAll("'", '’')
    .replace(/\s+/g, ' ');
const pages = new Map(FOUND.filter(one => one[6] !== '').map(one => [one[3], one[6]]));
const texts = new Map();
async function says(source, sentence) {
  if (!texts.has(source)) {
    const path = RAW + source;
    if (!existsSync(path)) {
      curl(['-o', path, pages.get(source)]);
    }
    const isPdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
    const text = isPdf ? await pdfText(path) : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
    texts.set(source, plain(Array.isArray(text) ? text.join(' ') : String(text)));
  }
  return texts.get(source).includes(plain(sentence));
}
const missing = [];
for (const [places, , , source, , , , sentence] of FOUND) {
  if (!(await says(source, sentence))) {
    missing.push(`${places.join(' ')}: ${sentence}`);
  }
}
if (missing.length > 0) {
  throw new Error(`Not on its page:\n${missing.join('\n')}`);
}

/** What the money of such a country does by the IMF, if the bank does what it says. */
const FITS = {
  law: ['peg', 'board'],
  promise: ['peg', 'board', 'band', 'stabilised'],
  steered: ['crawling', 'crawl_like', 'stabilised', 'managed'],
  level: ['floating', 'free'],
  calm: ['floating', 'free', 'managed'],
  market: ['floating', 'free'],
};
const did = new Map((await records('facts')).filter(row => row.indicator === 'currency_arrangement').map(row => [row.iso3, row]));
const base = { indicator: ID, checked_by: WHO, checked_on: READ, second_value: '', difference_pct: '' };
const facts = [];
const checks = [];
for (const [places, category, year, source_id, , , , sentence, note] of FOUND) {
  for (const iso3 of places) {
    facts.push({ iso3, indicator: ID, category, value: 1, unit: 'share', year, source_id, locator: `“${sentence}”`, quality: 'measured', method_id: METHOD, note });
    const real = did.get(iso3);
    checks.push({
      ...base, iso3, category, check: 'second_source', second_source_id: real?.source_id ?? '', second_year: real?.year ?? '',
      result: real === undefined ? 'no_second_source' : FITS[category].includes(real.category) ? 'agrees' : 'differs_explained',
      note: real === undefined ? 'The IMF has no line for it' : FITS[category].includes(real.category) ? 'Its money did what the bank says, by the IMF' : 'By the IMF its money moved in another way than the bank says. This record holds what the bank says',
    });
  }
}
console.log(facts.length, 'places,', [...Map.groupBy(facts, one => one.category)].map(([kind, all]) => `${kind} ${all.length}`).join(', '));
console.log('other than the bank says:', checks.filter(one => one.result === 'differs_explained').map(one => `${one.iso3} ${one.category}, IMF ${did.get(one.iso3).category}`).join('; '));
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: row => row.indicator === ID,
    facts,
    checks,
    sources: FOUND.filter(one => one[6] !== '').map(([, , , source_id, publisher, title, url]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for single findings, one sentence of an official text' })),
    methods: [
      {
        method_id: METHOD,
        title: 'What a central bank says about its exchange rate',
        explanation: 'We read the page, the speech or the report in which the central bank itself says what it does about its exchange rate, and keep the sentence. Each country gets one of six kinds.\n\nThe six kinds\nHeld at a rate by a law or a treaty. Held at a rate by a promise of the bank. Steered without a promised rate. Set by the market, but the bank may move it when it is too high or too low. Set by the market, and the bank only calms wild days. Set by the market, and the page names no reason to step in.\n\nWhat to keep in mind\nThis is what the banks say. What their money really did is a number of its own. A bank can change its mind, and some pages are years old: the year beside the number is that of the page. Many countries are missing, since we found no such page or its site does not let programs in.',
        formula: '1 = the kind that the bank’s own words fit',
        inputs: '',
      },
    ],
    formulas: [{ method_id: METHOD, formula_tex: 'a_k = 1', where: 'a_k: the bank’s words fit kind k', numbers_tex: '', values: '' }],
  });
}
