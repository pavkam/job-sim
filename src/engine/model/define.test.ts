import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { definitionOf, fromFacts, writtenDefinitions, type CountryDefinition } from './define';

const SOURCES = join(import.meta.dirname, '../../../data/sources');
const sourceIds = new Set(
  readdirSync(SOURCES)
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => readFileSync(join(SOURCES, name), 'utf8').split('\n').slice(1))
    .map(line => line.split(',')[0]!)
    .filter(id => id !== ''),
);

describe('definitions of countries', () => {
  it('are the standard rules where nobody wrote one', () => {
    const made = fromFacts('USA');
    expect(definitionOf('USA')).toEqual(made);
    expect(made.made).toBe('from facts');
    expect([made.housing[0]?.use, made.support[0]?.use, made.money.use]).toEqual([
      'mortgage_market',
      'state_insurance',
      'none',
    ]);
  });

  it('name a source that exists for every choice that has one', () => {
    const whys = (definition: CountryDefinition) => [
      ...definition.housing.map(({ why }) => why),
      ...definition.support.map(({ why }) => why),
      definition.stateSpending.why,
      definition.money.why,
      definition.foreignWorkers.why,
      ...definition.stateIncome.map(({ why }) => why),
      ...Object.values(definition.industries).flatMap(mix => mix?.map(({ why }) => why) ?? []),
    ];
    for (const definition of writtenDefinitions()) {
      for (const why of whys(definition)) {
        if ('source' in why) {
          expect(sourceIds.has(why.source), `${definition.iso3}: ${why.source}`).toBe(true);
          expect(why.locator).not.toBe('');
        }
      }
    }
    expect(sourceIds.size).toBeGreaterThan(50);
  });
});
