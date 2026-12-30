import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { EffectRecord } from '../contract';
import { effectsRead } from '../../scripts/build-data/effectsRead';
import { LINKS } from './model';
import { countsIn, topicOf } from './topics';

const ids = new Set(
  (JSON.parse(readFileSync('public/data/effects.json', 'utf8')) as EffectRecord[]).map(
    ({ id }) => id,
  ),
);

test('an effect stands under what it is about, and a new one that nobody sorted under "Everything else"', () => {
  expect(topicOf('wage_curve')).toBe('pay');
  expect(topicOf('illness_cost')).toBe('state');
  expect(topicOf('illness_after_job_loss')).toBe('health');
  expect(topicOf('energy_price_world_demand')).toBe('abroad');
  expect(topicOf('something_new')).toBe('other');
});

// "The model never adds it" stood on about a hundred effects that it does add.
test('what the engine reads is found in its code', () => {
  const read = effectsRead('.');
  // Fewer would mean that the engine reads them in another way than effectsRead looks for.
  expect(read.ids.filter(id => ids.has(id)).length).toBeGreaterThan(90);
  expect(read.starts).toEqual([
    'spending_cut_',
    'tier_basic_share_',
    'tier_jobs_ratio_',
    'trading_down_',
  ]);
});

test('the picture of the model shows only effects that every run uses', () => {
  expect(LINKS.flatMap(({ effects }) => effects).filter(id => countsIn(id) !== 'run')).toEqual([]);
});

test('where an effect counts', () => {
  expect(countsIn('rate_smoothing')).toBe('run');
  expect(countsIn('spending_cut_food_home_lower')).toBe('run');
  expect(countsIn('stw_jobs_saved')).toBe('answers');
  expect(countsIn('ai_use_firms_start')).toBe('scenario');
  expect(countsIn('suicide_unemployment')).toBe('none');
});
