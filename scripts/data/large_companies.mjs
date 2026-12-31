// How much of each kind of business large companies are, and how often their places shut.
// Eurostat: people and sales in companies with 250 people or more. US Census: people, places and closings of companies with 500 or more.
// Nobody else shows how often large companies close, so for other countries the American rate stands as a guess with a wide range.
// Run: node scripts/data/large_companies.mjs, after company_sizes.mjs (RESUME=1 reuses the downloads in data/raw/large_companies, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/large_companies/';
const [PEOPLE, SALES, PLACES, HIT] = ['staff_in_large_companies', 'sales_of_large_companies', 'large_company_places_closing', 'staff_in_closing_large_places'];
const [CLOSING, STAFF] = ['employers_closing_by_size', 'staff_in_closing_by_size'];
const [M_PART, M_PLACES, M_ELSEWHERE] = ['m_large_companies', 'm_large_places_closing', 'm_large_closing_elsewhere'];
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8').replace(/^\uFEFF/, '');
}
const round = (x) => Number(x.toPrecision(4));
const sum = (list) => list.reduce((a, b) => a + b, 0);
const mean = (list) => sum(list) / list.length;
const facts = [];
const checks = [];
const errors = [];
const look = (row, more) => checks.push({ iso3: row.iso3, indicator: row.indicator, category: row.category, second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', checked_by: WHO, checked_on: READ, ...more });
const KINDS = Object.fromEntries(readTable('data/taxonomy/sectors.csv').map((row) => [row.id, row.isic4.split(';')]));

// ---- Europe: people and sales by size of company
const GEO = { AL: 'ALB', AT: 'AUT', BA: 'BIH', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', UA: 'UKR' };
const YEARS = [2024, 2023, 2022];
const NAMES = { [PEOPLE]: 'EMP_NR', [SALES]: 'NETTUR_MEUR' };
const amounts = new Map();
for (const year of YEARS) {
  const { id, size, dimension, value } = JSON.parse(fetched('eurostat_' + year + '.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_sc_ovw?lang=en&time=' + year + '&indic_sbs=EMP_NR&indic_sbs=NETTUR_MEUR&size_emp=TOTAL&size_emp=GE250'));
  const names = id.map((key) => Object.entries(dimension[key].category.index).sort((a, b) => a[1] - b[1]).map(([code]) => code));
  for (const [at, amount] of Object.entries(value)) {
    const cell = {};
    let rest = Number(at);
    for (let i = id.length - 1; i >= 0; i--) {
      cell[id[i]] = names[i][rest % size[i]];
      rest = Math.floor(rest / size[i]);
    }
    amounts.set([cell.geo, year, cell.indic_sbs, cell.nace_r2, cell.size_emp].join('|'), amount);
  }
}
/** Farms, public administration and clubs aren't in this survey. */
const OUTSIDE = (code) => 'AOTU'.includes(code[0]) || code === 'S94';
function part(geo, year, what, codes) {
  const [all, large] = ['TOTAL', 'GE250'].map((size) => codes.map((code) => amounts.get([geo, year, what, code, size].join('|'))));
  return [...all, ...large].includes(undefined) || sum(all) <= 0 ? undefined : sum(large) / sum(all);
}
for (const [geo, iso3] of Object.entries(GEO)) {
  for (const [kind, all] of Object.entries(KINDS)) {
    const codes = all.filter((code) => !OUTSIDE(code));
    for (const [indicator, what] of codes.length > 0 ? Object.entries(NAMES) : []) {
      const [now, before] = YEARS.map((year) => ({ year, value: part(geo, year, what, codes) })).filter(({ value }) => value !== undefined);
      if (!now || now.value > 1) {
        continue;
      }
      const row = { iso3, indicator, category: kind };
      facts.push({ ...row, value: round(now.value), unit: 'share', year: now.year, source_id: 'eurostat_sbs_size', locator: 'sbs_sc_ovw, ' + geo + ', ' + what + ', ' + codes.join(' ') + ', GE250 over TOTAL, ' + now.year, quality: 'measured', method_id: M_PART, note: 'Companies with 250 people or more' + (codes.length < all.length ? '. Clubs, unions and home help are not in the survey' : '') });
      const moved = before && Math.abs(now.value - before.value);
      look(row, before ? { check: 'range', result: moved <= 0.05 ? 'agrees' : 'differs_open', second_source_id: 'eurostat_sbs_size', second_value: round(before.value), second_year: before.year, difference_pct: before.value > 0 ? (100 * (now.value / before.value - 1)).toFixed(1) : '', note: 'The same table for ' + before.year + (moved <= 0.05 ? ', within 5 points' : '. A few large companies can move it, but we did not look which') } : { check: 'range', result: 'no_second_source', note: 'Published for one year only. Each country has one office that counts this' });
    }
  }
}

// ---- USA: people, places and closings of companies with 500 people or more, by the size they had at the start of the year
/** The American list of industries for our kinds of business. Farms and the state are not in this table. */
const NAICS = {
  mining: ['21'],
  mfg_food: ['311', '312'],
  mfg_light: ['321', '322', '323', '337', '339'],
  mfg_process: ['324', '325', '326', '327'],
  mfg_metal: ['331', '332', '333'],
  mfg_elec_veh: ['334', '335', '336'],
  utilities: ['22', '562'],
  construction: ['23'],
  wholesale: ['42'],
  retail: ['44', '45', '8111'],
  transport: ['481', '483', '484', '485', '486'],
  logistics: ['488', '492', '493'],
  hotels: ['721'],
  food_service: ['722'],
  info_comms: ['51', '5415'],
  banking: ['522', '523'],
  insurance: ['524'],
  real_estate: ['531'],
  legal_account: ['5411', '5412'],
  prof_other: ['5413', '5416', '5417', '5418', '5419', '55'],
  admin_support: ['532', '533', '561'],
  education: ['61'],
  health: ['621', '622'],
  social_care: ['623', '624'],
  arts_sport: ['71'],
  personal_household: ['8112', '8113', '812', '813'],
};
/** What the Census leaves out or keeps back. All of it is small, but railways and the post. */
const WITHOUT = {
  mfg_light: 'textiles, clothing and leather',
  transport: 'railways and trips for pleasure',
  logistics: 'the post',
  banking: 'the central bank and funds',
  prof_other: 'design',
  personal_household: 'repair of things at home and staff of private homes',
};
const NORMAL = [2017, 2018, 2019, 2022, 2023];
const CENSUS = 'https://www2.census.gov/programs-surveys/bds/tables/time-series/2023/';
const census = (level) => {
  const [head, ...lines] = fetched('bds2023_' + level + '_ifzc.csv', CENSUS + 'bds2023_' + level + '_ifzc.csv').trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]]))).filter((r) => NORMAL.includes(Number(r.year)));
};
const LEVELS = { 2: ['sec', 'sector'], 3: ['vcn3', 'vcnaics3'], 4: ['vcn4', 'vcnaics4'] };
const index = new Map();
for (const [digits, [level, column]] of Object.entries(LEVELS)) {
  for (const row of census(level)) {
    // Where a whole branch has two numbers, such as 44-45, it is kept under each of them, and counted once.
    index.set([digits, row.year, row[column], row[Object.keys(row)[2]].slice(3)].join('|'), row);
  }
}
const BRANCH = { 44: '44-45', 45: undefined, 48: '48-49' };
const number = (text) => (text === 'D' || text === undefined ? undefined : Number(text));
/** What was there at the start of the year, and what of it closed. Undefined where the Census keeps something back. */
function start(code, year, size) {
  const name = code in BRANCH ? BRANCH[code] : code;
  if (name === undefined) {
    return { places: 0, shut: 0, staff: 0, hit: 0 };
  }
  const row = index.get([String(name.split('-')[0].length), year, name, size].join('|'));
  const [estabs, opened, shut, emp, net, hit] = ['estabs', 'estabs_entry', 'estabs_exit', 'emp', 'net_job_creation', 'job_destruction_deaths'].map((column) => number(row?.[column]));
  return [estabs, opened, shut, emp, net, hit].includes(undefined) ? undefined : { places: estabs - opened + shut, shut, staff: emp - net, hit };
}
const together = (codes, year, sizes) => {
  const parts = codes.flatMap((code) => sizes.map((size) => start(code, year, size)));
  return parts.includes(undefined) ? undefined : Object.fromEntries(['places', 'shut', 'staff', 'hit'].map((key) => [key, sum(parts.map((p) => p[key]))]));
};
const LARGE = ['500+'];
const EVERY = ['1 to 19', '20 to 499', '500+'];
const kept = [];
for (const [kind, codes] of Object.entries(NAICS)) {
  const years = NORMAL.map((year) => ({ year, large: together(codes, year, LARGE), all: together(codes, year, EVERY) }));
  const where = 'NAICS ' + codes.join(' ') + ', 500+';
  const add = (indicator, list, note, method_id, column) => {
    if (list.length < 3) {
      kept.push(kind + ' ' + indicator);
      return;
    }
    const values = list.map(({ value }) => value);
    const row = { iso3: 'USA', indicator, category: kind };
    facts.push({ ...row, value: round(mean(values)), unit: 'share', year: list.at(-1).year, source_id: 'census_bds', locator: 'bds2023_sec_ifzc, vcn3, vcn4, ' + where + ', ' + column + ', ' + list.map((l) => l.year).join(', '), quality: 'measured', method_id, note: note + (WITHOUT[kind] ? '. Without ' + WITHOUT[kind] : '') });
    look(row, { check: 'range', result: 'no_second_source', note: 'From ' + round(Math.min(...values)) + ' to ' + round(Math.max(...values)) + ' over the years to March ' + list.map((l) => l.year).join(', ') + '. No second source' });
  };
  const last = years.filter(({ large, all }) => large && all);
  add(PEOPLE, last.map(({ year, large, all }) => ({ year, value: large.staff / all.staff })), 'Companies with 500 people or more, in Europe it is 250. Employees at the start of the year, mean of the years', M_PART, 'emp');
  const shut = years.filter(({ large }) => large && large.places >= 100);
  add(PLACES, shut.map(({ year, large }) => ({ year, value: large.shut / large.places })), 'Places of companies with 500 people or more that shut for good, mostly while the company goes on', M_PLACES, 'estabs_exit');
  add(HIT, shut.map(({ year, large }) => ({ year, value: large.hit / large.staff })), 'Employees in places of companies with 500 people or more that shut for good', M_PLACES, 'job_destruction_deaths');
}
const branches = ['11', '21', '22', '23', '31-33', '42', '44-45', '48-49', '51', '52', '53', '54', '55', '56', '61', '62', '71', '72', '81'];
const whole = (sizes, year) => ['estabs', 'estabs_entry', 'estabs_exit', 'emp', 'net_job_creation', 'job_destruction_deaths'].map((column) => sum(branches.flatMap((b) => sizes.map((size) => number(index.get(['2', year, b, size].join('|'))[column])))));
for (const [name, sizes] of Object.entries({ under: ['1 to 19', '20 to 499'], large: LARGE })) {
  const rates = NORMAL.map((year) => whole(sizes, year)).map(([e, o, x, s, n, h]) => [x / (e - o + x), h / (s - n)]);
  console.log('USA all kinds,', name, 'places shut', rates.map((r) => (100 * r[0]).toFixed(1)).join(' '), 'mean', (100 * mean(rates.map((r) => r[0]))).toFixed(2), 'staff in them', rates.map((r) => (100 * r[1]).toFixed(1)).join(' '), 'mean', (100 * mean(rates.map((r) => r[1]))).toFixed(2));
}

// ---- Elsewhere: how often large companies close, a guess from the United States
const known = await records('facts');
const value = (iso3, indicator, category) => Number(known.find((f) => f.iso3 === iso3 && f.indicator === indicator && f.category === category && f.method_id !== M_ELSEWHERE)?.value ?? NaN);
const working = new Set(known.filter((f) => f.indicator === 'employment' && !f.category).map((f) => f.iso3));
const simulated = known.filter((f) => f.indicator === 'labour_share' && working.has(f.iso3) && f.iso3 !== 'WLD' && f.iso3 !== 'USA').map((f) => f.iso3);
for (const indicator of [CLOSING, STAFF]) {
  const american = value('USA', indicator, '500_plus');
  const tens = [...new Set(known.filter((f) => f.indicator === indicator && f.category === '10_plus').map((f) => f.iso3))].map((iso3) => value(iso3, indicator, '10_plus')).sort((a, b) => a - b);
  const worst = tens[Math.ceil(0.9 * tens.length) - 1];
  for (const iso3 of simulated) {
    const own = value(iso3, indicator, '10_plus');
    const row = { iso3, indicator, category: '500_plus' };
    const guess = Math.min(american, own || american);
    facts.push({ ...row, value: round(guess), unit: 'share', year: 2023, source_id: 'census_bds', locator: 'The rate of the United States' + (guess < american ? ', at most that of companies with 10 people or more here' : ''), quality: 'estimated', method_id: M_ELSEWHERE, note: 'No country but the United States publishes this' });
    errors.push({ ...row, low: 0, high: round(Math.max(american, own || worst)), covers: '', source_id: '', locator: 'From none, since in most countries a year can pass without one, to ' + (own > american ? 'the rate of companies with 10 people or more here' : own ? 'the American rate' : 'the rate of companies with 10 people or more in the tenth of countries where it is highest') });
    look(row, { check: 'range', result: 'no_second_source', note: 'A guess, nobody publishes it' });
  }
  console.log(indicator, 'American', american, 'highest tenth', worst, 'places', simulated.length);
}

const sources = [{ source_id: 'eurostat_sbs_size', title: 'Enterprise statistics by size class and NACE Rev. 2 activity (sbs_sc_ovw)', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table', accessed: READ, licence: 'Eurostat reuse policy: free with attribution' }];
const methods = [
  { method_id: M_PART, title: 'How much of a kind of business large companies are', explanation: 'The people, or the sales, of large companies over those of all companies of this kind.\n\nWhat is large\nIn Europe a company with 250 people or more. The American table has no such line, so there it is 500 or more. By the European line the American part would be larger.\n\nWhat is missing\nWhere a few companies could be recognised, countries keep the number back. Then we show none. Farms and public administration aren’t in these surveys.', formula: 'part = people in large companies / people in all companies', inputs: PEOPLE + '|' + SALES },
  { method_id: M_PLACES, title: 'How often places of large companies shut', explanation: 'A place is one shop, one factory or one office. We count those of companies with 500 people or more that were there at the start of the year and shut for good within it, and the people who worked in them. We take the mean of years without a slump, to March 2017, 2018, 2019, 2022 and 2023.\n\nWhy it matters\nLarge companies seldom close, but they shut places all the time and go on. The people there lose their job, and the company still pays its debts.\n\nWhat it leaves out\nA place that another company takes over goes on, so it isn’t counted.', formula: 'shutting = mean over years (places that shut / places at the start)', inputs: PLACES + '|' + HIT },
  { method_id: M_ELSEWHERE, title: 'How often large companies close where nobody counts it', explanation: 'Only the United States publish how often companies with 500 people or more close. For all other countries we take the American rate, but never more than what companies with 10 people or more have in the country itself, since larger ones close less often.\n\nHow sure this is\nNot sure at all. Laws on bankruptcy, help from the state and the size of the country all matter, and we have nothing to test it with. So the range goes from none to the rate of companies with 10 people or more.', formula: 'rate = the lower of the American rate and the rate of companies with 10 people or more here', inputs: CLOSING + '|' + STAFF },
];
const formulas = [
  { method_id: M_PART, formula_tex: 'g_s = \\frac{N^{\\mathrm{large}}_s}{N_s}', where: 'g_s: part of large companies in kind of business s | N: people at work, or sales, of large companies and of all', numbers_tex: '', values: '' },
  { method_id: M_PLACES, formula_tex: 'c_s = \\frac{1}{T}\\sum_t \\frac{X_{s,t}}{P_{s,t}}', where: 'c_s: part that shuts in a year in kind of business s | X: places that shut, or the people in them | P: places at the start of the year, or the people in them | T: number of years', numbers_tex: '', values: '' },
  { method_id: M_ELSEWHERE, formula_tex: 'c = \\min(c^{\\mathrm{USA}}_{500+},\\; c_{10+})', where: 'c: part of large companies that closes in a year | c^USA_500+: the same in the United States, 500 people or more | c_10+: companies with 10 people or more in the country itself', numbers_tex: '', values: '' },
];
const show = (indicator, iso3) => facts.filter((f) => f.indicator === indicator && f.iso3 === iso3).map((f) => f.category + ' ' + (100 * f.value).toFixed(1)).join(', ');
console.log([PEOPLE, SALES, PLACES, HIT, CLOSING, STAFF].map((i) => i + ' ' + facts.filter((f) => f.indicator === i).length + ' numbers, ' + new Set(facts.filter((f) => f.indicator === i).map((f) => f.iso3)).size + ' places').join('; '));
console.log('kept back', kept.join(', ') || 'none');
[[PEOPLE, 'USA'], [PLACES, 'USA'], [HIT, 'USA'], [PEOPLE, 'DEU'], [SALES, 'DEU'], [PEOPLE, 'ITA']].forEach(([i, c]) => console.log(i, c, show(i, c)));
console.log('open', checks.filter((c) => c.result === 'differs_open').map((c) => [c.iso3, c.category, c.indicator.slice(0, 5)].join(' ')).join(', '));
if (process.env.DRY !== '1') {
  const mine = (row) => [PEOPLE, SALES, PLACES, HIT].includes(row.indicator) || row.method_id === M_ELSEWHERE;
  await keep({ by: WHO, mine, facts, errors, checks, sources, methods, formulas });
}
