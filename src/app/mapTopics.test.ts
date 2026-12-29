import { expect, test } from 'vitest';
import type { Country } from '../contract';
import { exampleCountry } from '../engine/example';
import { breaksOf, classOf, colourBy, MAP_TOPICS, readTopic } from './mapTopics';

const country = (iso3: string, value: number, quality: 'measured' | 'estimated'): Country => ({
  iso3,
  name: iso3,
  region: '',
  incomeLevel: '',
  detail: 'standard',
  facts: { unemployment_rate: { value, year: 2025, quality } },
});

test('five colours hold about as many countries each', () => {
  const values = Array.from({ length: 50 }, (_, i) => i * i);
  const breaks = breaksOf(values);
  const sizes = [0, 0, 0, 0, 0];
  values.forEach(value => sizes[classOf(value, breaks)]!++);
  expect(sizes).toEqual([10, 10, 10, 10, 10]);
});

test('every topic names records that exist, so that its (i) has something to show', () => {
  const usa = exampleCountry('USA');
  for (const topic of MAP_TOPICS) {
    expect(readTopic(topic, usa), topic.id).toBeDefined();
  }
  expect(readTopic(MAP_TOPICS[0]!, { ...usa, facts: {} })).toBeUndefined();
});

test('a country without a figure gets no colour, and an estimate is marked', () => {
  const topic = MAP_TOPICS.find(({ id }) => id === 'unemployment')!;
  const { paints, anyEstimated } = colourBy(topic, [
    country('AAA', 0.04, 'measured'),
    country('BBB', 0.2, 'estimated'),
    { ...country('CCC', 0, 'measured'), facts: {} },
  ]);
  expect(paints.get('AAA')?.estimated).toBe(false);
  expect(paints.get('BBB')?.estimated).toBe(true);
  expect(paints.has('CCC')).toBe(false);
  expect(anyEstimated).toBe(true);
});
