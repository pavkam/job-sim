/**
 * Which number each look from the old tables saw, read from the history of Git. Until 31 December 2026 a check didn't say it, and of a
 * look at a whole table nobody marked it when a number in it changed. A look counts for the number that stood there when its line first
 * came. A line that a script wrote again word for word may have been a new look, but nothing says so, and then it doesn't count.
 * It was needed once: `keep` sees to it since (records.mjs). --write puts the old numbers in.
 */
import { execFileSync } from 'node:child_process';
import { isAnother } from '../build-data/check.ts';
import { load } from './load.mjs';
import { putRows } from './records.mjs';
import { lookByNumber } from './seen.mjs';

const { tools, rowsOfModel, close } = await load();
const rows = await rowsOfModel();
await close();
const { parseCsv } = tools;
/** The last commit that had tables. */
const LAST = '882bfd58^';
const git = (...words) => execFileSync('git', words, { encoding: 'utf8', maxBuffer: 1 << 30 });
const tableOf = ({ iso3, indicator }) => `${iso3}/${indicator}`;
const rounded = (text = '') =>
  text !== '' && Number.isFinite(Number(text)) ? String(Number(Number(text).toPrecision(6))) : text;
/** Without the name and the words, which were spelled anew later. */
const kindOf = cells =>
  [tableOf(cells), cells.category, cells.check, cells.second_source_id, cells.checked_on].join('|');
const lineOf = cells =>
  [kindOf(cells), rounded(cells.second_value), rounded(cells.difference_pct)].join('|');

const commits = [];
const history = ['--reverse', '--no-renames', '--name-status', '--format=@%h', LAST];
for (const line of git('log', ...history, '--', 'data/facts', 'data/checks').split('\n')) {
  const [state, path = ''] = line.split('\t');
  if (line.startsWith('@')) {
    commits.push({ commit: line.slice(1), files: [] });
  } else if (path.endsWith('.csv')) {
    commits.at(-1).files.push({ path, isGone: state === 'D' });
  }
}

/** The numbers of each table as they stood, a new map whenever one of them changed. */
const numbers = new Map();
const inFile = new Map();
const saw = new Map();
/** For the few whose second value is spelled in another way today. */
const sawKind = new Map();
const early = new Map();
for (const { commit, files } of commits) {
  const read = ({ path, isGone }) => (isGone ? [] : parseCsv(git('show', `${commit}:${path}`)));
  const touched = new Set();
  const own = id => {
    if (!touched.has(id)) {
      touched.add(id);
      numbers.set(id, new Map(numbers.get(id)));
    }
    return numbers.get(id);
  };
  const see = (line, cells) => {
    const there = numbers.get(tableOf(cells));
    const isThere = there && (cells.category ? there.has(cells.category) : there.size > 0);
    (isThere ? saw : early).set(line, isThere ? there : cells);
    if (isThere) {
      early.delete(line);
      if (!sawKind.has(kindOf(cells))) {
        sawKind.set(kindOf(cells), there);
      }
    }
  };
  // First what went, then what came: a number may have moved from one file to another.
  const facts = files.filter(({ path }) => path.startsWith('data/facts/'));
  for (const { path } of facts) {
    (inFile.get(path) ?? []).forEach(cells => own(tableOf(cells)).delete(cells.category));
  }
  for (const one of facts) {
    inFile.set(one.path, read(one));
    inFile.get(one.path).forEach(cells => own(tableOf(cells)).set(cells.category, cells.value));
  }
  [...early].forEach(([line, cells]) => see(line, cells));
  for (const one of files.filter(({ path }) => path.startsWith('data/checks/'))) {
    for (const cells of read(one)) {
      const line = lineOf(cells);
      if (!saw.has(line) && !early.has(line)) {
        see(line, cells);
      }
    }
  }
}

const today = new Map();
for (const { cells } of rows.facts) {
  const id = tableOf(cells);
  today.set(id, (today.get(id) ?? new Map()).set(cells.category, cells.value));
}
/** The number that stood under a name. Some names only got a further part, as 'target|none' did. */
const valueOf = (then, category) =>
  then.get(category) ??
  then.get([...then.keys()].find(one => one !== '' && category.startsWith(`${one}|`)));
/** A second number and how far off it was tell which one of ours it was held against. */
const fitsToday = ({ second_value: second, difference_pct: off }, value) =>
  second !== '' &&
  off !== '' &&
  [Number(second) / (1 + Number(off) / 100), Number(second) * (1 + Number(off) / 100)].some(
    then => !isAnother(then, Number(value)),
  );

const count = { looks: 0, old: 0, unknown: 0 };
const isSomebodyElses = ({ own, result, seen_value: seen }) =>
  own !== 'yes' && result !== 'no_second_source' && !seen;
const checks = rows.checks.flatMap(row => {
  const { cells } = row;
  const there = today.get(tableOf(cells));
  if (!there || !isSomebodyElses(cells) || cells.checked_on >= '2026-12-31') {
    return [row];
  }
  count.looks += 1;
  const alone = { ...cells, category: '' };
  const then =
    saw.get(lineOf(cells)) ??
    saw.get(lineOf(alone)) ??
    sawKind.get(kindOf(cells)) ??
    sawKind.get(kindOf(alone));
  if (!then) {
    const isRight = fitsToday(cells, there.get(cells.category));
    count.unknown += isRight ? 0 : 1;
    return isRight ? [row] : [];
  }
  const categories = cells.category === '' ? [...there.keys()] : [cells.category];
  const now = new Map(
    categories.flatMap(one => {
      const old = valueOf(then, one);
      const isOld = isAnother(Number(old), Number(there.get(one)));
      return old === undefined ? [] : [[one, isOld ? old : undefined]];
    }),
  );
  const old = [...now.values()].filter(one => one !== undefined).length;
  count.old += old;
  return old === 0 && now.size === categories.length ? [row] : lookByNumber(row, now);
});
console.log(
  `${count.looks} looks from before 31 December. ${count.old} numbers are other ones now. Of ${count.unknown} looks nothing tells what they saw: they go.`,
);
if (process.argv.includes('--write')) {
  await putRows(rows, { ...rows, checks });
}
