// How many people work in one place, by kind of business: Europe from Eurostat, the United States from County Business Patterns. And how many work in small places.
// Run: node scripts/data/place_sizes.mjs (RESUME=1 reuses the downloads in data/raw/place_sizes)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/place_sizes/';
const TOPIC = 'economy_place_sizes';
mkdirSync(RAW, { recursive: true });
const get = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const round = (x, n = 3) => Number(x.toPrecision(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);

// ---- Eurostat, structural business statistics: people employed and places, by branch and country
const YEAR = 2023;
const EARLIER = 2022;
const ISO3 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', MK: 'MKD', RS: 'SRB', BA: 'BIH', AL: 'ALB', TR: 'TUR' };
const NACE = {
  mining: ['B'],
  mfg_food: ['C10', 'C11', 'C12'],
  mfg_light: ['C13', 'C14', 'C15', 'C16', 'C17', 'C18', 'C31', 'C32'],
  mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'],
  mfg_metal: ['C24', 'C25', 'C28', 'C33'],
  mfg_elec_veh: ['C26', 'C27', 'C29', 'C30'],
  utilities: ['D', 'E'],
  construction: ['F'],
  wholesale: ['G46'],
  retail: ['G45', 'G47'],
  transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'],
  hotels: ['I55'],
  food_service: ['I56'],
  info_comms: ['J'],
  real_estate: ['L'],
  legal_account: ['M69'],
  prof_other: ['M70', 'M71', 'M72', 'M73', 'M74', 'M75'],
  admin_support: ['N'],
  education: ['P'],
  health: ['Q86'],
  social_care: ['Q87', 'Q88'],
  arts_sport: ['R'],
  personal_household: ['S95', 'S96'],
};
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_r_nuts2021?geoLevel=country';
const europe = {};
for (const year of [YEAR, EARLIER]) {
  for (const branch of Object.values(NACE).flat()) {
    const { id, size, dimension, value, status } = JSON.parse(readFileSync(get(API + '&nace_r2=' + branch + '&time=' + year, 'sbs_' + branch + '_' + year + '.json'), 'utf8'));
    if (id.join() !== 'freq,nace_r2,indic_sbs,geo,time') {throw new Error('Another shape: ' + id.join());}
    const geos = Object.entries(dimension.geo.category.index);
    for (const [name, i] of Object.entries(dimension.indic_sbs.category.index)) {
      if (name !== 'LOC_NR' && name !== 'EMP_LOC_NR') {continue;}
      for (const [geo, g] of geos) {
        const at = i * size[3] + g;
        if (value[at] !== undefined) {
          ((europe[year + geo] ??= {})[branch] ??= {})[name] = value[at];
          if (status?.[at]) {europe[year + geo][branch].flag = status[at];}
        }
      }
    }
  }
}
/** People and places of all branches of a kind, or nothing where one of them is kept secret. */
const inEurope = (year, geo, branches) => {
  const all = branches.map((b) => europe[year + geo]?.[b]);
  if (all.some((b) => !b || b.LOC_NR === undefined || b.EMP_LOC_NR === undefined)) {return undefined;}
  const places = sum(all.map((b) => b.LOC_NR));
  const people = sum(all.map((b) => b.EMP_LOC_NR));
  return places >= 10 && people > 0 ? { places, people, flags: [...new Set(all.map((b) => b.flag).filter(Boolean))].join(' ') } : undefined;
};

// ---- United States, County Business Patterns 2023: places with employees, by size
const NAICS = {
  mining: ['21----'],
  mfg_food: ['311///', '312///'],
  mfg_light: ['313///', '314///', '315///', '316///', '321///', '322///', '323///', '337///', '339///'],
  mfg_process: ['324///', '325///', '326///', '327///'],
  mfg_metal: ['331///', '332///', '333///'],
  mfg_elec_veh: ['334///', '335///', '336///'],
  utilities: ['22----', '562///'],
  construction: ['23----'],
  wholesale: ['42----'],
  retail: ['44----'],
  transport: ['481///', '483///', '484///', '485///', '486///', '487///'],
  logistics: ['488///', '492///', '493///'],
  hotels: ['721///'],
  food_service: ['722///'],
  info_comms: ['51----'],
  banking: ['521///', '522///', '523///'],
  insurance: ['524///'],
  real_estate: ['531///'],
  legal_account: ['5411//', '5412//'],
  prof_other: ['5413//', '5414//', '5415//', '5416//', '5417//', '5418//', '5419//', '55----'],
  admin_support: ['532///', '533///', '561///'],
  education: ['61----'],
  health: ['621///', '622///'],
  social_care: ['623///', '624///'],
  arts_sport: ['71----'],
  personal_household: ['81----'],
};
const SMALL = ['<5', '5_9', '10_19'];
const patterns = (year) => {
  const name = 'cbp' + String(year).slice(2) + 'us.zip';
  const file = get('https://www2.census.gov/programs-surveys/cbp/datasets/' + year + '/' + name, name);
  const lines = execFileSync('unzip', ['-p', file], { encoding: 'latin1', maxBuffer: 1e8 }).split(/\r?\n/).filter(Boolean);
  const cells = (line) => line.split(',').map((x) => x.replace(/^"|"$/g, ''));
  const head = cells(lines[0]);
  const found = {};
  for (const line of lines.slice(1)) {
    const row = Object.fromEntries(cells(line).map((x, i) => [head[i], x]));
    if (row.uscode === '98' && row.lfo === '-') {found[row.naics] = row;}
  }
  return found;
};
const cbp = patterns(2023);
const before = patterns(2022);
const inUsa = (codes, table = cbp) => {
  const rows = codes.map((c) => table[c]);
  if (rows.some((r) => !r)) {throw new Error('No such branch in ' + codes.join(' '));}
  // S and D mark numbers that were kept back.
  const kept = rows.some((r) => ['emp_nf', ...SMALL.map((s) => 'e' + s + 'nf')].some((f) => /[SD]/.test(r[f])));
  const people = sum(rows.map((r) => Number(r.emp)));
  return { kept, people, places: sum(rows.map((r) => Number(r.est))), small: sum(rows.map((r) => sum(SMALL.map((s) => Number(r['e' + s]))))) / people };
};

const facts = [];
const checks = [];
const NOTE_EU = 'Owners who work there count too. Places without any employee are among them, so the middle place is smaller';
const NOTE_US = 'Only places with employees, and only their employees in mid-March';
let far = 0;
for (const [kind, branches] of Object.entries(NACE)) {
  for (const [geo, iso3] of Object.entries(ISO3)) {
    const now = inEurope(YEAR, geo, branches);
    const old = inEurope(EARLIER, geo, branches);
    const use = now ?? old;
    if (!use) {continue;}
    const year = now ? YEAR : EARLIER;
    const value = use.people / use.places;
    facts.push([iso3, 'people_per_place', kind, round(value), 'people', year, 'eurostat_sbs_places', 'sbs_r_nuts2021, EMP_LOC_NR / LOC_NR, ' + branches.join(' ') + ', ' + geo, 'measured', 'm_people_per_place', NOTE_EU + (['education', 'health', 'social_care'].includes(kind) ? '. Only those that sell on the market: schools and care run by the state are mostly missing' : '') + (use.flags ? '. Marked by the publisher: ' + use.flags : '')]);
    if (now && old) {
      const other = old.people / old.places;
      const gap = (100 * (value - other)) / other;
      if (Math.abs(gap) > 15) {far += 1;}
      checks.push([iso3, 'people_per_place', kind, 'range', 'eurostat_sbs_places', round(other), round(gap), Math.abs(gap) <= 15 ? 'agrees' : 'differs_open', WHO, READ, 'The same statistic a year before. Not an independent source', EARLIER, '']);
    } else {
      checks.push([iso3, 'people_per_place', kind, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'Only one year is published', '', '']);
    }
  }
}
const shown = [];
for (const code of ['624410', '6244//', '6231//', '6233//', '722511', '722513', '8121//', '4451//']) {
  if (cbp[code]) {
    const { people, places, small, kept } = inUsa([code]);
    shown.push(code + ' ' + places + ' places, people in one ' + round(people / places) + ', under 20: ' + round(small, 2) + (kept ? ' kept back in part' : ''));
  }
}
for (const [kind, codes] of Object.entries(NAICS)) {
  const { kept, people, places, small } = inUsa(codes);
  if (kept) {
    shown.push(kind + ' kept back in part');
    continue;
  }
  const where = 'cbp23us, ' + codes.join(' ').replace(/[-/]+/g, '') + ', all legal forms';
  facts.push(['USA', 'people_per_place', kind, round(people / places), 'people', 2023, 'census_cbp', where + ', emp / est', 'measured', 'm_people_per_place', NOTE_US]);
  facts.push(['USA', 'jobs_in_small_places', kind, round(small), 'share', 2023, 'census_cbp', where + ', e<5 + e5_9 + e10_19 over emp', 'measured', 'm_jobs_in_small_places', NOTE_US]);
  const eu = facts.filter((f) => f[1] === 'people_per_place' && f[2] === kind && f[0] !== 'USA').map((f) => f[3]).sort((a, b) => a - b);
  const middle = eu.length ? eu[Math.floor(eu.length / 2)] : undefined;
  shown.push([kind.padEnd(18), 'USA', round(people / places), 'under 20:', round(small, 2), '| Europe', eu.length, 'middle', middle, 'from', eu[0], 'to', eu.at(-1)].join(' '));
  const old = inUsa(codes, before);
  for (const [id, value, other] of [
    ['people_per_place', people / places, old.people / old.places],
    ['jobs_in_small_places', small, old.small],
  ]) {
    const gap = (100 * (value - other)) / other;
    if (old.kept) {
      checks.push(['USA', id, kind, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'A part of the year before was kept back', '', '']);
      continue;
    }
    if (Math.abs(gap) > 15) {
      far += 1;
    }
    checks.push(['USA', id, kind, 'range', 'census_cbp', round(other), round(gap), Math.abs(gap) <= 15 ? 'agrees' : 'differs_open', WHO, READ, 'The same count a year before. Not an independent source', 2022, '']);
  }
}
{
  // The parts against the whole of the publisher.
  const whole = cbp['------'];
  const people = sum(Object.values(NAICS).map((c) => inUsa(c).people));
  shown.push('The kinds hold ' + round((100 * people) / Number(whole.emp)) + '% of all employees counted, ' + round((100 * sum(Object.values(NAICS).map((c) => inUsa(c).places))) / Number(whole.est)) + '% of all places');
}

const METHODS = [
  ['m_people_per_place', 'How many people work in one place', 'All people who work in a kind of business over the number of its places: shops, workshops, offices, schools. A company with ten shops has ten places.\n\nEurope counts owners who work there and also places where only the owner works. The United States count only places with employees, and only employees. So the American number is larger for the same shop. A European number below 1 means that many places have nobody who works there, as companies that only own a building.', 'people who work there / places', ''],
  ['m_jobs_in_small_places', 'Who works in a small place', 'Of all employees in a kind of business, the share who work in a place with fewer than 20 people. Where it is large, one place that closes takes few jobs, but many places are near the size at which nobody more can be let go.', 'employees in places with fewer than 20 / all employees', ''],
];
const FORMULAS = [
  ['m_people_per_place', 'n = \\dfrac{E}{P}', 'n: people in one place [people_per_place] | E: people who work in this kind of business | P: its places', '', ''],
  ['m_jobs_in_small_places', 's = \\dfrac{E_{<20}}{E}', 's: share who work in small places [jobs_in_small_places] | E_{<20}: employees in places with fewer than 20 | E: all employees of this kind', '', ''],
];
const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[2] + a[0] < b[1] + b[2] + b[0] ? -1 : 1));
writeFileSync('data/facts/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync('data/methods/' + TOPIC + '.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...METHODS]));
writeFileSync(
  'data/sources/' + TOPIC + '.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['eurostat_sbs_places', 'Structural business statistics by region: places and the people who work in them', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/sbs_r_nuts2021/default/table', READ, 'Eurostat reuse policy: free with attribution'],
    ['census_cbp', 'County Business Patterns, United States by industry and size of place', 'U.S. Census Bureau', 'https://www.census.gov/programs-surveys/cbp.html', READ, 'Public domain (US government)'],
  ]),
);
const have = readFileSync('data/formulas/methods.csv', 'utf8');
writeFileSync('data/formulas/methods.csv', have + (FORMULAS.some((m) => have.includes('\n' + m[0] + ',')) ? '' : csv(FORMULAS)));
console.log(facts.length, 'numbers', JSON.stringify(checks.reduce((all, c) => ({ ...all, [c[7]]: (all[c[7]] ?? 0) + 1 }), {})), far, 'moved by more than 15% in a year');
console.log(shown.join('\n'));
await save();
