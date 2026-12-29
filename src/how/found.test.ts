import { expect, test } from 'vitest';
import type { EffectRecord } from '../contract';
import { groupEffects } from './effects';
import { found, inTopics } from './found';

const effect = (id: string, title: string) =>
  ({
    id,
    cause: 'a',
    outcome: 'b',
    form: 'ratio',
    default: 1.5,
    low: 1.2,
    high: 2,
    unit: 'ratio',
    appliesTo: 'USA',
    confidence: 'medium',
    note: '',
    locator: '',
    sources: [{ id: title, title, publisher: '', url: '', accessed: '', licence: '' }],
  }) as unknown as EffectRecord;
const said = groupEffects([
  effect('illness_after_job_loss', 'Somebody (2001). A study of illness'),
  effect('crime_entry', 'Nobody (1999). A study of crime'),
]);
const [ill, crime] = [...said.values()];

test('a search looks at the sentence, the topic and the study, and wants every word', () => {
  expect(found(ill!, 'ILL work')).toBe(true);
  expect(found(ill!, 'health')).toBe(true);
  expect(found(ill!, 'somebody 2001')).toBe(true);
  expect(found(ill!, 'ill crime')).toBe(false);
});

test('only topics with something in them are shown, in their own order', () => {
  expect(inTopics([crime!, ill!]).map(({ id, effects }) => [id, effects.length])).toEqual([
    ['health', 1],
    ['crime', 1],
  ]);
});
