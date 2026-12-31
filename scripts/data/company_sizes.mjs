// What small and large companies owe to banks, and how often companies of each size close.
// OECD: the part of bank loans to companies that small and medium-sized ones owe. Eurostat and the US Census: closings by size of staff, counted
// by companies and by the staff who work in them. The years are those of business_lives.mjs, without a slump.
// Run: node scripts/data/company_sizes.mjs (RESUME=1 reuses the downloads in data/raw/company_sizes, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/company_sizes/';
const LOANS = 'small_company_loans';
const CLOSING = 'employers_closing_by_size';
const STAFF = 'staff_in_closing_by_size';
/** Fewer companies than this in a class say little. */
const LEAST = 100;
mkdirSync(RAW, { recursive: true });
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((row) => row.iso3));
const round = (x) => Number(x.toPrecision(4));
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
function fetched(name, url) {
  const file = RAW + name;
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', file, url]);
  }
  return readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
}
function table(name, url) {
  const [head, ...lines] = fetched(name, url).trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]])));
}
const facts = [];
const checks = [];
const none = { second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '' };
const look = (row, more) => checks.push({ iso3: row.iso3, indicator: row.indicator, category: row.category, ...none, checked_by: WHO, checked_on: READ, ...more });

// ---- OECD: who owes the loans
const board = table('scoreboard.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.CFE.SMEE,DSD_SMEE_FINANCING@DF_SMEE_SCOREBOARD/all?format=csvfile&startPeriod=2015').filter((row) => row.MEASURE === 'LOAN' && row.TRANSACTION_TYPE === 'OUTSTANDING' && row.OBS_VALUE !== '');
const shares = board.filter((row) => row.ENTR_SIZE === 'SME' && row.UNIT_MEASURE === 'PT_LOAN_OUT').sort((a, b) => a.TIME_PERIOD - b.TIME_PERIOD);
for (const iso3 of [...new Set(shares.map((row) => row.REF_AREA))].filter((id) => COUNTRIES.has(id)).sort()) {
  const years = shares.filter((row) => row.REF_AREA === iso3);
  const last = years.at(-1);
  const broken = years.filter((row) => row.OBS_STATUS === 'B').at(-1)?.TIME_PERIOD;
  const value = Number(last.OBS_VALUE) / 100;
  const row = { iso3, indicator: LOANS, category: '' };
  facts.push({ ...row, value: round(value), unit: 'share', year: last.TIME_PERIOD, source_id: 'oecd_sme_scoreboard', locator: 'DF_SMEE_SCOREBOARD, ' + iso3 + ', LOAN, SME, OUTSTANDING, PT_LOAN_OUT, ' + last.TIME_PERIOD, quality: 'measured', method_id: '', note: 'Each country says for itself what a small or medium-sized company is, some by staff or sales, some by the size of the loan. So countries can’t be held against each other' + (broken ? '. Counted in another way since ' + broken : '') + (last.OBS_STATUS === 'P' ? '. Provisional' : '') });
  const money = (size) => board.find((r) => r.REF_AREA === iso3 && r.TIME_PERIOD === last.TIME_PERIOD && r.ENTR_SIZE === size && !/^(PT|GR)/.test(r.UNIT_MEASURE));
  const amount = (r) => Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT);
  const [small, all] = [money('SME'), money('T')];
  if (small && all && small.UNIT_MEASURE === all.UNIT_MEASURE) {
    const again = amount(small) / amount(all);
    const gap = 100 * (again - value);
    look(row, { check: 'total', result: Math.abs(gap) <= 0.6 ? 'agrees' : 'differs_open', compared_value: round(value), second_value: round(again), difference_pct: ((100 * (again - value)) / value).toFixed(1), note: 'The loans of small companies over all loans to companies, from the amounts in the same table' + (Math.abs(gap) <= 0.6 ? '' : '. The two are ' + Math.abs(gap).toFixed(1) + ' points apart') });
  }
  const before = years.find((r) => Number(r.TIME_PERIOD) >= Math.max(Number(last.TIME_PERIOD) - 5, Number(broken ?? 0)));
  const moved = 100 * value - Number(before.OBS_VALUE);
  if (before !== last) {
    look(row, { check: 'range', result: Math.abs(moved) <= 10 ? 'agrees' : 'differs_open', note: 'It was ' + Number(before.OBS_VALUE).toFixed(0) + '% in ' + before.TIME_PERIOD + (Math.abs(moved) <= 10 ? '' : '. That much hardly comes from lending alone. Who counts as small may have changed') });
  }
  look(row, { check: 'second_source', result: 'no_second_source', note: 'Only the table of the OECD was read' });
}

// ---- Closings, by class: companies active, companies that closed, the staff of both
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', MK: 'MKD', RS: 'SRB', TR: 'TUR', BA: 'BIH' };
const CLASS = { TOTAL: 'all', '1-4': '1_4', '5-9': '5_9', GE10: '10_plus' };
const EUROPE = {
  now: { set: 'bd_salge1_size', years: [2022, 2023], extra: 'age=TOTAL&nace_r2=B-S_X_O_S94', field: 'indic_sbs', codes: { ENT_SALGE1_NR: 'active', ENT_SALGE1_DTH_NR: 'closed', EMP_SALGE1_NR: 'staff', EMP_SALGE1_DTH_NR: 'hit' } },
  before: { set: 'bd_9fh_sz_cl_r2', years: [2017, 2018, 2019], extra: 'nace_r2=B-S_X_K642', field: 'indic_sb', codes: { V11910: 'active', V11930: 'closed', V16910: 'staff', V16930: 'hit' } },
};
const cells = {};
for (const [when, { set, years, extra, field, codes }] of Object.entries(EUROPE)) {
  for (const year of years) {
    const data = JSON.parse(fetched(set + '_' + year + '.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + set + '?lang=en&time=' + year + '&' + extra + '&' + Object.keys(codes).map((c) => field + '=' + c).join('&')));
    const names = data.id.map((id) => Object.entries(data.dimension[id].category.index).sort((a, b) => a[1] - b[1]).map(([name]) => name));
    for (const [at, value] of Object.entries(data.value)) {
      let rest = Number(at);
      const cell = {};
      for (let i = data.id.length - 1; i >= 0; i--) {
        cell[data.id[i]] = names[i][rest % data.size[i]];
        rest = Math.floor(rest / data.size[i]);
      }
      if (ISO[cell.geo] && CLASS[cell.sizeclas]) {
        (cells[[when, ISO[cell.geo], CLASS[cell.sizeclas], year].join('|')] ??= {})[codes[cell[field]]] = value;
      }
    }
  }
}
/** The mean over the years in which both are known. */
function rate(rows, of, from) {
  const good = rows.filter((r) => r && r.active >= LEAST && r[of] >= 0 && r[from] > 0);
  return good.length > 0 ? { value: mean(good.map((r) => r[of] / r[from])), years: good.map((r) => r.year), all: good.map((r) => r[of] / r[from]) } : undefined;
}
const KINDS = [
  [CLOSING, 'closed', 'active', 'Companies with employees. Closing is the end of the last employee, with or without the end of the company. Sold or merged is not closed'],
  [STAFF, 'hit', 'staff', 'The staff of the companies that close, over the staff of all in this class. A class with much larger and much smaller companies closes more of the smaller ones, so this is below the share of companies'],
];
const judge = (gap) => (Math.abs(gap) <= 25 ? 'agrees' : Math.abs(gap) <= 50 ? 'differs_explained' : 'differs_open');
for (const iso3 of [...new Set(Object.values(ISO))].filter((id) => COUNTRIES.has(id)).sort()) {
  for (const size of Object.values(CLASS)) {
    const rows = (when) => EUROPE[when].years.map((year) => cells[[when, iso3, size, year].join('|')] && { ...cells[[when, iso3, size, year].join('|')], year });
    for (const [indicator, of, from, note] of KINDS) {
      const [now, before] = [rate(rows('now'), of, from), rate(rows('before'), of, from)];
      if (!now) {
        continue;
      }
      const row = { iso3, indicator, category: size };
      facts.push({ ...row, value: round(now.value), unit: 'share', year: now.years.at(-1), source_id: 'eurostat_bd_salge1_size', locator: 'bd_salge1_size, ' + iso3 + ', B-S_X_O_S94, ' + Object.keys(CLASS).find((c) => CLASS[c] === size) + ', ' + now.years.join(', '), quality: 'measured', method_id: 'm_closing_by_size', note: note + '. Mean of ' + now.years.join(', ') });
      const gap = before && (100 * (now.value - before.value)) / before.value;
      look(row, before ? { check: 'range', result: judge(gap), second_source_id: 'eurostat_bd_9fh_sz_cl_r2', second_value: round(before.value), second_year: before.years.at(-1), difference_pct: gap.toFixed(1), note: 'The same office before the pandemic, mean of ' + before.years.join(', ') + ', from its older table' + (Math.abs(gap) > 50 ? '. We did not find out what changed' : '') } : { check: 'range', result: 'no_second_source', note: 'Each country has one office that counts this, and the older table lacks it' });
    }
  }
}

// ---- USA: by the size that a company had at the start of the year. By its average size a closing one counts as half as large as it was.
const CENSUS = 'https://www2.census.gov/programs-surveys/bds/tables/time-series/2023/';
const NORMAL = [2017, 2018, 2019, 2022, 2023];
const read = (file) => table(file, CENSUS + file).map((r) => ({ year: Number(r.year), size: r[Object.keys(r)[1]].slice(3), open: Number(r.firms), closed: Number(r.firmdeath_firms), left: Number(r.emp), hit: Number(r.firmdeath_emp) }));
const [fine, coarse] = [read('bds2023_ifz.csv'), read('bds2023_ifzc.csv')];
const add = (rows) => ({ year: rows[0].year, ...Object.fromEntries(['open', 'closed', 'left', 'hit'].map((f) => [f, rows.reduce((sum, r) => sum + r[f], 0)])) });
const less = (a, b) => ({ year: a.year, ...Object.fromEntries(['open', 'closed', 'left', 'hit'].map((f) => [f, a[f] - b[f]])) });
const pick = (rows, year, sizes) => add(sizes.map((size) => rows.find((r) => r.year === year && r.size === size)));
const US = {
  all: (y) => pick(coarse, y, ['1 to 19', '20 to 499', '500+']),
  '1_4': (y) => pick(fine, y, ['1 to 4']),
  '5_9': (y) => pick(fine, y, ['5 to 9']),
  '10_plus': (y) => less(US.all(y), pick(fine, y, ['1 to 4', '5 to 9'])),
  under_500: (y) => pick(coarse, y, ['1 to 19', '20 to 499']),
  '500_plus': (y) => pick(coarse, y, ['500+']),
};
for (const [size, of] of Object.entries(US)) {
  // The Census counts those still open in March and those that closed before it, so the two together were there.
  const years = NORMAL.map(of).map((r) => ({ year: r.year, closed: r.closed, active: r.open + r.closed, hit: r.hit, staff: r.left + r.hit }));
  for (const [indicator, part, from, note] of KINDS) {
    const { value, all, years: used } = rate(years, part, from);
    if (used.length < NORMAL.length) {
      throw new Error('The Census keeps back ' + size);
    }
    const row = { iso3: 'USA', indicator, category: size };
    facts.push({ ...row, value: round(value), unit: 'share', year: 2023, source_id: 'census_bds', locator: 'bds2023_ifz, bds2023_ifzc, firmdeath_' + (part === 'hit' ? 'emp' : 'firms') + ', ' + size.replace('_', ' ') + ', ' + NORMAL.join(', '), quality: 'measured', method_id: 'm_closing_by_size', note: note.replace('Closing is the end of the last employee, with or without the end of the company', 'Closing is the end of all its places') + '. By size at the start of the year. Mean of the years to March ' + NORMAL.join(', ') });
    look(row, { check: 'range', result: 'no_second_source', note: 'From ' + round(Math.min(...all)) + ' to ' + round(Math.max(...all)) + ' over these years. No second source' });
  }
}
const get = (iso3, indicator, category) => facts.find((f) => f.iso3 === iso3 && f.indicator === indicator && f.category === category)?.value;
const pct = (x) => (x === undefined ? '-' : (100 * x).toFixed(2));
console.log(facts.length, 'facts;', LOANS, facts.filter((f) => f.indicator === LOANS).length, 'countries');
for (const iso3 of [...new Set(facts.filter((f) => f.indicator === CLOSING).map((f) => f.iso3))]) {
  console.log(iso3, ['all', '1_4', '5_9', '10_plus', ...(iso3 === 'USA' ? ['under_500', '500_plus'] : [])].map((s) => s + ' ' + pct(get(iso3, CLOSING, s)) + '/' + pct(get(iso3, STAFF, s))).join(' | '));
}
const results = {};
checks.forEach((c) => (results[c.indicator + ' ' + c.check + ' ' + c.result] ??= []).push(c.iso3 + (c.category && ' ' + c.category)));
Object.entries(results).forEach(([key, list]) => console.log(key, list.length, /open/.test(key) ? list.join(', ') : ''));
const sources = [{ source_id: 'oecd_sme_scoreboard', title: 'Financing SMEs and Entrepreneurs: An OECD Scoreboard (data table)', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'OECD terms: free to use with attribution' }];
const methods = [{ method_id: 'm_closing_by_size', title: 'How often companies of each size close', explanation: 'For each class of size: the companies that closed in the year over all that were there, and the staff of those that closed over all staff. We take the mean of years without a slump.\n\nWhy both\nMost companies are tiny, and tiny ones close most often. So the share of companies that close says little about how many jobs or debts go with them. The share of staff counts a company by its size.\n\nLimits\nIn Europe the top class is 10 people or more. Only the United States show companies with 500 or more apart. A large company can stop paying its debts and still stay open.', formula: 'closing = mean over years (closed / all there); staff = mean over years (staff of the closed / all staff)', inputs: CLOSING + '|' + STAFF }];
const formulas = [{ method_id: 'm_closing_by_size', formula_tex: 'c_g = \\frac{1}{T}\\sum_t \\frac{D_{g,t}}{N_{g,t}}', where: 'c_g: part that closes in a year in class g | D: companies that closed, or their staff | N: all companies there, or their staff | T: number of years', numbers_tex: '', values: '' }];
if (process.env.DRY !== '1') {
  // The guesses for large companies elsewhere are those of large_companies.mjs.
  const mine = (row) => [LOANS, CLOSING, STAFF].includes(row.indicator) && row.method_id !== 'm_large_closing_elsewhere';
  await keep({ by: WHO, mine, facts, checks, sources, methods, formulas });
}
