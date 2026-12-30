import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import {
  emptyScenario,
  nodeIndex,
  PLACE_IDS,
  type Country,
  type Fact,
  type FactKey,
  type MetricId,
  type PlaceId,
  type Run,
} from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { FACTS, OF_NO_GROUP } from '../engine/contrast';
import { openLibrary } from '../engine/data/library';
import { simulate } from '../engine/model/run';
import { TAXONOMY } from '../engine/taxonomy';
import type { DifferencesFile } from './choose';
import { THINGS } from './things';
import { linesOf, plain, whyIn } from './words';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const library = openLibrary(load);
const chosen = (await load('different.json')) as DifferencesFile;
const countries = await library.all();
const effects = await library.effects();

test('every country that can be simulated has three to five, each of another theme', () => {
  expect(countries.length).toBeGreaterThan(150);
  for (const { iso3 } of countries) {
    const ids = chosen[iso3]!.map(({ id }) => id);
    expect(ids.length, iso3).toBeGreaterThanOrEqual(3);
    expect(ids.length, iso3).toBeLessThanOrEqual(5);
    const themes = ids.map(id => THINGS.find(thing => thing.id === id)!.theme);
    expect(new Set(themes).size, iso3).toBe(themes.length);
  }
});

test('no sentence says what is so nearly everywhere', () => {
  const counts = new Map<string, number>();
  for (const { id, isMore } of Object.values(chosen).flat()) {
    counts.set(`${id} ${isMore}`, (counts.get(`${id} ${isMore}`) ?? 0) + 1);
  }
  for (const [sentence, count] of counts) {
    expect(count, sentence).toBeLessThan(countries.length / 3);
  }
});

test('none of our estimates makes a country different', () => {
  for (const country of countries) {
    for (const { id } of chosen[country.iso3]!) {
      expect(THINGS.find(thing => thing.id === id)!.read(country)?.quality).not.toBe('estimated');
    }
  }
});

test('says of each fact whether a run reads it', () => {
  const read = new Set<string>([...Object.values(FACTS).flat(), ...Object.keys(OF_NO_GROUP)]);
  for (const { id, keys, isRead } of THINGS) {
    expect(
      keys.every(key => read.has(key.split(':')[0]!)),
      id,
    ).toBe(isRead);
  }
});

const { draft } = STORIES.find(({ id }) => id === 'desk')!;
const run = (country: Country): Run =>
  simulate(
    country,
    { ...emptyScenario(country.iso3, draft.from, draft.to), groups: toShocks(draft) },
    effects,
    TAXONOMY,
  );
const isPlace = (id: MetricId | PlaceId): id is PlaceId =>
  (PLACE_IDS as readonly string[]).includes(id);
/** How far it moved by the end, as a share of where it began. */
function changeIn(
  { metrics, people, total, months, money }: Run,
  of: MetricId | PlaceId | 'policyRate',
): number {
  if (of === 'policyRate') {
    const { values } = money!.policyRate;
    return Math.min(...values) - values[0]!;
  }
  if (isPlace(of)) {
    const all = people[nodeIndex(of)]!;
    return (all[months]! - all[0]!) / total;
  }
  const { values, baseline } = metrics[of];
  return of === 'publicDebt' ? values[months]! - baseline : values[months]! / baseline - 1;
}
const TARGET: FactKey = 'monetary_regime:target|none|none';
const DOLLAR: FactKey = 'monetary_regime:peg|USD|none';

/** The same country with this one fact as in the country in the middle, or with another country's way to set the rate. */
function inTheMiddle(country: Country, keys: readonly FactKey[], middle: number): Country {
  const [key] = keys as [FactKey];
  const fact = country.facts[key]!;
  if (!key.startsWith('monetary_regime:')) {
    return { ...country, facts: { ...country.facts, [key]: { ...fact, value: middle } } };
  }
  const others = Object.entries(country.facts).filter(([one]) => one !== key);
  const facts: Record<FactKey, Fact> = Object.fromEntries(others);
  return { ...country, facts: { ...facts, [key === TARGET ? DOLLAR : TARGET]: fact } };
}

test('why it matters is what a run does with it, in every country where we say so', () => {
  const wrong = countries.flatMap(country => {
    const own = run(country);
    return chosen[country.iso3]!.flatMap(({ id, isMore, middle }) => {
      const thing = THINGS.find(one => one.id === id)!;
      const side = (isMore ? thing.more : thing.less)!;
      const { why } = side;
      if (!why || whyIn(country, side) === undefined) {
        return [];
      }
      const other = run(inTheMiddle(country, thing.keys, middle));
      const more = changeIn(own, why.of) - changeIn(other, why.of);
      return (why.then === 'higher' ? more : -more) > 0
        ? []
        : [`${country.iso3} ${id} ${isMore ? 'more' : 'less'}: ${why.of} ${more}`];
    });
  });
  expect(wrong).toEqual([]);
}, 120_000);

test('Norway and Romania', async () => {
  const said = async (iso3: string) =>
    linesOf(await library.country(iso3), chosen[iso3]!).map(line => plain(line.said));
  const [norway, romania] = [await said('NOR'), await said('ROU')];
  expect(norway[0]).toMatch(/^Its state takes in more than it spends, by \d+% of GDP\.$/);
  expect(romania[0]).toMatch(/^Its state spends more than it takes in, by [\d.]+% of GDP\.$/);
  expect([...norway, ...romania].join(' ')).not.toMatch(/NaN|undefined/);
});
