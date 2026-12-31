// The second look at months of notice and of severance pay (notice_months, severance_months), by somebody who did not enter them. Reads the
// table of the World Bank anew with a reader of its own, finds the columns by their full titles and works weeks into months again. Also looks
// at how the law of a country stood in the years before: a number that is there in the last year only is marked. Writes checks, no facts.
// Run: node scripts/data/check_job_end.mjs (RESUME=1 reuses data/raw/job_end/ew_panel.xlsx, DRY=1 writes nothing)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/job_end/';
const FILE = RAW + 'ew_panel.xlsx';
const LAST = '2020';
const BEFORE = '2019';
const PER_MONTH = 52 / 12;
/** The records have three decimals. */
const ROUNDED = 0.00051;
const NAMES = { notice_months: 'Notice period for redundancy dismissal', severance_months: 'Severance pay for redundancy dismissal' };
const YEARS = { y1: '1', y5: '5', y10: '10' };
/** Codes of the World Bank that differ from ISO. */
const THEIRS = { ROU: 'ROM', COD: 'ZAR', TLS: 'TMP', PSE: 'WBG', XKX: 'KSV' };

mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(FILE)) {
  curl(['-sS', '-L', '--fail', '-m', '280', '-o', FILE, 'https://www.worldbank.org/content/dam/misc/employing-workers/EW04-20_Panel_Dataset_Regulations-of-Employment_2003-2019.xlsx']);
}
const part = name => execFileSync('unzip', ['-p', FILE, name], { encoding: 'utf8', maxBuffer: 2 ** 28 });
const plain = xml => [...xml.matchAll(/<t(?: [^>]*)?>([^<]*)<\/t>/g)].map(([, words]) => words).join('').replaceAll('&amp;', '&').replaceAll('&#10;', ' ').replace(/\s+/g, ' ').trim();
const words = [...part('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs)].map(([, one]) => plain(one));
/** Each row as its cells by the letters of their column. */
const rows = [...part('xl/worksheets/sheet2.xml').matchAll(/<row [^>]*>(.*?)<\/row>/gs)].map(([, row]) =>
  Object.fromEntries([...row.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>(.*?)<\/c>)/gs)].map(([, letters, how, inside = '']) => {
    const value = /<v>([^<]*)<\/v>/.exec(inside)?.[1] ?? '';
    return [letters, how.includes('t="s"') ? words[Number(value)] : value];
  })));
const head = rows.find(row => Object.values(row).includes('Economy Code'));
const letters = Object.fromEntries(Object.entries(head).map(([letter, title]) => [title, letter]));
const [CODE, YEAR] = [letters['Economy Code'], letters['EW Year']];
const columnOf = (indicator, category) => {
  const found = Object.keys(letters).filter(title => title.startsWith(NAMES[indicator]) && new RegExp(`worker with ${YEARS[category]} years?\\b`).test(title));
  if (found.length !== 1) {
    throw new Error(`${indicator} ${category}: ${found.length} columns`);
  }
  return letters[found[0]];
};
const byPlace = new Map(rows.map(row => [`${row[CODE]}|${row[YEAR]}`, row]));

const checks = [];
for (const { iso3, indicator, category, value, quality } of await records('facts')) {
  if (!(indicator in NAMES) || quality !== 'measured') {
    continue;
  }
  const column = columnOf(indicator, category);
  const [now, then] = [LAST, BEFORE].map(year => byPlace.get(`${THEIRS[iso3] ?? iso3}|${year}`)?.[column]);
  const again = now === undefined || now === '' ? NaN : Number(now) / PER_MONTH;
  const isSame = Math.abs(again - Number(value)) <= ROUNDED;
  const base = { iso3, indicator, category, second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
  checks.push({ ...base, check: 'source_reread', result: isSame ? 'agrees' : 'differs_open', note: isSame ? 'Read anew in the table of the World Bank, with a reader of its own' : `Read anew in the table of the World Bank: ${now ?? 'nothing'} weeks` });
  if (then !== undefined && then !== '' && Number(then) !== Number(now)) {
    checks.push({ ...base, check: 'range', result: 'differs_open', note: `The year before the table has ${Number(Number(then).toFixed(2))} weeks: the law changed, or it was read in another way` });
  }
}
console.log([...Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join(', '));
for (const one of checks.filter(({ result }) => result !== 'agrees')) {
  console.log(one.iso3, one.indicator, one.category, one.note);
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
