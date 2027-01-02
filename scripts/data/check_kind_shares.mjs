// The second look at who works for themselves, what is paid and which capital each kind of business has (sector_self_employed_share,
// sector_pay_share, capital_per_value_added), by somebody who did not enter them. It shares no code with the scripts that did.
// Self-employed: the table of the ILO read again, with its own totals where a cell is empty, and the national accounts at the OECD.
// Pay and capital: the tables of the OECD by industry. Many come from the same statistical office, so they check our reading more than the truth.
// Writes checks, no facts.
// Run: node scripts/data/check_kind_shares.mjs (RESUME=1 reuses the downloads in data/raw/check_kinds, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { readTable } from './lib/tables.mjs';
import { codesByName } from './lib/undata.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_kinds/';
const [OWN, PAY, CAPITAL] = ['sector_self_employed_share', 'sector_pay_share', 'capital_per_value_added'];
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@';
const ILO = 'https://rplumber.ilo.org/data/indicator/?type=code&sex=SEX_T&timefrom=2015&format=.csv.gz&id=EMP_TEMP_SEX_STE_';
mkdirSync(RAW, { recursive: true });
function fetched(name, url, ...more) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--fail', '--max-time', '400', ...more, '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name);
}
const rows = (text) => {
  const [head, ...lines] = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]])));
};
/** country|year|item|industry -> number, in the smallest unit. */
const accounts = (name, query, wanted, item) => new Map(rows(fetched(name + '.csv', OECD + query + '?format=csvfile&startPeriod=2015').toString('utf8')).filter((row) => row.OBS_VALUE !== '' && wanted(row)).map((row) => [[row.REF_AREA, row.TIME_PERIOD, item(row), row.ACTIVITY].join('|'), Number(row.OBS_VALUE) * 10 ** Number(row.UNIT_MULT || 0)]));
const today = (row) => row.UNIT_MEASURE === 'XDC' && row.PRICE_BASE === 'V';
const added = accounts('added', 'DF_TABLE6/A..S1..B1G.......', today, () => 'added');
const paid = accounts('paid', 'DF_TABLE6/A..S1..D1.......', today, () => 'paid');
const workers = accounts('workers', 'DF_TABLE7/all', (row) => row.UNIT_MEASURE !== 'H', (row) => row.TRANSACTION + row.UNIT_MEASURE);
const stock = accounts('stock', 'DF_TABLE9A,/A....LE.N11N+N111N....V..', (row) => row.UNIT_MEASURE === 'XDC', (row) => row.INSTR_ASSET);
const survey = Object.fromEntries(['EC2', 'ECO'].map((level) => {
  const cells = rows(gunzipSync(fetched(level + '.csv.gz', ILO + level + '_NB_A')).toString('utf8')).filter((row) => row.obs_value !== '' && row.classif1.startsWith('STE_AGGREGATE_'));
  return [level, new Map(cells.map((row) => [[row.ref_area, row.time, row.classif2.replace(/^\w+_ISIC4_/, ''), row.classif1.slice(14)].join('|'), Number(row.obs_value)]))];
}));

const KINDS = Object.fromEntries(readTable('data/taxonomy/sectors.csv').map((row) => [row.id, row.isic4.split(';')]));
const ALL = Object.values(KINDS).flat();
/** The divisions behind a code of the OECD, such as C, C10T12 or M69_70. */
function divisions(whole) {
  const code = whole.replace(/_[A-Z]/g, '_');
  const own = ALL.filter((d) => d[0] === code[0]);
  return code.length === 1 ? own : code.slice(1).split('_').flatMap((part) => {
    const [from, to = from] = part.split('T').map(Number);
    return own.filter((d) => Number(d.slice(1)) >= from && Number(d.slice(1)) <= to);
  });
}
const CODES = [...new Set([...added.keys(), ...workers.keys()].map((id) => id.split('|')[3]))].filter((code) => /^[A-U](\d\d(T\d\d|_\d\d)?)?$/.test(code)).map((code) => ({ code, holds: divisions(code) })).filter(({ holds }) => holds.length > 0).sort((a, b) => b.holds.length - a.holds.length);
/** One amount over another for exactly this kind of business. Households and bodies of many states (T, U) may be missing. */
function over(top, bottom, held) {
  const left = new Set(held);
  let [a, b] = [0, 0];
  for (const { code, holds } of CODES) {
    if (holds.every((d) => left.has(d)) && top(code) !== undefined && bottom(code) !== undefined) {
      a += top(code);
      b += bottom(code);
      holds.forEach((d) => left.delete(d));
    }
  }
  return b > 0 && [...left].every((d) => 'TU'.includes(d[0])) ? a / b : undefined;
}
/** The same year if there is one, else the nearest within two. */
const nearest = (year, find) => [0, -1, 1, -2, 2].map((step) => ({ year: Number(year) + step, value: find(Number(year) + step) })).find(({ value }) => value !== undefined);
const from = (table, iso3, year, item) => (code) => table.get([iso3, year, item, code].join('|'));

/** Kinds of business that are published only together share the number of their group. Its divisions stand in the place of the record. */
const isOfGroup = (f) => f.method_id === 'm_kind_pay_group';
const codesOf = (f) => f.locator.match(/(?:ISIC rev\. 4|NACE|activities) (.*), \d{4}/)[1].split(' ');
const held = (f) => (isOfGroup(f) ? codesOf(f).flatMap(divisions) : KINDS[f.category]);
const facts = (await records('facts')).filter((f) => (f.quality === 'measured' || isOfGroup(f)) && [OWN, PAY, CAPITAL].includes(f.indicator));
const checks = [];
const tally = {};
const look = (f, check, result, note, second) => {
  const id = [f.indicator, check, second?.source ?? '', result].join(' ');
  (tally[id] ??= []).push(f.iso3 + ' ' + f.category);
  checks.push({ iso3: f.iso3, indicator: f.indicator, category: f.category, check, result, second_source_id: second?.source ?? '', second_value: second ? String(Number(second.value.toFixed(4))) : '', second_year: second?.year && String(second.year) !== String(f.year) ? String(second.year) : '', compared_value: '', difference_pct: second?.value > 0 ? (100 * (f.value / second.value - 1)).toFixed(1) : '', checked_by: WHO, checked_on: READ, note });
};
/** The table labels Iceland's fixed assets as millions. They are thousands: else they were 3,000 times all that the country adds in a year. */
const THOUSAND_TOO_MUCH = new Set(['ISL']);
const another = (f, second) => (String(second.year) === String(f.year) ? '' : ', of ' + second.year);
const unlike = (f, second) => ' say something else' + (another(f, second) ? another(f, second) + '. The other year can be the reason, we did not tell them apart' : ', and we did not find out why');
const points = (a, b) => Math.abs(a - b) * 100;
/** Who works for themselves by the survey. The ILO leaves out cells with few people, but they are in its total. */
function again(f) {
  const cells = survey[f.locator.includes('EC2') ? 'EC2' : 'ECO'];
  let [own, staff, empty] = [0, 0, false];
  for (const code of codesOf(f)) {
    const cell = (who) => cells.get([f.iso3, f.year, code, who].join('|'));
    const [self, employees] = [cell('SLF'), cell('EES')];
    const rest = Math.max(0, (cell('TOTAL') ?? 0) - (self ?? 0) - (employees ?? 0) - (cell('X') ?? 0));
    empty ||= self === undefined || employees === undefined;
    own += self ?? (employees === undefined ? 0 : rest);
    staff += employees ?? (self === undefined ? 0 : rest);
  }
  return { value: own / (own + staff), empty };
}
// The domestic accounts and the Indian survey have different definitions. Preserve their explicit comparisons.
for (const f of facts.filter((row) => row.indicator === OWN && row.source_id === 'ilostat_status_kind')) {
  const { value, empty } = again(f);
  const same = points(f.value, value) <= 2;
  look(f, 'source_reread', same ? 'agrees' : 'differs_open', (same ? 'The same table read again, within 2 points' : 'The ILO publishes no number here for the self-employed or for the employees, and ours takes that for nobody') + (empty ? '. An empty cell is worked out from the total of the ILO' : ''), { source: 'ilostat_status_kind', value });
  if (f.category === 'public_admin' && f.value > 0.05) {
    look(f, 'range', 'differs_open', 'Nobody can work for themselves as a public authority, so the survey probably counts some people in the wrong place');
  }
  const near = nearest(f.year, (year) => ['PS', 'JB'].map((unit) => over(from(workers, f.iso3, year, 'SELF' + unit), from(workers, f.iso3, year, 'EMP' + unit), held(f))).find((v) => v !== undefined));
  if (near) {
    const close = points(f.value, near.value) <= 5;
    look(f, 'second_source', close ? 'agrees' : 'differs_open', close ? 'National accounts' + another(f, near) + ', within 5 points' : 'The national accounts' + unlike(f, near), { source: 'oecd_accounts_by_industry', ...near });
  }
}
/** What countries report to the United Nations: pay (D.1) and value added (B.1g) of each section, the newest series of a year. */
const reported = new Map();
const nameOf = codesByName(readTable('data/taxonomy/countries.csv').map((row) => [row.name, row.iso3]));
for (const year of new Set(facts.filter((f) => f.source_id === 'undata_pay').map((f) => f.year))) {
  const name = 'un26_' + year + '.zip';
  fetched(name, 'https://data.un.org/legacy/Handlers/DownloadHandler.ashx?DataMartId=SNA&Format=csv&DataFilter=group_code:206;fiscal_year:' + year, '-e', 'https://data.un.org/Data.aspx?d=SNA');
  for (const row of rows(execFileSync('unzip', ['-p', RAW + name], { encoding: 'utf8', maxBuffer: 1e9 }))) {
    const code = nameOf(row['Country or Area'] ?? '');
    const section = /\(([A-U](?:\s*\+\s*[A-U])*)\)$/.exec(row['Sub Item'] ?? '')?.[1].replace(/\s/g, '');
    const item = { 'D.1': 'paid', 'B.1g': 'added' }[row['SNA93 Item Code']];
    if (code && section && item && row.Value !== '') {
      const at = [code, year, section].join('|');
      const series = reported.get(at) ?? reported.set(at, new Map()).get(at);
      series.set(Number(row.Series), { ...series.get(Number(row.Series)), [item]: Number(row.Value) });
    }
  }
}
/** Pay over value added in the newest series that has both for every section of the group. */
function reportedShare(f) {
  const read = (section) => reported.get([f.iso3, f.year, section].join('|'));
  const parts = read(codesOf(f).join('+')) ? [read(codesOf(f).join('+'))] : codesOf(f).map((section) => read(section) ?? new Map());
  const series = [...parts[0].keys()].sort((a, b) => b - a).find((one) => parts.every((part) => part.get(one)?.paid !== undefined && part.get(one)?.added !== undefined));
  const sum = (item) => parts.reduce((all, part) => all + part.get(series)[item], 0);
  return series === undefined ? undefined : sum('paid') / sum('added');
}
for (const f of facts.filter((row) => row.indicator === PAY)) {
  if (f.source_id === 'undata_pay' && isOfGroup(f)) {
    const value = reportedShare(f);
    if (value !== undefined) {
      const same = points(f.value, value) <= 0.5;
      look(f, 'source_reread', same ? 'agrees' : 'differs_open', same ? 'The same table of the United Nations read again, with other code' : 'The same table of the United Nations read again gives another number, and we did not find out why', { source: 'undata_pay', year: f.year, value });
    }
  }
  const near = nearest(f.year, (year) => over(from(paid, f.iso3, year, 'paid'), from(added, f.iso3, year, 'added'), held(f)));
  if (near) {
    const close = points(f.value, near.value) <= 5;
    look(f, 'second_source', close ? 'agrees' : 'differs_open', close ? 'The tables of the OECD by industry' + another(f, near) + ', within 5 points. Both come from the same statistical office' : 'The tables of the OECD by industry' + unlike(f, near), { source: 'oecd_accounts_by_industry', ...near });
  }
}
for (const f of facts.filter((row) => row.indicator === CAPITAL)) {
  const sections = [...new Set(KINDS[f.category].map((d) => d[0]))].filter((s) => s !== 'U');
  let [capital, value, whole] = [0, 0, true];
  for (const section of sections) {
    const [all, homes, adds] = [from(stock, f.iso3, f.year, 'N11N'), from(stock, f.iso3, f.year, 'N111N'), from(added, f.iso3, f.year, 'added')].map((read) => read(section));
    // Homes are nearly all owned in property. There an empty cell isn't nothing.
    whole &&= section === 'T' || (all !== undefined && adds !== undefined && (section !== 'L' || homes !== undefined));
    capital += ((all ?? 0) - (homes ?? 0)) / (THOUSAND_TOO_MUCH.has(f.iso3) ? 1000 : 1);
    value += adds ?? 0;
  }
  if (whole && value > 0) {
    const close = Math.abs(f.value / (capital / value) - 1) <= 0.05;
    look(f, 'second_source', close ? 'agrees' : 'differs_open', close ? 'The tables of the OECD by industry, within 5%. Both come from the same statistical office' + (THOUSAND_TOO_MUCH.has(f.iso3) ? '. The OECD labels these amounts as millions, but they are thousands' : '') : 'The tables of the OECD by industry say something else, and we did not find out why', { source: 'oecd_accounts_by_industry', value: capital / value, year: f.year });
  }
}
console.log(facts.length, 'numbers,', new Set(checks.map((c) => [c.iso3, c.indicator, c.category].join('|'))).size, 'looked at');
Object.entries(tally).sort().forEach(([id, list]) => console.log(id, list.length, id.includes('open') ? list.slice(0, 40).join(', ') : ''));
const sources = [{ source_id: 'oecd_accounts_by_industry', title: 'National accounts by industry: value added, pay, people at work and fixed assets (tables 6, 7 and 9A)', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'OECD terms: free to use with attribution' }];
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks, sources });
}
