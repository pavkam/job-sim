/**
 * Every country with the new rules on and off, in one story. It prints and proves nothing: no number is changed after it. A run of all
 * takes long, so each result goes to a file at once, and what is there already isn't run again.
 *
 * TABLE_OUT=<folder> npx vitest run --project logic src/engine/proofs/newRulesTable.test.ts
 * TABLE_COUNT: how many countries this time, 12 without it. TABLE_WHERE: only these, as "BRA USA". TABLE_KEPT: how much of the output
 * machines keep, 1 without it. TABLE_SETS: only these sets of rules, by name, as "today,comes back". TABLE_MOVES: spending_put_off, where
 * it isn't the default.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { MetricId, Run } from '../../contract';
import { scenarioFor } from '../../curves/useScenario';
import { readyIn } from '../../scenario/useBuilder';
import { hiringLacks } from '../model/hiringHere';
import { simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const { TABLE_OUT, TABLE_COUNT, TABLE_WHERE, TABLE_KEPT, TABLE_SETS, TABLE_MOVES } = process.env;

const ON: NewRules = { ownWork: 'nobody lays them off', hiring: 'where customers wait' };
const [comesBack, stays] = NEW_RULES;
const SETS: readonly (readonly [string, NewRules | undefined])[] = [
  ['today', undefined],
  ['comes back', { ...comesBack, ...ON }],
  ['stays', { ...stays, ...ON }],
  ['comes back, all of it', { ...comesBack, ...ON, shortSpend: 'all of it' }],
  ['stays, all of it', { ...stays, ...ON, shortSpend: 'all of it' }],
];
const WANTED = (TABLE_SETS ?? 'today,comes back,stays').split(',');

const LEVELS: readonly MetricId[] = [
  'gdp',
  'employed',
  'consumption',
  'investment',
  'labourIncome',
  'profits',
  'taxRevenue',
  'interestCost',
];
const SHARES: readonly MetricId[] = ['unemploymentRate', 'publicDebt'];

/** At the end of each year. */
function yearly(run: Run) {
  const ends = Array.from({ length: run.months / 12 }, (_, k) => 12 * (k + 1));
  const { metrics, money, ownersMoved } = run;
  const gdp0 = metrics.gdp.baseline;
  const of = (value: (month: number) => number): number[] =>
    ends.map(month => Number(value(month).toFixed(5)));
  const waits = [metrics.consumption, metrics.investment].map(
    ({ causes }) => causes.find(({ id }) => id === 'shortage')?.values,
  );
  const rate = money?.policyRate;
  const floor = rate?.causes.find(({ id }) => id === 'floor')?.values;
  return {
    ...Object.fromEntries(
      LEVELS.map(id => [
        id,
        of(
          m =>
            (metrics[id].values[m]! - metrics[id].baseline) /
            (id === 'gdp' ? gdp0 : metrics[id].baseline),
        ),
      ]),
    ),
    ...Object.fromEntries(
      SHARES.map(id => [id, of(m => metrics[id].values[m]! - metrics[id].baseline)]),
    ),
    knockOn: of(m => metrics.jobsLostKnockOn.values[m]! / metrics.employed.baseline),
    waiting: of(m => -waits.reduce((sum, values) => sum + (values?.[m] ?? 0), 0) / gdp0),
    ...(money && { prices: of(m => money.priceLevel.values[m]! - 1) }),
    ...(rate && { rate: of(m => rate.values[m]!) }),
    ...(floor && { monthsAtFloor: floor.filter(held => held > 1e-9).length }),
    ...(ownersMoved && { awayAtEnd: of(m => ownersMoved.awayAtEnd[m]!) }),
  };
}

/** What nobody knows here, so that a part of the rules is off. */
const missingIn = (run: Run): string[] => [
  ...(run.ownersMoved?.missing ?? []),
  ...(run.interestMoved && !run.interestMoved.paid.households ? ['loans of households'] : []),
  ...(run.interestMoved && !run.interestMoved.paid.companies ? ['loans of companies'] : []),
];

describe.runIf(TABLE_OUT)('the table of the new rules', () => {
  it('runs the next countries, and writes each result at once', async () => {
    mkdirSync(TABLE_OUT!, { recursive: true });
    const kept = Number(TABLE_KEPT ?? 1);
    const out = join(TABLE_OUT!, `kept-${kept}${TABLE_MOVES ? `-moves-${TABLE_MOVES}` : ''}.jsonl`);
    const done = new Set(
      (existsSync(out) ? readFileSync(out, 'utf8') : '')
        .split('\n')
        .filter(line => line !== '')
        .map(line => {
          const { where, set } = JSON.parse(line) as { where: string; set: string };
          return `${where} ${set}`;
        }),
    );
    const effects = (await library.effects()).map(effect =>
      TABLE_MOVES && effect.id === 'spending_put_off'
        ? { ...effect, default: Number(TABLE_MOVES) }
        : effect,
    );
    const sets = SETS.filter(([name]) => WANTED.includes(name));
    expect(sets.length, 'every set that is asked for is known').toBe(WANTED.length);
    const left = (TABLE_WHERE?.split(' ') ?? (await places())).filter(where =>
      sets.some(([set]) => !done.has(`${where} ${set}`)),
    );
    for (const where of left.slice(0, Number(TABLE_COUNT ?? 12))) {
      const country = await library.country(where);
      if (country.cannotRun) {
        appendFileSync(
          out,
          sets.map(([set]) => JSON.stringify({ where, set, broke: 'cannot run' }) + '\n').join(''),
        );
        continue;
      }
      const { draft } = readyIn(country, TAXONOMY).find(({ id }) => id === 'stops')!;
      const scenario = scenarioFor(where, { draft, outputKept: kept, benefits: 1 });
      const lacks = hiringLacks(country);
      for (const [set, rules] of sets.filter(([name]) => !done.has(`${where} ${name}`))) {
        const { hiring, ...others } = rules ?? {};
        const newRules = lacks.length > 0 ? others : { ...others, ...(hiring && { hiring }) };
        const told = (() => {
          try {
            const run = simulate(
              country,
              scenario,
              effects,
              TAXONOMY,
              undefined,
              undefined,
              rules && { newRules },
            );
            return { off: [...(rules ? lacks : []), ...missingIn(run)], ...yearly(run) };
          } catch (error) {
            return { broke: String(error) };
          }
        })();
        appendFileSync(out, JSON.stringify({ where, set, ...told }) + '\n');
      }
    }
    process.stdout.write(`TABLE left ${Math.max(0, left.length - Number(TABLE_COUNT ?? 12))}\n`);
  }, 3_600_000);
});
