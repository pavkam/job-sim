// How far ahead adults can plan: the age in the middle of all adults, and how many years somebody of that age still has to live.
// See docs/research/life_years.md. Run: node scripts/data/life_years.mjs. Reads 64 MB from the United Nations.
// Writes data/{facts,checks,sources,methods}/life_years.csv.
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { parseLine } from './lib/csv.mjs';
import { readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';

const RAW = 'data/raw/life_years';
const OUT = 'life_years.csv';
const YEAR = '2026';
const ADULT = 18;
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '900', '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const UN = 'https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/';
const places = readTable('data/taxonomy/countries.csv');
const meta = new Map(places.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// 1. People by groups of five years of age, middle of the year
const groups = new Map();
let names;
for await (const line of createInterface({ input: spawn('gunzip', ['-c', load('population.csv.gz', UN + 'CSV_FILES/WPP2024_PopulationByAge5GroupSex_Medium.csv.gz')]).stdout })) {
  if (!names) {
    names = parseLine(line.replace(/^\uFEFF/, ''));
    continue;
  }
  if (!line.includes(',' + YEAR + ',')) {
    continue;
  }
  const cells = parseLine(line);
  const cell = (name) => cells[names.indexOf(name)];
  const iso3 = cell('LocTypeName') === 'World' ? 'WLD' : cell('ISO3_code');
  if (cell('Time') === YEAR && cell('Variant') === 'Medium' && meta.has(iso3)) {
    const list = groups.get(iso3) ?? groups.set(iso3, []).get(iso3);
    list.push({ from: Number(cell('AgeGrpStart')), people: Number(cell('PopTotal')) });
  }
}
/** The age that half of all adults are younger than. Within a group the people are taken to be spread evenly. */
const middleAge = (list) => {
  const adults = list
    .sort((a, b) => a.from - b.from)
    .map(({ from, people }) => ({ from: Math.max(from, ADULT), to: from + 5, people: people * Math.min(1, Math.max(0, (from + 5 - ADULT) / 5)) }))
    .filter(({ people }) => people > 0);
  let left = adults.reduce((a, x) => a + x.people, 0) / 2;
  for (const { from, to, people } of adults) {
    if (left <= people) {
      return from + ((to - from) * left) / people;
    }
    left -= people;
  }
  throw new Error('No middle age');
};

// 2. Years still to live at each fifth birthday, from the workbook on life expectancy by age
const book = load('life_expectancy.xlsx', UN + 'EXCEL_FILES/4_Mortality/WPP2024_MORT_F05_1_LIFE_EXPECTANCY_BY_AGE_BOTH_SEXES.xlsx');
const part = async (path, end, each) => {
  let rest = '';
  for await (const piece of spawn('unzip', ['-p', book, path]).stdout.setEncoding('utf8')) {
    const pieces = (rest + piece).split(end);
    rest = pieces.pop();
    pieces.forEach(each);
  }
};
const inside = (path) => execFileSync('unzip', ['-p', book, path], { maxBuffer: 1 << 26 }).toString();
const id = /<sheet name="Medium variant"[^>]*r:id="(\w+)"/.exec(inside('xl/workbook.xml'))?.[1];
const sheet = [...inside('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*>/g)].map((m) => m[0]).find((r) => r.includes('Id="' + id + '"'))?.match(/Target="([^"]+)"/)?.[1];
if (!sheet) {
  throw new Error('The workbook has no sheet for the medium variant any more');
}
const strings = [];
await part('xl/sharedStrings.xml', '</si>', (t) => strings.push([...t.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join('')));
const left = new Map();
let columns;
await part('xl/' + sheet, '</row>', (t) => {
  const row = {};
  for (const m of t.matchAll(/<c r="([A-Z]+)\d+"([^>]*)>(?:<f>[^<]*<\/f>)?<v>([^<]*)<\/v>/g)) {
    row[m[1]] = m[2].includes('t="s"') ? strings[Number(m[3])] : m[3];
  }
  if (!columns) {
    if (Object.values(row).includes('ISO3 Alpha-code')) {
      columns = Object.fromEntries(Object.entries(row).map(([k, v]) => [v, k]));
    }
    return;
  }
  const iso3 = row[columns.Type] === 'World' ? 'WLD' : row[columns['ISO3 Alpha-code']];
  if (Math.floor(Number(row[columns.Year])) === Number(YEAR) && meta.has(iso3)) {
    left.set(iso3, new Map(Object.entries(columns).filter(([n]) => /^\d+$/.test(n)).map(([n, k]) => [Number(n), Number(row[k])])));
  }
});
const between = (table, age, step) => {
  const low = Math.floor(age / step) * step;
  const [a, b] = [table.get(low), table.get(low + step)];
  return a + ((b - a) * (age - low)) / step;
};

// 3. A second source for Europe: the same by single years of age
const iso3Of = new Map(JSON.parse(readFileSync(load('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), 'utf8'))[1].map((c) => [c.iso2Code, c.id]));
const europe = new Map();
const [head, ...lines] = readFileSync(load('eurostat.tsv', 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/demo_mlexpec/A.YR.T..?startPeriod=2022&format=TSV'), 'utf8').trim().split('\n');
const years = head.split('\t').slice(1).map(Number);
const keys = head.split('\t')[0].split('\\')[0].split(',');
for (const line of lines) {
  const [key, ...values] = line.split('\t');
  const at = Object.fromEntries(key.split(',').map((v, i) => [keys[i], v]));
  const iso3 = iso3Of.get({ EL: 'GR', UK: 'GB' }[at.geo] ?? at.geo);
  const age = /^Y(\d+)$/.exec(at.age)?.[1];
  values.forEach((v, i) => {
    if (iso3 && age && Number.isFinite(Number.parseFloat(v))) {
      const byYear = europe.get(iso3) ?? europe.set(iso3, new Map()).get(iso3);
      (byYear.get(years[i]) ?? byYear.set(years[i], new Map()).get(years[i])).set(Number(age), Number.parseFloat(v));
    }
  });
}

const facts = [];
const checks = [];
const add = (iso3, indicator, value, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: Number(value.toFixed(1)), unit: 'years', year: YEAR, source_id: 'un_wpp_2024_ages', locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
const ages = new Map();
const lives = new Map();
for (const [iso3, list] of groups) {
  if (left.has(iso3)) {
    ages.set(iso3, middleAge(list));
    lives.set(iso3, between(left.get(iso3), ages.get(iso3), 5));
  }
}
const WHERE = 'World Population Prospects 2024, medium variant, ' + YEAR + ', both sexes: ';
const gaps = [];
for (const { iso3 } of places) {
  const known = ages.has(iso3);
  const guess = known ? null : { age: donors(iso3, ages, meta), life: donors(iso3, lives, meta) };
  const age = known ? ages.get(iso3) : median(guess.age.d.map((x) => x.v));
  const life = known ? lives.get(iso3) : median(guess.life.d.map((x) => x.v));
  const from = known ? null : 'Median of ' + guess.age.d.length + ' countries: ' + guess.age.label;
  const [quality, method] = known ? ['modelled', 'm_life_years'] : ['estimated', 'm_fill_median'];
  add(iso3, 'adult_middle_age', age, from ?? WHERE + 'PopulationByAge5GroupSex', quality, method, known ? 'Half of all people of 18 and more are younger' : 'The United Nations have no figure for this place', { note: 'Nobody else publishes the middle of adults alone' });
  const newest = [...(europe.get(iso3) ?? [])].sort(([a], [b]) => a - b).findLast(([, t]) => t.has(Math.floor(age)) && t.has(Math.floor(age) + 1));
  let check = { note: 'No second source read' };
  if (known && newest) {
    const other = between(newest[1], age, 1);
    gaps.push([iso3, life - other]);
    check = { check: 'second_source', second_source_id: 'eurostat_life_by_age', second_value: other.toFixed(1), second_year: newest[0], difference_pct: ((life / other - 1) * 100).toFixed(1), result: Math.abs(life - other) <= 1.5 ? 'agrees' : 'differs_open', note: 'Life expectancy at the same age, from Eurostat' };
  }
  add(iso3, 'years_left_at_middle_age', life, from ?? WHERE + 'life expectancy at exact age, between the two nearest fifth birthdays', quality, method, known ? 'At the age of ' + age.toFixed(1) + ', if people of each age go on dying as often as now' : 'The United Nations have no figure for this place', check);
}

const table = (kind, header, rows) => writeTable('data/' + kind + '/' + OUT, header, rows);
table('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
table('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'second_year', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
table('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'un_wpp_2024_ages', title: 'World Population Prospects 2024: people by age, and life expectancy at each age', publisher: 'United Nations Department of Economic and Social Affairs Population Division', url: 'https://population.un.org/wpp/downloads', accessed: today, licence: 'CC BY 3.0 IGO' },
  { source_id: 'eurostat_life_by_age', title: 'Life expectancy by age and sex', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_mlexpec', accessed: today, licence: 'Eurostat reuse policy: free with the source named' },
]);
table('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_life_years', title: 'How far ahead adults can plan', explanation: `First the age in the middle: half of all people of 18 and more are younger, half are older. The United Nations count people in groups of five years. Within a group we take them to be spread evenly.

Then how many years somebody of that age still has to live, from the same edition. It has a figure for each fifth birthday, and we go in a straight line between two of them.

It says how long people would live if those of each age went on dying as often as in this year. Where health gets better they live longer. Both are estimates of the United Nations for ${YEAR}, made in 2024.`, formula: 'years left = life expectancy at the middle age of adults', inputs: 'adult_middle_age|years_left_at_middle_age' },
]);
console.log({ places: places.length, known: ages.size, filled: places.filter((c) => !ages.has(c.iso3)).map((c) => c.iso3).join(' '), checked: gaps.length, half: median(gaps.map(([, g]) => Math.abs(g))), worst: gaps.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 6) });
console.log(['USA', 'DEU', 'JPN', 'ITA', 'CHN', 'IND', 'BRA', 'TUR', 'MEX', 'NGA', 'ZAF', 'WLD'].map((c) => c + ' ' + ages.get(c)?.toFixed(1) + ' + ' + lives.get(c)?.toFixed(1)).join(' | '));
await save();
