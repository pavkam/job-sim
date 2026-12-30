// Since which year each central bank in data/facts/economy_inflation_target.csv has stated an aim for inflation. For the tests with past crises.
// Run: node scripts/data/inflation_aim_since.mjs (RESUME=1 reuses the downloads in data/raw/inflation_aim)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote, readTable } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/inflation_aim/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '120', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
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
const HANDBOOK = {
  ARM: ['Armenia', 2006], BRA: ['Brazil', 1999], CAN: ['Canada', 1991], CZE: ['Czech Republic', 1997], GHA: ['Ghana', 2007], GTM: ['Guatemala', 2005], HUN: ['Hungary', 2001], ISL: ['Iceland', 2001], ISR: ['Israel', 1992], MEX: ['Mexico', 2001], NOR: ['Norway', 2001], ROU: ['Romania', 2005], SRB: ['Serbia', 2009], ZAF: ['South Africa', 2000], KOR: ['South Korea', 1998], SWE: ['Sweden', 1993], THA: ['Thailand', 2000], TUR: ['Turkey', 2006], GBR: ['United Kingdom', 1992],
};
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
  handbook: ['State of the art of inflation targeting, handbook 29', 'Bank of England', 'https://www.bankofengland.co.uk/-/media/boe/files/ccbs/resources/state-of-the-art-inflation-targeting'],
  table: ['Monetary policy frameworks by country and year, 1974 to 2023', 'Heriot-Watt University', B + '2025/01/globalclassification_update_2024_1.xlsx'],
};
const page = (id) => textOf(fetchTo(PAGES[id][2], id));
// ---- the second source: a table that judges each year how a central bank worked. It says what they did, not what they said.
const NAMES = { EMU: 'Euro area', GBR: 'UK', USA: 'USA', KOR: "Korea, Rep (south)", RUS: 'Russia', CZE: 'Czech Republic' };
const names = Object.fromEntries(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c.name_en ?? c.name]));
const table = Object.fromEntries(readXlsx(fetchTo(PAGES.table[2], 'table.xlsx')).slice(1).filter((r) => r[0]).map((r) => [r[0].trim(), r.slice(1, 51)]));
const rowOf = (iso) => table[NAMES[iso]] ?? table[names[iso]];
const firstYear = (iso, test) => {
  const at = rowOf(iso)?.findIndex((k) => test(String(k))) ?? -1;
  return at < 0 ? undefined : 1974 + at;
};
// Codes with an aim for inflation, alone (LIT, FIT ...) or beside another aim (MwIT, IwERT, I&ERT ...)
const AIM = (k) => /IT$|^I[w&]/.test(k);
const wanted = [...new Set(readTable('data/facts/economy_inflation_target.csv').map((r) => r.iso3))];
const euro = new Set(readTable('data/facts/economy_monetary_regime.csv').filter((r) => r.category.endsWith('|EMU')).map((r) => r.iso3));
const facts = [];
const checks = [];
const empty = [];
const used = new Set(['table']);
// In the handbook each country has its name as a line of its own, and further down the line 1.4 with the date.
const handbook = {};
let heading = '';
const lines = page('handbook').split(/\r?\n/).map((l) => l.trim());
lines.forEach((l, i) => {
  if (/^[A-Z][a-z]+( [A-Z][a-z]+)?$/.test(l) && lines.slice(i + 1, i + 12).some((x) => /^1\.1 /.test(x))) {
    heading = l;
  } else if (l.startsWith('1.4 Date IT adopted')) {
    handbook[heading] = (l + ' ' + lines[i + 1]).replace(/ 1\.5 .*/, '');
  }
});
const euroText = page('euro').replace(/\s+/g, ' ');
const add = (iso, year, source, words, note) => {
  used.add(source);
  facts.push([iso, 'inflation_target_since', '', year, 'calendar_year', year, 'aim_' + source, words, 'measured', '', note]);
};
for (const iso of wanted) {
  if (euro.has(iso) && iso !== 'EMU') {
    const joined = firstYear(iso, (k) => k === 'CU');
    const own = firstYear(iso, AIM);
    const said = euroText.match(new RegExp(names[iso] + ' EU member using the euro EU (?:founding )?member (?:since|in) \\d{4} Euro since (\\d{4})'))?.[1];
    if (!said) {
      throw new Error('The page of the European Central Bank does not say when ' + iso + ' joined');
    }
    add(iso, Number(said), 'euro', '"' + names[iso] + ' ... Euro since ' + said + '"', 'The aim of the euro area holds here since then' + (own ? '. The country had an aim of its own before, from about ' + own : ''));
    checks.push([iso, 'inflation_target_since', '', joined ? 'second_source' : 'range', joined ? 'aim_table' : '', joined ?? '', '', joined ? (joined === Number(said) ? 'agrees' : 'differs_open') : 'no_second_source', WHO, READ, joined ? 'The first year in a currency union' : 'The table ends in 2023', '', '']);
    continue;
  }
  if (HANDBOOK[iso]) {
    const [name, year] = HANDBOOK[iso];
    if (!handbook[name]?.includes(String(year))) {
      throw new Error('The handbook does not say ' + year + ' for ' + name + ': ' + JSON.stringify(handbook));
    }
    add(iso, year, 'handbook', name + ', "' + handbook[name].trim() + '"', { ISR: 'Informally since 1992 beside an aim for the exchange rate, fully since June 1997', GHA: 'Informally since 2002, formally since May 2007', SRB: 'Informally since September 2006, formally since January 2009', SWE: 'Announced in January 1993, applied from 1995' }[iso] ?? '');
  } else if (OWN[iso]) {
    const [year, id, words, note] = OWN[iso];
    quoteFrom(page(id), iso, words);
    add(iso, year, id, '"' + words + '"', note);
  } else {
    empty.push(iso);
    continue;
  }
  const year = facts.at(-1)[3];
  const second = firstYear(iso, AIM);
  checks.push([iso, 'inflation_target_since', '', second ? 'second_source' : 'range', second ? 'aim_table' : '', second ?? '', '', second ? (Math.abs(second - year) <= 1 ? 'agrees' : 'differs_explained') : 'no_second_source', WHO, READ, second ? (Math.abs(second - year) <= 1 ? 'The first year with an aim for inflation in the table' : 'The table judges what a bank did, not what it said: it counts from the year in which it finds that the bank steered by an aim and roughly met it') : 'The table knows no year in which this bank steered by an aim for inflation and roughly met it', '', '']);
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
