import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { emptyScenario, WORLD, type FactRecord, type Traced } from '../contract';
import { isGuessed } from '../stage/guessed';
import { createHost } from './host';

const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
const lineOf = async (iso3: string) => {
  // The line stands still, so a year without a shock tells it as well as any run.
  const run = await host.run(emptyScenario(iso3, 2027, 2027));
  return (
    run.earn &&
    (await host.explain({
      kind: 'simulated',
      scenario: run.scenario,
      month: 0,
      figure: { of: 'earn', id: 'povertyLine' },
    }))
  );
};

test('the formula of the poverty line gives the number of the run', async () => {
  let shown = 0;
  let without = 0;
  for (const { iso3 } of await host.countries()) {
    if (iso3 === WORLD) {
      continue;
    }
    const line = await lineOf(iso3);
    if (line?.traced === undefined) {
      without += line === undefined ? 0 : 1;
      continue;
    }
    shown++;
    const { steps, amounts } = line.traced;
    const { value } = amounts[steps.at(-1)!.name]!;
    // The kinds of tax are published with six digits, and add up to all taxes only as far.
    expect(Math.abs(value / line.value! - 1), iso3).toBeLessThan(1e-4);
    // The ≈ beside the number and its records say the same.
    const isGuess = line.facts.some(({ quality }) => quality === 'estimated');
    expect(isGuessed(await host.country(iso3), 'povertyLine'), iso3).toBe(isGuess);
  }
  expect(shown).toBeGreaterThan(150);
  expect(without).toBeLessThan(5);
}, 120_000);

test('every number in it stands below with its record, and none states an error', async () => {
  const { traced, facts } = (await lineOf('USA')) as {
    traced: Traced;
    facts: readonly FactRecord[];
  };
  expect(traced.steps.map(({ name }) => name)).toEqual([
    'People who live from a pension',
    'People who live from pay',
    'What they need in a year',
    'Pay after tax, as a part of GDP',
    'All pay after tax in a year',
    'The part of all pay that they need',
    'Poverty line, as pay before tax',
  ]);
  expect(traced.inputs).toBe(facts.length);
  expect(traced.withoutError).toBe(traced.inputs);
  const begun = Object.entries(traced.amounts).filter(
    ([name]) => !traced.steps.some(step => step.name === name),
  );
  const sorted = (all: readonly { readonly value: number }[]) =>
    all.map(({ value }) => value).sort((a, b) => a - b);
  expect(sorted(begun.map(([, one]) => one))).toEqual(sorted(facts));
  // The one formula has nothing in it but those.
  const namesIn = (text: string) => [...text.matchAll(/⟨(.+?)⟩/g)].map(([, name]) => name!);
  expect(new Set(namesIn(traced.whole.text))).toEqual(new Set(begun.map(([name]) => name)));
  for (const { numbers, name } of traced.steps) {
    for (const one of namesIn(numbers)) {
      expect(traced.amounts[one], `${one} in ${name}`).toBeDefined();
    }
  }
});
