import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import {
  CONTRAST_CAUSES,
  CONTRAST_METRICS,
  contrastAt,
  emptyScenario,
  HARD_TO_RANK,
  WORLD,
  type Contrast,
  type Iso3,
} from '../contract';
import { toShocks } from '../curves/shape';
import { STORIES } from '../curves/stories';
import { withFactsOf } from './contrast';
import { openLibrary } from './data/library';
import { createHost } from './host';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const host = createHost(load);

const { draft } = STORIES.find(({ id }) => id === 'desk')!;
const asked = new Map<string, Promise<Contrast>>();
/** Asked once for each pair, because it takes 24 runs. */
function contrastOf(own: Iso3, other: Iso3): Promise<Contrast> {
  const pair = `${own} ${other}`;
  const answer = asked.get(pair) ?? ask(own, other);
  asked.set(pair, answer);
  return answer;
}
async function ask(own: Iso3, other: Iso3): Promise<Contrast> {
  const scenario = { ...emptyScenario(own, draft.from, draft.to), groups: toShocks(draft) };
  let done = 0;
  for (;;) {
    const part = await host.contrastPart(scenario, other);
    if (typeof part === 'object') {
      return part;
    }
    expect(part, 'progress goes up').toBeGreaterThan(done);
    done = part!;
  }
}
const lastMonth = ({ changes }: Contrast): number => changes.gdp.own.length - 1;

test('the reasons are what the runs with facts of the other country say, and nearly add up', async () => {
  const contrast = await contrastOf('USA', 'DEU');
  const month = lastMonth(contrast);
  expect(contrast.parts.map(({ cause }) => cause)).toEqual([...CONTRAST_CAUSES]);
  // GDP falls further in the United States. Jobs fall about alike since its central bank cuts for its slump alone, while
  // Germany's rate is set for the whole euro area: about alike, there is nothing to explain.
  const jobs = contrastAt(contrast, 'employed', month);
  expect(jobs.harder).toBeUndefined();
  expect(jobs.reasons).toEqual([]);
  for (const metric of CONTRAST_METRICS.filter(id => id !== 'employed')) {
    const { own, other, gap, harder, reasons } = contrastAt(contrast, metric, month);
    expect(harder).toBe('own');
    expect(gap).toBeCloseTo(own - other);
    expect(reasons.length).toBeGreaterThan(0);
    expect(reasons.length).toBeLessThanOrEqual(3);
    for (const { amount, borrowed } of reasons) {
      expect(borrowed, 'milder with this one thing of the other').toBeGreaterThan(own);
      expect(Math.sign(amount), 'only what makes it worse there').toBe(Math.sign(gap));
    }
    const sum = contrast.parts.reduce((all, { amounts }) => all + amounts[metric][month]!, 0);
    expect(Math.abs(sum - gap)).toBeLessThan(Math.abs(gap) / 5);
  }
}, 60_000);

test('asked the other way round it gives the same reasons for the same country', async () => {
  const [one, back] = [await contrastOf('USA', 'DEU'), await contrastOf('DEU', 'USA')];
  const [a, b] = [contrastAt(one, 'gdp', lastMonth(one)), contrastAt(back, 'gdp', lastMonth(back))];
  expect([a.harder, b.harder]).toEqual(['own', 'other']);
  expect(b.gap).toBeCloseTo(-a.gap);
  expect(b.reasons.map(({ because }) => because)).toEqual(a.reasons.map(({ because }) => because));
}, 60_000);

test('a country has nothing to explain against itself, nor has a month before the shock', async () => {
  const same = await contrastOf('FRA', 'FRA');
  expect(contrastAt(same, 'gdp', lastMonth(same))).toMatchObject({ gap: 0, reasons: [] });
  expect(contrastAt(await contrastOf('USA', 'DEU'), 'gdp', 0).reasons).toEqual([]);
}, 60_000);

test('says nothing where the parts miss the gap by more than half', () => {
  const months = (value: number): Float32Array => Float32Array.of(value);
  const contrast = (amount: number): Contrast => ({
    own: 'AAA',
    other: 'BBB',
    changes: {
      gdp: { own: months(-0.1), other: months(-0.05) },
      employed: { own: months(0), other: months(0) },
    },
    parts: [
      {
        cause: 'taxes',
        amounts: { gdp: months(amount), employed: months(0) },
        borrowed: {
          gdp: { own: months(-0.1 - amount), other: months(-0.05 + amount) },
          employed: { own: months(0), other: months(0) },
        },
        facts: [{ indicator: 'tax_revenue', own: 0.2, other: 0.4 }],
        estimated: false,
      },
    ],
  });
  expect(contrastAt(contrast(-0.04), 'gdp', 0).reasons).toHaveLength(1);
  expect(contrastAt(contrast(-0.02), 'gdp', 0)).toMatchObject({ harder: 'own', reasons: [] });
  expect(contrastAt(contrast(0.04), 'gdp', 0).reasons).toEqual([]);
});

test('no country is left with less than the imports of either', async () => {
  const library = openLibrary(load);
  const [own, other] = [await library.country('TKM'), await library.country('USA')];
  const imports = (facts: typeof own.facts): number =>
    ['household_consumption', 'government_consumption', 'investment', 'exports'].reduce(
      (sum, key) => sum + facts[key]!.value,
      -1,
    );
  const least = Math.min(imports(own.facts), imports(other.facts));
  for (const cause of CONTRAST_CAUSES) {
    expect(imports(withFactsOf(own, other, cause).facts), cause).toBeGreaterThan(least - 1e-9);
  }
});

test('the world has no such answer, and all places hard to rank exist', async () => {
  const scenario = emptyScenario('USA', 2027, 2028);
  expect(await host.contrastPart(scenario, WORLD)).toBeUndefined();
  const known = (await host.countries()).map(({ iso3 }) => iso3);
  expect(HARD_TO_RANK.filter(iso3 => !known.includes(iso3))).toEqual([]);
});
