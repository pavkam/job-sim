/**
 * How a script of research reads the records of model/ and puts its own in. Nobody writes TypeScript for that:
 *
 *   const mine = row => row.indicator === 'company_tax_wedge' && row.method_id === 'm_capital_cost_fill';
 *   const known = await records('facts', { without: mine });
 *   await keep({ by: 'researcher-1', mine, facts, checks, sources, methods });
 *
 * A row is what a line of the old tables was, all cells as text (scripts/build-data/data.ts lists them).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isAnother, outlivedAt } from '../build-data/check.ts';
import { OPTIONAL, TABLES } from '../build-data/data.ts';
import { readTable } from '../data/lib/csv.mjs';
import { ENTERED } from '../data/lib/entered.mjs';
import { PARTS } from '../data/lib/parts.mjs';
import { filesOf } from './files.mjs';
import { load } from './load.mjs';
import { lookByNumber } from './seen.mjs';
import { enteredBy, ownLooks } from './whose.mjs';
import { format, put } from './write.mjs';

/** Each stands for one country, fact and cell, and belongs to whoever is answerable for that number. */
const OF_NUMBERS = ['facts', 'errors', 'episodes'];
const CHECKS = { checks: 'facts', episode_checks: 'episodes' };
const BY_NAME = {
  sources: ['source_id'],
  methods: ['method_id'],
  formulas: ['method_id'],
  effects: ['effect_id', 'applies_to', 'cohort'],
  ties: ['tie_id', 'effect_id', 'applies_to'],
  spans: ['effect_id', 'input'],
};
/** The cells of a row, by table. */
export const COLUMNS = {
  ...TABLES,
  checks: [...TABLES.checks, ...OPTIONAL.checks],
  episode_checks: [...TABLES.episode_checks, ...OPTIONAL.episode_checks],
  effects: [...TABLES.effects, 'cohort'],
  spans: ['effect_id', 'input', 'low', 'high', 'unit', 'source_ids', 'locator', 'note'],
};
const numberOf = ({ iso3, indicator, category = '', year }, ofPast) =>
  [iso3, indicator, category, ...(ofPast ? [year] : [])].join('/');
/** Says of a check whether it is by whoever entered the number, from the rows as they are. `only` keeps it to some of the facts. */
export function ownIn(rows, name = 'checks', only = () => true) {
  const [table, ofPast] = [CHECKS[name], name === 'episode_checks'];
  const cellsOf = own => own.map(({ cells }) => cells).filter(({ indicator }) => only(indicator));
  return ownLooks({
    numbers: cellsOf(rows[table]),
    looks: cellsOf(rows[name]),
    mayBeOf: enteredBy(PARTS[table], ENTERED[table]),
    numberOf: cells => numberOf(cells, ofPast),
  });
}
/** The topic of an effect, from where it stands: a table called ai_cost is model/effects/aiCost.ts. */
const topicOf = at =>
  (/^effects\/(\w+)/.exec(at)?.[1] ?? '').replace(/_(\w)/g, (_, one) => one.toUpperCase());
const text = cells =>
  Object.fromEntries(Object.entries(cells).map(([name, one]) => [name, String(one ?? '')]));

/** A row with every cell of its table, empty where the script gave none. A cell that the table doesn't have is a slip of the pen. */
function whole(name, cells) {
  const strange = Object.keys(cells).filter(
    cell => cell !== 'own' && !COLUMNS[name].includes(cell),
  );
  if (strange.length > 0) {
    throw new Error(
      `${name} have no cell called ${strange.join(', ')}, only ${COLUMNS[name].join(', ')}`,
    );
  }
  return { ...Object.fromEntries(COLUMNS[name].map(cell => [cell, ''])), ...text(cells) };
}

/**
 * Where a new one goes in a list that stays as it is: behind the one whose name comes right before its own. Were it always the end, two
 * people who each add one would change the same line, and the second could never land without a conflict.
 */
export function placeOf(id, ids) {
  let before = -1;
  ids.forEach((other, k) => {
    if (other < id && (before < 0 || other > ids[before])) {
      before = k;
    }
  });
  return before + 1;
}

/** The rows after a script has put its own in, by table. Stops at what breaks a rule. */
export function rowsAfter(before, { by, mine, topic, ...own }) {
  const unknown = Object.keys(own).filter(
    name => !OF_NUMBERS.includes(name) && !(name in CHECKS) && !(name in BY_NAME),
  );
  if (unknown.length > 0) {
    throw new Error(`No records are called ${unknown.join(', ')}`);
  }
  const given = Object.fromEntries(
    Object.entries(own)
      .filter(([, rows]) => rows)
      .map(([name, rows]) => [name, rows.map(cells => whole(name, cells))]),
  );
  const after = { ...before };
  const at = 'the rows to keep';
  for (const name of OF_NUMBERS.filter(one => given[one])) {
    if (!mine) {
      throw new Error('Say which rows are yours: mine: row => …');
    }
    const ofPast = name === 'episodes';
    // How far off a number may be belongs to whoever is answerable for the number, so `mine` sees the cells of the number as well.
    const seenIn = facts => {
      if (name !== 'errors') {
        return cells => cells;
      }
      const numbers = new Map(facts.map(({ cells }) => [numberOf(cells), cells]));
      return cells => {
        const number = numbers.get(numberOf(cells)) ?? {};
        return { ...number, ...cells, source_id: cells.source_id || number.source_id };
      };
    };
    const [was, is] = [seenIn(before.facts), seenIn(after.facts)];
    const [own, others] = [[], []];
    before[name].forEach(row => (mine(was(row.cells)) ? own : others).push(row));
    const there = new Map(others.map(({ cells }) => [numberOf(cells, ofPast), cells]));
    const rows = given[name].map(cells => ({ at, cells: text(cells) }));
    const seen = new Set();
    for (const { cells } of rows) {
      const id = numberOf(cells, ofPast);
      const other = there.get(id);
      if (!mine(is(cells))) {
        throw new Error(`${id} isn't one of the rows that you say are yours`);
      }
      if (seen.has(id)) {
        throw new Error(`${id} is there twice`);
      }
      if (other) {
        throw new Error(
          other.quality !== 'estimated' && cells.quality === 'estimated'
            ? `${id}: a published number stands there, and an estimate never takes its place`
            : `${id} stands there already, from ${other.method_id || other.source_id}`,
        );
      }
      seen.add(id);
    }
    after[name] = [...others, ...rows];
  }
  if (given.facts) {
    // What was said about a number that is gone goes with it, and so does our own range where a published number took the place of ours.
    const quality = new Map(after.facts.map(({ cells }) => [numberOf(cells), cells.quality]));
    const old = new Set(before.errors);
    after.errors = after.errors.filter(row => {
      const now = quality.get(numberOf(row.cells));
      const fits = now !== undefined && (now === 'estimated') === (row.cells.covers === '');
      return fits || !old.has(row);
    });
  }
  for (const [name, table] of Object.entries(CHECKS)) {
    const ofPast = name === 'episode_checks';
    if (!given[name] && !given[table]) {
      continue;
    }
    if (!by) {
      throw new Error("Say who you are: by: 'researcher-1'");
    }
    // What stood on a number that is gone goes with it. What others found of a number that stays, stays.
    const numbers = new Set(after[table].map(({ cells }) => numberOf(cells, ofPast)));
    const tables = new Set(
      after[table].map(({ cells }) => numberOf({ ...cells, category: '' }, ofPast)),
    );
    const stands = cells => (cells.category === '' ? tables : numbers).has(numberOf(cells, ofPast));
    // A check goes by its number: it doesn't say itself where that number is from. Yours of another kind, or against another
    // source, come from another script and stay.
    const kindOf = ({ check, second_source_id: second = '' }) => `${check}/${second}`;
    const kinds = new Set(given[name]?.map(kindOf));
    // A look at a whole table is yours alone only where all of its numbers are.
    const tableOf = cells => numberOf({ ...cells, category: '' }, ofPast);
    const all = [...before[table], ...after[table]].map(({ cells }) => cells);
    const shared = new Set(all.filter(cells => !mine?.(cells)).map(tableOf));
    const ofMine = new Set(
      all
        .filter(cells => mine?.(cells))
        .flatMap(cells => [
          numberOf(cells, ofPast),
          ...(shared.has(tableOf(cells)) ? [] : [tableOf(cells)]),
        ]),
    );
    const lineOf = cells => `${numberOf(cells, ofPast)} ${kindOf(cells)}`;
    const again = new Set(given[name]?.map(lineOf));
    const isMine = cells =>
      cells.checked_by === by &&
      (again.has(lineOf(cells)) ||
        (kinds.has(kindOf(cells)) && ofMine.has(numberOf(cells, ofPast))));
    // Whoever enters a number and checks it is one pair of eyes. A script that only checks says nothing new about that.
    const entered =
      given[table] !== undefined ||
      before[name].some(
        ({ cells }) =>
          cells.own === 'yes' && cells.checked_by === by && ofMine.has(numberOf(cells, ofPast)),
      );
    // As long as the number is the same, whose look it was doesn't change when the check is written again.
    const [was, is] = [before, after].map(
      all => new Map(all[table].map(({ cells }) => [numberOf(cells, ofPast), cells.value])),
    );
    const isSame = id => was.get(id) === is.get(id);
    const lookOf = cells => `${numberOf(cells, ofPast)} ${cells.checked_by}`;
    const known = new Map(
      before[name]
        .filter(({ cells }) => isSame(numberOf(cells, ofPast)))
        .map(({ cells }) => [lookOf(cells), cells.own]),
    );
    const indicators = new Set(given[name]?.map(({ indicator }) => indicator));
    const isOwn = ownIn({ ...before, [table]: after[table] }, name, one => indicators.has(one));
    // Each stays where it was, and a new one comes last.
    const looks = new Map();
    for (const cells of given[name] ?? []) {
      const own = isOwn(cells)
        ? 'yes'
        : (known.get(lookOf(cells)) ?? (entered && cells.checked_by === by ? 'yes' : 'no'));
      const row = { at, cells: { ...text(cells), own } };
      looks.set(lineOf(cells), [...(looks.get(lineOf(cells)) ?? []), row]);
    }
    const kept = before[name].flatMap(row => {
      if (!stands(row.cells)) {
        return [];
      }
      const now = isMine(row.cells) ? looks.get(lineOf(row.cells))?.shift() : row;
      return now ? [now] : [];
    });
    after[name] = [...kept, ...[...looks.values()].flat()];
  }
  for (const [name, cellsOfId] of Object.entries(BY_NAME).filter(([one]) => given[one])) {
    const ofTopics = name === 'effects';
    if (ofTopics && !topic) {
      throw new Error("Say which topic the effects are of, and give all of it: topic: 'housing'");
    }
    // Our own rule and a study may stand for the same effect, each under its topic.
    const isYours = where => !ofTopics || topicOf(where) === topicOf(`effects/${topic}`);
    const idOf = cells => cellsOfId.map(cell => cells[cell] ?? '').join('/');
    const rows = new Map(
      given[name].map(cells => [
        idOf(cells),
        { at: ofTopics ? `effects/${topic}` : at, cells: text(cells) },
      ]),
    );
    // Each stays where it was. Of a topic, what you no longer give goes.
    after[name] = before[name].flatMap(row => {
      if (!isYours(row.at)) {
        return [row];
      }
      const own = rows.get(idOf(row.cells));
      rows.delete(idOf(row.cells));
      return own ? [{ at: row.at, cells: own.cells }] : ofTopics ? [] : [row];
    });
    for (const row of rows.values()) {
      after[name].splice(
        ofTopics
          ? after[name].length
          : placeOf(
              idOf(row.cells),
              after[name].map(({ cells }) => idOf(cells)),
            ),
        0,
        row,
      );
    }
  }
  return withOldNumbers(before, after);
}

/** The numbers of a table that are another one now, each with what it was. */
function changedNumbers(before, after, name, changedYears = new Map()) {
  const table = CHECKS[name];
  const ofPast = name === 'episode_checks';
  const now = new Map(after[table].map(({ cells }) => [numberOf(cells, ofPast), cells]));
  return new Map(
    before[table].flatMap(({ cells }) => {
      const id = numberOf(cells, ofPast);
      const current = now.get(id);
      if (!current) {
        return [];
      }
      if (cells.year && cells.year !== current.year) {
        changedYears.set(id, cells.year);
      }
      return changedYears.has(id) || isAnother(Number(cells.value), Number(current.value))
        ? [[id, cells.value]]
        : [];
    }),
  );
}

/**
 * A check holds only for the value it was made with. Those that still stand on a number that is another one now keep the old one, so
 * that the build no longer counts them and the app says so. That nobody publishes a second number stays true whatever ours is.
 */
function withOldNumbers(before, after) {
  // A look at a whole table saw the numbers that were there: each of them, and none that came later.
  const parted = (name, table, was) => {
    const ofPast = name === 'episode_checks';
    const tableOf = cells => numberOf({ ...cells, category: '' }, ofPast);
    const partsIn = rows => {
      const parts = new Map();
      for (const { cells } of rows.filter(row => (row.cells.category ?? '') !== '')) {
        const id = tableOf(cells);
        parts.set(id, (parts.get(id) ?? new Map()).set(cells.category, numberOf(cells, ofPast)));
      }
      return parts;
    };
    const [old, now] = [partsIn(before[table]), partsIn(after[table])];
    return ({ cells }) => {
      const [saw, there] = [old, now].map(parts => parts.get(tableOf(cells)));
      if ((cells.category ?? '') !== '' || saw === undefined || there === undefined) {
        return undefined;
      }
      const isSame = [...there].every(([one, id]) => saw.has(one) && !was.has(id));
      return isSame
        ? undefined
        : new Map(
            [...there].filter(([one]) => saw.has(one)).map(([one, id]) => [one, was.get(id)]),
          );
    };
  };
  const marked = {};
  for (const [name, table] of Object.entries(CHECKS)) {
    if (after[table] === before[table]) {
      continue;
    }
    const years = new Map();
    const was = changedNumbers(before, after, name, years);
    const dated = row => {
      const year = years.get(numberOf(row.cells, name === 'episode_checks'));
      return year && !row.cells.seen_year
        ? { at: row.at, cells: { ...row.cells, seen_year: year } }
        : row;
    };
    const stood = new Set(before[name]);
    const partsOf = parted(name, table, was);
    marked[name] = after[name].flatMap(row => {
      const old = was.get(numberOf(row.cells, name === 'episode_checks'));
      const parts =
        stood.has(row) && row.cells.result !== 'no_second_source' ? partsOf(row) : undefined;
      if (parts) {
        return lookByNumber(row, parts).map(dated);
      }
      const isOld = old !== undefined && stood.has(row) && row.cells.result !== 'no_second_source';
      return isOld
        ? dated({ at: row.at, cells: { ...row.cells, seen_value: row.cells.seen_value || old } })
        : row;
    });
  }
  return { ...after, ...marked };
}

/** Checks of numbers that a script has just changed, so that somebody looks again. */
export function outdated(before, after) {
  return Object.keys(CHECKS).flatMap(name => {
    if (after[CHECKS[name]] === before[CHECKS[name]]) {
      return [];
    }
    const ofPast = name === 'episode_checks';
    const was = changedNumbers(before, after, name);
    const present = new Map(
      after[CHECKS[name]].map(({ cells }) => [numberOf(cells, ofPast), cells]),
    );
    return after[name]
      .filter(row => {
        const id = numberOf(row.cells, ofPast);
        if (!was.has(id) || !row.cells.seen_value) {
          return false;
        }
        const current = present.get(id);
        return outlivedAt(row, Number(current.value), current.year) !== undefined;
      })
      .map(
        ({ cells }) => `${numberOf(cells, ofPast)}: ${cells.checked_by} looked at the old number`,
      );
  });
}

/** Three texts as Git merges them: what the script made before and after, and the file as it is, where a person may have written. */
function merged(path, before, now, after) {
  const folder = mkdtempSync(join(tmpdir(), 'records-'));
  try {
    const files = [now, before, after].map((own, k) => {
      const file = join(folder, String(k));
      writeFileSync(file, own);
      return file;
    });
    const names = ['the file', 'before', 'your script'].flatMap(name => ['-L', name]);
    const { status, stdout } = spawnSync('git', ['merge-file', '-p', ...names, ...files], {
      encoding: 'utf8',
      maxBuffer: 1e9,
    });
    return status === 0
      ? { text: stdout }
      : {
          clash: `${path}: a person changed the same lines by hand\n${stdout.match(/<<<<<<<[\s\S]*?>>>>>>>[^\n]*/)?.[0] ?? ''}`,
        };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** While `on`, no script writes anything. What each would have made of the records of today is `found` instead. */
export const compare = { on: false, found: [] };

/**
 * The numbers of a script that would be another one now, or gone, by more than `apart` of what they are. One that is only new says
 * nothing about the old ones: some places have no estimates on purpose, since nobody can simulate them.
 */
export function otherNumbers(before, { mine, facts }, apart = 0.005) {
  const now = new Map(facts.map(cells => [numberOf(cells), Number(cells.value)]));
  return before.facts
    .filter(({ cells }) => mine(cells))
    .flatMap(({ cells }) => {
      const [id, was] = [numberOf(cells), Number(cells.value)];
      const is = now.get(id);
      const isSame = is !== undefined && Math.abs(is - was) <= apart * Math.abs(was) + 1e-6;
      return isSame ? [] : [{ id, was, is }];
    });
}

/** What becomes of each file, undefined where it goes. `read` gives a file as it is now. Nothing is written yet. */
export async function changesOf(before, after, tools, read) {
  const [old, made] = [filesOf(before, tools), filesOf(after, tools)];
  const changes = new Map();
  const clashes = [];
  for (const path of new Set([...old.keys(), ...made.keys()])) {
    if (old.get(path) === made.get(path)) {
      continue;
    }
    const [was, will] = await Promise.all(
      [old, made].map(async files => (files.has(path) ? format(files.get(path)) : undefined)),
    );
    const now = read(path);
    if (was === will || now === will) {
      continue;
    }
    if (now === was) {
      changes.set(path, will);
      continue;
    }
    const { text: both, clash } =
      now === undefined || will === undefined || was === undefined
        ? { clash: `${path}: a person changed this file, and your script makes or removes it` }
        : merged(path, was, now, will);
    if (clash) {
      clashes.push(clash);
    } else {
      changes.set(path, both);
    }
  }
  if (clashes.length > 0) {
    throw new Error(`Nothing was written. Settle this by hand:\n${clashes.join('\n\n')}`);
  }
  return changes;
}

let loaded;
export const model = () =>
  (loaded ??= load().then(async ({ tools, rowsOfModel, close }) => {
    const rows = await rowsOfModel();
    await close();
    return { tools, rows };
  }));

/** All rows of a table. `without` leaves out your own of the last run, so that no estimate is made from itself. */
export async function records(name, { without = () => false } = {}) {
  const { rows } = await model();
  if (!rows[name]) {
    throw new Error(`No records are called ${name}. There are ${Object.keys(rows).join(', ')}`);
  }
  return rows[name].map(({ cells }) => cells).filter(cells => !without(cells));
}

/** Puts your rows into model/ in the place of all that were yours. Then run `npm run data`, which checks every record. */
export async function keep(given) {
  await keepEach([given]);
}
/** What is of a place that we don't list, such as a group of countries, has no file to stand in. */
export function listed(given, places) {
  const out = new Map();
  const kept = Object.fromEntries(
    Object.entries(given).map(([name, rows]) => [
      name,
      Array.isArray(rows)
        ? rows.filter(({ iso3 }) => {
            const known = iso3 === undefined || places.has(iso3);
            if (!known) {
              out.set(iso3, (out.get(iso3) ?? 0) + 1);
            }
            return known;
          })
        : rows,
    ]),
  );
  return { kept, out };
}

/** The same words, however a number or a list in them was written: 0.30 is 0.3, and a | b is a|b. */
const same = cells =>
  JSON.stringify(
    Object.entries(cells)
      .filter(([name, one]) => name !== 'own' && one !== undefined && one !== '')
      .map(([name, one]) => [
        name,
        Number.isNaN(Number(one)) ? String(one).replace(/\s*\|\s*/g, '|') : Number(one),
      ])
      .sort(([a], [b]) => (a < b ? -1 : 1)),
  );

/** What changed between two states of the same tables: lines that are gone and lines that came. A line in two tables counts once. */
export function changedIn(was, now) {
  const [old, own] = [was, now].map(rows => new Map(rows.map(row => [same(row.cells), row])));
  return {
    gone: [...old].filter(([words]) => !own.has(words)).map(([, row]) => row),
    came: [...own].filter(([words]) => !old.has(words)).map(([, row]) => row),
  };
}

/**
 * The rows after somebody's changes to the old tables: `gone` and `came` by table, as changedIn gives them. Stops where somebody else
 * has changed the same since. `isOwn(record, check)` says whether who checked also entered the number.
 */
export function rowsTaken(before, changes, isOwn) {
  const after = { ...before };
  const clashes = [];
  for (const [name, { gone, came }] of Object.entries(changes)) {
    if (name in CHECKS) {
      continue;
    }
    const ofNumbers = OF_NUMBERS.includes(name);
    const idOf = ({ at, cells }) =>
      ofNumbers
        ? numberOf(cells, name === 'episodes')
        : [
            // Our own rule and a study may stand for the same effect, each under its topic.
            ...(name === 'effects' ? [topicOf(at)] : []),
            ...BY_NAME[name].map(cell => cells[cell] ?? ''),
          ].join('/');
    const [old, own] = [gone, came].map(rows => new Map(rows.map(row => [idOf(row), row])));
    const there = new Map(before[name].map(row => [idOf(row), row]));
    for (const id of new Set([...old.keys(), ...own.keys()])) {
      const [was, will, is] = [old, own, there].map(rows => rows.get(id)?.cells);
      const isDone = will ? is && same(is) === same(will) : !is;
      // Of a place that is only on the map, model/ leaves out our estimates.
      const isLeftOut = ofNumbers && !is && was?.quality === 'estimated';
      const isUntouched = was ? isLeftOut || (is && same(is) === same(was)) : !is;
      if (!isDone && !isUntouched) {
        clashes.push(`${name} ${id}`);
      }
    }
    after[name] = [
      ...before[name].flatMap(row => {
        const id = idOf(row);
        const [will, hasGone] = [own.get(id), old.has(id)];
        own.delete(id);
        return will ? [{ at: row.at, cells: will.cells }] : hasGone ? [] : [row];
      }),
      ...own.values(),
    ];
  }
  if (clashes.length > 0) {
    throw new Error(
      `Nothing was written. Somebody else has changed these since:\n${clashes.join('\n')}`,
    );
  }
  for (const [name, table] of Object.entries(CHECKS)) {
    const ofPast = name === 'episode_checks';
    const { gone = [], came = [] } = changes[name] ?? {};
    const left = new Set(gone.map(({ cells }) => same(cells)));
    const has = new Set(before[name].map(({ cells }) => same(cells)));
    const numbers = new Map(after[table].map(row => [numberOf(row.cells, ofPast), row]));
    const tables = new Map(
      after[table].map(row => [numberOf({ ...row.cells, category: '' }, ofPast), row]),
    );
    const recordOf = cells =>
      (cells.category === '' ? tables : numbers).get(numberOf(cells, ofPast));
    // Of a number that stood there before, its checks say who entered it.
    const entered = Map.groupBy(
      before[name].filter(({ cells }) => cells.own === 'yes'),
      ({ cells }) => numberOf(cells, ofPast),
    );
    const isNew = new Set(changes[table]?.came);
    const isBySame = (record, check) => {
      const whole = numberOf({ ...record.cells, category: '' }, ofPast);
      const by = [numberOf(record.cells, ofPast), whole].flatMap(id => entered.get(id) ?? []);
      return isNew.has(record) || by.length === 0
        ? isOwn(record, check)
        : by.some(({ cells }) => cells.checked_by === check.cells.checked_by);
    };
    after[name] = [
      ...before[name].filter(({ cells }) => !left.has(same(cells)) && recordOf(cells)),
      ...came
        .filter(({ cells }) => !has.has(same(cells)) && recordOf(cells))
        .map(({ at, cells }) => ({
          at,
          cells: { ...cells, own: isBySame(recordOf(cells), { at, cells }) ? 'yes' : 'no' },
        })),
    ];
  }
  return after;
}

/** The same for several parts, one after the other, written at once. */
export async function keepEach(parts) {
  const { rows } = await model();
  if (compare.on) {
    compare.found.push(
      ...parts.filter(({ facts }) => facts).flatMap(part => otherNumbers(rows, part)),
    );
    return;
  }
  const places = new Set(readTable('data/taxonomy/countries.csv').map(({ iso3 }) => iso3));
  let after = rows;
  for (const given of parts) {
    const { kept, out } = listed(given, places);
    if (out.size > 0) {
      console.log(
        `Left out, since data/taxonomy/countries.csv doesn't list them: ${[...out].map(([iso, count]) => `${iso} ${count}`).join(', ')}`,
      );
    }
    after = rowsAfter(after, kept);
  }
  await putRows(rows, after);
}

/** Writes into model/ what differs between the rows before and after. */
export async function putRows(rows, after) {
  const { tools } = await model();
  const again = outdated(rows, after);
  const changes = await changesOf(rows, after, tools, path =>
    existsSync(path) ? readFileSync(path, 'utf8') : undefined,
  );
  for (const [path, own] of changes) {
    if (own === undefined) {
      rmSync(path);
    } else {
      put(path, own);
    }
  }
  // The next question reads what stands there now.
  loaded = undefined;
  console.log(`${changes.size} files of model/ changed`);
  if (again.length > 0) {
    console.log(
      `${again.length} checks are of numbers that changed and no longer count. Look again:`,
    );
    again.slice(0, 20).forEach(one => console.log(`  ${one}`));
  }
}
