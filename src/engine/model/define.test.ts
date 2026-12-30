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
    const kindOf = (category: string, more?: Record<string, number>) =>
      moneyOf(category, more).currency.kind;
    const rate = { policy_rate: 0.04 };
    const own = moneyOf('target|none|none', rate);
    expect(own.currency).toMatchObject({
      kind: 'target',
      rate: 0.04,
      decides: { decidedBy: 'the country’s own central bank' },
    });
    expect(own.why).toEqual({ fact: { fact: 'monetary_regime', category: 'target|none|none' } });
    expect(kindOf('target|none|none')).toBe('none');
    const euro = moneyOf('union|none|EMU', { ...rate, union_gdp_weight: 0.2 });
    expect(euro.currency).toMatchObject({
      kind: 'union',
      decides: { decidedBy: 'the European Central Bank', members: 'the euro' },
    });
    expect(kindOf('union|none|EMU', rate)).toBe('none');
    // The bank of the two CFA francs and of the Eastern Caribbean dollar holds a peg itself.
    expect(moneyOf('union|EUR|WAEMU').currency).toMatchObject({
      kind: 'peg',
      decides: { decidedBy: 'the European Central Bank', members: 'the West African CFA franc' },
    });
    expect(moneyOf('dollarised|USD|none').currency.decides).toEqual({
      decidedBy: 'the US Federal Reserve',
      members: 'the US dollar',
    });
    expect(moneyOf('basket|composite|none').currency.decides).toEqual({});
    // Where the regime says only "other", a fact of its own says whose money it is. Without it nobody is followed.
    expect(moneyOf('peg|other|none').currency.follows).toBeUndefined();
    expect(moneyOf('peg|other|none', { 'anchor_currency:INR': 1 }).currency).toMatchObject({
      follows: 'INR',
      decides: { decidedBy: 'the Reserve Bank of India' },
    });
    expect(moneyOf('dollarised|other|none', { 'anchor_currency:AUD': 1 }).currency).toMatchObject({
      follows: 'AUD',
      decides: { decidedBy: 'the Reserve Bank of Australia', members: 'the Australian dollar' },
    });
    // A money that nobody follows a bank for, though a fact names it, stays on its own.
    expect(
      moneyOf('peg|other|none', { 'anchor_currency:XXX': 1 }).currency.follows,
    ).toBeUndefined();
    expect(
      ['peg|USD|none', 'basket|composite|none', 'dollarised|USD|none'].map(one => kindOf(one)),
    ).toEqual(['peg', 'basket', 'dollarised']);
    expect(kindOf('none|none|none')).toBe('none');
  });

  it('are the standard rules where nobody wrote one', () => {
    const country = exampleCountry('USA');
    const made = fromFacts(country);
    expect(JSON.stringify(definitionOf(country))).toBe(JSON.stringify(made));
    expect(made.made).toBe('from facts');
    expect([made.housing[0]?.use, made.support[0]?.use, made.money.currency.kind]).toEqual([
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
      definition.taxation.why,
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
