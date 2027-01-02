// A second reading of records on what a country's money hangs on, what its bank aims at, and the rates it sets.
// node scripts/data/review_money.mjs [--write] [--verify] [--detail]
// The tables and pages lie in data/raw/g9, see docs/research/review_money.md for where each comes from. Without one its records stay open.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { key, review } from './lib/review-edition.mjs';
import { parseLine } from './lib/csv.mjs';
import * as money from './lib/money-review.mjs';
import { AIMS, DOUBTS, FRANCS, LAWS, NOTES, NUMBERS, SHARED, YEARS } from './lib/money-passages.mjs';

const RAW = 'data/raw/g9/';
const IMF_TABLE = RAW + 'money/imf_ar/appendices-2026.pdf';
const TICKETS = {
  2333: ['money_aim', 'inflation_target', 'inflation_target_since', 'bank_aim_by_law', 'bank_decided_by', 'bank_moves', 'bank_price_target', 'price_goal', 'basket_weight'],
  2334: ['currency_arrangement', 'managed_against', 'policy_steers', 'monetary_regime', 'inflation_this_year', 'inflation', 'loan_rate_follows', 'money_held_down', 'money_held_down_years', 'money_held_down_bought', 'money_may_leave'],
  2335: ['policy_rate', 'policy_rate_abroad', 'inflation_expected', 'anchor_currency'],
};
const RATES_2334 = f => f.indicator === 'policy_rate' && (/^(cb_rate|cbc_tw)/.test(f.source_id) || f.source_id === 'imf_mfs_ir_loans');
const ticketOf = f => (RATES_2334(f) ? '2334' : Object.keys(TICKETS).find(t => TICKETS[t].includes(f.indicator)));
const edition = await review(Object.values(TICKETS).flat(), 'dev-2', '2027-01-02');
const others = await review(['gdp', 'exports', 'imports'], 'dev-2', '2027-01-02');
/** Records of the same indicators that other tasks hold. */
const SOURCES = {
  inflation: ['imf_weo'],
  monetary_regime: ['imf_ar_2026', 'cbc_tw_press'],
};
const mine = f => !(SOURCES[f.indicator] && !SOURCES[f.indicator].includes(f.source_id)) && !(f.indicator === 'policy_rate' && f.source_id === 'ours_fill');
// These decisions and targets changed sources after this reading. Check the revised editions separately.
const revised = f =>
  (f.indicator === 'policy_rate' && ['BHR', 'MMR', 'PAK', 'TUN'].includes(f.iso3)) ||
  (f.indicator === 'inflation_target' && ['CAN', 'DOM'].includes(f.iso3));
const open = edition.facts.filter(f => mine(f) && !revised(f) && edition.state(f) !== 'current');
const findings = [];
const leave = (fact, why) => findings.push({ id: key(fact), why });
const of = (...names) => open.filter(f => names.includes(f.indicator));
const reread = { check: 'source_reread' };
function compare(fact, second, rounded, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    leave(fact, 'not in the table, or kept back there');
  } else if (!options.result && Math.abs(rounded - Number(fact.value)) > 1e-12) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: rounded });
  } else {
    edition.add(fact, second, note, { rounded, ...options });
  }
}
const run = (program, ...rest) => execFileSync(program, rest, { encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] });
const has = name => existsSync(RAW + name);
const csv = name => {
  const [head, ...lines] = readFileSync(RAW + name, 'utf8').trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.map(line => Object.fromEntries(parseLine(line).map((v, i) => [names[i], v])));
};
const LETTERS = { amp: '&', nbsp: ' ', quot: '"', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '-', eacute: 'é', egrave: 'è', agrave: 'à', ecirc: 'ê', oacute: 'ó', iacute: 'í', aacute: 'á', ccedil: 'ç' };
const plain = text =>
  text
    .replace(/<(script|style)[^>]*>[^]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&([a-z]+);/g, (whole, name) => LETTERS[name] ?? whole)
    .replace(/&#(x?)([\da-f]+);/gi, (_, hex, code) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
    .replace(/\s+/g, ' ');
const pages = new Map();
/** The words of a page or a PDF on one line. */
function words(name) {
  if (!pages.has(name)) {
    const pdf = has(name) && readFileSync(RAW + name).subarray(0, 4).toString() === '%PDF';
    pages.set(name, pdf ? run('pdftotext', RAW + name, '-').replace(/\s+/g, ' ') : has(name) ? plain(readFileSync(RAW + name, 'utf8')) : '');
  }
  return pages.get(name);
}
/** Without spaces and with one kind of quotation mark, so that a line break in a PDF doesn't hide a passage. */
const tight = text => text.replace(/\s+/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').toLowerCase();
const amount = text => Number(text.replace(',', '.'));

// ---- 2334, the IMF's table of what each money hangs on
const COLUMNS = [
  ['Exchange rate anchor, US dollar', 37],
  ['Exchange rate anchor, euro', 25],
  ['Exchange rate anchor, composite', 8],
  ['Exchange rate anchor, other', 11],
  ['Monetary aggregate target', 24],
  ['Inflation-targeting framework', 48],
  ['Other', 42],
].map(([column, count]) => ({ column, count }));
const ROWS = {
  20: [['foreign', 'No', '(15)'], ['board', 'Currency', '(12)'], ['peg', 'Conventional', '(40)']],
  21: [['stabilised', 'Stabilized', '(25)'], ['crawling', 'Crawling', '(1)'], ['crawl_like', 'Crawl-like', '(25)'], ['band', 'Pegged', '(1)']],
  22: [['managed', 'Other', '(11)'], ['floating', 'Floating', '(34)']],
  23: [['free', 'Free', '(31)']],
};
const AGAINST = { 4: 'composite', 5: 'USD', 6: 'EUR' };
const places = existsSync(IMF_TABLE)
  ? Object.entries(ROWS).map(([page, rows]) =>
      money.tablePage(
        money.wordsOf(run('pdftotext', '-bbox', '-f', page, '-l', page, IMF_TABLE, '-')),
        rows.map(([row, first, last]) => ({ row, first, last })),
        COLUMNS,
      ),
    )
  : [];
const named = /19-23: (.+), row "([^"]+)", column "([^"]+)"/;
const counted = { rows: {}, columns: {} };
function placeOf(fact) {
  const [, name] = named.exec(fact.locator) ?? [];
  const found = name ? places.flatMap(page => page(name)) : [];
  return found.length === 1 ? found[0] : undefined;
}
for (const fact of edition.facts.filter(f => f.indicator === 'currency_arrangement')) {
  const place = placeOf(fact);
  if (place) {
    counted.rows[place.row] = (counted.rows[place.row] ?? 0) + 1;
    counted.columns[place.column] = (counted.columns[place.column] ?? 0) + 1;
  }
}
const OLD = 'The IMF rated it years ago and has not done so since, as its note says. ';
const readsPlace = 'We read the row and the column from the place of the name on the page. ';
for (const fact of open.filter(f => f.source_id === 'imf_ar_2026')) {
  const place = placeOf(fact);
  if (!place) {
    leave(fact, 'the name stands nowhere or more than once in the table');
    continue;
  }
  const age = place.marks.some(m => [10, 11].includes(m)) ? OLD : '';
  const said = named.exec(fact.locator)[3];
  let same = place.column === said || place.column.startsWith(said);
  let note;
  if (fact.indicator === 'currency_arrangement') {
    same &&= place.row === fact.category;
    note = 'It is what the IMF saw the money do, which may be other than what the country says. The table says nothing of limits on payments';
  } else if (fact.indicator === 'managed_against') {
    const mark = place.marks.find(m => AGAINST[m]);
    same &&= fact.category === (AGAINST[mark] ?? 'none');
    note = mark ? 'Note ' + mark + ' at the name says against what it is held' : 'No note at the name says against what it is held';
  } else if (fact.indicator === 'policy_steers') {
    same &&= fact.category === (place.column === 'Monetary aggregate target' ? 'money' : place.marks.includes(11) ? 'nothing' : 'indicators');
    note = 'The column says what the bank steers by. It doesn’t say that the bank reaches it';
  } else {
    same &&= place.column === 'Inflation-targeting framework' && fact.category.startsWith('target|');
    note = place.marks.includes(1) ? 'The IMF marks it as preliminary' : 'The IMF lists it among the banks that aim at a rate of inflation';
  }
  if (same) {
    compare(fact, 1, 1, readsPlace + age + note, reread);
  } else {
    findings.push({ id: key(fact), why: 'differs', ours: fact.category + ' ' + said, second: place });
  }
}

// ---- 2334 and 2335, prices and rates from the tables of the IMF
function series(name) {
  const found = new Map();
  if (has(name)) {
    for (const [, head, body] of readFileSync(RAW + name, 'utf8').matchAll(/<(?:\w+:)?Series ([^>]*)>([^]*?)<\/(?:\w+:)?Series>/g)) {
      const cell = at => new RegExp(at + '="([^"]*)"').exec(head)?.[1];
      const at = cell('COUNTRY') + '/' + cell('INDICATOR');
      const list = found.get(at) ?? found.set(at, {}).get(at);
      for (const [obs] of body.matchAll(/<(?:\w+:)?Obs [^>]*>/g)) {
        const value = /OBS_VALUE="([^"]+)"/.exec(obs)?.[1];
        if (value !== undefined && /FREQUENCY="M"|FREQUENCY="A"/.test(head)) {
          list[/TIME_PERIOD="([^"]+)"/.exec(obs)[1]] = Number(value);
        }
      }
    }
  }
  return found;
}
const prices = series('managed_money/weo.xml');
for (const fact of of('inflation_this_year', 'inflation').filter(f => f.source_id.startsWith('imf_weo'))) {
  const second = prices.get(fact.iso3 + '/PCPIPCH')?.[/PCPIPCH, (\d{4})/.exec(fact.locator)?.[1] ?? fact.year];
  const rate = second === undefined ? undefined : second / 100;
  compare(fact, rate, rate && money.fixed(rate, 5), 'We read the table of the same edition again. ' + (Number(fact.year) >= 2026 ? 'It is the IMF’s own estimate for a year that had not ended' : 'The average of the year, not its last month'), reread);
}
if (has('inflation_path/weo.csv')) {
  const paths = Map.groupBy(csv('inflation_path/weo.csv').filter(r => r.INDICATOR === 'PCPIPCH' && r.TIME_PERIOD >= '2026' && r.TIME_PERIOD <= '2031' && r.OBS_VALUE !== ''), r => r.COUNTRY);
  for (const fact of of('inflation_expected')) {
    const path = paths.get(fact.iso3 === 'XKX' ? 'KOS' : fact.iso3) ?? [];
    const second = path.length === 6 ? money.yearly(path.map(r => Number(r.OBS_VALUE) / 100)) : undefined;
    compare(fact, second, second && money.digits(second, 6), 'We worked out the yearly rate over the six years again. These are forecasts of the IMF’s staff, not what people in the country expect');
  }
}
const rates = series('managed_money/rates.xml');
for (const [at, list] of series('lead/mfs_ir40.xml')) {
  rates.set(at, { ...list, ...rates.get(at) });
}
if (has('rates/mfs_ir_more.csv')) {
  for (const r of csv('rates/mfs_ir_more.csv').filter(r => r.FREQUENCY === 'M' && r.OBS_VALUE !== '')) {
    const at = r.COUNTRY + '/' + r.INDICATOR;
    (rates.get(at) ?? rates.set(at, {}).get(at))[r.TIME_PERIOD] ??= Number(r.OBS_VALUE);
  }
}
for (const fact of of('policy_rate').filter(f => f.source_id.startsWith('imf_mfs_ir'))) {
  const [, name, month] = /MFS_IR, (\w+) ?.*?(\d{4}-M\d\d)/.exec(fact.locator) ?? [];
  const list = rates.get(fact.iso3 + '/' + name) ?? {};
  const newest = Object.keys(list).filter(m => m <= '2026-M12').toSorted().at(-1);
  const second = list[month];
  compare(
    fact,
    second && second / 100,
    second && money.fixed(second / 100, String(fact.value).replace(/^\d*\.?/, '').length),
    'We read the month named again. ' +
      (name?.startsWith('DISR') ? 'It is what banks pay when they borrow from the central bank, and the bank may steer by another rate' : 'The IMF files what the bank reports') +
      (newest > month ? '. The table now has a later month, which we leave to the next edition' : ''),
    reread,
  );
}
for (const fact of of('loan_rate_follows')) {
  const [, from, to] = /(MFS166|DISR)\w*, monthly.*?(\d{4}-M\d\d)$/.exec(fact.locator) ?? [];
  const since = list => Object.fromEntries(Object.entries(list ?? {}).filter(([m]) => m >= '2014-M01' && m <= (to ?? '')));
  const bank = since(rates.get(fact.iso3 + '/' + (from === 'DISR' ? 'DISR_RT_PT_A_PT' : 'MFS166_RT_PT_A_PT')));
  const { points, pairs } = money.follows(bank, since(rates.get(fact.iso3 + '/MFS162_RT_PT_A_PT')));
  const second = pairs ? Math.max(0, points) : undefined;
  compare(fact, second, second === undefined ? undefined : money.fixed(second, 3), 'We worked out the line through ' + pairs + ' pairs of months again. It shows how the two rates moved together since 2014, not that one moved the other');
}

// ---- 2334 and 2335, rates from the BIS and from the banks themselves
const LAND = new Map();
const bis = new Map();
if (has('rates/cbpol_col.zip')) {
  const text = run('unzip', '-p', RAW + 'rates/cbpol_col.zip');
  const start = text.indexOf('\n');
  const head = parseLine(text.slice(0, start).replace(/\r$/, ''));
  const months = head.map((h, i) => [h, i]).filter(([h]) => /^\d{4}-\d\d$/.test(h));
  for (const line of text.slice(start + 1).split(/\r?\n/)) {
    if (line.startsWith('M,')) {
      const cells = parseLine(line);
      bis.set(cells[2], Object.fromEntries(months.filter(([, i]) => cells[i] !== '' && cells[i] !== 'NaN' && cells[i] !== undefined).map(([h, i]) => [h, Number(cells[i])])));
      LAND.set(cells[2], cells.join(' '));
    }
  }
}
for (const fact of of('policy_rate').filter(f => f.source_id === 'bis_cbpol')) {
  const [, month] = /(\d{4}-\d\d), /.exec(fact.locator) ?? [];
  const area = /\(XM\)/.test(fact.locator) ? 'XM' : /\d{4}-\d\d, ([A-Z]{2}) /.exec(fact.locator)?.[1];
  const second = bis.get(area)?.[month];
  const borrowed = fact.method_id ? 'It is the rate of the money that this one is held to, not of a bank of the country. ' : area === 'XM' ? 'It is the one rate of the whole euro area. ' : '';
  compare(fact, second === undefined ? undefined : second / 100, second === undefined ? undefined : money.fixed(second / 100, 6), borrowed + 'We read the month named again, in the edition of 22 December 2026', reread);
}
const UNIONS = { bceao_rate_2026: 'UNION_WAEMU', financial_afrik_beac: 'UNION_CEMAC' };
/** A number that stands in words: one value, or the middle of a range. */
function stated([file, pattern]) {
  const found = pattern.exec(words(file));
  const ends = found?.slice(1).filter(Boolean).map(amount);
  return ends && ends.reduce((a, b) => a + b, 0) / ends.length;
}
for (const fact of of('policy_rate').filter(f => !/^(bis_|imf_|cbc_tw)/.test(f.source_id))) {
  const where = NUMBERS.policy_rate[UNIONS[fact.source_id] ?? fact.iso3];
  if (!where) {
    leave(fact, 'no passage read for ' + fact.source_id);
    continue;
  }
  const second = stated(where);
  if (second === undefined) {
    leave(fact, 'not found in ' + where[0]);
    continue;
  }
  const note = UNIONS[fact.source_id] === 'UNION_CEMAC' ? 'A newspaper reports the decision of 14 December 2026. We have not seen the bank’s own words' : fact.iso3 === 'MMR' ? 'The page gives no date for the rate, so it may be old' : 'We read the rate again on the page of the bank. The page shows one day';
  compare(fact, second / 100, money.fixed(second / 100, 6), note, reread);
}
for (const fact of open.filter(f => f.source_id.startsWith('cbc_tw'))) {
  leave(fact, 'the site of the bank answers programs without its rules, so we didn’t read it');
}

// ---- 2335, the rate abroad and the anchors
const HOME = { USD: 'USA', EUR: 'EUR', ZAR: 'ZAF', INR: 'IND', SGD: 'SGP', AUD: 'AUS', CHF: 'CHE', HKD: 'USA' };
const PAYS_WITH = {
  USA: ['PRI', 'GUM', 'VIR', 'ASM', 'MNP', 'TCA', 'VGB'],
  EUR: ['GUF', 'GLP', 'MTQ', 'REU', 'MYT', 'BLM', 'MAF', 'SPM', 'AND', 'MCO', 'SMR', 'VAT', 'NCL', 'PYF', 'WLF', 'GRL', 'FRO'],
  GBR: ['GGY', 'JEY', 'IMN', 'GIB', 'SHN', 'FLK'],
  AUS: ['NFK'],
  NZL: ['COK', 'NIU', 'TKL'],
};
const only = (indicator, iso3) => edition.facts.find(f => f.indicator === indicator && f.iso3 === iso3 && (indicator !== 'policy_rate' || !f.category));
const value = (from, indicator, iso3) => {
  const fact = from.known(iso3, indicator, '');
  return fact === undefined ? undefined : Number(fact.value);
};
function moneyOf(iso3) {
  const [, held, union] = only('monetary_regime', iso3)?.category.split('|') ?? [];
  const to = held === 'other' ? only('anchor_currency', iso3)?.category : held;
  return union === 'EMU' ? 'EUR' : (HOME[to] ?? Object.keys(PAYS_WITH).find(m => PAYS_WITH[m].includes(iso3)) ?? iso3);
}
const traders = others.facts
  .filter(f => f.indicator === 'gdp' && !f.category && f.iso3 !== 'WLD')
  .map(f => {
    const own = moneyOf(f.iso3);
    return {
      iso3: f.iso3,
      money: own,
      trade: (value(others, 'exports', f.iso3) + value(others, 'imports', f.iso3)) * Number(f.value),
      rate: value(edition, 'policy_rate', own === 'EUR' ? 'DEU' : own),
    };
  })
  .filter(p => Number.isFinite(p.trade) && p.rate !== undefined);
for (const fact of of('policy_rate_abroad')) {
  const { rate, moneys } = money.ratesElsewhere(traders, moneyOf(fact.iso3));
  const said = Number(/of (\d+) other moneys/.exec(fact.locator)?.[1]);
  const rounded = money.fixed(rate, 5);
  if (rounded === Number(fact.value) && moneys !== said) {
    findings.push({ id: key(fact), why: 'differs', ours: said + ' moneys', second: moneys });
    continue;
  }
  compare(fact, rate, rounded, 'We grouped the countries by money and weighed the rates by trade again, from the records here. It tests the sum, not the rates behind it. Partners differ from country to country, and this mean doesn’t know them');
}
if (has('rates/er.csv')) {
  const dollars = Map.groupBy(csv('rates/er.csv').filter(r => r.INDICATOR === 'XDC_USD' && r.TYPE_OF_TRANSFORMATION === 'PA_RT' && r.FREQUENCY === 'M' && r.OBS_VALUE !== ''), r => r.COUNTRY);
  for (const fact of of('anchor_currency')) {
    const [, home, from, to] = /over (\w{3}), (\d{4}-M\d\d) to (\d{4}-M\d\d)/.exec(fact.locator) ?? [];
    const theirs = new Map((dollars.get(home) ?? []).map(r => [r.TIME_PERIOD, Number(r.OBS_VALUE)]));
    const ratios = (dollars.get(fact.iso3) ?? []).filter(r => r.TIME_PERIOD >= from && r.TIME_PERIOD <= to && theirs.has(r.TIME_PERIOD)).map(r => Number(r.OBS_VALUE) / theirs.get(r.TIME_PERIOD));
    if (ratios.length < 12) {
      leave(fact, 'fewer than twelve months of both in the table');
      continue;
    }
    const { mean, most } = money.drift(ratios);
    if (HOME[fact.category] === undefined || most > 0.02) {
      findings.push({ id: key(fact), why: 'differs', second: { mean, most } });
    } else {
      compare(fact, 1, 1, 'We set the two prices of the dollar against each other again. In ' + ratios.length + ' months one unit cost ' + money.digits(mean, 4) + ' of its own money and was never more than ' + money.fixed(100 * most, 2) + '% away from that');
    }
  }
}

// ---- 2333 and 2334, what laws and banks say
function says(fact, [answer, file, passage]) {
  const id = [fact.iso3, fact.indicator, fact.category].join('/');
  if (!tight(words(file)).includes(tight(passage))) {
    leave(fact, 'not found in ' + file + ': ' + passage);
  } else if (DOUBTS[id]) {
    compare(fact, 0, 0, DOUBTS[id] + ' Whoever entered it should decide', { check: 'source_reread', result: 'differs_open' });
  } else if (answer !== fact.category) {
    findings.push({ id, why: 'differs', second: answer });
  } else {
    const year = Number(fact.year) < 2024 ? ' The text is from ' + fact.year + ', and the bank may act otherwise today.' : '';
    compare(fact, 1, 1, 'We read the text again. These words decide it: “' + passage + '”.' + (NOTES[id] ? ' ' + NOTES[id] : '') + year, reread);
  }
}
for (const fact of of('money_aim')) {
  const shared = SHARED[fact.source_id];
  if (fact.source_id === 'bdf_francs' && !words(shared[1]).includes(FRANCS[fact.iso3] ?? '?')) {
    leave(fact, 'the page doesn’t name the country');
    continue;
  }
  const where = shared ?? AIMS[fact.iso3];
  if (where) {
    says(fact, where);
  } else {
    leave(fact, 'no passage read for ' + fact.source_id);
  }
}
LAWS.bank_aim_by_law.SLB = ['prices', 'currency_aim/solomon_stance_2026', 'the central bank’s role, which focuses on maintaining price stability'];
LAWS.bank_moves.SLB = ['rate', 'currency_aim/solomon_stance_2026', 'This should help guide interest rates across the economy'];
for (const fact of of(...Object.keys(LAWS))) {
  const where = LAWS[fact.indicator][fact.iso3];
  if (where) {
    says(fact, where);
  } else {
    leave(fact, 'no passage read for ' + fact.source_id);
  }
}
NUMBERS.inflation_target.KAZ = ['lead/open_sources/cb_target_kaz.html', /maintain annual inflation near (\d)% in the medium term/];
NUMBERS.inflation_target.ISL = ['lead/open_sources/cb_target_isl.pdf', /must return to the ([\d.]+)% target/];
for (const fact of of('inflation_target', 'bank_price_target', 'price_goal')) {
  const union = fact.source_id === 'cb_target_emu';
  const where = NUMBERS[fact.indicator][union ? 'EMU' : fact.iso3];
  const second = where && stated(where) / (fact.iso3 === 'CHE' ? 2 : 1);
  if (second === undefined || Number.isNaN(second)) {
    leave(fact, where ? 'not found in ' + where[0] : 'the page of the bank can’t be read by programs, or doesn’t show the target');
    continue;
  }
  const note = fact.iso3 === 'CHE' ? 'We read the words again: under 2%, and no lasting fall in prices. That the range begins at 0 and has its middle at 1% is a reading of ours. The bank names neither' : fact.method_id ? 'We read the range again and took its middle. The bank names no middle itself' : union ? 'We read the page of the European Central Bank again. It is the aim for the whole area, not for this country' : 'We read the number again on the page of the bank. Many banks allow a band around it';
  compare(fact, second / 100, money.fixed(second / 100, 6), note, reread);
}
const WEIGHTS = {
  BWA: { XDR: 0.5, ZAR: 0.5, file: 'currency_aim/bob_review_2026_08', passage: '50:50 South African rand and IMF Special Drawing Rights' },
  MAR: { EUR: 0.6, USD: 0.4, file: 'currency_aim/bkam_regime', passage: 'à hauteur respectivement de 60% et 40%' },
};
for (const fact of of('basket_weight')) {
  const { file, passage, ...weights } = WEIGHTS[fact.iso3];
  if (tight(words(file)).includes(tight(passage))) {
    compare(fact, weights[fact.category], weights[fact.category], 'We read the shares again: “' + passage + '”. They add up to one', reread);
  } else {
    leave(fact, 'not found in ' + file);
  }
}
const JOINED = has('inflation_aim/euro') ? new Map([...readFileSync(RAW + 'inflation_aim/euro', 'utf8').matchAll(/<h3>([^<]+)<\/h3>\s*<h4>EU member using the euro<\/h4>[^]*?Euro since (\d{4})/g)].map(m => [m[1].replace(/^The /, ''), Number(m[2])])) : new Map();
for (const fact of of('inflation_target_since')) {
  const country = /^"([^.]+) \.\.\./.exec(fact.locator)?.[1];
  const second = fact.source_id === 'aim_euro' ? JOINED.get(country) : YEARS[fact.iso3] && amount(YEARS[fact.iso3][1].exec(words(YEARS[fact.iso3][0]))?.[1] ?? 'none') + (YEARS[fact.iso3][2] ?? 0);
  const also = [...LAND.values()].find(t => t.includes(country + ' joined the euro area') && t.includes('1 Jan ' + second));
  const how = fact.source_id === 'aim_euro' ? 'We read the year in which the country took the euro again.' + (also ? ' The BIS ends its own rate of the country in the same year.' : '') + ' Its own bank may have aimed at a number before' : 'We read the year again in the text. Banks often began in steps, so others may name another year';
  compare(fact, second, second, how, reread);
}

// ---- 2334, money held down
if (has('money_held_down/fxi.csv')) {
  const bought = Map.groupBy(csv('money_held_down/fxi.csv').filter(r => r.OBS_VALUE !== ''), r => r.COUNTRY + '/' + r.INDICATOR);
  const between = (at, from, to) => (bought.get(at) ?? []).map(r => [r.TIME_PERIOD.replace('M', ''), Number(r.OBS_VALUE)]).filter(([m]) => m >= from && m <= to).map(([, v]) => v);
  const boughtIn = (at, from, to) => (bought.get(at) ?? []).filter(r => Number(r.OBS_VALUE) > 0).map(r => r.TIME_PERIOD.replace('M', '')).filter(m => m >= from && m <= to).toSorted();
  const EPISODES = {
    CZE: ['2013-11', '2017-04', 'FXI_SPOT_PUB_GDP', 'money_held_down/cnb.html', 'November 2013', 'April 2017'],
    ISR: ['2014-07', '2022-01', 'FXI_SPOT_PUB_GDP'],
    JPN: ['2010-09', '2011-11', 'FXI_SPOT_PUB_GDP'],
    CHE: ['2009-03', '2022-06', 'FXI_BROAD_PROXY_GDP'],
  };
  for (const fact of of('money_held_down_bought')) {
    const [from, to, name] = EPISODES[fact.iso3];
    const list = between(fact.iso3 + '/' + name, from, to);
    const second = money.boughtYearly(list) / 100;
    compare(fact, second, money.digits(second, 4), 'We took the mean of the ' + list.length + ' months again, for a year. ' + (name.includes('PROXY') ? 'The IMF guesses these amounts from the reserves. The bank itself gave none by month' : 'These are amounts that the country published'));
  }
  for (const fact of of('money_held_down').filter(f => f.source_id === 'imf_interventions')) {
    const name = /FXI_\w+/.exec(fact.locator)[0];
    const spells = [...fact.note.matchAll(/from (\d{4}-\d\d) to (\d{4}-\d\d)/g)].map(([, from, to]) => [from, to]);
    const means = spells.map(([from, to]) => between(fact.iso3 + '/' + name, from, to)).map(list => (list.length ? money.boughtYearly(list) : Number.NaN));
    const own = [...fact.note.matchAll(/(-?[\d.]+)%/g)].map(m => Number(m[1])).slice(0, spells.length);
    const at = { AUS: 'AU', CAN: 'CA', NZL: 'NZ', KOR: 'KR', SWE: 'SE', THA: 'TH', GBR: 'GB', USA: 'US' }[fact.iso3];
    const low = spells.every(([from, to]) => Object.entries(bis.get(at) ?? {}).filter(([m]) => m >= from && m <= to).every(([, rate]) => rate <= 0.5));
    if (!low || !bis.has(at) || means.some(m => !Number.isFinite(m) || m >= 1)) {
      findings.push({ id: key(fact), why: 'differs', ours: own, second: { low, means } });
    } else {
      compare(fact, 1, 1, 'We read its rate by month and worked out again what it bought while that was at most 0.5%: ' + means.map(m => money.fixed(m, 1) + '%').join(' and ') + ' of GDP a year, under our line of 1%. ' + (name.includes('PROXY') ? 'The IMF guesses these amounts from the reserves' : 'These are amounts that the country published'));
    }
  }
  for (const fact of of('money_held_down_years', 'money_held_down').filter(f => EPISODES[f.iso3] && f.source_id !== 'imf_interventions')) {
    const [from, to, name] = EPISODES[fact.iso3];
    const list = between(fact.iso3 + '/' + name, from, to);
    const first = between(fact.iso3 + '/' + name, from, from)[0];
    const WORDS = {
      CZE: ['money_held_down/cnb.html', 'to weaken the koruna'],
      ISR: ['money_held_down/boi_2021.html', 'moderat'],
      JPN: ['money_held_down/boj.html', 'foreign exchange intervention'],
      CHE: ['money_held_down/snb_2009.pdf', 'to prevent any further appreciation'],
    }[fact.iso3];
    const spoken = tight(words(WORDS[0])).includes(tight(WORDS[1]));
    if (!spoken) {
      leave(fact, 'not found in ' + WORDS[0]);
    } else if (fact.indicator === 'money_held_down') {
      compare(fact, 1, 1, 'We read the words of the bank again. The IMF’s months show purchases in ' + list.filter(v => v > 0).length + ' of ' + list.length + ' months', reread);
    } else {
      const starts = fact.category === 'from';
      const bought = starts ? from : boughtIn(fact.iso3 + '/' + name, from, to).at(-1);
      if (!starts || first > 0) {
        const year = Number(bought.slice(0, 4));
        compare(fact, year, year, 'The IMF’s table of purchases shows money bought in ' + bought + (starts ? ', the first month of the spell' : bought === to ? ', the last month of the spell' : ', and sold in ' + to + ', with which the spell ends'), { source: 'imf_interventions' });
      } else {
        leave(fact, 'the table of purchases shows none in that month');
      }
    }
  }
  for (const fact of of('money_held_down').filter(f => f.source_id === 'ecb_interventions')) {
    const passage = 'Thus far it has only intervened in the foreign exchange market in 2000 and 2011';
    if (tight(words('money_held_down/ecb.html')).includes(tight(passage))) {
      compare(fact, 1, 1, 'We read the page of the European Central Bank again: “' + passage + '”. It speaks for the whole area. What a country did before it took the euro is not in it', reread);
    } else {
      leave(fact, 'not found in money_held_down/ecb.html');
    }
  }
}

const count = list => Object.fromEntries([...Map.groupBy(list, x => x)].map(([name, all]) => [name, all.length]).toSorted());
const reviewed = new Set(edition.checks.map(key));
for (const ticket of Object.keys(TICKETS)) {
  const held = open.filter(f => ticketOf(f) === ticket);
  const left = held.filter(f => !reviewed.has(key(f)));
  console.log(ticket, 'open', held.length, 'checked', held.length - left.length);
  console.log('  left', JSON.stringify(count(left.map(f => f.indicator + ' ' + f.source_id))));
}
console.log('Names found in the IMF’s table', JSON.stringify(counted));
console.log('Left, by reason', JSON.stringify(count(findings.map(f => f.why)), null, 1));
for (const f of process.argv.includes('--detail') ? findings : findings.filter(f => f.why === 'differs')) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
