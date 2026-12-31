// A second look at the middle age of adults and the years that they still have, by somebody who had not entered them. The first look used groups of
// five years of age. This one reads people by single years of age. The United Nations' life table would be another way to the years left, but the
// file is larger than we fetch, so the workbook of the first look is read again.
// Run: node scripts/data/check_life_years.mjs (RESUME=1 reuses the downloads in data/raw/check_life_years, DRY=1 writes nothing)
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const YEAR = '2026';
const ADULT = 18;
const RAW = 'data/raw/check_life_years/';
const CSV = 'https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/';
mkdirSync(RAW, { recursive: true });
/** The rows of one year of a packed table, as objects. */
async function* rowsOf(name) {
  const file = RAW + name;
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-g', '-sS', '-L', '--fail', '--retry', '3', '--max-time', '900', '-o', file, CSV + name]);
  }
  let names;
  for await (const line of createInterface({ input: spawn('gunzip', ['-c', file]).stdout })) {
    if (!names) {
      names = parseLine(line.replace(/^\uFEFF/, ''));
    } else if (line.includes(',' + YEAR + ',')) {
      const cells = parseLine(line);
      const row = Object.fromEntries(names.map((column, i) => [column, cells[i]]));
      if (row.Time === YEAR && row.Variant === 'Medium') {
        yield { ...row, iso3: row.LocTypeName === 'World' ? 'WLD' : row.ISO3_code };
      }
    }
  }
}

// 1. The age that half of all adults are younger than, from people by single years
const people = new Map();
for await (const row of rowsOf('WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz')) {
  if (row.iso3) {
    (people.get(row.iso3) ?? people.set(row.iso3, []).get(row.iso3))[Number(row.AgeGrpStart)] = Number(row.PopTotal);
  }
}
const middle = new Map();
for (const [iso3, byAge] of people) {
  let left = byAge.slice(ADULT).reduce((sum, n) => sum + n, 0) / 2;
  let age = ADULT;
  while (left > byAge[age]) {
    left -= byAge[age];
    age += 1;
  }
  middle.set(iso3, age + left / byAge[age]);
}

// 2. Years still to live at that age: the workbook of the first look, read by another way, at our own middle age
const BOOK = 'life_expectancy.xlsx';
if (!(process.env.RESUME === '1' && existsSync(RAW + BOOK))) {
  curl(['-g', '-sS', '-L', '--fail', '--retry', '3', '--max-time', '900', '-o', RAW + BOOK, CSV.replace('CSV_FILES/', 'EXCEL_FILES/4_Mortality/WPP2024_MORT_F05_1_LIFE_EXPECTANCY_BY_AGE_BOTH_SEXES.xlsx')]);
}
const inside = (path) => execFileSync('unzip', ['-p', RAW + BOOK, path], { maxBuffer: 1 << 30 }).toString();
const words = inside('xl/sharedStrings.xml').split('<si>').slice(1).map((one) => one.replace(/<[^>]+>/g, ''));
const relation = /<sheet [^>]*name="Medium variant"[^>]*r:id="(\w+)"/.exec(inside('xl/workbook.xml'))[1];
const target = inside('xl/_rels/workbook.xml.rels').split('<Relationship ').find((one) => one.includes('Id="' + relation + '"')).match(/Target="\/?(?:xl\/)?([^"]+)"/)[1];
const lines = inside('xl/' + target).split('<row ').slice(1).map((line) => {
  const row = new Map();
  for (const [, column, kind, value] of line.matchAll(/<c r="([A-Z]+)\d+"([^>]*)>.*?<v>([^<]*)<\/v>/g)) {
    row.set(column, kind.includes('t="s"') ? words[Number(value)] : value);
  }
  return row;
});
const head = lines.find((row) => [...row.values()].includes('ISO3 Alpha-code'));
const columnOf = (name) => [...head].find(([, title]) => title === name)[0];
const [CODE, TYPE, WHEN] = ['ISO3 Alpha-code', 'Type', 'Year'].map(columnOf);
const birthdays = [...head].filter(([, title]) => /^\d+$/.test(title)).map(([column, title]) => [Number(title), column]);
const tables = new Map();
for (const row of lines) {
  if (row.get(WHEN) === YEAR) {
    tables.set(row.get(TYPE) === 'World' ? 'WLD' : row.get(CODE), birthdays.map(([age, column]) => [age, Number(row.get(column))]));
  }
}
function yearsLeft(iso3, age) {
  const table = tables.get(iso3);
  const next = table.findIndex(([birthday]) => birthday > age);
  const [[from, before], [to, after]] = [table[next - 1], table[next]];
  return before + ((after - before) * (age - from)) / (to - from);
}

const facts = await records('facts');
const checks = [];
const wide = [];
for (const { iso3, indicator, category, value } of facts.filter((row) => ['adult_middle_age', 'years_left_at_middle_age'].includes(row.indicator))) {
  const age = middle.get(iso3);
  const second = indicator === 'adult_middle_age' ? age : tables.has(iso3) && age && yearsLeft(iso3, age);
  if (!second) {
    wide.push(iso3 + ' ' + indicator + ' not in the tables');
    continue;
  }
  const apart = Math.abs(second - Number(value));
  if (apart > 0.5) {
    wide.push(iso3 + ' ' + indicator + ' ' + value + ' / ' + second.toFixed(2));
  }
  checks.push({
    iso3, indicator, category, check: indicator === 'adult_middle_age' ? 'second_source' : 'source_reread', second_source_id: indicator === 'adult_middle_age' ? 'un_wpp_2024_single_ages' : 'un_wpp_2024_ages', second_value: second.toFixed(2), second_year: YEAR,
    difference_pct: ((100 * (second - Number(value))) / Number(value)).toFixed(1), result: apart <= 0.5 ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ,
    note: indicator === 'adult_middle_age' ? 'Worked out again from another table of the same publisher: people by single years of age instead of groups of five' : 'Read again in the same workbook, at the middle age that people by single years give',
  });
}
console.log(checks.length + ' numbers, ' + checks.filter(({ result }) => result === 'agrees').length + ' within half a year; the widest ' + Math.max(...checks.map((row) => Math.abs(Number(row.second_value) - Number(facts.find((f) => f.iso3 === row.iso3 && f.indicator === row.indicator).value)))).toFixed(2));
console.log(wide.join('; '));
if (process.env.DRY !== '1') {
  const source = (source_id, title, file) => ({ source_id, title, publisher: 'United Nations Department of Economic and Social Affairs Population Division', url: CSV + file, accessed: READ, licence: 'CC BY 3.0 IGO' });
  await keep({
    by: WHO,
    mine: () => false,
    checks,
    sources: [source('un_wpp_2024_single_ages', 'World Population Prospects 2024: people by single years of age, medium variant', 'WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz')],
  });
}
