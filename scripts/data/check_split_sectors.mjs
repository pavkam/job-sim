// The second look at kinds of business that share a published sum by people times what one of them adds elsewhere (sector_value_added,
// methods m_sector_accounts and m_sector_un), by somebody who did not enter them. Among them the kinds in which a survey finds nobody.
// Reads the surveys and Eurostat anew and shares no code with economy_sectors_un.mjs, economy_few_people.mjs or economy_law_elsewhere.mjs.
// Food factories are also held against UNIDO's industrial statistics. The published sums are taken as they are. Writes checks, no facts.
// Run: node scripts/data/check_split_sectors.mjs (RESUME=1 reuses the downloads in data/raw/check_split, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_split/';
const INDICATOR = 'sector_value_added';
const UNIDO = 'wb_unido_food';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name);
}
const middle = (list) => {
  const line = list.filter(Number.isFinite).sort((a, b) => a - b);
  return line.length === 0 ? 0 : (line[(line.length - 1) >> 1] + line[line.length >> 1]) / 2;
};
const sumOf = (list) => list.reduce((a, b) => a + b, 0);

// 1. What each kind of business adds to GDP in Europe
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
function eurostat(name, query) {
  const table = JSON.parse(fetched(name, EUROSTAT + query).toString('utf8'));
  return (cell) => table.value[String(table.id.reduce((sum, id, i) => sum * table.size[i] + (table.size[i] === 1 ? 0 : (table.dimension[id].category.index[cell[id]] ?? NaN)), 0))];
}
const added = eurostat('accounts.json', 'nama_10_a64?format=JSON&lang=EN&na_item=B1G&unit=CP_MEUR&sinceTimePeriod=2021');
const firms = eurostat('firms.json', 'sbs_ovw_act?format=JSON&lang=EN&nace_r2=M69&nace_r2=M70&nace_r2=I55&nace_r2=I56&indic_sbs=AV_MEUR&indic_sbs=EMP_NR&sinceTimePeriod=2021');
const DIVISIONS = {
  mfg_food: ['C10-C12'], mfg_light: ['C13-C15', 'C16-C18', 'C31_C32'], mfg_process: ['C19', 'C20', 'C21', 'C22_C23'], mfg_metal: ['C24_C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29_C30'],
  construction: ['F'], wholesale: ['G46'], retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'], logistics: ['H52', 'H53'], stay: ['I'], info_comms: ['J'], banking: ['K64', 'K66'], insurance: ['K65'],
  real_estate: ['L'], offices: ['M69_M70'], experts: ['M71', 'M72', 'M73-M75'], admin_support: ['N'], public_admin: ['O'], education: ['P'], health: ['Q86'], social_care: ['Q87_Q88'], arts_sport: ['R'],
  personal_household: ['S94', 'S95', 'S96', 'T'],
};
/** Next to nothing in some countries, and then not told. */
const SMALL = new Set(['C19', 'T']);
const EUROPE = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK' };

// 2. People at work in every survey that the ILO has, as parts of all workers whose kind is known
const kindOf = new Map(readTable('data/taxonomy/sectors.csv').flatMap(({ id, isic4 }) => isic4.split(';').map((division) => [division, id])));
const surveys = new Map();
const text = gunzipSync(fetched('people.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_EC2_NB_A&type=code&format=.csv.gz&timefrom=2010&channel=ilostat')).toString('utf8');
for (const [, iso3, name, division, year, value] of text.matchAll(/^(\w{3}),([^,]*),[^,]*,SEX_T,EC2_ISIC4_(TOTAL|[A-U]\d\d),(\d{4}),([\d.]+)/gm)) {
  const id = [iso3, year, name].join('|');
  const one = surveys.get(id) ?? surveys.set(id, { iso3, year: Number(year), all: 0, known: 0, kinds: {} }).get(id);
  if (division === 'TOTAL') {
    one.all = Number(value);
  } else {
    one.known += Number(value);
    one.kinds[kindOf.get(division)] = (one.kinds[kindOf.get(division)] ?? 0) + Number(value);
  }
}
const newestFirst = (iso3) => [...surveys.values()].filter((s) => s.iso3 === iso3 && s.known >= 0.95 * s.all).sort((a, b) => b.year - a.year);
const byCountry = new Map([...new Set([...surveys.values()].map((s) => s.iso3))].map((iso3) => [iso3, newestFirst(iso3)]));
const peopleIn = (survey, kind) => (survey?.kinds[kind] ?? 0) / (survey?.known ?? 1);

// 3. What one of them adds, over the average worker, in the middle country of Europe
const worker = {};
const size = {};
for (const [geo, iso3] of Object.entries(EUROPE)) {
  const time = ['2024', '2023', '2022'].find((t) => added({ nace_r2: 'TOTAL', geo, time: t }) > 0);
  const part = {};
  for (const [kind, codes] of Object.entries(DIVISIONS)) {
    const values = codes.map((nace_r2) => added({ nace_r2, geo, time }));
    if (values.every((v, i) => v !== undefined || SMALL.has(codes[i]))) {
      part[kind] = sumOf(values.map((v) => v ?? 0)) / added({ nace_r2: 'TOTAL', geo, time });
    }
  }
  const firstOf = (one, other) => {
    for (const t of [time, '2023', '2022', '2021']) {
      const [a, b] = [one, other].map((nace_r2) => firms({ nace_r2, indic_sbs: 'AV_MEUR', geo, time: t }));
      if (a > 0 && b > 0) {
        return a / (a + b);
      }
    }
    return NaN;
  };
  const [hotels, law] = [firstOf('I55', 'I56'), firstOf('M69', 'M70')];
  const all = { ...part, hotels: part.stay * hotels, food_service: part.stay * (1 - hotels), legal_account: part.offices * law, prof_other: part.experts + part.offices * (1 - law) };
  for (const [kind, value] of Object.entries(all)) {
    if (value > 0) {
      (size[kind] ??= []).push(value);
      const people = peopleIn(byCountry.get(iso3)?.[0], kind);
      if (people > 0) {
        (worker[kind] ??= []).push(value / people);
      }
    }
  }
}
const adds = (kind) => middle(worker[kind] ?? []);

// 4. Few people where the newest survey finds nobody, by the rule on the page few_people.md
const income = new Map(readTable('data/taxonomy/countries.csv').map((row) => [row.iso3, row.income_level]));
const SECTION = [['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'], ['wholesale', 'retail'], ['transport', 'logistics'], ['hotels', 'food_service'], ['banking', 'insurance'], ['legal_account', 'prof_other'], ['health', 'social_care'], ['arts_sport', 'personal_household']];
/** `sizes` says how large a kind of business is in a country: by its newest survey, or by our own records of jobs. */
function few(iso3, kind, sizes = (where, one) => peopleIn(byCountry.get(where)[0], one)) {
  const section = SECTION.find((kinds) => kinds.includes(kind));
  const inAll = (survey) => sumOf(section.map((one) => peopleIn(survey, one)));
  const partOf = (survey) => peopleIn(survey, kind) / inAll(survey);
  const own = [...new Map(byCountry.get(iso3).toReversed().map((s) => [s.year, s])).values()].reverse().filter((s) => inAll(s) > 0);
  const five = own.slice(0, 5).map(partOf);
  const here = sumOf(section.map((one) => sizes(iso3, one)));
  if (five.some((p) => p > 0)) {
    return (middle(five) || sumOf(five) / five.length) * here;
  }
  const others = [...byCountry].filter(([other, [first]]) => other !== iso3 && income.get(other) === income.get(iso3) && first && inAll(first) > 0).map(([, [first]]) => partOf(first));
  const theirs = middle(others) * here;
  if (own.length <= 1 && others.filter((p) => p > 0).length >= 0.9 * others.length) {
    return theirs;
  }
  const half = Math.min(...[...kindOf.values()].map((one) => sizes(iso3, one)).filter((p) => p > 0)) / 2;
  return theirs > 0 ? Math.min(theirs, half) : half;
}

// 5. Every shared sum again
const all = await records('facts');
const jobs = new Map(all.filter((f) => f.indicator === 'employment_by_sector' && f.category).map((f) => [f.iso3 + '|' + f.category, Number(f.value)]));
// What a worker adds as our records have it: the middle of the countries whose accounts tell the kind of business apart.
const inRecords = (kind) => {
  const rows = all.filter((f) => f.indicator === INDICATOR && f.category === kind && ['eurostat_nama', 'oecd_nasu'].includes(f.source_id));
  const told = rows.filter((f) => f.quality === 'measured' || (['legal_account', 'prof_other'].includes(kind) && f.note.includes('value added of the two in the business statistics')));
  return middle((told.length > 0 ? told : rows).map((f) => Number(f.value) / jobs.get(f.iso3 + '|' + kind)).filter((x) => x > 0));
};
const recordedWorker = Object.fromEntries([...new Set(kindOf.values())].map((kind) => [kind, inRecords(kind)]));
const sums = new Map();
for (const row of all.filter((f) => f.indicator === INDICATOR && f.category && ['m_sector_accounts', 'm_sector_un'].includes(f.method_id))) {
  const id = row.iso3 + '|' + row.locator;
  (sums.get(id) ?? sums.set(id, []).get(id)).push(row);
}
const isFew = (row) => /finds nobody here|Nobody is found here/.test(row.note);
const base = { indicator: INDICATOR, second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
const checks = [];
const open = [];
const food = JSON.parse(fetched('food.json', 'https://api.worldbank.org/v2/country/all/indicator/NV.MNF.FBTO.ZS.UN?format=json&per_page=20000&date=2015:2025').toString('utf8'))[1].filter((r) => r.value > 0);
const tried = [];
for (const rows of sums.values()) {
  const [{ iso3 }] = rows;
  // Mining and power are shared by what the ground earns, another rule. The world is a sum of countries. Places in which our records
  // count no workers are only on the map, nobody can run them.
  if (rows.length < 2 || iso3 === 'WLD' || !jobs.has(iso3 + '|retail') || rows.some(({ category }) => ['mining', 'utilities'].includes(category))) {
    continue;
  }
  const sum = sumOf(rows.map(({ value }) => Number(value)));
  const survey = byCountry.get(iso3)?.[0];
  const byPeople = (people, one = adds, sizes = undefined) => {
    const weights = rows.map((row) => {
      const its = isFew(row) && survey ? few(iso3, row.category, sizes) : people(row.category);
      return its > 0 ? its * one(row.category) : middle(size[row.category]);
    });
    return weights.map((w) => (sum * w) / sumOf(weights));
  };
  const recorded = byPeople((kind) => jobs.get(iso3 + '|' + kind) ?? 0);
  const same = byPeople((kind) => jobs.get(iso3 + '|' + kind) ?? 0, (kind) => recordedWorker[kind], (where, kind) => jobs.get(where + '|' + kind) ?? 0);
  const again = survey ? byPeople((kind) => peopleIn(survey, kind)) : recorded;
  rows.forEach((row, i) => {
    const off = (value) => 100 * (Number(row.value) / value - 1);
    const near = (value) => Math.abs(off(value)) <= 10;
    const told = survey ? 'the ILO’s survey of ' + survey.year : 'the people at work in our own records, since the ILO has no survey by division';
    const start = 'Shared again by ' + told + ' and what a worker adds in Europe, both read anew, with a script of its own';
    const follows = Math.abs(off(same[i])) <= (isFew(row) ? 10 : 2);
    const result = near(again[i]) ? 'agrees' : near(recorded[i]) || follows ? 'differs_explained' : 'differs_open';
    const note = result === 'agrees' ? start : result === 'differs_explained' ? start + (near(recorded[i]) ? '. Our records count the people from another survey. With those it agrees' : (isFew(row) ? '. With the size of the whole section as our records of jobs have it, and what a worker adds there, it agrees. So the rule was followed. This is no second opinion on the number' : '. In our records a worker of this kind adds ' + recordedWorker[row.category].toFixed(2) + ' times the average one, here ' + adds(row.category).toFixed(2) + ', since other countries are in the middle. With theirs it agrees, which is no second opinion on that figure')) : start + (isFew(row) ? '. The few people that the rule gives come out different when the surveys are read anew. Both are small: ' + (100 * Number(row.value)).toPrecision(2) + '% and ' + (100 * again[i]).toPrecision(2) + '% of GDP' : '. It doesn’t follow from people and what one of them adds, although the note says so');
    checks.push({ ...base, iso3, category: row.category, check: 'recalculated', second_value: String(Number(again[i].toPrecision(4))), difference_pct: off(again[i]).toFixed(1), result, note });
    if (result === 'differs_open') {
      open.push({ iso3, kind: row.category, ours: 100 * Number(row.value), again: 100 * again[i], few: isFew(row) });
    }
  });
  const ours = rows.find(({ category }) => category === 'mfg_food');
  const theirs = food.filter((r) => r.countryiso3code === iso3).sort((a, b) => b.date - a.date)[0];
  if (ours && theirs && rows.length === 5) {
    const share = Number(ours.value) / sum;
    const off = 100 * (share / (theirs.value / 100) - 1);
    tried.push({ iso3, income: income.get(iso3), ours: 100 * share, theirs: theirs.value });
    checks.push({ ...base, iso3, category: 'mfg_food', check: 'second_source', second_source_id: UNIDO, second_value: String(Number(((sum * theirs.value) / 100).toPrecision(4))), second_year: String(theirs.date), difference_pct: off.toFixed(1), result: Math.abs(off) <= 10 ? 'agrees' : 'differs_open', note: 'UNIDO gives food, drink and tobacco ' + theirs.value.toFixed(0) + '% of manufacturing, we ' + (100 * share).toFixed(0) + '%. We took that part of our own sum for manufacturing' });
  }
}
const count = (result, some = checks) => some.filter((c) => c.result === result).length;
const again = checks.filter((c) => c.check === 'recalculated');
console.log(again.length, 'shared numbers in', new Set(again.map((c) => c.iso3)).size, 'countries:', count('agrees', again), 'within 10%,', count('differs_explained', again), 'explained,', open.length, 'open');
console.log('of the explained, only with our own figures:', again.filter((c) => /no second opinion/.test(c.note)).length);
console.log('open:', open.map((o) => [o.iso3, o.kind, o.ours.toFixed(2), o.again.toFixed(2)].join(' ')).join('; '));
for (const level of ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income']) {
  const some = tried.filter((t) => t.income === level);
  console.log(level, some.length, 'food in factories, ours less UNIDO, middle:', middle(some.map((t) => t.ours - t.theirs)).toFixed(0), 'points');
}
if (process.env.DRY !== '1') {
  await keep({
    by: WHO, mine: () => false, checks,
    sources: [{ source_id: UNIDO, title: 'Food, beverages and tobacco (% of value added in manufacturing), from UNIDO’s International Yearbook of Industrial Statistics', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/NV.MNF.FBTO.ZS.UN', accessed: READ, licence: 'CC BY 4.0' }],
  });
}
