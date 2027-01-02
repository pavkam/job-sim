// A second reading of company finance, policy rates and inflation targets that were corrected on 2 January 2027.
// node scripts/data/review_corrected_finance.mjs [--write] [--verify] [--detail]
// The files lie in data/raw/g12, see docs/research/review_corrected_finance.md. Without one its records stay open.
import { existsSync, readFileSync } from 'node:fs';
import * as sheets from './lib/company-sheets.mjs';
import { parseLine } from './lib/csv.mjs';
import { key, review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

const RAW = 'data/raw/g12/';
const capital = 'company_capital_borrowed';
const cash = 'company_cash';
const edition = await review([capital, cash, 'policy_rate', 'inflation_target'], 'dev-2', '2027-01-02');
const findings = [];
const summary = {};
const signed = { 2675: 0, 2676: 0, 2677: 0, 2678: 0, 2679: 0 };
const WANTED = { 2675: 2, 2676: 38, 2677: 1, 2678: 4, 2679: 2 };
const percent = (share, count = 4) => sheets.digits(100 * share, count) + '%';
function compare(ticket, fact, second, count, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    findings.push({ id: key(fact), why: 'not in the file, or the file is missing' });
  } else if (sheets.places(second, count) !== Number(fact.value)) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second });
  } else {
    edition.add(fact, second, note, { ...options, rounded: Number(fact.value) });
    signed[ticket]++;
  }
}

function table(name) {
  const path = RAW + name + '.csv';
  if (!existsSync(path)) {
    return [];
  }
  const [head, ...lines] = readFileSync(path, 'utf8').trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.map(line => Object.fromEntries(parseLine(line).map((cell, i) => [names[i], cell])));
}
const group = rows => Map.groupBy(rows, r => r.REF_AREA);
// The OECD sets off what companies owe each other in table 710. Where a country has none, table 720 counts that too.
const TABLES = [
  ['capital_cost/DF_T710R_A', '', true],
  ['capital_cost/DF_T710R_Q', '-Q4', true],
  ['capital_cost/DF_T720R_A', '', false],
  ['capital_cost/DF_T720R_Q', '-Q4', false],
].map(([name, quarter, setOff]) => ({ name, quarter, setOff, rows: group(table(name)) }));
const assets = group(table('banks/oecd'));
const own = (indicator, method) => edition.facts.filter(f => f.indicator === indicator && f.method_id === method);

// ---- 2675 and 2676, what part of companies is paid for with loans and bonds
function sheetOf(rows, country, period, denomination) {
  const of = item => sheets.amount(rows ?? [], { country, period, item, side: 'L', denomination });
  return { bonds: of('F3'), loans: of('F4'), shares: of('F5') };
}
const published = own(capital, 'm_capital_borrowed');
const rebuilt = new Map();
const grossed = [];
const later = [];
for (const fact of published) {
  const { iso3, year } = fact;
  const from = TABLES.find(({ rows, quarter }) => sheets.borrowed(sheetOf(rows.get(iso3), iso3, year + quarter)) !== undefined);
  const share = from && sheets.borrowed(sheetOf(from.rows.get(iso3), iso3, year + from.quarter));
  if (share === undefined || sheets.places(share, 3) !== Number(fact.value)) {
    findings.push({ id: key(fact), why: 'a donor differs', ours: Number(fact.value), second: share });
  }
  if (share !== undefined) {
    rebuilt.set(iso3, sheets.places(share, 3));
    (from.setOff ? [] : grossed).push(iso3);
    (from.quarter ? later : []).push(iso3);
    if (!fact.locator.includes(from.name.split('/').at(-1))) {
      findings.push({ id: key(fact), why: 'names another table', ours: fact.locator, second: from.name });
    }
  }
}
// How much it matters that some count what companies owe each other: the same share from both tables, where a country has both.
const gaps = published
  .map(({ iso3, year }) => [0, 2].map(i => sheets.borrowed(sheetOf(TABLES[i].rows.get(iso3), iso3, year))))
  .filter(pair => pair.every(one => one !== undefined))
  .map(([net, gross]) => gross - net);
summary.sheets = { published: published.length, rebuilt: rebuilt.size, grossed, later, both: gaps.length, usualGap: gaps.length && sheets.median(gaps), largestGap: Math.max(...gaps), smallestGap: Math.min(...gaps) };
const [yearly] = TABLES;
for (const fact of published.filter(f => ['COL', 'HUN'].includes(f.iso3))) {
  const { iso3, year } = fact;
  const all = sheetOf(yearly.rows.get(iso3), iso3, year);
  const national = sheetOf(yearly.rows.get(iso3), iso3, year, 'XDC');
  const fewer = sheets.borrowed({ ...all, loans: national.loans ?? all.loans, bonds: national.bonds ?? all.bonds });
  const mixed = sheets.borrowed({ ...all, bonds: national.bonds ?? all.bonds });
  summary[iso3] = { all, national, share: sheets.borrowed(all), fewer, mixed };
  compare(
    2675,
    fact,
    sheets.borrowed(all),
    3,
    'We read loans, bonds and shares of companies at the end of ' + year + ' again in the OECD’s table 710, consolidated, for contracts in all currencies. Loans and bonds are ' +
      percent(sheets.borrowed(all)) + ' of the three. National money is the unit there, which doesn’t mean that the contracts are in it. With only the loans and bonds in national money it would be ' + percent(fewer),
    { year },
  );
}
const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, { region: r.region, income: r.income_level }]));
const guesses = own(capital, 'm_fill_median');
const complete = rebuilt.size === published.length;
let untouched = 0;
for (const fact of guesses) {
  const donors = fact.iso3 === 'WLD' ? [...rebuilt.keys()] : sheets.alike(fact.iso3, rebuilt.keys(), countries);
  const middle = complete ? sheets.median(donors.map(one => rebuilt.get(one))) : undefined;
  const named = fact.locator.split(').').at(-1).split(',').map(one => one.trim()).toSorted().join();
  if (named !== donors.toSorted().join()) {
    findings.push({ id: key(fact), why: 'other countries', ours: named, second: donors.toSorted().join() });
    continue;
  }
  // The others kept their value and the check that they had.
  if (edition.state(fact) === 'current') {
    if (middle !== undefined && sheets.places(middle, 3) === Number(fact.value)) {
      untouched++;
    } else {
      findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: middle });
    }
    continue;
  }
  const names = [['COL', 'Colombia'], ['HUN', 'Hungary']].filter(([one]) => donors.includes(one)).map(([, name]) => name);
  compare(
    2676,
    fact,
    middle,
    3,
    'We built the share of ' + donors.length + ' countries again from the OECD’s table and took the middle one. ' + names.join(' and ') + (names.length > 1 ? ' are' : ' is') +
      ' among them with the corrected number. The countries are those that the rule asks for. This says that the sum is right, not that the guess is',
  );
}
summary.medians = { all: guesses.length, untouched };

// ---- 2677, the cash of companies
const gdpPath = RAW + 'banks/gdp_lcu.json';
const [gdpHead, gdpRows] = existsSync(gdpPath) ? JSON.parse(readFileSync(gdpPath, 'utf8')) : [undefined, []];
const gdp = (iso3, year) => gdpRows.find(r => r.countryiso3code === iso3 && r.date === year && r.indicator.id === 'NY.GDP.MKTP.CN')?.value;
const held = (iso3, year, denomination) => sheets.amount(assets.get(iso3) ?? [], { country: iso3, period: year, item: 'F2', side: 'A', denomination });
const holders = own(cash, 'm_company_cash');
const overseas = holders.filter(f => f.source_id === 'oecd_fin_bs');
let again = 0;
for (const fact of overseas) {
  const share = held(fact.iso3, fact.year) / gdp(fact.iso3, fact.year);
  if (sheets.places(share, 4) === Number(fact.value)) {
    again++;
  } else {
    findings.push({ id: key(fact), why: 'a donor differs', ours: Number(fact.value), second: share });
  }
}
const colombia = holders.find(f => f.iso3 === 'COL');
const [total, pesos, economy] = [held('COL', colombia.year), held('COL', colombia.year, 'XDC'), gdp('COL', colombia.year)];
compare(
  2677,
  colombia,
  total / economy,
  4,
  'We read the currency and deposits of companies at the end of 2025 again in the OECD’s table 720, not consolidated, for all currencies: ' + sheets.digits(total / 1e12, 5) +
    ' trillion pesos over a GDP of ' + sheets.digits(economy / 1e12, 6) + ' trillion at the World Bank. Money in pesos alone is ' + percent(pesos / economy) + ' of GDP',
  { year: 2025 },
);
const others = own(cash, 'm_banks_fill');
const income = iso3 => countries.get(iso3)?.income;
let right = 0;
for (const fact of others) {
  const same = holders.filter(f => income(f.iso3) === income(fact.iso3));
  const donors = fact.iso3 !== 'WLD' && same.length >= 3 ? same : holders;
  const middle = sheets.median(donors.map(f => Number(f.value)));
  if (sheets.places(middle, 4) === Number(fact.value)) {
    right++;
  } else {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: middle });
  }
}
summary.cash = { updated: gdpHead?.lastupdated, overseas: overseas.length, again, total, pesos, economy, share: total / economy, inPesos: pesos / economy, medians: others.length, right };

// ---- 2678 and 2679, rates and targets as they were reported
const raw = name => (existsSync(RAW + 'bank_rules/' + name) ? readFileSync(RAW + 'bank_rules/' + name, 'utf8') : '');
const words = name =>
  raw(name)
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|#160);/g, ' ')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/\s+/g, ' ');
/** The number that a passage gives, if every other passage is there too. */
function said(text, passage, ...also) {
  const found = passage.exec(text)?.[1];
  return found !== undefined && also.every(one => one.test(text)) ? Number(found) / 100 : undefined;
}
const fact = (iso3, indicator) => edition.known(iso3, indicator);
const reread = { check: 'source_reread', year: 2026 };
{
  const page = words('bhr-rates.html');
  const week = said(page, /One Week Deposit Rate ([\d.]+)/);
  const night = said(page, /O\/N Deposit Rate ([\d.]+)/);
  // The bank's own chart counts months from nought: 11 is December.
  const days = [...raw('bhr-rates.html').matchAll(/new Date\((\d+), (\d+), (\d+)\), ([\d.]+), ([\d.]+)/g)].map(m => m.slice(1).map(Number));
  const [before, now] = days.toSorted((a, b) => Date.UTC(a[0], a[1], a[2]) - Date.UTC(b[0], b[1], b[2])).slice(-2);
  const dated = now?.slice(0, 3).join() === '2026,11,9' && now[3] / 100 === night && now[4] / 100 === week;
  const keyRate = /The 1-week deposit[^.]*key[^.]*\./i.exec(words('bhr-key.html'))?.[0];
  const reported = /overnight deposit interest rate by 25 basis points, from 4\.50% to 4\.75%, effective December 10, 2026/.test(words('bhr-date.html'));
  summary.BHR = { week, night, before, now, keyRate, reported };
  compare(
    2678,
    fact('BHR', 'policy_rate'),
    dated && keyRate && reported ? week : undefined,
    4,
    'The central bank’s page gives ' + percent(week) + ' for one week and ' + percent(night) + ' overnight, and calls the one-week rate its key one. Its chart puts the rise from ' + before?.[4] + '% on 9 December 2026. A newspaper dates the overnight rise to 10 December',
    reread,
  );
}
compare(
  2678,
  fact('PAK', 'policy_rate'),
  said(words('pak.html'), /on Monday kept the policy rate unchanged at (\d+) per cent/, /Published December 14, 2026/),
  4,
  'Dawn reported on Monday 14 December 2026 that the State Bank kept the policy rate at 12%. The bank’s own page was not read',
  reread,
);
compare(
  2678,
  fact('TUN', 'policy_rate'),
  said(words('tun.html'), /a décidé de maintenir inchangé le taux directeur à (\d+)%/, /31 décembre 2026 Par/, /réuni mercredi à Tunis/, /réserve obligatoire de 3% à 10%/),
  4,
  'Webmanagercenter wrote on 31 December 2026 that the board met on Wednesday, 30 December, and kept the rate at 7%. The 10% in the same text is what banks must set aside. The bank’s own page was not read',
  reread,
);
{
  // The digest shows the rate of September 2024. Nothing in our files says that it still held in 2026, which is what the record claims.
  const record = fact('MMR', 'policy_rate');
  const then = said(words('mmr.pdf.txt'), /With effect from 1 September 2024, the CBM has increased the bank rate from 7% to (\d+)%/);
  findings.push({ id: key(record), why: 'only the rate of September 2024 is in the file', ours: Number(record.value), second: then });
}
{
  const text = words('can.html');
  compare(
    2679,
    fact('CAN', 'inflation_target'),
    /committed to its two per cent inflation target/.test(text) && /Posted November 24, 2026/.test(text) ? 0.02 : undefined,
    4,
    'Global News wrote on 24 November 2026 that the central bank “is committed to its two per cent inflation target”. The report gives no band around it, and the record claims none',
    reread,
  );
}
{
  // The saved page holds its menu only, so this finds nothing until somebody supplies the text of the decision.
  const text = words('dom.html');
  summary.DOM = { length: text.length, hasInflation: /inflaci/i.test(text) };
  findings.push({ id: key(fact('DOM', 'inflation_target')), why: 'the saved page has no text of the decision' });
}

for (const [ticket, count] of Object.entries(signed)) {
  console.log(ticket, 'checked', count, 'of', WANTED[ticket]);
}
if (process.argv.includes('--detail')) {
  console.log(JSON.stringify(summary, null, 1));
}
for (const f of findings) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
