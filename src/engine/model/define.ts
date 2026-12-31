/**
 * How an economy is put together, written as code: which implementation of each block a country uses and why. A definition holds
 * no numbers. It points to facts, which carry their provenance, and it says for every choice where that choice comes from.
 * See docs/ARCHITECTURE.md.
 */
import { factOf, type Country, type IndicatorId, type Iso3 } from '../../contract';
import {
  followingCurrency,
  ownCurrency,
  sharedCurrency,
  stillMoney,
  type Currency,
  type Decides,
} from './currency';
import { normalTaxation, type Taxation } from './taxation';

/** Why a choice was made. Shown in the (i). Without a source it is our judgement, and is marked so. */
export type Why =
  | { readonly source: string; readonly locator: string }
  | { readonly judgement: string }
  /** A fact of the country, which carries its own source, year and place in that source. */
  | { readonly fact: FactRef };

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
  /** Its currency brings the rule of the bank that sets its rate. */
  readonly money: { readonly currency: Currency; readonly why: Why };
  readonly taxation: { readonly rule: Taxation; readonly why: Why };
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

/** A choice made by a fact of the country: the fact's own record says where it comes from. */
export const whyOf = (_country: Country, indicator: IndicatorId, category?: string): Why => ({
  fact: category === undefined ? { fact: indicator } : { fact: indicator, category },
});

const MONEY_FACT = 'monetary_regime';
/** The banks that decide for others, by the currency that others hold on to. */
const BANKS: Readonly<Record<string, string>> = {
  USD: 'the US Federal Reserve',
  EUR: 'the European Central Bank',
  INR: 'the Reserve Bank of India',
  ZAR: 'the South African Reserve Bank',
  AUD: 'the Reserve Bank of Australia',
  CHF: 'the Swiss National Bank',
  HKD: 'the Hong Kong Monetary Authority',
};
/** Whose money is one that others hold on to or use. */
const ISSUED: Readonly<Record<Iso3, string>> = {
  USA: 'USD',
  IND: 'INR',
  ZAF: 'ZAR',
  AUS: 'AUD',
  CHE: 'CHF',
  HKG: 'HKD',
};
/** What the members of a union use, and what a country uses that has no money of its own. */
const USED: Readonly<Record<string, string>> = {
  EMU: 'the euro',
  WAEMU: 'the West African CFA franc',
  CEMAC: 'the Central African CFA franc',
  ECCU: 'the Eastern Caribbean dollar',
  USD: 'the US dollar',
  EUR: 'the euro',
  AUD: 'the Australian dollar',
  CHF: 'the Swiss franc',
};
const decidedBy = (bank: string | undefined, used: string | undefined): Decides => ({
  ...(bank !== undefined && { decidedBy: bank }),
  ...(used !== undefined && { members: used }),
});

/**
 * Nobody knows how the bank decides, but a fact may say that it plans how much money there is. Only where no fact ties the money to another
 * and the bank names no goal for prices: what those two do is another rule (docs/model/managed-money.md).
 */
const withPlan = (country: Country, currency: Currency): Currency => {
  const rate = factOf(country, 'policy_rate')?.value;
  return currency.kind === 'none' &&
    rate !== undefined &&
    factOf(country, 'policy_steers', 'money') &&
    factOf(country, 'managed_against', 'none') &&
    !factOf(country, 'bank_price_target')
    ? { ...currency, plans: { rate } }
    : currency;
};

/**
 * The money of a country, from its monetary_regime fact (regime|anchor|union, docs/MONEY.md section 4). Where a fact that the kind
 * needs is missing, prices and the rate stand still, the model as it was. A union whose bank holds a peg (the two CFA francs, the
 * Eastern Caribbean dollar) gets its rate from outside, as a peg does.
 */
function moneyOf(country: Country): CountryDefinition['money'] {
  const still = { currency: withPlan(country, stillMoney), why: STANDARD };
  const key = Object.keys(country.facts).find(one => one.startsWith(`${MONEY_FACT}:`));
  if (key === undefined) {
    return still;
  }
  const category = key.slice(MONEY_FACT.length + 1);
  const [regime, held = '', union = ''] = category.split('|');
  const ANCHOR = 'anchor_currency:';
  // Where the regime says no more than another currency, a fact of its own says which.
  const other = Object.keys(country.facts).find(one => one.startsWith(ANCHOR));
  const anchor = other?.slice(ANCHOR.length) ?? held;
  const why = whyOf(country, MONEY_FACT, category);
  const rate = factOf(country, 'policy_rate')?.value;
  if (regime === 'target') {
    return rate === undefined ? still : { currency: ownCurrency(rate, ISSUED[country.iso3]), why };
  }
  if (regime === 'union' && anchor === 'none') {
    const weight = factOf(country, 'union_gdp_weight')?.value;
    return rate === undefined || weight === undefined
      ? still
      : { currency: sharedCurrency(rate, weight, decidedBy(BANKS.EUR, USED[union]), 'EUR'), why };
  }
  if (regime === 'union' || regime === 'peg' || regime === 'basket' || regime === 'dollarised') {
    const used = (regime === 'dollarised' ? USED[anchor] : undefined) ?? USED[union];
    const kind = regime === 'union' ? 'peg' : regime;
    const code = ISSUED[country.iso3];
    return {
      currency: followingCurrency(kind, rate, decidedBy(BANKS[anchor], used), {
        ...(BANKS[anchor] !== undefined && { follows: anchor }),
        ...(regime === 'dollarised' && { paysIn: anchor }),
        ...(code !== undefined && { code }),
      }),
      why,
    };
  }
  return still;
}

/** The definition of a country that has no file of its own: the standard everywhere but where its facts say otherwise. */
export function fromFacts(country: Country): CountryDefinition {
  const { iso3 } = country;
  return {
    iso3,
    made: 'from facts',
    housing: [{ ...standard('housing'), share: 'rest' }],
    support: [{ ...standard('support'), share: 'rest' }],
    stateIncome: [{ ...standard('stateIncome'), share: 'rest' }],
    stateSpending: standard('stateSpending'),
    money: moneyOf(country),
    taxation: { rule: normalTaxation, why: STANDARD },
    foreignWorkers: standard('foreignWorkers'),
    industries: {},
  };
}

/** The same, with the money and the taxes that a country of model/ brings along. */
export const withOwnRules = (
  country: Country,
  own: { readonly currency: Currency; readonly taxation: Taxation; readonly why: Why },
): CountryDefinition => ({
  ...fromFacts(country),
  money: { currency: withPlan(country, own.currency), why: own.why },
  taxation: { rule: own.taxation, why: own.why },
});

/** Countries written by hand, by ISO code. */
const WRITTEN: ReadonlyMap<Iso3, CountryDefinition> = new Map();

export function definitionOf(country: Country): CountryDefinition {
  const found = WRITTEN.get(country.iso3) ?? fromFacts(country);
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
