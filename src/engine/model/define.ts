/**
 * How an economy is put together, written as code: which implementation of each block a country uses and why. A definition holds
 * no numbers. It points to facts, which carry their provenance, and it says for every choice where that choice comes from.
 * See docs/ARCHITECTURE.md.
 */
import type { IndicatorId, Iso3 } from '../../contract';

/** Why a choice was made. Shown in the (i). Without a source it is our judgement, and is marked so. */
export type Why =
  { readonly source: string; readonly locator: string } | { readonly judgement: string };

/** A number that a definition needs, as a fact of the country. */
export interface FactRef {
  readonly fact: IndicatorId;
  readonly category?: string;
}

/** One implementation of a block, chosen. */
export interface Use<V extends string> {
  readonly use: V;
  readonly why: Why;
}

/** Several implementations side by side, each with its share. At most one takes the rest. */
export type Mix<V extends string> = readonly (Use<V> & { readonly share: FactRef | 'rest' })[];

/** The implementations of each block. The first is the standard: today's rules. */
export const IMPLEMENTATIONS = {
  housing: ['mortgage_market', 'public_lease_fund', 'family_self_built'],
  support: ['state_insurance', 'savings_fund_and_transfer', 'family_informal'],
  stateIncome: ['tax', 'fund_returns', 'commodity'],
  stateSpending: ['steady', 'procyclical'],
  money: ['none', 'target', 'union', 'peg', 'basket', 'dollarised'],
  foreignWorkers: ['stay', 'leave_on_job_loss'],
  industry: ['standard', 'largeScale', 'byHand'],
} as const;
export type BlockId = keyof typeof IMPLEMENTATIONS;
export type Implementation<B extends BlockId> = (typeof IMPLEMENTATIONS)[B][number];

/** What the engine can run so far. A definition that asks for more fails at once, rather than quietly running the standard. */
const RUNNABLE: { readonly [B in BlockId]: readonly Implementation<B>[] } = {
  housing: ['mortgage_market'],
  support: ['state_insurance'],
  stateIncome: ['tax'],
  stateSpending: ['steady'],
  money: ['none', 'target', 'union', 'peg'],
  foreignWorkers: ['stay'],
  industry: ['standard'],
};

export interface CountryDefinition {
  readonly iso3: Iso3;
  /** Whether a person wrote it, or it was made from the facts with the standard rules. */
  readonly made: 'by hand' | 'from facts';
  /** How people are housed. Town and village, or formal and informal workers, may live by different rules: hence a mix. */
  readonly housing: Mix<Implementation<'housing'>>;
  /** What carries people who lose their work. */
  readonly support: Mix<Implementation<'support'>>;
  readonly stateIncome: Mix<Implementation<'stateIncome'>>;
  readonly stateSpending: Use<Implementation<'stateSpending'>>;
  readonly money: Use<Implementation<'money'>>;
  readonly foreignWorkers: Use<Implementation<'foreignWorkers'>>;
  /** By sector of data/taxonomy/sectors.csv. A sector left out is standard. */
  readonly industries: Readonly<Partial<Record<string, Mix<Implementation<'industry'>>>>>;
}

const STANDARD: Why = {
  judgement: 'The standard rules of the model, with the facts of this country',
};
const standard = <B extends BlockId>(block: B): Use<Implementation<B>> => ({
  use: IMPLEMENTATIONS[block][0],
  why: STANDARD,
});

/** The definition of a country that has no file of its own: the standard everywhere, which is the model as it was. */
export function fromFacts(iso3: Iso3): CountryDefinition {
  return {
    iso3,
    made: 'from facts',
    housing: [{ ...standard('housing'), share: 'rest' }],
    support: [{ ...standard('support'), share: 'rest' }],
    stateIncome: [{ ...standard('stateIncome'), share: 'rest' }],
    stateSpending: standard('stateSpending'),
    money: standard('money'),
    foreignWorkers: standard('foreignWorkers'),
    industries: {},
  };
}

/** Countries written by hand, by ISO code. */
const WRITTEN: ReadonlyMap<Iso3, CountryDefinition> = new Map();

export function definitionOf(iso3: Iso3): CountryDefinition {
  const found = WRITTEN.get(iso3) ?? fromFacts(iso3);
  checkRunnable(found);
  return found;
}

/** Every definition written by hand, for the tests. */
export const writtenDefinitions = (): readonly CountryDefinition[] => [...WRITTEN.values()];

function checkRunnable(definition: CountryDefinition): void {
  const uses: [BlockId, string][] = [
    ...definition.housing.map(({ use }): [BlockId, string] => ['housing', use]),
    ...definition.support.map(({ use }): [BlockId, string] => ['support', use]),
    ['stateSpending', definition.stateSpending.use],
    ['money', definition.money.use],
    ['foreignWorkers', definition.foreignWorkers.use],
    ...definition.stateIncome.map(({ use }): [BlockId, string] => ['stateIncome', use]),
    ...Object.values(definition.industries).flatMap(
      mix => mix?.map(({ use }): [BlockId, string] => ['industry', use]) ?? [],
    ),
  ];
  const missing = uses.filter(
    ([block, use]) => !(RUNNABLE[block] as readonly string[]).includes(use),
  );
  if (missing.length > 0) {
    const named = missing.map(([block, use]) => `${block} ${use}`).join(', ');
    throw new Error(`${definition.iso3} asks for what the engine can't run yet: ${named}`);
  }
  const mixes = [
    definition.housing,
    definition.support,
    definition.stateIncome,
    ...Object.values(definition.industries),
  ];
  const rests = mixes.filter(mix => (mix?.filter(({ share }) => share === 'rest').length ?? 0) > 1);
  if (rests.length > 0) {
    throw new Error(`${definition.iso3}: a mix can have only one part that takes the rest`);
  }
  // Until the blocks can run parts side by side, a mix of housing or support has one part, which takes all.
  const mixed = (
    [
      ['housing', definition.housing],
      ['support', definition.support],
    ] as const
  ).filter(([, mix]) => mix.length !== 1 || mix[0]!.share !== 'rest');
  if (mixed.length > 0) {
    const named = mixed.map(([block]) => block).join(', ');
    throw new Error(`${definition.iso3}: parts side by side don't run yet in ${named}`);
  }
}
