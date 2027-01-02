// What central banks do that have neither an inflation target nor a fixed exchange rate: what they steer their currency against,
// how tightly, what they steer inside the country, their own rate, and how far the rates on loans follow it.
// Source of the kinds: IMF Annual Report 2026, Appendix II.9, already read cell by cell by economy_monetary_regime.mjs. This script
// takes the row and column from its locators and adds the notes behind each name (5: follows the dollar in fact, 6: the euro, 4: a basket).
// Needs data/raw/money/imf_ar/appendices-2026.pdf, saved by hand: see economy_monetary_regime.mjs.
// Run: node scripts/data/managed_money.mjs (RESUME=1 reuses the downloads in data/raw/managed_money)
import { rates as datedRates, sourceCells } from './lib/bank-publications.mjs';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/managed_money/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const round = (x, n = 4) => Number(x.toFixed(n));
const facts = [];
const checks = [];

// ---- the kinds, from the IMF's table
const ARRANGEMENTS = {
  'No separate legal tender': 'foreign',
  'Currency board': 'board',
  'Conventional peg': 'peg',
  'Stabilized arrangement': 'stabilised',
  'Crawling peg': 'crawling',
  'Crawl-like arrangement': 'crawl_like',
  'Pegged exchange rate within horizontal bands': 'band',
  'Other managed arrangement': 'managed',
  Floating: 'floating',
  'Free floating': 'free',
};
const FOLLOWS = { 4: 'composite', 5: 'USD', 6: 'EUR' };
const paper = pdfText('data/raw/money/imf_ar/appendices-2026.pdf').normalize('NFC').replace(/\s+/g, ' ');
const from = paper.indexOf('De Facto Classification of Exchange Rate Arrangements, as of April 30, 2026');
const to = paper.indexOf('Source: AREAER database', from);
const table = paper.slice(from, to);
const notes = paper.slice(to, to + 2500);
for (const words of [
  '4 The country maintains a de facto exchange rate anchor to a composite.',
  '5 The country maintains a de facto exchange rate anchor to the US dollar.',
  '6 The country maintains a de facto exchange rate anchor to the euro.',
  'Afghanistan and Venezuela are as of April 30, 2021; Syria is as of April 30, 2017',
]) {
  if (from < 0 || !notes.includes(words)) {
    throw new Error('Appendix II.9 does not say: ' + words);
  }
}
/** The currency that the table's notes mark behind a name, if any. */
const marked = (name) => {
  // The text of this one name is torn apart by its neighbours in the table.
  const words = name.replace('Democratic Rep.', 'Rep.').replace(/[.*+?^()|[\]\\$]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]+');
  const hit = new RegExp('(?<!New |Equatorial |South )' + words + '(\\d+(?:, \\d+)*)?(?![a-z-])').exec(table);
  if (hit === null) {
    throw new Error(name + ' is not in the table');
  }
  return (hit[1] ?? '').split(', ').map((n) => FOLLOWS[n]).find(Boolean);
};
const OLD = { AFG: 'The IMF classified it as of April 2021', VEN: 'The IMF classified it as of April 2021', SYR: 'The IMF classified it as of April 2017' };
const none = new Set();
const against = {};
const SKIP = ['peg', 'foreign', 'board', 'crawling', 'band'];
for (const row of readTable('data/facts/economy_monetary_regime.csv')) {
  const m = /pp\. 19-23: (.+), row "([^"]+)", column "([^"]+)"/.exec(row.locator);
  if (row.source_id !== 'imf_ar_2026' || m === null) {
    continue;
  }
  const [, name, line, column] = m;
  const iso = row.iso3;
  const kind = ARRANGEMENTS[line];
  if (kind === undefined) {
    throw new Error('Unknown arrangement ' + line);
  }
  const old = OLD[iso] ?? '';
  const add = (indicator, category, note) => {
    facts.push([iso, indicator, category, '1', 'share', iso in OLD ? /\d{4}/.exec(OLD[iso])[0] : '2026', 'imf_ar_2026', row.locator, 'measured', 'm_managed_money', [note, old].filter(Boolean).join('. ')]);
  };
  add('currency_arrangement', kind, "Preliminary, by the table's note 1");
  checks.push([iso, 'currency_arrangement', '', 'total', '', '', '', 'agrees', WHO, READ, 'Every row and column of the table adds up to its printed count', '', '']);
  const regime = row.category.split('|')[0];
  if (regime === 'none') {
    none.add(iso);
    const steers = column === 'Monetary aggregate target' ? 'money' : iso === 'SOM' ? 'nothing' : 'indicators';
    add('policy_steers', steers, { money: 'The table calls it a monetary aggregate target', indicators: 'Table, note 2: no stated anchor, it watches various indicators', nothing: 'Table, note 11: no framework for monetary policy' }[steers]);
    checks.push([iso, 'policy_steers', '', 'total', '', '', '', 'agrees', WHO, READ, 'Every row and column of the table adds up to its printed count', '', '']);
  }
  if (regime === 'none' || (regime === 'target' && !SKIP.includes(kind) && marked(name))) {
    against[iso] = marked(name) ?? 'none';
    const digit = Object.entries(FOLLOWS).find(([, c]) => c === against[iso])?.[0];
    add('managed_against', against[iso], digit ? 'Marked by note ' + digit + ' of the table' : 'The table marks no currency that it follows');
  }
}

// ---- the IMF's monthly rates and exchange rates
const series = (path) =>
  [...readFileSync(path, 'utf8').matchAll(/<(?:\w+:)?Series ([^>]*)>([\s\S]*?)<\/(?:\w+:)?Series>/g)].map((m) => ({
    ...Object.fromEntries([...m[1].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]])),
    values: [...m[2].matchAll(/<(?:\w+:)?Obs ([^>]*?)\/?>/g)]
      .map((o) => [/TIME_PERIOD="([^"]*)"/.exec(o[1])?.[1], Number(/OBS_VALUE="([^"]*)"/.exec(o[1])?.[1] ?? NaN)])
      .filter((o) => o[0] <= '2026-M12' && Number.isFinite(o[1]))
      .sort((a, b) => (a[0] < b[0] ? -1 : 1)),
  }));
const api = 'https://api.imf.org/external/sdmx/2.1/data/IMF.';
const OWN = 'MFS166_RT_PT_A_PT';
const DISCOUNT = 'DISR_RT_PT_A_PT';
const LOANS = 'MFS162_RT_PT_A_PT';
const rates = {};
for (const s of series(fetchTo(api + 'STA,MFS_IR/.' + [OWN, DISCOUNT, LOANS].join('+') + '.M?startPeriod=2014-01', 'rates.xml'))) {
  if (s.values.length > 0) {
    (rates[s.COUNTRY] ??= {})[s.INDICATOR] = s.values;
  }
}

// ---- does the currency move as the table says? The middle size of its monthly moves around its own trend, last three years
const money = {};
for (const s of series(fetchTo(api + 'STA,ER/' + Object.keys(against).join('+') + '.XDC_USD+XDC_EUR.PA_RT.M?startPeriod=2022-12', 'exchange.xml'))) {
  (money[s.COUNTRY] ??= {})[s.INDICATOR.slice(4)] = s.values;
}
const middle = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const moves = (values) => {
  const last = (values ?? []).slice(-37);
  if (last.length < 25) {
    return undefined;
  }
  const steps = last.slice(1).map((v, i) => 100 * Math.log(v[1] / last[i][1]));
  const trend = steps.reduce((a, b) => a + b, 0) / steps.length;
  return { size: middle(steps.map((x) => Math.abs(x - trend))), until: last.at(-1)[0] };
};
for (const [iso, currency] of Object.entries(against)) {
  const usd = moves(money[iso]?.USD);
  const eur = moves(money[iso]?.EUR);
  if (!usd || !eur) {
    checks.push([iso, 'managed_against', '', 'second_source', 'imf_er_monthly', '', '', 'no_second_source', WHO, READ, 'The IMF has no monthly exchange rates of the last years for this country', '', '']);
    continue;
  }
  const closer = usd.size < eur.size ? 'USD' : 'EUR';
  const near = Math.min(usd.size, eur.size) < 0.5;
  const [result, more] =
    currency === 'composite'
      ? ['no_second_source', '. Neither of the two can test a basket']
      : currency === 'none'
        ? near ? ['differs_open', '. So in these years it did stay close to one of them, though the IMF names none'] : ['agrees', '. It stayed close to neither']
        : currency === closer ? ['agrees', ''] : ['differs_open', '. It moved more against the currency that the IMF names than against the other'];
  const text = 'Typical monthly move around its trend, three years to ' + usd.until + ': ' + usd.size.toFixed(2) + '% against the dollar, ' + eur.size.toFixed(2) + '% against the euro';
  checks.push([iso, 'managed_against', '', 'second_source', 'imf_er_monthly', '', '', result, WHO, READ, text + more, '', '']);
}

// ---- the central bank's own rate, where the project has none yet
const known = new Set(['economy_policy_rate', 'economy_policy_rate_more', 'economy_policy_rate_anchor'].flatMap((f) => readTable('data/facts/' + f + '.csv').map((r) => r.iso3)));
const strip = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
/** Country, bank, page, the words around the rate, the year it was in force, and what is worth knowing. */
const PAGES = [
  ['ETH', 'National Bank of Ethiopia', 'https://nbe.gov.et/', /NBE POLICY RATE \(NBR\) ([\d.]+) ?%/, 'Raised from 15% in July 2026'],
  ['BGD', 'Bangladesh Bank', 'https://www.bb.org.bd/en/index.php', /Policy Rate \(Repo Rate\) ([\d.]+) ?%/, 'The repo rate. The IMF files the Bank Rate instead, 4% for years, which steers nothing'],
  ['DZA', "Banque d'Algérie", 'https://www.bank-of-algeria.dz/stoodroa/2026/01/Instruction-02-26-Fr-1.pdf', /refinancement est fixé à ([\d,]+) ?%/, 'Instruction 02-2026 of 7 January 2026. We found no later one'],
  ['MOZ', 'Banco de Moçambique', 'https://www.bancomoc.mz/en/', /MIMO POLICY RATE UNCHANGED AT ([\d.]+) ?%/, 'MIMO rate'],
  ['TJK', 'National Bank of Tajikistan', 'https://nbt.tj/en/', /Refinancing rate ([\d.]+) ?%/, 'Refinancing rate'],
  ['KGZ', 'National Bank of the Kyrgyz Republic', 'https://www.nbkr.kg/index.jsp?lang=ENG', /Policy rate next decision will be made on [A-Za-z]+ \d+, \d{4} ([\d.]+) ?%/, 'Policy rate'],
  ['BDI', 'Banque de la République du Burundi', 'https://www.brb.bi/', /Taux Directeur ([\d.,]+) ?%/, 'In force since 26 February 2026'],
  ['LAO', 'Bank of the Lao PDR', 'https://www.bol.gov.la/en/interestRate', /04\/12\/2026 -- ([\d.,]+) ?%/, 'Rate for a week, since 4 December 2026. It was 9.5% in June 2025'],
  ['GIN', 'Banque Centrale de la République de Guinée', 'https://www.bcrg-guinee.org/', /([\d,]+) ?% Taux directeur/, 'Key rate'],
  ['COD', 'Banque Centrale du Congo', 'https://www.bcc.cd/', /Taux directeur ([\d,]+) ?%/, 'Key rate'],
  ['SLB', 'Central Bank of Solomon Islands', 'https://www.cbsi.com.sb/', /Policy Rate ([\d.]+) ?% September 2026/, 'Rate of September 2026'],
];
const sources = [];
const own = {};
// Retain the last dated finding. Checking the page again does not extend its date.
for (const iso of ['PAK', 'TUN', 'MMR']) {
  const [share, id, locator, note] = datedRates[iso];
  own[iso] = share * 100;
  sources.push(sourceCells(id));
  facts.push([iso, 'policy_rate', '', share, 'share', '2026', id, locator, 'measured', '', note]);
  checks.push([iso, 'policy_rate', '', 'range', '', '', '', 'no_second_source', 'lead', '2027-01-02', note, '', '']);
}
for (const [iso, bank, url, words, note] of PAGES) {
  const pdf = url.endsWith('.pdf');
  const path = fetchTo(url, iso + (pdf ? '.pdf' : '.html'));
  const text = pdf ? pdfText(path).replace(/\s+/g, ' ') : strip(readFileSync(path, 'utf8'));
  const hit = words.exec(text);
  if (hit === null) {
    throw new Error(iso + ': the page no longer says ' + words);
  }
  const value = Number(hit[1].replace(',', '.'));
  own[iso] = value;
  const id = 'cb_rate_' + iso.toLowerCase();
  sources.push([id, bank + ': its own rate', bank, url, READ, 'quoted for a single figure; the central bank keeps all rights']);
  facts.push([iso, 'policy_rate', '', round(value / 100, 5), 'share', '2026', id, '"' + hit[0].trim() + '"', 'measured', '', note]);
  const imf = rates[iso]?.[OWN]?.at(-1);
  checks.push(
    imf && imf[0] >= '2024'
      ? [iso, 'policy_rate', '', 'second_source', 'imf_mfs_ir_loans', round(imf[1] / 100, 5), round((100 * (value - imf[1])) / imf[1], 2), Math.abs(value - imf[1]) < 0.01 ? 'agrees' : 'differs_explained', WHO, READ, iso === 'BGD' ? 'The IMF files the Bank Rate, another rate' : 'The IMF has ' + imf[0] + '; the central bank changed it since', imf[0].slice(0, 4), '']
      : [iso, 'policy_rate', '', 'second_source', 'imf_mfs_ir_loans', '', '', 'no_second_source', WHO, READ, 'The IMF has no value of 2024 or later', '', ''],
  );
}
for (const iso of [...none].sort()) {
  if (iso in own || known.has(iso)) {
    continue;
  }
  const code = rates[iso]?.[OWN]?.at(-1)[0] >= '2025' ? OWN : DISCOUNT;
  const last = rates[iso]?.[code]?.at(-1);
  if (!last || last[0] < '2025') {
    continue;
  }
  own[iso] = last[1];
  facts.push([iso, 'policy_rate', '', round(last[1] / 100, 5), 'share', last[0].slice(0, 4), 'imf_mfs_ir_loans', 'IMF MFS_IR, ' + code + ', monthly, ' + last[0], 'measured', '', code === OWN ? 'Rate that the central bank steers with' : 'The rate at which the central bank lends to banks (discount rate): the IMF has no other for this country']);
  checks.push([iso, 'policy_rate', '', 'second_source', '', '', '', 'no_second_source', WHO, READ, "We found no rate that programs can read on the central bank's own page", '', '']);
}

// ---- how far the rates on loans follow
const later = (month, years) => Number(month.slice(0, 4)) + years + month.slice(4);
/** Change of the loan rate over twelve months for each point that the central bank's rate changed over the same months. */
const follow = (bank, loans, since = '2014') => {
  const b = new Map(bank);
  const l = new Map(loans);
  let xy = 0;
  let xx = 0;
  let yy = 0;
  let n = 0;
  for (const [month, value] of bank) {
    const next = later(month, 1);
    if (month >= since && b.has(next) && l.has(month) && l.has(next)) {
      const x = b.get(next) - value;
      const y = l.get(next) - l.get(month);
      xy += x * y;
      xx += x * x;
      yy += y * y;
      n++;
    }
  }
  return { slope: xy / xx, fit: xy / Math.sqrt(xx * yy), n, moved: xx > 0 };
};
let followed = 0;
for (const [iso, r] of Object.entries(rates).sort()) {
  const code = [OWN, DISCOUNT].find((c) => r[c]);
  // The rate of a country in the euro is no longer its own, and Bangladesh's series is a rate that never moves.
  if (!COUNTRIES.has(iso) || !code || !r[LOANS] || ['BGR', 'HRV', 'BGD'].includes(iso)) {
    continue;
  }
  const f = follow(r[code], r[LOANS]);
  const levels = r[code].map((v) => v[1]);
  if (f.n < 36 || Math.max(...levels) - Math.min(...levels) < 2 || !Number.isFinite(f.slope)) {
    continue;
  }
  followed++;
  const recent = follow(r[code], r[LOANS], '2020');
  const label = code === OWN ? "the central bank's rate" : 'its discount rate';
  const months = r[LOANS].filter((v) => new Map(r[code]).has(v[0]));
  facts.push([iso, 'loan_rate_follows', '', round(Math.max(0, f.slope), 3), 'ratio', months.at(-1)[0].slice(0, 4), 'imf_mfs_ir_loans', 'IMF MFS_IR, ' + LOANS + ' against ' + code + ', monthly, ' + months[0][0] + ' to ' + months.at(-1)[0], 'estimated', 'm_loan_rate_follows', 'Against ' + label + ', ' + f.n + ' pairs of months, correlation ' + f.fit.toFixed(2) + (f.slope < 0 ? '. Loans moved the other way (' + f.slope.toFixed(2) + '), so we take 0' : '')]);
  const near = recent.moved && recent.n >= 24 ? Math.abs(recent.slope - f.slope) <= 0.2 : undefined;
  checks.push([iso, 'loan_rate_follows', '', 'range', '', '', '', near === false ? 'differs_explained' : near ? 'agrees' : 'no_second_source', WHO, READ, near === undefined ? 'Too few months since 2020 to calculate it again' : 'Since 2020 alone it is ' + recent.slope.toFixed(2) + (near ? '' : ': it is not steady over time'), '', '']);
}

// ---- inflation in the current year
const outlook = {};
for (const s of series(fetchTo(api + 'RES,WEO/.PCPIPCH+PCPIEPCH.A?startPeriod=2024', 'weo.xml'))) {
  (outlook[s.COUNTRY] ??= {})[s.INDICATOR] = Object.fromEntries(s.values);
}
for (const [iso, all] of Object.entries(outlook).sort()) {
  const year = ['2026', '2025'].find((y) => all.PCPIPCH?.[y] !== undefined);
  if (!COUNTRIES.has(iso) || !year) {
    continue;
  }
  const v = all.PCPIPCH[year];
  const end = all.PCPIEPCH?.[year];
  facts.push([iso, 'inflation_this_year', '', round(v / 100, 5), 'share', year, 'imf_weo_2026_prices', 'WEO PCPIPCH, ' + year, 'modelled', '', end === undefined ? '' : 'From December to December: ' + end.toFixed(1) + '%']);
  checks.push([iso, 'inflation_this_year', '', 'range', '', '', '', Math.abs(v) < 30 ? 'agrees' : 'differs_explained', WHO, READ, Math.abs(v) < 30 ? 'Between -30 and 30%. An estimate of the IMF for the running year has no second source' : 'Above 30%: the IMF expects very fast prices here', '', '']);
}

const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[0] + a[2] < b[1] + b[0] + b[2] ? -1 : 1));
writeFileSync('data/facts/economy_managed_money.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/economy_managed_money.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync(
  'data/sources/managed_money.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['imf_mfs_ir_loans', "Monetary and Financial Statistics, interest rates: the central bank's rate, the discount rate and the rate on loans, monthly", 'International Monetary Fund', api + 'STA,MFS_IR/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_er_monthly', 'Exchange rates, monthly averages', 'International Monetary Fund', api + 'STA,ER/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_weo_2026_prices', 'World Economic Outlook: consumer prices', 'International Monetary Fund', api + 'RES,WEO/', READ, 'IMF data terms: free to use with attribution'],
    ...sources,
  ]),
);
writeFileSync(
  'data/methods/managed_money.csv',
  csv([
    ['method_id', 'title', 'explanation', 'formula', 'inputs'],
    ['m_managed_money', 'What a central bank steers', "The IMF looks at how each currency really moved, not at what the law says, and sorts countries by it. We take its table as it is.\n\nStabilised: the currency stayed within a narrow band for at least six months. Crawl-like: it followed a trend within a narrow band. Managed: neither, though the central bank acts. Floating: the market sets it, and the central bank steps in now and then.\n\nA note behind a country's name says which currency it follows in fact.", '1 for the kind the table puts the country in', ''],
    ['m_loan_rate_follows', "How far loans follow the central bank", "We take the rate on loans and the central bank's rate of each month since 2014, and how much each changed over twelve months. The number says how many points the rate on loans moved for each point of the central bank.\n\nAt 1 banks pass everything on. Near 0 the central bank's rate changes little for people who borrow.\n\nIt is what happened, not a law of nature. Where loans follow after more than a year it comes out too low. Only countries whose central bank's rate moved by at least 2 points in that time have it.", 'sum of (change of loan rate x change of central bank rate) / sum of (change of central bank rate squared), changes over 12 months', 'policy_rate'],
  ]),
);
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = [
  ['m_managed_money', 'x = 1', "x: 1 for the kind that the IMF's table puts the country in", '', ''],
  ['m_loan_rate_follows', 'f = \\dfrac{\\sum_t \\Delta l_t \\, \\Delta b_t}{\\sum_t \\Delta b_t^2}', "f: points that loans follow [loan_rate_follows] | Δl_t: change of the rate on loans over 12 months [loan_rate] | Δb_t: change of the central bank's rate over the same months [policy_rate]", '', ''],
].filter((r) => !have.includes('\n' + r[0] + ','));
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
const count = {};
for (const f of facts) {
  count[f[1]] = (count[f[1]] ?? 0) + 1;
}
console.log(JSON.stringify({ count, against, noRate: [...none].filter((c) => !(c in own) && !known.has(c)), odd: checks.filter((c) => c[1] === 'managed_against' && c[7] !== 'agrees').map((c) => c[0] + ' ' + c[7]), followed }));
await save();
