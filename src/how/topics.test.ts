import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { EffectRecord } from '../contract';
import { LINKS } from './model';
import { NOT_READ, topicOf, countsIn } from './topics';

const ids = [
  ...new Set(
    (JSON.parse(readFileSync('public/data/effects.json', 'utf8')) as EffectRecord[]).map(
      ({ id }) => id,
    ),
  ),
];
const engine = readdirSync('src/engine', { recursive: true, encoding: 'utf8' })
  .filter(name => name.endsWith('.ts') && !name.endsWith('.test.ts') && !name.startsWith('proofs'))
  .map(name => readFileSync(`src/engine/${name}`, 'utf8'))
  .join('\n');
/** Written out where the engine reads them, but for what households spend less on, whose names it puts together. */
const read = new Set(
  [...engine.matchAll(/\b(?:of|ofBand|maybe|range)\(\s*'([a-z0-9_]+)'/g)].map(([, id]) => id!),
);
const isRead = (id: string) => read.has(id) || id.startsWith('spending_elasticity_');

test('every effect has a topic', () => {
  expect(ids.filter(id => topicOf(id) === undefined)).toEqual([]);
});

// "The model never adds it" stood on about a hundred effects that it does add (task 674).
test('the page says "not used" of exactly those effects that the engine doesn’t read', () => {
  expect(engine).toContain('`spending_elasticity_$' + '{id}_');
  expect(
    ids.filter(id => !isRead(id) && !NOT_READ.has(id)),
    'the engine doesn’t read them: add them to NOT_READ in src/how/topics.ts',
  ).toEqual([]);
  expect(
    ids.filter(id => isRead(id) && NOT_READ.has(id)),
    'the engine reads them now: take them out of NOT_READ in src/how/topics.ts',
  ).toEqual([]);
});

test('the picture of the model shows only effects that every run uses', () => {
  expect(LINKS.flatMap(({ effects }) => effects).filter(id => countsIn(id) !== 'run')).toEqual([]);
});

test('where an effect counts', () => {
  expect(countsIn('rate_smoothing')).toBe('run');
  expect(countsIn('stw_jobs_saved')).toBe('answers');
  expect(countsIn('ai_use_firms_start')).toBe('scenario');
  expect(countsIn('suicide_unemployment')).toBe('none');
});
