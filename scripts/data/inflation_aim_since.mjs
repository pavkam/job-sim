// Since which year each central bank in data/facts/economy_inflation_target.csv has stated an aim for inflation. For the tests with past crises.
// Run: node scripts/data/inflation_aim_since.mjs (RESUME=1 reuses the downloads in data/raw/inflation_aim)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/inflation_aim/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '120', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const textOf = (path) => {
  const raw = readFileSync(path);
  return raw.subarray(0, 4).toString() === '%PDF'
    ? pdfText(path)
    : raw.toString('utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"');
};
// Notes in the words of the handbook that say more than one year. An informal aim counts where the other source shows that the numbers were announced.
const B = 'https://monetaryframeworks.org/wp-content/uploads/';
const NOTES = { oecca: B + '2022/11/individual-country-details-oecca-nov-2022.pdf' };
const OWN = {
  EMU: [1998, 'ecb', 'Price stability shall be defined as a year-on-year increase in the Harmonised Index of Consumer Prices (HICP) for the euro area of below 2%', 'Announced on 13 October 1998, in force with the euro from January 1999. A definition of price stability, "below 2%"; 2% as a target since July 2021'],
  CHE: [2000, 'snb', 'It has been in place since 2000', 'A definition of price stability, below 2%. The bank does not call it a target'],
  GEO: [2009, 'nbg', 'The NBG embarked on inflation targeting in 2009', ''],
  IND: [2015, 'rbi', 'With the signing of the MPFA between the Government of India and the Reserve Bank on February 20, 2015, flexible inflation targeting (FIT) has been formally adopted in India', 'In the law since 2016'],
  JAM: [2017, 'jamaica', 'In September 2017, the Minister of Finance and the Public Service set a continuous medium-term inflation target of 4.0 per cent to 6.0 per cent', 'To be kept from April 2018 on'],
  KAZ: [2015, 'nbk', 'In 2015, the National Bank of Kazakhstan started to implement a set of measures to adopt the inflation targeting regime', ''],
  LKA: [2023, 'cbsl', 'the enactment of the Central Bank of Sri Lanka Act in September 2023 was a milestone achievement, enabling the formal recognition of Flexible Inflation Targeting', 'Some papers of the bank count from 2020'],
  MNG: [2007, 'mongolbank', 'The main objective of monetary policy is to maintain inflation measured in CPI at an annual average of 6.0 % over the years of 2008-2010', 'Resolution of parliament of 2007, for 2008 to 2010'],
  RUS: [2013, 'cbr', 'Last year, the Guidelines for the Single State Monetary Policy set the inflation target of 5.0% for 2014', 'Said in September 2014 of the guidelines of the year before'],
  UKR: [2015, 'nbu', 'December 2016: 12 +/- 3 % YoY', 'The strategy of August 2015, with an aim for each year from 2016 on and 5% from 2019'],
  USA: [2012, 'fed', 'The FOMC publishes the Statement for the first time alongside its January 2012 postmeeting statement', '2% since January 2012'],
  JPN: [2012, 'boj', 'introduced by the Bank in February 2012', '1% as a goal since February 2012, 2% as a target since January 2013'],
  CRI: [2018, 'costa_rica', 'se adopta un esquema flexible de metas de inflación', 'Announced on 31 January 2018. The bank had named yearly numbers for some years before, beside its aim for the exchange rate'],
  DOM: [2012, 'dominican', 'La adopción formal del Esquema de Metas de Inflación en 2012', ''],
  UZB: [2019, 'uzbekistan', 'keeping a permanent inflation target at 5% in 2023', 'Decree of November 2019, in force from January 2020'],
  ALB: [2000, 'oecca', 'narrow inflation target announced', 'The note counts it from 2000'],
  MDA: [2010, 'oecca', '2010 new monetary policy strategy announced, including inflation target', ''],
};
const PAGES = {
  ecb: ['A stability-oriented monetary policy strategy for the ESCB', 'European Central Bank', 'https://www.ecb.europa.eu/press/pr/date/1998/html/pr981013_1.en.html'],
  euro: ['Our money: the euro and the countries that use it', 'European Central Bank', 'https://www.ecb.europa.eu/euro/intro/html/index.en.html'],
  snb: ['Monetary policy strategy', 'Swiss National Bank', 'https://www.snb.ch/en/the-snb/mandates-goals/monetary-policy/strategy'],
  nbg: ['Inflation targeting', 'National Bank of Georgia', 'https://nbg.gov.ge/en/page/inflation-targeting'],
  rbi: ['Annual Report, monetary policy operations', 'Reserve Bank of India', 'https://rbi.org.in/Scripts/AnnualReportPublications.aspx?Id=1176'],
  jamaica: ['Report to the Minister of Finance on the breach of the inflation target, August 2018', 'Bank of Jamaica', 'https://www.mof.gov.jm/wp-content/uploads/report-to-hmfps-breach-of-inflation-070818.pdf'],
  nbk: ['Inflation report, third quarter of 2015', 'National Bank of Kazakhstan', 'https://nationalbank.kz/file/download/12461'],
  cbsl: ["Speech of the governor on Sri Lanka's economy, October 2024", 'Bank for International Settlements', 'https://bis.org/review/r241009b.htm'],
  mongolbank: ['Monetary policy guidelines for 2008', 'Bank of Mongolia', 'https://www.mongolbank.mn/documents/moneypolicy/monetarypolicy_guidelines2008e.pdf'],
  cbr: ['Speech of the governor on the draft guidelines, 25 September 2014', 'Bank of Russia', 'https://www.cbr.ru/eng/press/event/?id=6559'],
  nbu: ['Monetary policy strategy for 2016 to 2020', 'National Bank of Ukraine', 'https://bank.gov.ua/admin_uploads/article/Strategy_v11_17_08_2015_ENG.pdf'],
  fed: ['Timeline of the statement on longer-run goals', 'Federal Reserve', 'https://www.federalreserve.gov/monetarypolicy/timeline-statement-on-longer-run-goals-and-monetary-policy-strategy.htm'],
  boj: ['Speech of 6 February 2013 on the price stability target', 'Bank of Japan', 'https://www.boj.or.jp/en/about/press/koen_2013/ko130206a.htm'],
  costa_rica: ['Banco Central anuncia que adoptará esquema flexible de metas de inflación', 'El Financiero', 'https://www.elfinancierocr.com/finanzas/banco-central-anuncia-que-adoptara-esquema/MFGOC7TENVBP5AAVFXXAYRBR2A/story/'],
  dominican: ['Implementación del esquema de metas de inflación', 'El Dinero', 'https://eldinero.com.do/95980/bc-implementacion-del-esquema-de-metas-de-inflacion-ha-contribuido-a-mantener-estabilidad-macroeconomica/'],
  uzbekistan: ['Central Bank of Uzbekistan to move to inflation targeting', 'Kun.uz', 'https://kun.uz/en/news/2019/11/20/central-bank-of-uzbekistan-to-move-to-inflation-targeting-from-january-1-2020'],
  oecca: ['Monetary policy frameworks, notes on single countries: other Europe, Caucasus and Central Asia', 'Heriot-Watt University', NOTES.oecca],
};
const page = (id) => textOf(fetchTo(PAGES[id][2], id));
const names = Object.fromEntries(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c.name_en ?? c.name]));
const wanted = [...new Set(readTable('data/facts/economy_inflation_target.csv').map((r) => r.iso3))];
const euro = new Set(readTable('data/facts/economy_monetary_regime.csv').filter((r) => r.category.endsWith('|EMU')).map((r) => r.iso3));
const facts = [];
const checks = [];
const empty = [];
const used = new Set();
const euroText = page('euro').replace(/\s+/g, ' ');
const alone = (iso) => checks.push([iso, 'inflation_target_since', '', 'second_source', '', '', '', 'no_second_source', WHO, READ, 'We found no other table of this that we may use', '', '']);
const add = (iso, year, source, words, note) => {
  used.add(source);
  facts.push([iso, 'inflation_target_since', '', year, 'calendar_year', year, 'aim_' + source, words, 'measured', '', note]);
};
for (const iso of wanted) {
  if (euro.has(iso) && iso !== 'EMU') {
    const said = euroText.match(new RegExp(names[iso] + ' EU member using the euro EU (?:founding )?member (?:since|in) \\d{4} Euro since (\\d{4})'))?.[1];
    if (!said) {
      throw new Error('The page of the European Central Bank does not say when ' + iso + ' joined');
    }
    add(iso, Number(said), 'euro', '"' + names[iso] + ' ... Euro since ' + said + '"', 'The aim of the euro area holds here since then');
    alone(iso);
    continue;
  }
  if (OWN[iso]) {
    const [year, id, words, note] = OWN[iso];
    quoteFrom(page(id), iso, words);
    add(iso, year, id, '"' + words + '"', note);
  } else {
    empty.push(iso);
    continue;
  }
  alone(iso);
}
if (facts.length < 55) {
  throw new Error('Only ' + facts.length + ' countries');
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_inflation_aim_since.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_inflation_aim_since.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync('data/sources/inflation_aim_since.csv', csv([['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], ...[...used].map((id) => ['aim_' + id, ...PAGES[id], READ, 'quoted for figures'])]));
console.log(facts.length, 'records, empty:', empty.join(' '));
console.log(checks.filter((c) => c[7] !== 'agrees').map((c) => c[0] + ' ' + facts.find((f) => f[0] === c[0])[3] + '/' + c[5] + ' ' + c[7]).join(', '));
console.log(facts.filter((f) => f[6] === 'aim_euro').map((f) => f[0] + ' ' + f[3]).join(' '));
await save();
