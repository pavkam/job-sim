/** The colours of the world's map at the end of the scenarios on offer, worked out with the real figures. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { WORLD } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { openLibrary } from '../engine/data/library';
import { beginRun } from '../engine/model/run';
import { TAXONOMY } from '../engine/taxonomy';
import { runWorld } from '../engine/world';
import { readyIn } from '../scenario/useBuilder';
import { stepOf, stepsAhead, stepsFor, WORLD_FACTS } from './facts';
import { stepLabels } from './legend';

const library = openLibrary(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const FACTS = WORLD_FACTS.flatMap(fact => (fact.number ? [fact, fact.number] : [fact]));

test('at the end of every scenario on offer the map tells the countries apart', async () => {
  const [effects, countries, whole] = await Promise.all([
    library.effects(),
    library.all(),
    library.country(WORLD),
  ]);
  const offered = readyIn(whole, TAXONOMY);
  expect(offered.length).toBeGreaterThan(2);
  for (const { name, draft } of offered) {
    const scenario = scenarioFor(WORLD, { draft, outputKept: 0.8, benefits: 1 });
    const { world } = runWorld(scenario, countries, (country, own, abroad) =>
      beginRun(country, own, effects, TAXONOMY, abroad),
    );
    for (const fact of FACTS) {
      const steps = stepsFor(world, fact);
      const inStep: number[][] = [[], [], [], [], []];
      world.countries.forEach((_, c) => {
        const value = fact.value(world, c, world.total.months);
        if (value !== undefined) {
          inStep[stepOf(value, steps)]!.push(value);
        }
      });
      const where = `${name}, ${fact.name}: ${inStep.map(({ length }) => length).join('/')}`;
      expect(inStep.filter(({ length }) => length > 0).length, where).toBeGreaterThanOrEqual(4);
      // Countries with the same value have the same colour, however many they are.
      const most = inStep.reduce((a, b) => (b.length > a.length ? b : a));
      if (Math.max(...most) - Math.min(...most) > 0.005) {
        expect(most.length, where).toBeLessThanOrEqual(world.countries.length / 2);
      }
      if (fact.quarters) {
        expect(new Set(stepLabels(fact.format, steps)).size, where).toBe(6);
        // What is shown until all months are there is close to it.
        stepsAhead(world).breaks.forEach((limit, k) => {
          expect(Math.abs(limit / steps.breaks[k]! - 1), `${where}, limit ${k}`).toBeLessThan(0.25);
        });
      }
    }
  }
}, 120_000);
