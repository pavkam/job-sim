/**
 * Brings a branch from before 2026-12-30, when the records still stood in tables, onto a branch of today:
 *
 *   git switch -c NEW main
 *   node scripts/world/take.mjs OLD
 *
 * It merges OLD without a commit, puts what OLD changed in its tables into model/, and lets its new scripts read and write there. Where
 * somebody else has changed the same number since, it puts nothing into model/ and names it. Then run `npm run data`, which checks
 * every record, and commit.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { PARTS } from '../data/lib/parts.mjs';
import { readTable } from '../data/lib/csv.mjs';
import { changedIn, listed, model, putRows, rowsTaken } from './records.mjs';
import { partsAfter } from './whose.mjs';
import { formatted, put } from './write.mjs';

const TABLES = {
  ...{ 'data/facts': 'facts', 'data/errors': 'errors', 'data/episodes': 'episodes' },
  ...{ 'data/checks': 'checks', 'data/episodes/checks': 'episode_checks' },
  ...{ 'data/sources': 'sources', 'data/methods': 'methods', 'data/formulas': 'formulas' },
  ...{ 'data/effects': 'effects', 'data/ties': 'ties', 'data/spans': 'spans' },
};
const tableOf = path => (path.endsWith('.csv') ? TABLES[path.replace(/\/[^/]*$/, '')] : undefined);
/** What scripts write in model/. The rest of it is written by people and merges like any other file. */
const isMade = path =>
  /^model\/(?:(?:countries|places|tables|series|estimates|checks|past|effects)\/|(?:notes|sources|methods|world)\.ts|kit\/names\.ts)/.test(
    path,
  );
const git = (...how) =>
  execFileSync('git', how, {
    encoding: 'utf8',
    maxBuffer: 1e9,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
const lines = said => said.split('\n').filter(Boolean);
const has = (state, path) => spawnSync('git', ['cat-file', '-e', `${state}:${path}`]).status === 0;

/** The imports of a script that wrote tables, so that it writes into model/. */
function moved(text) {
  const served = [
    'existsSync',
    'readFileSync',
    'readdirSync',
    'writeFileSync',
    'readTable',
    'writeTable',
  ];
  const taken = [];
  const rest = text.replace(
    /^import \{ ([^}]+) \} from '(?:node:fs|\.\/lib\/csv\.mjs)';\n/gm,
    (line, names) => {
      const all = names.split(',').map(name => name.trim());
      const others = all.filter(name => !served.includes(name));
      taken.push(...all.filter(name => served.includes(name)));
      return others.length === 0 ? '' : line.replace(names, others.join(', '));
    },
  );
  const line = `import { ${[...taken, 'save'].sort().join(', ')} } from './lib/tables.mjs';\n`;
  const last = [...rest.matchAll(/^import [^;]+;\n/gm)].at(-1);
  const at = last ? last.index + last[0].length : rest.search(/^(?!\/\/)/m);
  return `${rest.slice(0, at)}${line}${rest.slice(at).trimEnd()}\nawait save();\n`;
}

const [old] = process.argv.slice(2);
if (!old) {
  throw new Error('Say which branch: node scripts/world/take.mjs OLD');
}
if (git('status', '--porcelain', '--untracked-files=no') !== '') {
  throw new Error('Commit what you have first: this begins from a clean state');
}
const base = git('merge-base', 'HEAD', old).trim();
const touched = lines(git('diff', '--name-only', '--no-renames', base, old));

spawnSync('git', ['merge', '--squash', old], { stdio: 'ignore' });
for (const path of lines(git('diff', '--name-only', '--no-renames', 'HEAD'))) {
  if (isMade(path) && has('HEAD', path)) {
    git('checkout', 'HEAD', '--', path);
  } else if (isMade(path) || tableOf(path)) {
    git('rm', '-qf', '--ignore-unmatch', '--', path);
  }
}

const changes = {};
const tables = { facts: new Map(), episodes: new Map() };
const { tools, rows } = await model();
const places = new Set(readTable('data/taxonomy/countries.csv').map(({ iso3 }) => iso3));
const ofPlaces = all =>
  listed({ all: all.map(row => ({ iso3: row.cells.iso3, row })) }, places).kept.all.map(
    ({ row }) => row,
  );
for (const path of touched.filter(tableOf)) {
  const [, folder, name] = /^data\/(.+)\/(\w+)\.csv$/.exec(path);
  const [was, now] = [base, old].map(state =>
    has(state, path)
      ? ofPlaces(
          tools
            .parseCsv(git('show', `${state}:${path}`))
            .map(cells => ({ at: `${folder}/${name}`, cells })),
        )
      : [],
  );
  const all = (changes[tableOf(path)] ??= { was: [], now: [] });
  all.was.push(...was);
  all.now.push(...now);
  tables[tableOf(path)]?.set(
    name,
    now.map(({ cells }) => cells),
  );
}
for (const [table, { was, now }] of Object.entries(changes)) {
  changes[table] = changedIn(was, now);
  console.log(
    `${table}: ${changes[table].came.length} lines came, ${changes[table].gone.length} went`,
  );
}
let after;
try {
  after = rowsTaken(rows, changes, tools.isOwnCheck);
} catch (error) {
  console.error(`${error.message}\nSettle that on ${old}, then begin again here: git reset --hard`);
  process.exit(1);
}
await putRows(rows, after);

const numberOf = ({ iso3, indicator, category, year }) =>
  [iso3, indicator, category, year].join('/');
const parts = Object.fromEntries(
  Object.entries(tables).map(([kind, own]) => [
    kind,
    partsAfter(
      PARTS[kind],
      own,
      after[kind].map(({ cells }) => cells),
      numberOf,
    ),
  ]),
);
const LIST = 'scripts/data/lib/parts.mjs';
const [head] = readFileSync(LIST, 'utf8').split('export const PARTS');
const files = new Map([[LIST, `${head}export const PARTS = ${JSON.stringify(parts)};\n`]]);
(await formatted(files)).forEach((own, path) => put(path, own));

for (const path of touched.filter(
  one => /^(?:scripts\/data|tests\/evidence)\/[^/]+\.mjs$/.test(one) && existsSync(one),
)) {
  const text = readFileSync(path, 'utf8');
  const writesTables =
    /'(?:data\/' \+|data\/(?:facts|checks|sources|methods|effects|episodes|errors|formulas|ties|spans)\b)|`data\/\$/;
  if (writesTables.test(text) && !text.includes('/tables.mjs')) {
    writeFileSync(path, moved(text));
    console.log(`${path} writes into model/ now: read it once`);
  }
}
const open = lines(git('diff', '--name-only', '--diff-filter=U'));
console.log(open.length === 0 ? 'Merged. Now: npm run data' : `Settle by hand: ${open.join(', ')}`);
