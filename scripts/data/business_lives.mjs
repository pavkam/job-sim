// How many businesses open and close in a normal year, and how many new ones are still there after one, three and five years, by kind of business.
// Run: node scripts/data/business_lives.mjs (RESUME=1 reuses the downloads in data/raw/business_lives)
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/business_lives/';
const TOPIC = 'economy_business_lives';
mkdirSync(RAW, { recursive: true });
const table = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return readTable(RAW + file);
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
// Same office, other years: up to a quarter apart is the usual change, up to half we put down to the years and the older definition, more stays open.
const judge = (gap) => (Math.abs(gap) <= 25 ? 'agrees' : Math.abs(gap) <= 50 ? 'differs_explained' : 'differs_open');
const facts = [];
const checks = [];

// ---- Eurostat: every business, and those with employees
// The codes of a kind, and where one of them is kept secret, the section and its other parts, so that the kind is what is left.
const LIGHT = ['C13_C14', 'C15', 'C16', 'C17_C18', 'C31_C32'];
const KINDS = {
  now: {
    mining: ['B'],
    mfg_food: ['C10-C12'],
    mfg_light: LIGHT,
    mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'],
    mfg_metal: ['C24_C25', 'C28', 'C33'],
    mfg_elec_veh: ['C26', 'C27', 'C29_C30'],
    utilities: ['D', 'E'],
    construction: ['F'],
    wholesale: ['G46'],
    retail: ['G45', 'G47'],
    transport: ['H49', 'H50', 'H51'],
    logistics: ['H52', 'H53'],
    hotels: ['I55'],
    food_service: ['I56'],
    info_comms: ['J'],
    banking: ['K64', 'K66'],
    insurance: ['K65'],
    real_estate: ['L'],
    legal_account: ['M69'],
    prof_other: ['M70', 'M71', 'M72', 'M73', 'M74', 'M75'],
    admin_support: ['N'],
    education: ['P85'],
    health: ['Q86'],
    social_care: ['Q87', 'Q88'],
    arts_sport: ['R'],
    personal_household: ['S95', 'S96'],
  },
};
KINDS.before = { ...KINDS.now, mfg_process: ['C19', 'C20_C21', 'C22', 'C23'], mfg_elec_veh: ['C26_C27', 'C29_C30'], banking: ['K64_X_K642', 'K66'] };
const SECTION = { mfg_food: 'C', mfg_light: 'C', mfg_process: 'C', mfg_metal: 'C', mfg_elec_veh: 'C', transport: 'H', logistics: 'H', prof_other: 'M', legal_account: 'M', wholesale: 'G', retail: 'G', hotels: 'I', food_service: 'I' };
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', BA: 'BIH', ME: 'MNE', MK: 'MKD', AL: 'ALB', RS: 'SRB', TR: 'TUR', UK: 'GBR' };
const SDMX = 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/';
const cells = new Map();
const flags = new Map();
const load = (set, key, year, file, what) => {
  for (const r of table(SDMX + set + '/' + key + '?format=SDMX-CSV&startPeriod=' + year + '&endPeriod=' + year, file)) {
    if (r.sizeclas === 'TOTAL' && r.OBS_VALUE !== '' && ISO[r.geo]) {
      const at = [set, what(r), r.nace_r2, r.geo, year].join('|');
      cells.set(at, Number(r.OBS_VALUE));
      if (r.OBS_FLAG) {
        flags.set(at, r.OBS_FLAG);
      }
    }
  }
};
const NAME = { ENT_NR: 'active', ENT_BRTH_NR: 'born', ENT_DTH_NR: 'died', ENT_SRVL_NR: 'left', ENT_SRVLR_BRTH_PC: 'rate' };
const OLD = { V11910: 'active', V11920: 'born', V11930: 'died', V11941: 'left1', V11943: 'left3', V11945: 'left5', V97041: 'rate1', V97043: 'rate3', V97045: 'rate5' };
const SETS = {
  businesses: { now: 'bd_size', before: 'bd_9bd_sz_cl_r2', mark: '' },
  employers: { now: 'bd_salge1_size', before: 'bd_9fh_sz_cl_r2', mark: 'SALGE1_' },
};
for (const [who, set] of Object.entries(SETS)) {
  const codes = Object.keys(NAME).map((c) => c.replace('ENT_', 'ENT_' + set.mark)).join('+');
  const named = (r) => NAME[r.indic_sbs.replace(set.mark, '')] + (r.age === 'TOTAL' ? '' : r.age.slice(1));
  for (const year of [2021, 2022, 2023, 2024]) {
    load(set.now, 'A.TOTAL+Y1+Y3.TOTAL.' + codes + '..', year, who + '_' + year + '.csv', named);
  }
  for (const year of [2017, 2018, 2019]) {
    load(set.before, 'A.' + Object.keys(OLD).join('+') + '.TOTAL..', year, who + '_' + year + '.csv', (r) => OLD[r.indic_sb]);
  }
}
const one = (set, what, code, geo, year) => cells.get([set, what, code, geo, year].join('|'));
/** Several numbers of one kind, each the sum of its codes. Where a code is missing: the section less all its other parts. Else nothing. */
const several = (kinds, kind, read) => {
  const add = (codes) => codes.map(read).reduce((a, v) => a.map((x, i) => x + v[i]));
  const known = (v) => v.every((x) => Number.isFinite(x));
  const direct = add(kinds[kind]);
  if (known(direct) || !SECTION[kind]) {
    return known(direct) ? direct : null;
  }
  const others = Object.keys(SECTION).filter((k) => SECTION[k] === SECTION[kind] && k !== kind).flatMap((k) => kinds[k]);
  const [whole, rest] = [read(SECTION[kind]), add(others)];
  const left = whole.map((x, i) => x - rest[i]);
  return known(left) && left.every((x) => x >= 0) ? left : null;
};
const flagged = (set, whats, kinds, kind, geo, years) => {
  const found = new Set(years.flatMap((y) => whats.flatMap((w) => kinds[kind].flatMap((c) => [...(flags.get([set, w, c, geo, y].join('|')) ?? '')]))));
  const words = { p: 'provisional', e: 'estimated by the statistics office', b: 'a break in the series', d: 'a definition of its own' };
  const said = [...found].filter((f) => words[f]).map((f) => words[f]);
  return said.length > 0 ? '. Marked by Eurostat: ' + said.join(', ') : '';
};
const SMALL = 100;
const WHOSE = { businesses: 'All businesses, people who work alone too', employers: 'Only those with employees: opening is the first employee, closing is the end of the last one, with or without the end of the business' };
// Albania's register hardly takes note of closings: in 2022 and 2023 it has them at about 0.4% a year in most kinds, a twentieth of its neighbours.
const NOT_NOTED = ['ALB'];
const published = { compared: 0, off: [] };
for (const [who, set] of Object.entries(SETS)) {
  for (const [geo, iso] of Object.entries(ISO)) {
    for (const kind of Object.keys(KINDS.now)) {
      if (!COUNTRIES.has(iso)) {
        continue;
      }
      // Opening and closing: the share of all that were active in the year, the mean of the normal years
      const turnover = (when, years) =>
        years.map((y) => [y, several(KINDS[when], kind, (c) => ['active', 'born', 'died'].map((w) => one(set[when], w, c, geo, y)))]).filter(([, v]) => v && v[0] >= SMALL).map(([y, [n, b, d]]) => ({ y, open: b / n, close: d / n }));
      const now = turnover('now', [2022, 2023]);
      const before = turnover('before', [2017, 2018, 2019]);
      const [used, when] = now.length > 0 ? [now, 'now'] : [before, 'before'];
      if (used.length > 0) {
        const years = used.map((u) => u.y);
        for (const [what, field, code] of [['closing', 'close', 'died'], ['opening', 'open', 'born']]) {
          if (what === 'closing' && NOT_NOTED.includes(iso)) {
            continue;
          }
          const value = mean(used.map((u) => u[field]));
          const note = WHOSE[who] + '. Mean of ' + years.join(', ') + ', years without a slump' + flagged(set[when], ['active', code], KINDS[when], kind, geo, years);
          facts.push([iso, who + '_' + what, kind, round(value), 'share', years.at(-1), 'eurostat_' + set[when], set[when] + ', ' + KINDS[when][kind].join(' + ') + ', ' + geo + ', ' + years.join(', '), 'measured', 'm_business_turnover', note]);
          if (when === 'now' && before.length > 0) {
            const second = mean(before.map((u) => u[field]));
            const gap = second > 0 ? (100 * (value - second)) / second : 0;
            checks.push([iso, who + '_' + what, kind, 'range', 'eurostat_' + set.before, round(second), round(gap, 3), judge(gap), WHO, READ, 'The same office before the pandemic, mean of ' + before.map((u) => u.y).join(', ') + ', from its older table with an older definition of a business. Not an independent source', before.at(-1).y, '']);
          } else {
            checks.push([iso, who + '_' + what, kind, 'range', '', '', '', 'no_second_source', WHO, READ, 'Each country has one office that counts this', '', '']);
          }
        }
      }
      // Still there after one and three years: those that opened in 2021
      const cohort = (age) => several(KINDS.now, kind, (c) => [one(set.now, 'born', c, geo, 2021), one(set.now, 'left' + age, c, geo, 2021 + age)]);
      // From the older table: survivors over their rate gives how many had opened
      const older = (age) => several({ ...KINDS.before }, kind, (c) => {
        const [left, rate] = [one(set.before, 'left' + age, c, geo, 2019), one(set.before, 'rate' + age, c, geo, 2019)];
        return [rate > 0 ? (100 * left) / rate : NaN, left];
      });
      for (const age of [1, 3, 5]) {
        const id = who + '_alive_after_' + age;
        const v = age === 5 ? null : cohort(age);
        const o = older(age);
        const recent = v && v[0] >= SMALL && v[1] <= v[0];
        const past = o && o[0] >= SMALL && o[1] <= o[0];
        if (!recent && !past) {
          continue;
        }
        const [born, left] = recent ? v : o;
        const [when2, first, last] = recent ? ['now', 2021, 2021 + age] : ['before', 2019 - age, 2019];
        if (recent && KINDS.now[kind].length === 1) {
          const rate = one(set.now, 'rate' + age, KINDS.now[kind][0], geo, 2021 + age);
          if (rate !== undefined) {
            published.compared++;
            if (Math.abs(rate - (100 * left) / born) > 1) {
              published.off.push([id, iso, kind, rate, round((100 * left) / born)].join(' '));
            }
          }
        }
        facts.push([iso, id, kind, round(left / born), 'share', last, 'eurostat_' + set[when2], set[when2] + ', ' + KINDS[when2][kind].join(' + ') + ', ' + geo + ', opened ' + first + ', counted ' + last, 'measured', 'm_business_survival', WHOSE[who] + '. Those that opened in ' + first + ', counted in ' + last + flagged(set[when2], ['left' + age], KINDS[when2], kind, geo, [last])]);
        if (recent && past) {
          const second = o[1] / o[0];
          const gap = (100 * (left / born - second)) / second;
          checks.push([iso, id, kind, 'range', 'eurostat_' + set.before, round(second), round(gap, 3), judge(gap), WHO, READ, 'The same office for those that opened in ' + (2019 - age) + ', from its older table with an older definition of a business. Not an independent source', 2019, '']);
        } else {
          checks.push([iso, id, kind, 'range', '', '', '', 'no_second_source', WHO, READ, 'Each country has one office that counts this', '', '']);
        }
      }
    }
  }
}

// ---- USA: Census, companies with employees, and their places
const CENSUS = 'https://www2.census.gov/programs-surveys/bds/tables/time-series/2023/';
const NAICS = [
  ['mining', /^21/],
  ['utilities', /^(22|562)/],
  ['construction', /^23/],
  ['mfg_food', /^31[12]/],
  ['mfg_light', /^(31[3-6]|32[123]|337|339)/],
  ['mfg_process', /^32[4-7]/],
  ['mfg_metal', /^33[123]/],
  ['mfg_elec_veh', /^33[456]/],
  ['wholesale', /^42/],
  ['retail', /^(4[45]|8111)/],
  ['logistics', /^(488|49)/],
  ['transport', /^48/],
  ['hotels', /^721/],
  ['food_service', /^722/],
  ['info_comms', /^(51|5415)/],
  ['insurance', /^524/],
  ['banking', /^52/],
  ['admin_support', /^(532|533|561)/],
  ['real_estate', /^531/],
  ['legal_account', /^541[12]/],
  ['prof_other', /^(541|55)/],
  ['education', /^61/],
  ['health', /^62[12]/],
  ['social_care', /^62[34]/],
  ['arts_sport', /^71/],
  ['personal_household', /^81/],
];
const kindOf = (code) => NAICS.find(([, test]) => test.test(code))?.[0];
const usa = {};
for (const r of table(CENSUS + 'bds2023_vcn4.csv', 'usa.csv')) {
  const kind = kindOf(r.vcnaics4);
  if (kind) {
    ((usa[kind] ??= {})[r.year] ??= []).push({ code: r.vcnaics4, firms: Number(r.firms), deaths: Number(r.firmdeath_firms), places: Number(r.estabs), opened: Number(r.estabs_entry), shut: Number(r.estabs_exit), born: NaN });
  }
}
const ages = {};
for (const r of table(CENSUS + 'bds2023_vcn4_fa.csv', 'usa_age.csv')) {
  const age = /^[a-f]\) (\d)$/.exec(r.fage)?.[1];
  if (age !== undefined) {
    ages[[r.vcnaics4, r.year, age].join('|')] = Number(r.firms);
  }
}
const NORMAL = [2017, 2018, 2019, 2022, 2023];
const BDS = 'census_bds';
/** Sums over the branches that tell all of it; nothing where they are less than 95% of the businesses of the kind. */
const covered = (rows, fields) => {
  const good = rows.filter((r) => fields.every((f) => Number.isFinite(r[f])));
  const all = rows.reduce((a, r) => a + (r.firms || 0), 0);
  return good.reduce((a, r) => a + r.firms, 0) >= 0.95 * all ? fields.map((f) => good.reduce((a, r) => a + r[f], 0)) : null;
};
for (const [kind, by] of Object.entries(usa)) {
  for (const year of NORMAL) {
    by[year].forEach((r) => (r.born = ages[[r.code, year, 0].join('|')]));
  }
  const rate = (fields, share) => NORMAL.map((y) => covered(by[y], fields)).filter(Boolean).map(share);
  const say = (id, values, field, note) => {
    if (values.length < NORMAL.length) {
      console.log('USA, not enough years:', id, kind, values.length);
      return;
    }
    facts.push(['USA', id, kind, round(mean(values)), 'share', 2023, BDS, 'bds2023_vcn4' + (field === 'born' ? '_fa' : '') + ', ' + field + ', NAICS ' + by[2023].map((r) => r.code).join(' '), 'measured', 'm_business_turnover', note + '. Mean of the years to March 2017, 2018, 2019, 2022 and 2023, so without 2020 and 2021']);
    checks.push(['USA', id, kind, 'range', '', '', '', 'no_second_source', WHO, READ, 'From ' + round(Math.min(...values), 3) + ' to ' + round(Math.max(...values), 3) + ' over these years. The second American source, of the Bureau of Labor Statistics, is closed to programs', '', '']);
  };
  const FIRMS = 'Whole companies with employees. Sold or merged is not closed';
  say('employers_closing', rate(['firms', 'deaths'], ([n, d]) => d / (n + d)), 'firmdeath_firms', FIRMS);
  say('employers_opening', rate(['firms', 'deaths', 'born'], ([n, d, b]) => b / (n + d)), 'born', FIRMS);
  const PLACES = 'Each place counts, so a chain that shuts one shop is in it';
  say('places_closing', rate(['places', 'shut'], ([n, d]) => d / (n + d)), 'estabs_exit', PLACES);
  say('places_opening', rate(['places', 'shut', 'opened'], ([n, d, b]) => b / (n + d)), 'estabs_entry', PLACES);
  const alive = (born, age) => {
    const codes = by[2019].map((r) => r.code).map((c) => [ages[[c, born, 0].join('|')], ages[[c, born + age, age].join('|')]]).filter(([b]) => b > 0);
    const good = codes.filter(([, l]) => Number.isFinite(l));
    const all = codes.reduce((a, [b]) => a + b, 0);
    const known = good.reduce((a, [b]) => a + b, 0);
    return known >= 0.95 * all && known >= SMALL ? good.reduce((a, [, l]) => a + l, 0) / known : null;
  };
  for (const age of [1, 3, 5]) {
    const [value, second] = [alive(2014, age), alive(2018, age)];
    if (value) {
      facts.push(['USA', 'employers_alive_after_' + age, kind, round(value), 'share', 2014 + age, BDS, 'bds2023_vcn4_fa, firms of age 0 in 2014 and of age ' + age + ' in ' + (2014 + age) + ', NAICS ' + by[2023].map((r) => r.code).join(' '), 'measured', 'm_business_survival', 'Whole companies that hired their first employee in the year to March 2014. One that was sold or merged is gone here, so a little too few are still there']);
      const gap = second ? (100 * (value - second)) / second : 0;
      checks.push(second ? ['USA', 'employers_alive_after_' + age, kind, 'range', BDS, round(second), round(gap, 3), judge(gap), WHO, READ, 'The same table for those of 2018, some of whom lived through the pandemic. Not an independent source', 2018 + age, ''] : ['USA', 'employers_alive_after_' + age, kind, 'range', '', '', '', 'no_second_source', WHO, READ, 'The second American source, of the Bureau of Labor Statistics, is closed to programs', '', '']);
    }
  }
}

const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[0] + a[2] < b[1] + b[0] + b[2] ? -1 : 1));
const EUROSTAT = (set, title) => ['eurostat_' + set, title, 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/' + set + '/default/table', READ, 'CC BY 4.0'];
const METHODS = [
  ['m_business_turnover', 'How many businesses open and close in a normal year', "Of 100 businesses that were open at some time in the year, how many opened in it and how many closed for good.\n\nA business that was sold, merged or split up has not closed, and one that rests for less than two years hasn't either. The number has no reasons: an owner who retires is in it, as is one who ran out of money.\n\nWe take the mean of years without a slump. So this is what goes on all the time, and what a slump adds comes on top. In a kind of business made of several branches we add up the branches first. Where a statistics office keeps one branch secret, we take the whole section less its other branches, and else leave the number out. Fewer than 100 businesses are left out too.", 'closed (or opened) in the year / all active in the year, mean of the years', ''],
  ['m_business_survival', 'How many new businesses are still there', "Of 100 businesses that opened in one year, how many are still open one, three or five years later.\n\nThe years after one, three and five can come from businesses that opened in different years. The note of each number says which. So don't take one from the other to learn how many close in between.\n\nMost that go do so without any debt left unpaid. Going isn't the same as bankruptcy.", 'still open after so many years / opened in the first year', ''],
];
const FORMULAS = [
  ['m_business_turnover', 'c = \\dfrac{1}{T}\\sum_t \\dfrac{D_t}{N_t}', 'c: share that closes in a year [businesses_closing] | D_t: businesses that closed (or opened) in year t | N_t: businesses active in year t | T: number of years', '', ''],
  ['m_business_survival', 's_k = \\dfrac{L_k}{B}', 's_k: share still open after k years [businesses_alive_after_1] | L_k: of these, still open k years later | B: businesses that opened in the first year', '', ''],
];
const writeAll = () => {
  writeFileSync('data/facts/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
  writeFileSync('data/checks/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
  writeFileSync('data/methods/' + TOPIC + '.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...METHODS]));
  writeFileSync(
    'data/sources/' + TOPIC + '.csv',
    csv([
      ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
      EUROSTAT('bd_size', 'Business demography by size class and activity, from 2021 on'),
      EUROSTAT('bd_9bd_sz_cl_r2', 'Business demography by size class and activity, 2004 to 2020'),
      EUROSTAT('bd_salge1_size', 'Employer business demography by size class and activity, from 2021 on'),
      EUROSTAT('bd_9fh_sz_cl_r2', 'Employer business demography by size class and activity, 2004 to 2020'),
      [BDS, 'Business Dynamics Statistics 2023', 'U.S. Census Bureau', 'https://www.census.gov/programs-surveys/bds.html', READ, 'Public domain (US government)'],
    ]),
  );
  const have = readFileSync('data/formulas/methods.csv', 'utf8');
  writeFileSync('data/formulas/methods.csv', have + (FORMULAS.some((m) => have.includes('\n' + m[0] + ',')) ? '' : csv(FORMULAS)));
};
writeAll();
const count = {};
for (const f of facts) {
  ((count[f[1]] ??= {})[f[0]] ??= 0);
  count[f[1]][f[0]]++;
}
console.log(Object.entries(count).map(([k, v]) => k + ': ' + Object.keys(v).length + ' countries, ' + Object.values(v).reduce((a, b) => a + b, 0) + ' numbers').join('\n'));
console.log('checks', JSON.stringify(checks.reduce((a, c) => ((a[c[7]] = (a[c[7]] ?? 0) + 1), a), {})), 'against published rates', published.compared, 'off by more than a point:', published.off.length, published.off.slice(0, 12).join('; '));
await save();
