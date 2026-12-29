import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { exampleCountry } from '../example';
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
  it('take their money from the monetary_regime fact, and keep none where a fact it needs is missing', () => {
    const moneyOf = (category: string, more: Record<string, number> = {}) =>
      definitionOf(exampleCountry('FRA', { [`monetary_regime:${category}`]: 1, ...more })).money;
    const rate = { policy_rate: 0.04 };
    expect(moneyOf('target|none|none', rate)).toEqual({
      use: 'target',
      why: { fact: { fact: 'monetary_regime', category: 'target|none|none' } },
    });
    expect(moneyOf('target|none|none').use).toBe('none');
    expect(moneyOf('union|none|EMU', { ...rate, union_gdp_weight: 0.2 }).use).toBe('union');
    expect(moneyOf('union|none|EMU', rate).use).toBe('none');
    // The bank of the two CFA francs and of the Eastern Caribbean dollar holds a peg itself.
    expect(moneyOf('union|EUR|WAEMU').use).toBe('peg');
    expect(
      ['peg|USD|none', 'basket|composite|none', 'dollarised|USD|none'].map(c => moneyOf(c).use),
    ).toEqual(['peg', 'basket', 'dollarised']);
    expect(moneyOf('none|none|none').use).toBe('none');
  });

  it('are the standard rules where nobody wrote one', () => {
    const country = exampleCountry('USA');
    const made = fromFacts(country);
    expect(definitionOf(country)).toEqual(made);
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
