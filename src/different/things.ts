/**
 * What can make a country different: a sentence about the fact, and where a run reads the fact, why it matters. A test swaps each
 * fact for that of the country in the middle and holds the second sentence against what then changes in the run.
 */
import { formatPercent, formatValue } from '../app/format.ts';
import type { Country, Fact, FactKey, Iso3, MetricId, PlaceId } from '../contract';

/** A sentence with its number in the middle, which stands out. */
export interface Said {
  readonly before: string;
  readonly number: string;
  readonly after: string;
}

/** Why it matters, and what is then higher or lower at the end of a run than with the fact of the country in the middle. */
export interface Why {
  readonly text: string;
  readonly then: 'higher' | 'lower';
  readonly of: MetricId | PlaceId | 'policyRate';
  /** Said only of countries that have this too. */
  readonly needs?: FactKey;
  /** Where a run doesn't bear it out. */
  readonly except?: readonly Iso3[];
}

export interface Side {
  readonly say: (value: number) => Said;
  readonly why?: Why;
}

export interface Thing {
  readonly id: string;
  /** Only one thing of a theme is said, or informal work would be said three times. */
  readonly theme: string;
  /** Whether a run reads it. A test holds this against the engine. */
  readonly isRead: boolean;
  /** What people know a country for and what decides how a shock goes there counts more. */
  readonly isKnownFor: boolean;
  readonly keys: readonly FactKey[];
  readonly read: (country: Country) => Fact | undefined;
  /** All of 100%, or a balance on the wrong side, is nothing to tell. */
  readonly fits?: (value: number, isMore: boolean) => boolean;
  /** Where it is higher than elsewhere, and where it is lower. Missing where that is nothing to tell. */
  readonly more?: Side;
  readonly less?: Side;
  /** What it is in the country beside it, where the bare number would need a minus. */
  readonly there?: (value: number) => string;
}

type Words = (value: number) => Said;

const percentOf = (share: number): string => formatPercent(Math.abs(share));
const percent =
  (before: string, after: string): Words =>
  value => ({ before, number: percentOf(value), after });

/** "11%", and from one GDP on "1.2 years". What GDP is stands once below the list. */
export const sizeInGdp = (value: number): string =>
  Math.abs(value) < 0.995
    ? percentOf(value)
    : formatValue(Math.round(Math.abs(value) * 10) / 10, 'years');

const ofGdp =
  (before: string, after = '.'): Words =>
  value => ({
    before,
    number: sizeInGdp(value),
    after: ` of GDP${after}`,
  });

const oneFact = (id: FactKey) => ({
  id,
  keys: [id],
  read: ({ facts }: Country) => facts[id],
});

/** "4.5 months", and "1 month". */
const inMonths = (value: number): string => formatValue(Math.round(value * 10) / 10, 'months');
/** A fund smaller than this is nothing that a country is known for. */
const A_FUND = 0.1;

/** Every one of them is more often a limit of the count than the truth. */
const notAll = (value: number): boolean => value < 0.995;
/** "Sells more than it buys" isn't true of a small deficit. */
const onItsSide = (value: number, isMore: boolean): boolean => (isMore ? value > 0 : value < 0);

const trade = (id: FactKey, theme: string, goods: string): Thing => ({
  ...oneFact(id),
  theme,
  isRead: false,
  isKnownFor: true,
  fits: onItsSide,
  more: { say: ofGdp(`It sells more ${goods} abroad than it buys, by `) },
  less: { say: ofGdp(`It buys more ${goods} abroad than it sells, by `) },
  there: value =>
    `${value < 0 ? 'buys' : 'sells'} ${percentOf(value)} of GDP more than it ${value < 0 ? 'sells' : 'buys'}`,
});

const FIFTHS: readonly FactKey[] = [
  'income_share_by_band:d1',
  'income_share_by_band:d2',
  'income_share_by_band:d9',
  'income_share_by_band:d10',
];
const WORST = ['estimated', 'modelled', 'measured'] as const;

/** How many times as much the richest fifth has as the poorest. */
function betweenFifths({ facts }: Country): Fact | undefined {
  const all = FIFTHS.flatMap(key => facts[key] ?? []);
  const [d1, d2, d9, d10] = all.map(({ value }) => value);
  const counts = all.find(fact => fact.counts !== undefined)?.counts;
  return d10 === undefined || d1! + d2! <= 0
    ? undefined
    : {
        value: (d9! + d10) / (d1! + d2!),
        year: Math.min(...all.map(({ year }) => year)),
        quality: WORST.find(quality => all.some(fact => fact.quality === quality))!,
        ...(counts && { counts }),
      };
}
const fifths: Words = value => ({
  before: 'The richest fifth of its people earns ',
  number: formatValue(value, 'ratio'),
  after: ' what the poorest fifth earns.',
});

/** To set one's own rate is usual in the world, but not where most neighbours share the euro. Members as Eurostat lists them. */
export const IN_THE_EU: readonly Iso3[] =
  'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE'.split(
    ' ',
  );

/** Who sets the interest rate. There is no more or less of it, so it is 1 where it is so and 0 elsewhere. */
const rate = (
  id: string,
  regime: string,
  said: string,
  why?: Why,
  isUnusual: (iso3: Iso3) => boolean = () => true,
): Thing => {
  const key: FactKey = `monetary_regime:${regime}`;
  const found = said.split('*');
  return {
    id,
    theme: 'interest rate',
    isRead: true,
    isKnownFor: true,
    keys: [key],
    read: ({ iso3, facts }) => {
      const own = isUnusual(iso3) ? facts[key] : undefined;
      const any = Object.entries(facts).find(([one]) => one.startsWith('monetary_regime:'))?.[1];
      return own ?? (any && { ...any, value: 0 });
    },
    more: {
      say: () => ({ before: found[0]!, number: found[1]!, after: found[2]! }),
      ...(why && { why }),
    },
  };
};

export const THINGS: readonly Thing[] = [
  rate('rate_euro', 'union|none|EMU', '*The euro countries together* set its interest rate.', {
    text: 'It falls less when only this country is in trouble.',
    then: 'higher',
    of: 'policyRate',
  }),
  rate('rate_dollar', 'peg|USD|none', 'Its money is *tied to the US dollar*.'),
  rate('rate_euro_tied', 'peg|EUR|none', 'Its money is *tied to the euro*.'),
  rate(
    'rate_waemu',
    'union|EUR|WAEMU',
    'It shares its money, tied to the euro, with *its neighbours*.',
  ),
  rate(
    'rate_cemac',
    'union|EUR|CEMAC',
    'It shares its money, tied to the euro, with *its neighbours*.',
  ),
  rate('rate_us', 'dollarised|USD|none', 'It uses the *US dollar* as its money.'),
  rate(
    'rate_own',
    'target|none|none',
    'It is in the European Union but *sets its own interest rate*.',
    {
      text: 'It can lower it when people buy less.',
      then: 'lower',
      of: 'policyRate',
      needs: 'policy_rate',
    },
    iso3 => IN_THE_EU.includes(iso3),
  ),
  trade('net_fuel_exports_gdp', 'fuel', 'oil, gas and coal'),
  trade('net_food_exports_gdp', 'food', 'food'),
  {
    ...oneFact('exports'),
    theme: 'exports',
    isRead: true,
    isKnownFor: true,
    more: {
      say: ofGdp('It sells much abroad, worth '),
    },
    less: {
      say: ofGdp('It sells little abroad, worth '),
    },
  },
  {
    ...oneFact('remittances_in_share_gdp'),
    theme: 'people abroad',
    isRead: false,
    isKnownFor: true,
    more: { say: ofGdp('Its people abroad send home money worth ') },
  },
  {
    ...oneFact('remittances_out_share_gdp'),
    theme: 'people from abroad',
    isRead: false,
    isKnownFor: true,
    more: { say: ofGdp('People from other countries who work here send home ') },
  },
  {
    ...oneFact('tourism_receipts_share_gdp'),
    theme: 'visitors',
    isRead: false,
    isKnownFor: true,
    more: { say: ofGdp('Visitors from abroad spend ', ' here.') },
  },
  {
    ...oneFact('public_debt'),
    theme: 'public debt',
    isRead: true,
    isKnownFor: true,
    more: { say: ofGdp('Its state owes ') },
    less: { say: ofGdp('Its state owes only ') },
  },
  {
    ...oneFact('public_debt_held_by:abroad'),
    theme: 'lenders',
    isRead: true,
    isKnownFor: false,
    fits: value => notAll(value) && value >= 0.005,
    more: { say: percent('', ' of what its state owes is owed to lenders abroad.') },
    less: { say: percent('Only ', ' of what its state owes is owed to lenders abroad.') },
  },
  {
    // Debt that was made for a year or less. Long debt that ends within the year comes on top.
    ...oneFact('short_debt_abroad_share_gdp'),
    theme: 'debt abroad',
    isRead: false,
    isKnownFor: false,
    more: { say: ofGdp('Within a year it must pay back debts abroad worth at least ') },
  },
  {
    ...oneFact('swf_assets_share_gdp'),
    theme: 'state fund',
    isRead: false,
    isKnownFor: true,
    fits: value => value >= A_FUND,
    more: { say: ofGdp('Its state has savings in a fund, worth ') },
    there: value => (value > 0 ? `${sizeInGdp(value)} of GDP` : 'no such fund'),
  },
  {
    ...oneFact('government_balance'),
    theme: 'budget',
    isRead: true,
    isKnownFor: true,
    fits: onItsSide,
    more: { say: ofGdp('Its state takes in more than it spends, by ') },
    less: { say: ofGdp('Its state spends more than it takes in, by ') },
    there: value =>
      `${value < 0 ? 'spends' : 'takes in'} ${percentOf(value)} of GDP more than it ${value < 0 ? 'takes in' : 'spends'}`,
  },
  {
    ...oneFact('tax_revenue'),
    theme: 'state',
    isRead: true,
    isKnownFor: false,
    more: {
      say: ofGdp('Its taxes are worth '),
      why: { text: 'So the state loses more when jobs go.', then: 'higher', of: 'publicDebt' },
    },
    less: { say: ofGdp('Its taxes are worth only ') },
  },
  {
    ...oneFact('public_sector_share'),
    theme: 'state',
    isRead: false,
    isKnownFor: true,
    fits: notAll,
    more: { say: percent('', ' of those at work are employed by the state.') },
    less: { say: percent('Only ', ' of those at work are employed by the state.') },
  },
  {
    ...oneFact('informal_share'),
    theme: 'informal work',
    isRead: true,
    isKnownFor: true,
    fits: notAll,
    more: {
      say: percent('', ' of those at work have no contract or cover: informal work.'),
      why: { text: 'More of those who lose a job turn to it.', then: 'higher', of: 'employed' },
    },
    less: {
      say: percent('Only ', ' of those at work have informal work.'),
      why: { text: 'So few who lose a job can turn to it.', then: 'lower', of: 'employed' },
    },
  },
  {
    ...oneFact('self_employed_share'),
    theme: 'informal work',
    isRead: false,
    isKnownFor: false,
    fits: notAll,
    more: { say: percent('', ' of those at work work for themselves.') },
  },
  {
    ...oneFact('benefit_coverage'),
    theme: 'benefits',
    isRead: true,
    isKnownFor: true,
    fits: notAll,
    more: {
      say: percent('', ' of those out of work get unemployment benefits.'),
    },
  },
  {
    id: 'old',
    theme: 'age',
    isRead: false,
    isKnownFor: true,
    keys: ['population_by_age:65_plus'],
    read: ({ facts }) => facts['population_by_age:65_plus'],
    more: { say: percent('', ' of its people are 65 or older.') },
    less: { say: percent('Only ', ' of its people are 65 or older.') },
  },
  {
    id: 'young',
    theme: 'age',
    isRead: false,
    isKnownFor: true,
    keys: ['population_by_age:0_14'],
    read: ({ facts }) => facts['population_by_age:0_14'],
    more: { say: percent('', ' of its people are younger than 15.') },
    less: { say: percent('Only ', ' of its people are younger than 15.') },
  },
  {
    id: 'fifths',
    theme: 'incomes',
    isRead: true,
    isKnownFor: false,
    keys: FIFTHS,
    read: betweenFifths,
    more: { say: fifths },
    less: {
      say: value => ({
        ...fifths(value),
        before: 'The richest fifth of its people earns only ',
      }),
    },
  },
  {
    ...oneFact('temporary_share'),
    theme: 'contracts',
    isRead: false,
    isKnownFor: false,
    more: { say: percent('', ' of its employees have a job with an end date.') },
    less: { say: percent('Only ', ' of its employees have a job with an end date.') },
  },
  {
    ...oneFact('severance_months:y10'),
    theme: 'layoffs',
    isRead: false,
    isKnownFor: false,
    more: {
      say: value => ({
        before: 'After ten years in a job, whoever is laid off gets ',
        number: inMonths(value),
        after: ' of pay by law.',
      }),
    },
    there: value => (value > 0 ? `${inMonths(value)} of pay` : 'nothing by law'),
  },
  {
    ...oneFact('unemployment_rate'),
    theme: 'out of work',
    isRead: true,
    isKnownFor: false,
    more: { say: percent('', ' of its workforce are out of work.') },
    less: { say: percent('Only ', ' of its workforce are out of work.') },
  },
  {
    ...oneFact('profit_received_abroad'),
    theme: 'owning abroad',
    isRead: true,
    isKnownFor: false,
    more: { say: ofGdp('Its owners get profits from companies abroad worth ') },
  },
  {
    ...oneFact('profit_owned_abroad'),
    theme: 'owned from abroad',
    isRead: true,
    isKnownFor: false,
    fits: notAll,
    more: { say: percent('', ' of the profits made here belong to owners abroad.') },
  },
  {
    ...oneFact('labour_share'),
    theme: 'pay',
    isRead: true,
    isKnownFor: false,
    more: {
      say: percent('', ' of what its economy earns goes to those who work.'),
      // Iceland's bank starts with a high rate, and cuts more the more is lost.
      why: { text: 'So more is lost when jobs go.', then: 'lower', of: 'gdp', except: ['ISL'] },
    },
  },
];
