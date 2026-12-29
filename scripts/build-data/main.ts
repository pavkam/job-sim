/**
 * Checks every record in data/ and builds what the app loads. Run: npm run data
 * It stops at any record that breaks the data rules, and when a place that is simulated lacks a number.
 */
import { join } from 'node:path';
import { findProblems, oldIn, OLD_YEARS, placesThatRun, uncheckedIn } from './check.ts';
import { coverageOf } from './coverage.ts';
import { readData } from './data.ts';
import { writeApp, writeDatabase } from './output.ts';
import { replace } from './swap.ts';

const root = join(import.meta.dirname, '../..');
const data = readData(join(root, 'data'));
const unchecked = uncheckedIn(data);
const aged = oldIn(data, new Date().getFullYear());
const problems = [
  ...findProblems(data),
  ...unchecked.facts,
  ...unchecked.episodes,
  ...aged.problems,
];
if (problems.length > 0) {
  console.error(`${problems.length} problems in data/`);
  problems.slice(0, 60).forEach(problem => console.error(`  ${problem}`));
  if (problems.length > 60) {
    console.error(`  and ${problems.length - 60} more`);
  }
  process.exit(1);
}
const workshop = join(root, 'data/build');
replace(join(root, 'public/data'), workshop, path => writeApp(data, path, root));
replace(join(workshop, 'job-shock.sqlite'), workshop, path => writeDatabase(data, path));

const { facts, effects, episodes } = data.tables;
const places = new Set(facts.map(({ cells }) => cells.iso3));
const run = placesThatRun(facts);
const { all, compared, roughly } = coverageOf(data).others;
console.log(
  `${facts.length} facts. Somebody else compared or worked out ${compared} again, and looked at total or range of ${roughly} more. ${all - compared - roughly} to go`,
);
console.log(
  `${aged.old.length} measured numbers that the engine reads are more than ${OLD_YEARS} years old`,
);
console.log(`${effects.length} effects`);
console.log(`${episodes.length} records of real episodes, all with a check`);
console.log(
  `${run.size} places can be simulated. ${places.size - run.size} more only show what is known about them.`,
);
