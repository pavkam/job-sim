/** Turns the facts of a country into four views of a hundred people. */
import {
  factKey,
  GROUP_IDS,
  shareOut,
  WORLD,
  type Country,
  type Fact,
  type FactKey,
  type GroupId,
  type IndicatorId,
} from '../contract';
import type { PeopleRow } from '../charts/HundredPeople';
import { groupShortName } from '../design/tokens';
import { countsSpending } from './facts';
import { formatPercent } from './format';

export const QUESTIONS = [
  {
    id: 'work',
    name: 'What they do',
    title: 'What working people do',
    what: 'Out of 100 people who work, how many do each kind of work.',
  },
  {
    id: 'pay',
    name: 'What they earn',
    title: 'Who earns how much',
    what: 'All income of a year as 100 coins, shared out over five equal parts of the people.',
  },
  {
    id: 'tax',
    name: 'Who pays the tax',
    title: 'Who pays the tax',
    what: 'All tax of a year as 100 coins, and who pays how many of them.',
  },
  {
    id: 'wealth',
    name: 'Who owns the wealth',
    title: 'Who owns the wealth',
    what: 'Everything people own, less their debts, as 100 coins, and who has how many of them.',
  },
] as const;

export type QuestionId = (typeof QUESTIONS)[number]['id'];

/** Two more columns in "What they do": what each kind of work makes and spends, of every $100. Our estimate. */
export interface MoneyColumns {
  /** Each head on two lines: people, made and, where the estimates agree, spent. */
  readonly heads: readonly (readonly [string, string])[];
  /** Records behind the two money columns, for their one (i). */
  readonly keys: readonly FactKey[];
}

export interface Answer {
  readonly title: string;
  readonly caption: string;
  readonly rows: readonly PeopleRow[];
  readonly columns?: MoneyColumns;
  readonly coins?: readonly number[];
  /** Facts behind it, for the (i). */
  readonly keys: readonly FactKey[];
}

export interface GroupCount {
  readonly id: GroupId;
  readonly count: number;
}

/** A hundred workers by group. Undefined when a group has no figure. */
export function hundredByGroup(country: Country): GroupCount[] | undefined {
  const shares = GROUP_IDS.flatMap(
    id => country.facts[factKey('employment_by_group', id)]?.value ?? [],
  );
  if (shares.length < GROUP_IDS.length) {
    return undefined;
  }
  const counts = shareOut(shares, 100);
  return GROUP_IDS.map((id, k) => ({ id, count: counts[k]! }));
}

const MONEY = {
  pay: {
    indicator: 'income_share_by_band',
    coin: 'of every $100 earned',
    order: 'from the lowest income to the highest',
    top: 'gets',
  },
  tax: {
    indicator: 'tax_share_by_band',
    coin: 'of every $100 of tax',
    order: 'from the lowest income to the highest',
    top: 'pays',
  },
  wealth: {
    indicator: 'wealth_share_by_band',
    coin: 'of every $100 owned',
    order: 'from the least wealth to the most',
    top: 'owns',
  },
} as const;

/** Where the survey counted what people spend. */
const SPENT = {
  indicator: MONEY.pay.indicator,
  coin: 'of every $100 spent',
  order: 'from those who spend least to those who spend most. What people earn is less equal',
  top: 'spends',
} as const;

const FIFTHS = ['Lowest 20', 'Second 20', 'Middle 20', 'Fourth 20', 'Highest 20'] as const;

/** Of every $100: whole dollars, and "under $1" for less than half a dollar. */
export function dollarsOf(share: number): string {
  return share < 0.005 ? 'under $1' : '$' + String(Math.round(share * 100));
}

/** Who the workers of a group are, for a sentence such as "27 of 100 workers are professionals". */
const WHO: Readonly<Record<GroupId, string>> = {
  farming: 'work in farming and fishing',
  factory: 'work in factories and production',
  trades: 'work in building and transport',
  services: 'work in shops, food and hotels',
  care: 'work in care, health and teaching',
  office: 'do office and clerical work',
  knowledge: 'are professionals',
  executive: 'are managers or lawmakers',
};

/** A group that spends more than twice what it makes, by over $10 of every $100: one of our two estimates is wrong there. */
export const contradicts = (made: number, spent: number) => spent > 2 * made && spent - made > 0.1;

/**
 * What each kind of work makes of GDP and spends of all household spending, where both are known for every group. Where
 * the two estimates contradict each other, spending stays away.
 */
export function moneyByGroup(country: Country, groups: readonly GroupCount[]) {
  const read = (indicator: IndicatorId) =>
    groups.flatMap(({ id }) => country.facts[factKey(indicator, id)]?.value ?? []);
  const made = read('gdp_share_by_group');
  const spent = read('consumption_share_by_group');
  if (made.length < groups.length || spent.length < groups.length) {
    return undefined;
  }
  const spending = !made.some((one, k) => contradicts(one, spent[k]!));
  // The group whose share of GDP is furthest from its share of the people.
  let far = 0;
  groups.forEach(({ count }, k) => {
    const gap = Math.abs(made[k]! - count / 100);
    if (gap > Math.abs(made[far]! - groups[far]!.count / 100)) {
      far = k;
    }
  });
  const { id, count } = groups[far]!;
  const said = `${count} of 100 workers ${WHO[id]} and make about ${dollarsOf(made[far]!)} of every $100 of GDP.`;
  return {
    made: made.map(dollarsOf),
    spent: spending ? spent.map(dollarsOf) : undefined,
    caption: spending
      ? said
      : `${said} How much each kind of work spends can’t be estimated here yet.`,
    columns: {
      heads: [
        ['of 100', 'people'],
        ['of $100', 'of GDP'],
        ...(spending ? [['of $100', 'spent'] as const] : []),
      ],
      keys: GROUP_IDS.flatMap(group => [
        factKey('gdp_share_by_group', group),
        ...(spending ? [factKey('consumption_share_by_group', group)] : []),
      ]),
    } satisfies MoneyColumns,
  };
}

/** An estimate is marked where the number stands. */
function marked(country: Country, keys: readonly FactKey[], text: string): string {
  return keys.some(key => country.facts[key]?.quality === 'estimated') ? `≈ ${text}` : text;
}

/** What the figures say, or undefined when this country has no numbers for the question. */
export function answer(
  country: Country,
  /** Undefined where the kinds of work aren't known: the money questions can still be answered. */
  groups: readonly GroupCount[] | undefined,
  question: QuestionId,
): Answer | undefined {
  const whose = country.iso3 === WORLD ? 'the world’s' : 'its';
  if (question === 'work') {
    if (!groups) {
      return undefined;
    }
    const people = groups.map(({ id, count }) =>
      // The group exists, so fewer than half a person is "under 1", never "0".
      marked(
        country,
        [factKey('employment_by_group', id)],
        count === 0 ? 'under 1' : String(count),
      ),
    );
    const money = moneyByGroup(country, groups);
    return {
      title: `If ${whose} working people were 100`,
      caption: money?.caption ?? '',
      rows: groups.map(({ id }, k) => ({
        id,
        name: groupShortName[id],
        value: money
          ? [
              { column: 'people', text: people[k]! },
              { column: 'made', text: money.made[k]! },
              ...(money.spent ? [{ column: 'spent', text: money.spent[k]! }] : []),
            ]
          : people[k]!,
      })),
      ...(money && { columns: money.columns }),
      keys: groups.map(({ id }) => factKey('employment_by_group', id)),
    };
  }
  const { indicator, coin, order, top } =
    question === 'pay' && countsSpending(country) ? SPENT : MONEY[question];
  const tenths = Array.from({ length: 10 }, (_, k) => `d${k + 1}`);
  const shares = tenths.flatMap(band => country.facts[factKey(indicator, band)]?.value ?? []);
  if (shares.length < tenths.length) {
    return undefined;
  }
  const fifths = FIFTHS.map((_, k) => shares[2 * k]! + shares[2 * k + 1]!);
  const coins = shareOut(
    fifths.map(share => Math.max(0, share)),
    100,
  );
  const top1 = country.facts[factKey(indicator, 'top1')]?.value;
  // A top 1% above its own tenth contradicts itself, so it isn't said.
  const known = top1 !== undefined && top1 <= shares[9]!;
  return {
    title: `If ${whose} people were 100`,
    caption: [
      `Each coin is $1 ${coin}, ${order}.`,
      fifths[0]! < 0 ? 'The lowest 20 owe more than they own.' : '',
      known ? `The highest 1 alone ${top} $${formatPercent(top1, 0).replace('%', '')}.` : '',
    ]
      .filter(Boolean)
      .join(' '),
    rows: FIFTHS.map((name, k) => ({
      id: `fifth-${k}`,
      name,
      value: marked(
        country,
        tenths.slice(2 * k, 2 * k + 2).map(band => factKey(indicator, band)),
        `$${coins[k]}`,
      ),
    })),
    coins,
    keys: [...tenths, ...(known ? ['top1'] : [])].map(band => factKey(indicator, band)),
  };
}

const GAP_BANDS = ['d1', 'd2', 'd9', 'd10'].map(band => factKey('income_share_by_band', band));

/** The Gini index belongs to the same question, but only the (i) shows it. */
export const GAP_KEYS: readonly FactKey[] = [...GAP_BANDS, 'gini'];

/** What the lowest and the highest 20 have of everything, as parts of 1. */
export function sharesOf(country: Country) {
  const [d1, d2, d9, d10] = GAP_BANDS.map(key => country.facts[key]?.value);
  return d1 === undefined || d2 === undefined || d9 === undefined || d10 === undefined
    ? undefined
    : { lowest: d1 + d2, highest: d9 + d10 };
}

/** How many times as much the highest 20 get as the lowest 20. */
export function gapOf(country: Country): Fact | undefined {
  const facts = GAP_BANDS.flatMap(key => country.facts[key] ?? []);
  const shares = sharesOf(country);
  if (!shares || shares.lowest <= 0) {
    return undefined;
  }
  const weakest = (['estimated', 'modelled', 'measured'] as const).find(quality =>
    facts.some(fact => fact.quality === quality),
  )!;
  return {
    value: shares.highest / shares.lowest,
    year: Math.min(...facts.map(({ year }) => year)),
    quality: weakest,
  };
}
