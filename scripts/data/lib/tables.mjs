/**
 * The records of model/ under the names of the tables they once stood in, for the scripts that read and write whole tables. The calls
 * are those of node:fs, and any other path goes there. What is written is kept until `await save()`, the last line of a script.
 * A new script doesn't need this: scripts/world/records.mjs gives rows and takes them.
 */
import * as fs from 'node:fs';
import { COLUMNS as CELLS, keepEach, model } from '../../world/records.mjs';
import { partOf } from '../../world/whose.mjs';
import { readTable as rowsIn, toCsv, listAt, asText } from './csv.mjs';
import { PARTS } from './parts.mjs';

const { rows } = await model();
/** Tables that are other people's checks have no numbers of their own. */
const written = new Map();
const ID = /(?:^|\/)data\/(facts|episodes\/checks|episodes|checks|sources|methods|formulas|errors|effects|ties|spans)\/(\w+)\.csv$/;
const COLUMNS = { ...CELLS, 'episodes/checks': CELLS.episode_checks };
const BY_NAME = ['sources', 'methods', 'formulas', 'errors', 'effects', 'ties', 'spans'];
const topicOf = name => name.replace(/_(\w)/g, (_, one) => one.toUpperCase());
const tableAt = path => {
  const [, kind, name] = ID.exec(String(path)) ?? [];
  return kind && { kind, name };
};

const mineOf = (kind, name) => partOf(PARTS[kind][name]);
const numberOf = ({ iso3, indicator, category, year }, ofPast) =>
  [iso3, indicator, category, ...(ofPast ? [year] : [])].join('/');

function rowsAt({ kind, name }) {
  if (BY_NAME.includes(kind)) {
    // These have one name each in all of model/, so every table shows all of them. Only effects are told apart by their topic.
    const own = kind === 'effects' ? rows.effects.filter(({ at }) => at === `effects/${topicOf(name)}.ts`) : rows[kind];
    return own.map(({ cells }) => cells);
  }
  if (kind === 'checks' && name === 'all') {
    return rows.checks.map(({ cells }) => cells);
  }
  const numbers = kind === 'episodes/checks' ? 'episodes' : kind === 'checks' ? 'facts' : kind;
  const mine = mineOf(numbers, name);
  const own = rows[numbers].map(({ cells }) => cells).filter(mine);
  if (numbers === kind) {
    return own;
  }
  const ofPast = numbers === 'episodes';
  const ids = new Set(own.flatMap(cells => [cells, { ...cells, category: '' }]).map(cells => numberOf(cells, ofPast)));
  return rows[ofPast ? 'episode_checks' : 'checks']
    .map(({ cells }) => cells)
    .filter(cells => ids.has(numberOf(cells, ofPast)));
}

export function readFileSync(path, ...how) {
  const list=listAt(path);
  if(list){return asText(list);}
  const table = tableAt(path);
  if (!table) {
    return fs.readFileSync(path, ...how);
  }
  return written.get(String(path))?.text ?? toCsv(COLUMNS[table.kind], rowsAt(table));
}
export function writeFileSync(path, text, ...how) {
  const table = tableAt(path);
  if (table) {
    written.set(String(path), { ...table, text });
  } else {
    fs.writeFileSync(path, text, ...how);
  }
}
export function existsSync(path) {
  if(listAt(path)){return true;}
  const table = tableAt(path);
  return table ? !(table.kind in PARTS) || table.name in PARTS[table.kind] : fs.existsSync(path);
}
export function readdirSync(path, ...how) {
  const [, kind] = /(?:^|\/)data\/(facts|episodes|checks)\/?$/.exec(String(path)) ?? [];
  // What everybody checked stands in one table, since a check goes by its number.
  return kind === 'checks' ? ['all.csv'] : kind ? Object.keys(PARTS[kind]).map(name => `${name}.csv`) : fs.readdirSync(path, ...how);
}
export const readFile = async (path, ...how) =>
  tableAt(path)||listAt(path) ? readFileSync(path) : fs.promises.readFile(path, ...how);
export const writeFile = async (path, text, ...how) =>
  tableAt(path) ? writeFileSync(path, text) : fs.promises.writeFile(path, text, ...how);
export const readdir = async (path, ...how) => readdirSync(path, ...how);
export const readTable = (path, wanted) => {
  const table = tableAt(path);
  // Straight from the records, without a text in between, which takes most of the time and the memory.
  return table && !wanted && !written.has(String(path))
    ? rowsAt(table).map(cells => Object.fromEntries(COLUMNS[table.kind].map(cell => [cell, String(cells[cell] ?? '')])))
    : rowsIn(path, wanted, readFileSync);
};
export const writeTable = (path, header, own) => writeFileSync(path, toCsv(header, own));

/** Puts everything that was written into model/, in one step. */
export async function save() {
  // A column that no table has was never read, so it goes as before.
  const known = ({ kind }, cells) => Object.fromEntries(Object.entries(cells).filter(([cell]) => COLUMNS[kind].includes(cell)));
  const tables = [...written].map(([path, table]) => ({ ...table, rows: rowsIn(path, undefined, () => table.text).map(cells => known(table, cells)) }));
  const of = kind => tables.filter(table => table.kind === kind);
  const parts = [];
  for (const kind of ['facts', 'episodes']) {
    const checksOf = kind === 'facts' ? 'checks' : 'episodes/checks';
    const cell = kind === 'facts' ? 'checks' : 'episode_checks';
    for (const { name, rows: own } of of(kind)) {
      const mine = mineOf(kind, name);
      const stranger = own.find(cells => !mine(cells));
      if (stranger) {
        throw new Error(
          `${name} doesn't hold ${stranger.indicator} from ${stranger.method_id || stranger.source_id} yet: name it in scripts/data/lib/parts.mjs`,
        );
      }
      const checks = of(checksOf).find(table => table.name === name)?.rows;
      // Of numbers that are new, whoever has most of the checks beside them entered them. Of the others model/ knows it.
      const byPerson = [...Map.groupBy(checks ?? [], ({ checked_by }) => checked_by)].sort(([, a], [, b]) => b.length - a.length);
      const [[by, first] = ['nobody', undefined], ...others] = byPerson;
      parts.push({ by, mine, [kind]: own, ...(first && { [cell]: first }) });
      parts.push(...others.map(([person, theirs]) => ({ by: person, mine, [cell]: theirs })));
    }
    // Checks of numbers that this script doesn't write itself.
    for (const { rows: own } of of(checksOf).filter(({ name }) => !of(kind).some(table => table.name === name))) {
      const ofPast = kind === 'episodes';
      for (const by of new Set(own.map(({ checked_by }) => checked_by))) {
        const checks = own.filter(({ checked_by }) => checked_by === by);
        const ids = new Set(checks.map(cells => numberOf(cells, ofPast)));
        parts.push({ by, mine: cells => ids.has(numberOf(cells, ofPast)), [cell]: checks });
      }
    }
  }
  for (const kind of BY_NAME) {
    for (const { name, rows: own } of of(kind)) {
      // All known errors stand in one table.
      parts.push({ ...(kind === 'errors' && { mine: () => true }), ...(kind === 'effects' && { topic: name }), [kind]: own });
    }
  }
  await keepEach(parts);
  written.clear();
}
