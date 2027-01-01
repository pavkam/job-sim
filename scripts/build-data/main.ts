/**
 * Checks every record in model/ and builds what the app loads. Run: npm run data
 * It does nothing when all it reads is as it was at the last good build, unless told to: npm run data -- --again
 * It stops at any record that breaks the data rules, and when a place that is simulated lacks a number.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { asText } from '../data/lib/csv.mjs';
import { findProblems, oldIn, OLD_YEARS, placesThatRun, uncheckedIn } from './check.ts';
import { coverageOf } from './coverage.ts';
import { readLists } from './data.ts';
import { loadTables } from './load.ts';
import { alone, markOf } from './once.ts';
import { writeApp, writeDatabase } from './output.ts';
import { replace } from './swap.ts';

const root = join(import.meta.dirname, '../..');
const workshop = join(root, 'data/build');
/** The mark of the last good build, and what it had to say. */
const last = join(workshop, 'last.txt');
const mark = markOf(root, new Date().getFullYear());

function lastWords(): string | undefined {
  const made = ['public/data/sources.json', 'data/build/job-shock.sqlite', 'data/build/last.txt'];
  if (process.argv.includes('--again') || !made.every(path => existsSync(join(root, path)))) {
    return undefined;
  }
  const [then, ...words] = readFileSync(last, 'utf8').split('\n');
  return then === mark ? words.join('\n') : undefined;
}

/** Tables that somebody still brings along from before 2026-12-30. Nothing reads them, so their numbers would be lost unseen. */
function leftOver(): string[] {
  const folders = [
    'taxonomy',
    'facts',
    'checks',
    'errors',
    'episodes',
    'sources',
    'methods',
    'formulas',
  ];
  return [...folders, 'effects', 'ties', 'spans'].filter(name => {
    const folder = join(root, 'data', name);
    return (
      existsSync(folder) &&
      readdirSync(folder).some(file => {
        // The public occupation download must be a byte-for-byte export. Even a single
        // independent edit is a stale table and must still fail the build.
        if (name === 'taxonomy' && file === 'occupations.csv') {
          return readFileSync(join(folder, file), 'utf8') !== asText('occupations');
        }
        return file.endsWith('.csv');
      })
    );
  });
}

async function build(): Promise<void> {
  const old = leftOver();
  if (old.length > 0) {
    console.error(
      `Tables are left in data/${old.join(', data/')}. Records stand in model/ now. How a branch from before comes over: scripts/world/take.mjs`,
    );
    process.exit(1);
  }
  const data = { ...readLists(), tables: await loadTables(root) };
  const unchecked = uncheckedIn(data);
  const aged = oldIn(data, new Date().getFullYear());
  const problems = [
    ...findProblems(data),
    ...unchecked.facts,
    ...unchecked.episodes,
    ...aged.problems,
  ];
  if (problems.length > 0) {
    console.error(`${problems.length} problems in model/`);
    problems.slice(0, 60).forEach(problem => console.error(`  ${problem}`));
    if (problems.length > 60) {
      console.error(`  and ${problems.length - 60} more`);
    }
    process.exit(1);
  }
  const coverage = coverageOf(data);
  rmSync(last, { force: true });
  replace(join(root, 'public/data'), workshop, path => writeApp(data, coverage, path, root));
  replace(join(workshop, 'job-shock.sqlite'), workshop, path => writeDatabase(data, path));

  const { facts, effects, episodes } = data.tables;
  const places = new Set(facts.map(({ cells }) => cells.iso3));
  const run = placesThatRun(facts);
  const { all, compared, roughly, outlived } = coverage.others;
  const byNobodyElse = all - compared - roughly;
  const words = [
    `${facts.length} facts. Somebody else compared or worked out ${compared} again, and looked at total or range of ${roughly} more`,
    `${byNobodyElse} numbers were only checked by the one who entered them, ${outlived} of them by somebody else before they were changed`,
    `${aged.old.length} measured numbers that the engine reads are more than ${OLD_YEARS} years old`,
    `${effects.length} effects`,
    `${episodes.length} records of real episodes, all with a check`,
    `${run.size} places can be simulated. ${places.size - run.size} more only show what is known about them.`,
  ].join('\n');
  writeFileSync(last, `${mark}\n${words}`);
  console.log(words);
}

const words = lastWords();
if (words === undefined) {
  await alone(build);
} else {
  console.log(`Nothing changed since the last build of the data.\n${words}`);
}
