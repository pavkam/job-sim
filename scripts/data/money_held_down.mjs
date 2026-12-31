// Which central banks kept their money from rising by selling it and buying foreign money while their own rate was near zero, when, and how much they bought.
// Run: node scripts/data/money_held_down.mjs (RESUME=1 reuses the downloads in data/raw/money_held_down)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/money_held_down/';
// Ours, and said wherever it matters: a rate is near zero up to half a percent, for a year or longer,
const NEAR_ZERO = 0.5;
const MONTHS = 12;
// and a bank that bought less than this share of GDP a year in that time didn't hold its money down.
const SMALL = 1;
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const month = (n) => Math.floor((n - 1) / 12) + '-' + String(((n - 1) % 12) + 1).padStart(2, '0');
const number = (m) => Number(m.slice(0, 4)) * 12 + Number(m.slice(5, 7));
const range = (from, to) => Array.from({ length: number(to) - number(from) + 1 }, (_, i) => month(number(from) + i));

// ---- the rates of the central banks, monthly
const zip = fetchTo('https://data.bis.org/static/bulk/WS_CBPOL_csv_col.zip', 'cbpol.zip');
const [rh, ...rr] = execFileSync('unzip', ['-p', zip], { maxBuffer: 1 << 28 }).toString('utf8').trim().split(/\r?\n/).map(parseLine);
const CODE = { AU: 'AUS', CA: 'CAN', CH: 'CHE', CZ: 'CZE', GB: 'GBR', IL: 'ISR', JP: 'JPN', KR: 'KOR', NZ: 'NZL', SE: 'SWE', TH: 'THA', US: 'USA', NO: 'NOR', PL: 'POL', PE: 'PER', CL: 'CHL', XM: 'EUR' };
const rate = {};
for (const r of rr) {
  const iso = CODE[r[rh.indexOf('REF_AREA')]];
  if (r[0] === 'M' && iso) {
    rate[iso] = Object.fromEntries(rh.map((h, i) => [h, r[i]]).filter(([h, v]) => /^\d{4}-\d\d$/.test(h) && h >= '2000-01' && v !== '' && v !== 'NaN').map(([h, v]) => [h, Number(v)]));
  }
}
// ---- what they bought, in percent of a year's GDP, monthly
const bought = {};
const KEYS = Object.values(CODE).filter((c) => c !== 'EUR');
const [fh, ...fr] = readFileSync(fetchTo('https://api.imf.org/external/sdmx/2.1/data/IMF.STA,WPFXI/' + KEYS.join('+') + '.FXI_BROAD_PROXY_GDP+FXI_SPOT_PUB_GDP.M?startPeriod=2000&detail=dataonly', 'fxi.csv', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']), 'utf8').split(/\r?\n/);
const at = Object.fromEntries(parseLine(fh).map((h, i) => [h, i]));
for (const line of fr.filter((l) => l.startsWith('IMF.STA'))) {
  const r = line.split(',');
  if (r[at.OBS_VALUE] !== '') {
    (bought[r[at.COUNTRY] + ' ' + r[at.INDICATOR]] ??= {})[r[at.TIME_PERIOD].replace('M', '')] = Number(r[at.OBS_VALUE]);
  }
}
const perYear = (iso, series, months) => {
  const list = months.map((m) => bought[iso + ' ' + series]?.[m]).filter((x) => x !== undefined);
  return list.length < 0.8 * months.length ? undefined : (12 * list.reduce((a, b) => a + b, 0)) / list.length;
};
const PUBLISHED = 'FXI_SPOT_PUB_GDP';
const ESTIMATE = 'FXI_BROAD_PROXY_GDP';

// ---- the words of the banks: each sentence is looked up again in the page or paper
const read = async (url, file) => {
  const path = fetchTo(url, file);
  const pdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
  const t = pdf ? await pdfText(path) : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  return (Array.isArray(t) ? t.join(' ') : String(t)).replace(/&nbsp;/g, ' ').replace(/&rsquo;|&#8217;/g, '’').replaceAll('\u200b', '').replace(/\s+/g, ' ');
};
const says = async (url, file, sentence) => {
  if (!(await read(url, file)).includes(sentence)) {
    throw new Error('Not in ' + file + ': ' + sentence);
  }
  return '"' + sentence + '"';
};
const SNB = 'https://www.snb.ch/public/asset/en/www-snb-ch/publications/communication/press-releases/';
const words = {
  CHE: [
    await says(SNB + '2009/pre_20090312/publications0_en/pre_20090312.en.pdf', 'snb_2009.pdf', 'the SNB has decided to purchase foreign currency on the foreign exchange market, to prevent any further appreciation of the Swiss franc against the euro'),
    await says(SNB + '2011/pre_20110906/publications0_en/pre_20110906.en.pdf', 'snb_2011.pdf', 'is prepared to buy foreign currency in unlimited quantities'),
  ],
  CZE: [await says('https://www.cnb.cz/en/faq/What-was-the-exchange-rate-commitment', 'cnb.html', 'using foreign exchange interventions to weaken the koruna')],
  ISR: [
    await says('https://boi.org.il/en/communication-and-publications/press-releases/the-immediate-and-persistent-effect-of-the-bank-of-israel-s-foreign-exchange-purchases-on-the-exchange-rate/', 'boi.html', 'monetary instrument aimed at moderating the trend of shekel appreciation'),
    await says('https://boi.org.il/en/communication-and-publications/press-releases/the-committee-declares-in-advance-a-plan-to-purchase-30-billion-over-2021/', 'boi_2021.html', "in order to moderate the negative effect of the shekel’s appreciation"),
  ],
  JPN: [
    await says('https://www.boj.or.jp/en/mopo/diet/d_report/hanki10b.htm', 'boj.html', 'the yen was generally on an upward trend against the U.S. dollar. In this situation, foreign exchange intervention was conducted in September for the first time in six and a half years'),
    await says('https://www.fsa.go.jp/en/conference/minister/2011/20111101.html', 'fsa.html', 'causing the yen to appreciate unilaterally, so the exchange intervention was conducted'),
  ],
};
await says('https://www.ecb.europa.eu/stats/balance_of_payments_and_external/international_reserves/fx_interventions/html/index.en.html', 'ecb.html', 'Thus far it has only intervened in the foreign exchange market in 2000 and 2011');

// ---- the answers
const facts = [];
const checks = [];
const check = (iso, indicator, category, kind, source, second, difference, result, note, year = '', compared = '') => checks.push([iso, indicator, category, kind, source, second, difference, result, WHO, READ, note, year, compared]);
const pct = (x) => (Math.abs(x) < 0.05 ? '0' : x.toFixed(1)) + '%';
// From the month a bank says it began. The end is the month it stopped, or the last month with a purchase before its rate rose.
const EPISODES = {
  CHE: { from: '2009-03', to: '2022-06', series: ESTIMATE, source: 'snb_words', where: 'Press releases of 12 March 2009 and 6 September 2011', more: 'From September 2011 to January 2015 it kept the euro at 1.20 francs or more. It bought on after that, and sold from the third quarter of 2022, when its rate rose' },
  CZE: { from: '2013-11', to: '2017-04', series: PUBLISHED, source: 'cnb_words', where: 'What was the exchange rate commitment', more: 'It kept the euro at about 27 koruna or more' },
  ISR: { from: '2014-07', to: '2022-01', series: PUBLISHED, source: 'boi_words', where: 'Press releases on the effect of the purchases and of 14 January 2021', more: 'It had bought since 2009, also while its rate was higher. A part of the purchases was to make up for the gas it no longer had to import' },
  JPN: { from: '2010-09', to: '2011-11', series: PUBLISHED, source: 'boj_words', where: 'Semiannual Report on Currency and Monetary Control, December 2010; press conference of 1 November 2011 (Financial Services Agency)', more: 'In Japan the finance ministry decides and the central bank carries it out, on a few days only. It did so on a far larger scale from January 2003 to March 2004, when it bought ' + pct((perYear('JPN', PUBLISHED, range('2003-01', '2004-03')) * 15) / 12) + ' of GDP in 15 months. Since 2022 it has bought yen, to stop its money from falling' },
};
const quarters = {};
for (const line of readFileSync(fetchTo('https://data.snb.ch/api/cube/snbfxtr/data/csv/en', 'snb_quarters.csv'), 'utf8').split(/\r?\n/)) {
  const m = /^"(\d{4})-Q(\d)";"T0";"(-?\d+)"/.exec(line);
  if (m) {
    quarters[m[1] + '-Q' + m[2]] = Number(m[3]);
  }
}
const gdp = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/CHE;JPN/indicator/NY.GDP.MKTP.CN?format=json&per_page=200&date=2002:2024', 'gdp.json'), 'utf8'))[1];
const gdpOf = (iso, year) => gdp.find((r) => r.countryiso3code === iso && r.date === String(year)).value;
// Japan's ministry lists each day, in hundreds of millions of yen: buying dollars or euros for yen counts, the opposite is taken off.
let yen = 0;
for (const line of new TextDecoder('shift_jis').decode(readFileSync(fetchTo('https://www.mof.go.jp/english/policy/international_policy/reference/feio/foreign_exchange_intervention_operations.csv', 'mof.csv'))).split(/\r?\n/)) {
  const r = parseLine(line);
  const day = /^(2010|2011)$/.test(r[3] ?? '') && /^\d+$/.test(r[5] ?? '') ? r[3] + '-' + String(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].findIndex((m) => r[4].startsWith(m)) + 1).padStart(2, '0') : '';
  if (day >= '2010-09' && day <= '2011-11') {
    yen += Number(r[6].replace(/,/g, '')) * (/Japanese yen ?\(sold\)/.test(r[8]) ? 1 : -1);
  }
}
const second = {
  JPN: ['mof_operations', (yen * 1e8) / ((gdpOf('JPN', 2010) + gdpOf('JPN', 2011)) / 2) / (15 / 12), 'The list of the finance ministry, day by day, against the GDP of 2010 and 2011', '2011'],
  CZE: ['imf_interventions', perYear('CZE', ESTIMATE, range('2013-11', '2017-04')) / 100, "The IMF's estimate from the reserves also has the money from the European Union that the bank changed", '2017'],
  ISR: ['imf_interventions', perYear('ISR', ESTIMATE, range('2014-07', '2022-01')) / 100, "The IMF's estimate from the reserves", '2022'],
};
for (const [iso, { from, to, series, source, where, more }] of Object.entries(EPISODES)) {
  const months = range(from, to);
  const value = perYear(iso, series, months);
  const top = Math.max(...months.map((m) => rate[iso][m]).filter((x) => x !== undefined));
  const seen = months.filter((m) => rate[iso][m] !== undefined).length;
  if (top > NEAR_ZERO || seen < months.length - 1 || value === undefined || value < SMALL) {
    throw new Error(iso + ' is not what the table of episodes says: highest rate ' + top + ', months with a rate ' + seen + ' of ' + months.length + ', bought ' + value);
  }
  const span = 'From ' + from + ' to ' + to + ', with its rate at ' + top + '% at most. ' + more;
  facts.push([iso, 'money_held_down', 'yes', 1, 'share', to.slice(0, 4), source, where + ': ' + words[iso].join('; '), 'measured', 'm_money_held_down', span]);
  check(iso, 'money_held_down', 'yes', 'second_source', 'imf_interventions', '', '', 'agrees', 'The IMF has purchases of ' + pct(value) + ' of GDP a year for this time', to.slice(0, 4));
  for (const [edge, m] of [['from', from], ['to', to]]) {
    facts.push([iso, 'money_held_down_years', edge, Number(m.slice(0, 4)), 'calendar_year', m.slice(0, 4), source, where, 'measured', '', 'Month: ' + m]);
    check(iso, 'money_held_down_years', edge, 'source_reread', '', '', '', 'agrees', 'The rate of the bank was near zero in every month between, by the list of the Bank for International Settlements');
  }
  facts.push([iso, 'money_held_down_bought', '', round(value / 100), 'share_of_gdp', to.slice(0, 4), 'imf_interventions', 'WPFXI, ' + series + ', months from ' + from + ' to ' + to, series === PUBLISHED ? 'measured' : 'modelled', 'm_money_held_down_bought', series === PUBLISHED ? 'Added up from what the country publishes' : "The IMF's estimate from the reserves, since the bank published no amounts by month"]);
  if (second[iso]) {
    const [id, other, note, year] = second[iso];
    check(iso, 'money_held_down_bought', '', 'second_source', id, round(other), round(100 * (other / (value / 100) - 1), 3), Math.abs(other / (value / 100) - 1) < 0.2 ? 'agrees' : 'differs_explained', note, year);
  }
}
// Switzerland publishes its purchases since 2020. We compare the ten quarters that both have.
const both = Object.keys(quarters).filter((q) => q <= '2022-Q2');
const francs = both.reduce((a, q) => a + quarters[q], 0) * 1e6;
const swiss = francs / ((gdpOf('CHE', 2020) + gdpOf('CHE', 2021) + gdpOf('CHE', 2022) / 2) / 2.5) / (both.length / 4);
const imfSwiss = perYear('CHE', ESTIMATE, range('2020-01', '2022-06')) / 100;
check('CHE', 'money_held_down_bought', '', 'second_source', 'snb_purchases', round(swiss), round(100 * (swiss / imfSwiss - 1), 3), Math.abs(swiss / imfSwiss - 1) < 0.25 ? 'agrees' : 'differs_open', 'Only for 2020 to the middle of 2022, which the bank publishes, beside the estimate of the IMF for the same time', '2022', round(imfSwiss));

// ---- no: a rate near zero for a year or longer, and next to nothing bought
const unclear = {};
for (const iso of KEYS.filter((c) => !EPISODES[c])) {
  const months = Object.keys(rate[iso]).filter((m) => rate[iso][m] <= NEAR_ZERO).sort();
  const spells = [];
  for (const m of months) {
    if (spells.length > 0 && number(m) - number(spells.at(-1).at(-1)) === 1) {
      spells.at(-1).push(m);
    } else {
      spells.push([m]);
    }
  }
  const long = spells.filter((s) => s.length >= MONTHS);
  const values = long.map((s) => [s, perYear(iso, PUBLISHED, s) ?? perYear(iso, ESTIMATE, s), perYear(iso, PUBLISHED, s) === undefined ? ESTIMATE : PUBLISHED]);
  if (values.length === 0 || values.some(([, v]) => v === undefined || v >= SMALL)) {
    unclear[iso] = values.map(([s, v]) => s[0] + '..' + s.at(-1) + ' ' + (v === undefined ? '?' : v.toFixed(2)));
    continue;
  }
  const [last, , series] = values.at(-1);
  facts.push([iso, 'money_held_down', 'no', 1, 'share', last.at(-1).slice(0, 4), 'imf_interventions', 'WPFXI, ' + series + ', months with a rate of at most ' + NEAR_ZERO + '%', series === PUBLISHED ? 'measured' : 'modelled', 'm_money_held_down', 'Its rate was near zero ' + values.map(([s]) => 'from ' + s[0] + ' to ' + s.at(-1)).join(' and ') + '. It bought ' + values.map(([, v]) => pct(v)).join(' and ') + ' of GDP a year' + (iso === 'SWE' ? '. In January 2016 it took the decision that would have let it buy' : '')]);
  check(iso, 'money_held_down', 'no', 'range', '', '', '', 'no_second_source', 'The rate is from the Bank for International Settlements, the purchases from the IMF. We have not read the words of this bank');
}
for (const r of readTable('data/facts/economy_monetary_regime.csv').filter((x) => x.indicator === 'monetary_regime' && x.category.endsWith('|EMU'))) {
  facts.push([r.iso3, 'money_held_down', 'no', 1, 'share', '2022', 'ecb_interventions', 'Foreign exchange interventions: "Thus far it has only intervened in the foreign exchange market in 2000 and 2011"', 'measured', 'm_money_held_down', 'The euro. In 2011 the European Central Bank bought euros for yen, for 700 million euros. Its rate was near zero from 2013 to 2022']);
  check(r.iso3, 'money_held_down', 'no', 'range', '', '', '', 'no_second_source', 'The European Central Bank itself publishes every purchase');
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_money_held_down.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_money_held_down.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync(
  'data/sources/money_held_down.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['imf_interventions', 'Foreign exchange intervention, published and estimated (Adler, Chang, Mano and Shao)', 'International Monetary Fund', 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,WPFXI/', READ, 'IMF data terms: free to use with attribution'],
    ['snb_words', 'Press releases of 12 March 2009 and 6 September 2011', 'Swiss National Bank', SNB + '2011/pre_20110906/publications0_en/pre_20110906.en.pdf', READ, 'quoted for figures'],
    ['snb_purchases', 'Foreign exchange transactions by quarter', 'Swiss National Bank', 'https://data.snb.ch/en/topics/snb/cube/snbfxtr', READ, 'quoted for figures'],
    ['cnb_words', 'What was the exchange rate commitment?', 'Czech National Bank', 'https://www.cnb.cz/en/faq/What-was-the-exchange-rate-commitment', READ, 'quoted for figures'],
    ['boi_words', 'The Committee declares in advance a plan to purchase $30 billion over 2021', 'Bank of Israel', 'https://boi.org.il/en/communication-and-publications/press-releases/the-committee-declares-in-advance-a-plan-to-purchase-30-billion-over-2021/', READ, 'quoted for figures'],
    ['boj_words', 'Semiannual Report on Currency and Monetary Control, December 2010', 'Bank of Japan', 'https://www.boj.or.jp/en/mopo/diet/d_report/hanki10b.htm', READ, 'quoted for figures'],
    ['mof_operations', 'Foreign Exchange Intervention Operations, day by day', 'Ministry of Finance, Japan', 'https://www.mof.go.jp/english/policy/international_policy/reference/feio/index.html', READ, 'quoted for figures'],
    ['ecb_interventions', 'Foreign exchange interventions', 'European Central Bank', 'https://www.ecb.europa.eu/stats/balance_of_payments_and_external/international_reserves/fx_interventions/html/index.en.html', READ, 'ECB terms: free to use with attribution'],
  ]),
);
writeFileSync(
  'data/methods/money_held_down.csv',
  csv([
    ['method_id', 'title', 'explanation', 'formula', 'inputs'],
    ['m_money_held_down', 'Did the central bank keep its money from rising?', "A central bank can print its own money without end. So when its rate can hardly fall any further, it can still sell its money and buy that of others, and keep its own from rising. Some banks did, most didn't.\n\nWe say yes where the bank or the state itself said that it bought to stop the rise, and its own rate was at most half a percent all that time. We say no where the rate was that low for a year or longer and the bank bought less than one percent of GDP a year. Both limits are ours.\n\nWhere a bank bought more than that and we couldn't read why, or where the rate never was that low, there is no answer. Countries that tie their money to another, such as Denmark and Hong Kong, aren't here: they buy and sell to keep the tie.", '', ''],
    ['m_money_held_down_bought', 'How much it bought a year', "The foreign money that the central bank bought in the months in which it held its own money down, less what it sold, as a share of the country's GDP, for a year.\n\nMost countries publish it. For Switzerland we take the estimate of the IMF, which reads it from the reserves without the gains and losses in value.", '12 x sum of the monthly purchases / number of months', ''],
  ]),
);
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = [['m_money_held_down_bought', 'b = \\dfrac{12}{T} \\sum_{t=1}^{T} \\dfrac{F_t}{Y}', 'b: foreign money bought a year, as a share of GDP [money_held_down_bought] | F_t: foreign money bought less sold in month t | Y: GDP of a year | T: number of months', '', '']].filter((m) => !have.includes('\n' + m[0] + ','));
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
console.log(facts.filter((f) => f[1] === 'money_held_down_bought').map((f) => f[0] + ' ' + f[3] + ' ' + f[7].slice(-22)).join('\n'));
console.log('no:', facts.filter((f) => f[2] === 'no').map((f) => f[0]).join(' '), '\nno answer:', JSON.stringify(unclear));
console.log(checks.filter((c) => c[5] !== '').map((c) => [c[0], c[4], c[5], c[6], c[7], c[12]].join(' ')).join('\n'));
await save();
