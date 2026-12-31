// What each country's trade in goods is billed in: dollars, euros, its own money, or other money, for exports and imports.
// Source: the data set of Boz, Brüggen, Casas, Georgiadis, Gopinath and Mehl (2025), newest year of each country. Where the
// dollar or the euro is the country's own money, it stands under USD or EUR and there is no row for own.
// China publishes only the share settled in yuan (its central bank). The other countries that can be simulated and have no
// figure are filled from similar ones (donors of lib/fill.mjs) and marked estimated.
// Writes data/facts, checks, methods, sources/economy_invoicing.csv. RESUME=1 uses the saved downloads, which are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/invoicing';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
const get = (name, url) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const DATA = 'https://globalcurrenciesdatabase.com/wp-content/uploads/2025/09/16.-Patterns-of-invoicing-currency-in-global-trade-in-a-fragmenting-world-economy.xlsx';
const PBC = 'https://www.pbc.gov.cn/en/3688241/3688636/3828468/5624529/2025123116494089198/2025123116480428858.pdf';
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ext_lt_invcur?format=JSON&lang=EN&sinceTimePeriod=2023';

const SIDES = [
  { indicator: 'exports_billed_in', prefix: 'Export', flow: 'EXP', word: 'exports' },
  { indicator: 'imports_billed_in', prefix: 'Import', flow: 'IMP', word: 'imports' },
];
const [head, ...body] = readXlsx(get('invoicing_2025.xlsx', DATA), 'xl/worksheets/sheet2.xml');
const col = (name) => {
  const i = head.indexOf(name);
  if (i < 0) {
    throw new Error('No column ' + name);
  }
  return i;
};
const num = (x) => (x === '' || x === undefined ? undefined : Number(x) / 100);

// Whose own money is the dollar or the euro.
const uses = new Map(['USA', 'PRI', 'GUM', 'VIR', 'ASM', 'MNP'].map((c) => [c, 'USD']));
const working = new Set();
for (const f of readdirSync('data/facts')) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'monetary_regime') {
      const [kind, anchor, union] = r.category.split('|');
      if (union === 'EMU' || (kind === 'dollarised' && anchor === 'EUR')) {
        uses.set(r.iso3, 'EUR');
      } else if (kind === 'dollarised' && anchor === 'USD') {
        uses.set(r.iso3, 'USD');
      }
    } else if (r.indicator === 'employment_by_occupation') {
      working.add(r.iso3);
    }
  }
}
const names = readTable('data/taxonomy/countries.csv');
const meta = new Map(names.map((r) => [r.iso3, { region: r.region, income: r.income_level }]));

const years = new Map(); // side|iso3 -> rows with a dollar share, oldest first
for (const r of body) {
  const iso3 = r[col('ISO3C')] === 'UVK' ? 'XKX' : r[col('ISO3C')];
  for (const s of SIDES) {
    const [usd, eur, cny, home] = ['USD', 'EUR', 'CNY', 'Home'].map((k) => num(r[col(s.prefix + k + '_20')]));
    if (usd !== undefined && meta.has(iso3)) {
      const k = s.indicator + '|' + iso3;
      years.set(k, [...(years.get(k) ?? []), { year: r[col('year')], usd, eur, cny, home }]);
    }
  }
}

const json = JSON.parse(readFileSync(get('es_invcur.json', EU), 'utf8'));
const keys = json.id.map((d) => Object.entries(json.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map(([k]) => k));
const abroad = new Map(); // Eurostat: share in dollars of the trade with countries outside the EU
for (const [k, v] of Object.entries(json.value)) {
  let r = Number(k);
  const at = {};
  for (let i = json.id.length - 1; i >= 0; i--) {
    at[json.id[i]] = keys[i][r % json.size[i]];
    r = Math.floor(r / json.size[i]);
  }
  if (at.sitc06 === 'TOTAL' && at.partner === 'EXT_EU' && at.currency === 'USD') {
    abroad.set(at.geo + '|' + at.stk_flow + '|' + at.time, v / 100);
  }
}
const ISO2 = { AUT: 'AT', BEL: 'BE', BGR: 'BG', HRV: 'HR', CYP: 'CY', CZE: 'CZ', DNK: 'DK', EST: 'EE', FIN: 'FI', FRA: 'FR', DEU: 'DE', GRC: 'EL', HUN: 'HU', IRL: 'IE', ITA: 'IT', LVA: 'LV', LTU: 'LT', LUX: 'LU', MLT: 'MT', NLD: 'NL', POL: 'PL', PRT: 'PT', ROU: 'RO', SVK: 'SK', SVN: 'SI', ESP: 'ES', SWE: 'SE' };
quoteFrom(pdfText(get('pboc_rmb_2025.pdf', PBC)), 'The central bank of China', 'accounting for 27.2% of the total cross-border settlement of trade in goods during the same period');
const YUAN = 0.272;

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const percent = (x) => (100 * x).toFixed(0) + '%';
const put = (iso3, indicator, parts, o) => {
  for (const [category, v] of Object.entries(parts)) {
    facts.push({ iso3, indicator, category, value: sig(Math.max(0, v)), unit: 'share', ...o });
  }
};
const check = (iso3, indicator, category, o) => checks.push({ iso3, indicator, category, second_source_id: '', second_value: '', difference_pct: '', ...CHK, ...o });
const count = { measured: 0, filled: 0, old: [], hidden: 0 };
for (const s of SIDES) {
  const known = new Map();
  for (const { iso3 } of names) {
    const rows = years.get(s.indicator + '|' + iso3);
    if (!rows) {
      continue;
    }
    const r = rows.at(-1);
    const own = uses.get(iso3);
    const parts = { USD: r.usd, EUR: r.eur ?? 0 };
    if (own) {
      parts[own] += r.home ?? 0; // money given up for the euro or the dollar since
    } else if (r.home !== undefined) {
      parts.own = r.home;
    }
    const sum = Object.values(parts).reduce((a, b) => a + b, 0);
    parts.other = Math.max(0, 1 - sum);
    known.set(iso3, { parts, whole: Boolean(own) || r.home !== undefined });
    count.measured++;
    const old = Number(r.year) < 2015;
    if (old) {
      count.old.push(iso3 + ' ' + r.year);
    }
    count.hidden += !own && r.home === undefined ? 1 : 0;
    const note = [
      'Trade in goods.',
      old ? 'The newest figure there is, and old.' : '',
      own ? 'Its own money is the ' + (own === 'EUR' ? 'euro.' : 'US dollar.') : '',
      own && r.home ? 'The money it had before stands under it too.' : '',
      !own && r.home === undefined ? 'The share of its own money is not reported and sits inside other.' : '',
      r.eur === undefined ? 'The share of the euro is not reported and sits inside other.' : '',
      r.cny >= 0.005 ? 'The Chinese yuan has ' + percent(r.cny) + ', inside other.' : '',
    ];
    put(iso3, s.indicator, parts, { year: r.year, source_id: 'invoicing_2025', locator: 'second sheet, columns ' + s.prefix + 'USD_20 to ' + s.prefix + 'Home_20, ' + iso3 + ', ' + r.year, quality: 'measured', method_id: 'm_billed_other', note: note.filter(Boolean).join(' ') });
    const before = rows.at(-2);
    for (const category of Object.keys(parts)) {
      check(iso3, s.indicator, category, { check: 'total', result: sum <= 1.005 ? 'agrees' : 'differs_open', note: 'The published shares add up to ' + percent(sum) + '; other is the rest.' });
    }
    if (before) {
      const d = r.usd - before.usd;
      check(iso3, s.indicator, 'USD', { check: 'range', second_source_id: 'invoicing_2025', second_value: sig(before.usd), second_year: before.year, difference_pct: before.usd ? +((before.usd / r.usd - 1) * 100).toFixed(1) : '', result: Math.abs(d) <= 0.1 ? 'agrees' : 'differs_explained', note: 'The year before in the same data set.' + (Math.abs(d) <= 0.1 ? '' : ' It moved by more than 10 points: what a country sells, and at which price, changed, or how it counts.') });
    }
    const second = abroad.get(ISO2[iso3] + '|' + s.flow + '|' + r.year);
    if (second === undefined) {
      check(iso3, s.indicator, 'USD', { check: 'second_source', result: 'no_second_source', note: 'No other publisher was found that counts this for the country.' });
    } else {
      check(iso3, s.indicator, 'USD', { check: 'second_source', second_source_id: 'eurostat_invoicing', second_value: sig(second), second_year: r.year, difference_pct: +((second / r.usd - 1) * 100).toFixed(1), result: Math.abs(second - r.usd) <= 0.03 ? 'agrees' : r.usd < second ? 'differs_explained' : 'differs_open', note: 'Eurostat counts only trade with countries outside the EU, where dollars are more common than in all trade.' });
    }
  }
  for (const iso3 of [...working].sort()) {
    if (known.has(iso3) || !meta.has(iso3)) {
      continue;
    }
    const own = uses.get(iso3);
    // A country with its own money is like others with their own money; a euro country like other euro countries.
    const pool = [...known].filter(([c, k]) => k.whole && (own === 'EUR' ? uses.get(c) === 'EUR' : !uses.has(c)));
    const parts = {};
    let from;
    for (const category of ['USD', 'EUR', ...(own === 'EUR' ? [] : ['own']), 'other']) {
      from = donors(iso3, new Map(pool.map(([c, k]) => [c, k.parts[category]])), meta);
      parts[category] = median(from.d.map((d) => d.v));
    }
    const total = Object.values(parts).reduce((a, b) => a + b, 0);
    for (const k of Object.keys(parts)) {
      parts[k] /= total;
    }
    if (own === 'USD') {
      parts.USD += parts.own;
      delete parts.own;
    }
    const china = iso3 === 'CHN';
    if (china) {
      const rest = parts.USD + parts.EUR + parts.other;
      for (const k of ['USD', 'EUR', 'other']) {
        parts[k] *= (1 - YUAN) / rest;
      }
      parts.own = YUAN;
    }
    count.filled++;
    put(iso3, s.indicator, parts, {
      year: china ? '2024' : '2023',
      source_id: china ? 'pboc_rmb_2025' : 'invoicing_2025',
      locator: china ? 'Part one, section I, Trade in goods: 27.2% of the settlement in 2024' : 'median of ' + from.d.length + ' countries: ' + from.label,
      quality: 'estimated',
      method_id: china ? 'm_billed_china' : 'm_billed_fill',
      note: china
        ? 'Very unsure. China publishes only how much of its trade in goods is paid in yuan, 27.2% in 2024, exports and imports together. How the rest is shared among dollars, euros and others is taken from similar countries.'
        : 'Trade in goods. No figure for this country was found: this is what is usual in similar ones.' + (own ? ' Its own money is the ' + (own === 'EUR' ? 'euro.' : 'US dollar.') : ''),
    });
    for (const category of Object.keys(parts)) {
      check(iso3, s.indicator, category, { check: 'second_source', result: 'no_second_source', note: 'Our estimate; nothing was found to hold it against.' });
    }
  }
}

const out = (kind, columns, rows) => writeFileSync('data/' + kind + '/economy_invoicing.csv', toCsv(columns, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'invoicing_2025', title: 'Patterns of invoicing currency in global trade in a fragmenting world economy, data set of 29 August 2025, by E. Boz, A. Brüggen, C. Casas, G. Georgiadis, G. Gopinath and A. Mehl', publisher: 'Global Currencies Database', url: 'https://globalcurrenciesdatabase.com/publications-datasets/', accessed: READ, licence: 'CC BY-NC-SA 4.0' },
  { source_id: 'pboc_rmb_2025', title: 'RMB Internationalization Report 2025', publisher: "People's Bank of China", url: PBC, accessed: READ, licence: 'quoted for a single figure' },
  { source_id: 'eurostat_invoicing', title: 'Trade shares by invoicing currency', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_invcur/default/table', accessed: READ, licence: 'Reuse allowed with the source named' },
]);
const WHY = 'The money on the bill decides who feels a change of the exchange rate. When a country sells in dollars and its own money falls, each sale brings in more of its own money, while buyers abroad see the same price. What it buys in dollars gets dearer at home at once.';
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_billed_other', title: 'What trade is billed in', explanation: WHY + '\n\nThe data set gives the shares of the dollar, the euro and the own money, from customs offices, central banks and statistical offices. What is left to 100% is other money. Where a country does not report the share of its own money, it sits in the rest, and the note says so.', formula: 'other = 1 - dollar - euro - own money', inputs: 'exports_billed_in; imports_billed_in' },
  { method_id: 'm_billed_fill', title: 'What trade is billed in, from similar countries', explanation: WHY + '\n\nFor this country no figure was found. We take the middle value of countries in the same region and with the same income level, at least four, else of all with that income level, and scale the shares so that they add up to 100%. Countries whose own money is the dollar or the euro are left out, as they bill far more in it. A country that uses the euro is filled from other euro countries. Where the dollar is the own money, the share that others bill in theirs is added to the dollar.', formula: 'share of a currency = median over similar countries; scaled to sum 1', inputs: 'exports_billed_in; imports_billed_in' },
  { method_id: 'm_billed_china', title: "What China's trade is billed in", explanation: WHY + "\n\nChina does not publish the money on its bills, only the money in which trade in goods is paid: 27.2% in yuan in 2024, exports and imports together, says its central bank. Paid and billed are nearly the same thing, but not always. The rest is split among dollars, euros and others as in similar countries. China is never used to fill the gaps of others.", formula: 'yuan = 0.272; others = (1 - 0.272) * share in similar countries / their sum', inputs: 'exports_billed_in; imports_billed_in' },
]);
const by = {};
for (const c of checks) {
  const k = c.check + ' ' + c.result;
  by[k] = (by[k] ?? 0) + 1;
}
console.log(JSON.stringify(count), JSON.stringify(by, null, 1));
await save();
