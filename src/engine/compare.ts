/** Runs the model through real crises and sets what it says beside what happened. */
import {
  emptyScenario,
  factKey,
  GROUP_IDS,
  INDICATORS,
  nodeIndex,
  type ComparedFigure,
  type Country,
  type CrisisComparison,
  type Fact,
  type FactRecord,
  type Indicator,
  type IndicatorId,
  type Run,
  type Scenario,
} from '../contract';
import { checksOf } from './checks';
import type { Crisis } from './crises';
import type { LibraryFile, PackedEffect, PackedEpisode, PackedKind } from './files';
import { readEffects } from './model/effects';
import { simulate } from './model/run';
import type { Missing, Probe } from './model/simulation';
import { prepare } from './model/start';
import { TAXONOMY } from './taxonomy';

export { CRISES, type Crisis } from './crises';

/** What a country starts from in the first year. Everything else is of today. */
const PEOPLE = ['workforce', 'employment', 'unemployment_rate'] as const;
const MONEY = [
  'gdp',
  'household_consumption',
  'investment',
  'exports',
  'imports',
  'labour_share',
  'tax_revenue',
  'government_spending',
  'public_debt',
  'policy_rate',
  'gini',
  'bad_loans',
  'benefit_coverage',
  'benefit_replacement',
  'benefit_months',
  'assistance_replacement',
  'assistance_coverage',
] as const;
/** What a record of years long gone is, where the words for today's don't fit. */
const OF_THEN: Partial<Record<IndicatorId, string>> = {
  gdp: 'GDP a year, without price rises (constant dollars)',
  inflation: 'Rise of consumer prices over the year before',
};
const CLOSE_ENOUGH = 1e-5;
const MOST_TRIES = 20;

/** Real records of one country by indicator and year. */
export class History {
  private readonly iso3: string;
  private readonly library: LibraryFile;
  private readonly own: readonly PackedEpisode[];

  constructor(iso3: string, episodes: readonly PackedEpisode[], library: LibraryFile) {
    this.iso3 = iso3;
    this.library = library;
    this.own = episodes.filter(one => one.iso3 === iso3);
  }

  find(indicator: IndicatorId, year: number): PackedEpisode | undefined {
    return this.own.find(one => one.indicator === indicator && one.year === year);
  }

  get(indicator: IndicatorId, year: number): number {
    const found = this.find(indicator, year);
    if (found === undefined) {
      throw new Error(`No ${indicator} for ${this.iso3} in ${year}`);
    }
    return found.value;
  }

  records(indicators: readonly IndicatorId[], years: readonly number[]): FactRecord[] {
    return indicators.flatMap(id =>
      years.flatMap(year => {
        const found = this.find(id, year);
        const { what, unit } = indicatorOf(id);
        if (found === undefined) {
          return [];
        }
        const source = this.library.sources[found.source];
        const method = found.method === undefined ? undefined : this.library.methods[found.method];
        return {
          value: found.value,
          year,
          quality: found.quality,
          iso3: this.iso3,
          key: id,
          indicator: id,
          category: '',
          label: OF_THEN[id] ?? what,
          unit,
          ...(source && { source }),
          locator: found.locator,
          ...(method && { method }),
          checks: checksOf(found.checks, this.library),
          note: found.note,
        };
      }),
    );
  }
}

/** The country as it was in the first year, as far as there are records. */
export function countryIn(
  today: Country,
  year: number,
  history: History,
): { country: Country; ofToday: readonly IndicatorId[] } {
  const facts: Record<string, Fact> = { ...today.facts };
  const ofToday: IndicatorId[] = [];
  for (const id of [...PEOPLE, ...MONEY]) {
    const found = history.find(id, year);
    if (found === undefined) {
      ofToday.push(id);
    } else {
      facts[id] = { value: found.value, year, quality: found.quality };
      // A present-day schedule would silently override the historical record.
      if (id === 'benefit_months' || id === 'benefit_replacement') {
        delete facts.benefit_paid_months;
        for (const key of Object.keys(facts)) {
          if (key.startsWith('benefit_steps:')) {
            delete facts[key];
          }
        }
      }
    }
  }
  return { country: { ...today, facts }, ofToday };
}

/** Draws the losses that make the number of jobs follow the real one, year by year, and gives back the run. */
export function followJobs(
  country: Country,
  { iso3, from, to }: Pick<Crisis, 'iso3' | 'from' | 'to'>,
  history: History,
  effects: readonly PackedEffect[],
  outputKept: number,
  byKind?: LostByKind,
): Run {
  const net: number[] = [];
  const runWith = (all: readonly number[]): Run =>
    // It hit this country, or this one more than others, so what got cheaper here won customers.
    simulate(
      country,
      byKind
        ? drawnByKind(iso3, from + 1, all, outputKept, byKind)
        : sameForAll(iso3, from + 1, all, outputKept),
      effects,
      TAXONOMY,
      undefined,
      undefined,
      {
        alone: true,
        ...(byKind && { lostFrom: byKind.lostFrom }),
      },
    );
  const jobs0 = history.get('employment', from);
  for (let year = from + 1; year <= to; year++) {
    const wanted = history.get('employment', year) / jobs0;
    const tooMany = (loss: number): number => {
      const { months, metrics } = runWith([...net, loss]);
      return metrics.employed.values[months]! / metrics.employed.baseline - wanted;
    };
    // By kind it is how much of the real losses is drawn: the rest follows because customers stay away.
    net.push(byKind ? findZero(tooMany, -1, 3) : findZero(tooMany, -0.15, 0.3));
  }
  return runWith(net);
}

/** Which kinds of business lost or won jobs in a crisis. */
export interface LostByKind {
  /** By kind of business and month: the share of its jobs at the start that went so far. */
  readonly lostFrom: readonly Float64Array[];
  /** By group and year of the crisis: the share of its jobs at the start that went or came because of the kinds it works in. */
  readonly lost: readonly (readonly number[])[];
  readonly won: readonly (readonly number[])[];
}

/**
 * Reads from the records of a crisis which kinds of business lost jobs. How many jobs there were in all is from the labour survey, how they
 * were split from the accounts. Undefined where a year has no split. `country` has the kinds of the first year (withKindsOf).
 */
export function lostByKind(
  country: Country,
  { iso3, from, to }: Pick<Crisis, 'iso3' | 'from' | 'to'>,
  history: History,
  effects: readonly PackedEffect[],
  kinds: readonly PackedKind[],
): LostByKind | undefined {
  const ids = TAXONOMY.sectors.map(({ id }) => id);
  const share = new Map(
    kinds
      .filter(one => one.iso3 === iso3 && one.indicator === 'employment_by_sector')
      .map(one => [`${one.category} ${one.year}`, one.value]),
  );
  const years = Array.from({ length: to - from }, (_, k) => from + 1 + k);
  if ([from, ...years].some(year => ids.some(id => !share.has(`${id} ${year}`)))) {
    return undefined;
  }
  const jobs = (id: string, year: number): number =>
    share.get(`${id} ${year}`)! * history.get('employment', year);
  // The change in each year, as a share of the jobs at the start.
  const moved = ids.map(id =>
    years.map(year =>
      jobs(id, from) > 0 ? (jobs(id, year) - jobs(id, year - 1)) / jobs(id, from) : 0,
    ),
  );
  const { sectors } = prepare(country, readEffects(effects, country), TAXONOMY);
  const ofGroups = (part: (change: number) => number): number[][] =>
    GROUP_IDS.map((_, g) => {
      const there = ids.map((_id, s) => sectors.jobs[s * GROUP_IDS.length + g]!);
      const all = there.reduce((sum, one) => sum + one, 0);
      return years.map((_year, k) =>
        all > 0 ? there.reduce((sum, one, s) => sum + one * part(moved[s]![k]!), 0) / all : 0,
      );
    });
  return {
    lostFrom: moved.map(changes => {
      const gone = new Float64Array(12 * years.length + 1);
      for (let month = 1; month < gone.length; month++) {
        gone[month] = gone[month - 1]! + Math.max(0, -changes[Math.ceil(month / 12) - 1]!) / 12;
      }
      return gone;
    }),
    lost: ofGroups(change => Math.max(0, -change)),
    won: ofGroups(change => Math.max(0, change)),
  };
}

/** The country with the kinds of business of that year, as far as there are records: what each adds, who works in it, who has it build. */
export function withKindsOf(country: Country, year: number, kinds: readonly PackedKind[]): Country {
  const facts: Record<string, Fact> = { ...country.facts };
  for (const one of kinds) {
    if (one.iso3 === country.iso3 && one.year === year) {
      facts[factKey(one.indicator, one.category)] = {
        value: one.value,
        year,
        quality: one.quality,
      };
    }
  }
  return { ...country, facts };
}

type AnnualPath = Readonly<Record<number, number>>;

export interface CrisisMeasures {
  /** Test one rule under the observed demand path without changing ordinary comparisons. */
  readonly newRules?: Probe['newRules'];
  /** Change relative to the original rate, e.g. 0.1 for a rate that rose from 20% to 22%. */
  readonly taxesHigher?: Partial<Record<'consumption' | 'customs' | 'pay' | 'profits', AnnualPath>>;
  /** Part of desired spending that can get finance, between 0 and 1. A series for new
   * homes replaces the observed building path, which already includes credit conditions. */
  readonly financed?: Partial<Record<'companies' | 'homes', AnnualPath>>;
}

/** Repeat each year's observations over its twelve months. A missing year is not a zero. */
function annual(
  { from, to }: Pick<Crisis, 'from' | 'to'>,
  name: string,
  path: AnnualPath,
  start: number,
): Float64Array {
  const values = new Float64Array(12 * (to - from) + 1);
  values[0] = start;
  for (let year = from + 1; year <= to; year++) {
    const value = path[year]!;
    if (!Number.isFinite(value) || value < -1) {
      throw new Error('Missing or invalid ' + name + ' for ' + String(year));
    }
    const month = 1 + 12 * (year - from - 1);
    values.fill(value, month, month + 12);
  }
  return values;
}

/** What others bought more or less of in a crisis, by month: every month of a year has the number of that year. */
export function missingIn(
  { from, to }: Pick<Crisis, 'from' | 'to'>,
  history: History,
  credit?: CrisisMeasures['financed'],
): Missing {
  const path = (id: IndicatorId): Float64Array =>
    Float64Array.from({ length: 12 * (to - from) + 1 }, (_, month) =>
      month === 0 ? 0 : history.get(id, from + Math.ceil(month / 12)),
    );
  return {
    exports: path('crisis_exports'),
    state: path('crisis_state_buys'),
    ...(!credit?.homes && { homes: path('crisis_homes_built') }),
    ...(credit && {
      financed: {
        ...(credit.companies && {
          companies: annual({ from, to }, 'company financing', credit.companies, 1),
        }),
        ...(credit.homes && { homes: annual({ from, to }, 'home financing', credit.homes, 1) }),
      },
    }),
  };
}

/**
 * The second form of a past crisis: no lost jobs are given, only the demand that went missing by the accounts of that time. Jobs, pay,
 * profits and GDP are all the model's own. For tests: the app shows the first form (followJobs).
 *
 * The country runs alone, as in the first form. What others no longer bought from it is in the exports that are given, so their slump
 * would count twice in a world that has it too. What this leaves out: the bank of a union sees only the part of one member (centralBank.ts),
 * though in 2009 all of the euro's members sold less at once and their bank cut its rate for all. A country with money of its own meets
 * banks abroad that stand still, so its money falls further than it would where all of them cut.
 */
export function followDemand(
  country: Country,
  crisis: Pick<Crisis, 'iso3' | 'from' | 'to'>,
  history: History,
  effects: readonly PackedEffect[],
  measures?: CrisisMeasures,
): Run {
  const given = measures?.taxesHigher;
  const higher = (kind: keyof NonNullable<CrisisMeasures['taxesHigher']>, path: AnnualPath) => {
    const byMonth = annual(crisis, kind + ' tax', path, 0);
    return (month: number) => byMonth[month]!;
  };
  const taxes: Probe['taxesHigher'] = {
    ...(given?.consumption && { consumption: higher('consumption', given.consumption) }),
    ...(given?.customs && { customs: higher('customs', given.customs) }),
    ...(given?.pay && { pay: higher('pay', given.pay) }),
    ...(given?.profits && { profits: higher('profits', given.profits) }),
  };
  return simulate(
    country,
    emptyScenario(crisis.iso3, crisis.from + 1, crisis.to),
    effects,
    TAXONOMY,
    undefined,
    undefined,
    {
      alone: true,
      missing: missingIn(crisis, history, measures?.financed),
      ...(measures?.newRules && { newRules: measures.newRules }),
      ...(given && { taxesHigher: taxes }),
    },
  );
}

/** Where a falling function crosses zero: straight lines between two ends, halving the weight of an end that stays. */
function findZero(of: (x: number) => number, low: number, high: number): number {
  let [a, b, atA, atB] = [low, high, of(low), of(high)];
  let x = (a + b) / 2;
  for (let k = 0; k < MOST_TRIES; k++) {
    x = atA === atB ? (a + b) / 2 : (a * atB - b * atA) / (atB - atA);
    const here = of(x);
    if (Math.abs(here) < CLOSE_ENOUGH) {
      break;
    }
    if (here > 0) {
      [a, atA, atB] = [x, here, atB / 2];
    } else {
      [b, atB, atA] = [x, here, atA / 2];
    }
  }
  return x;
}

/** The same losses in every group. Below zero they are new jobs. */
function sameForAll(
  iso3: string,
  from: number,
  net: readonly number[],
  outputKept: number,
): Scenario {
  const quiet = emptyScenario(iso3, from, from + net.length - 1);
  const shock = {
    lost: net.map(share => Math.max(0, share)),
    created: net.map(share => Math.max(0, -share)),
    pay: net.map(() => 1),
  };
  return {
    ...quiet,
    outputKept,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  };
}

/** The real losses of each group, all times the same number of that year: `parts`. What a group won is drawn as it was. */
function drawnByKind(
  iso3: string,
  from: number,
  parts: readonly number[],
  outputKept: number,
  { lost, won }: LostByKind,
): Scenario {
  const quiet = emptyScenario(iso3, from, from + parts.length - 1);
  return {
    ...quiet,
    outputKept,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(
        GROUP_IDS.map((id, g) => [
          id,
          {
            lost: parts.map((part, k) => Math.max(0, part * lost[g]![k]!)),
            created: parts.map((part, k) => won[g]![k]! + Math.max(0, -part * lost[g]![k]!)),
            pay: parts.map(() => 1),
          },
        ]),
      ),
    },
  };
}

/** Share of those out of work who have been so for a year or longer. Those from before the crisis keep their share. */
export function longShare(
  { people, longOut, metrics, total }: Run,
  month: number,
  atStart: number,
): number {
  const outOfWork = people[nodeIndex('benefits')]![month]! + people[nodeIndex('noIncome')]![month]!;
  const before = Math.min(outOfWork, metrics.unemploymentRate.baseline * total);
  return outOfWork === 0 ? 0 : (longOut[month]! + before * atStart) / outOfWork;
}

export function compareCrisis(
  today: Country,
  crisis: Crisis,
  episodes: readonly PackedEpisode[],
  effects: readonly PackedEffect[],
  library: LibraryFile,
): CrisisComparison {
  const { iso3, from, to } = crisis;
  const history = new History(iso3, episodes, library);
  const { country, ofToday } = countryIn(today, from, history);
  const [lost, kept] = [0, 1].map(part => followJobs(country, crisis, history, effects, part));
  const both = (of: (run: Run, month: number) => number) => ({
    model: of(lost!, lost!.months),
    modelOutputKept: of(kept!, kept!.months),
  });
  const valueIn = (id: IndicatorId, year: number): number | undefined =>
    history.find(id, year)?.value;
  const gdp0 = history.get('gdp', from);
  const inOldGdp = (id: IndicatorId, year: number): number | undefined => {
    const share = valueIn(id, year);
    return share === undefined ? undefined : (share * history.get('gdp', year)) / gdp0;
  };
  const change = (
    of: (id: IndicatorId, year: number) => number | undefined,
    id: IndicatorId,
  ): { real?: number } => {
    const [before, after] = [of(id, from), of(id, to)];
    return before === undefined || after === undefined ? {} : { real: after - before };
  };
  const level = (id: IndicatorId): { real?: number } => {
    const real = valueIn(id, to);
    return real === undefined ? {} : { real };
  };
  const moved = (id: keyof Run['metrics'], perGdp: boolean) =>
    both(({ metrics }, month) => {
      const { values, baseline } = metrics[id];
      return (values[month]! - baseline) / (perGdp ? metrics.gdp.baseline : 1);
    });
  const behind = (...ids: IndicatorId[]): FactRecord[] => history.records(ids, [from, to]);
  const longBefore = valueIn('long_term_unemployed_share', from);
  const oldGdp = 'GDP in the first year';
  const figures: Omit<ComparedFigure, 'fitted'>[] = [
    {
      id: 'unemployment',
      name: 'Out of work and looking',
      kind: 'level',
      of: 'the workforce',
      ...level('unemployment_rate'),
      ...both(({ metrics }, month) => metrics.unemploymentRate.values[month]!),
      records: behind('unemployment_rate'),
    },
    ...(longBefore === undefined
      ? []
      : [
          {
            id: 'longUnemployment',
            name: 'Out of work for a year or longer',
            kind: 'level',
            of: 'those out of work',
            ...level('long_term_unemployed_share'),
            ...both((run, month) => longShare(run, month, longBefore)),
            records: behind('long_term_unemployed_share'),
          } as const,
        ]),
    {
      id: 'gdp',
      name: 'GDP',
      kind: 'change',
      of: oldGdp,
      real: history.get('gdp', to) / gdp0 - 1,
      ...moved('gdp', true),
      records: behind('gdp'),
    },
    {
      id: 'consumption',
      name: 'Spending of households',
      kind: 'change',
      of: oldGdp,
      ...change(inOldGdp, 'household_consumption'),
      ...moved('consumption', true),
      records: behind('household_consumption', 'gdp'),
    },
    {
      id: 'investment',
      name: 'Investment',
      kind: 'change',
      of: oldGdp,
      ...change(inOldGdp, 'investment'),
      ...moved('investment', true),
      records: behind('investment', 'gdp'),
    },
    {
      id: 'tax',
      name: 'Taxes and social contributions',
      kind: 'change',
      of: oldGdp,
      ...change(inOldGdp, 'tax_revenue'),
      ...moved('taxRevenue', true),
      records: behind('tax_revenue', 'gdp'),
    },
    {
      id: 'publicDebt',
      name: 'Public debt',
      kind: 'change',
      of: oldGdp,
      ...change(inOldGdp, 'public_debt'),
      ...moved('debtOwed', true),
      records: behind('public_debt', 'gdp'),
    },
    {
      id: 'gini',
      name: 'Inequality (Gini)',
      kind: 'change',
      of: 'the scale from 0 (all equal) to 100',
      ...change(valueIn, 'gini'),
      ...moved('gini', false),
      records: behind('gini'),
    },
    {
      id: 'badLoans',
      name: 'Loans not paid back',
      kind: 'change',
      of: 'all loans',
      ...change(valueIn, 'bad_loans'),
      ...moved('badLoans', false),
      records: behind('bad_loans'),
    },
  ];
  return {
    iso3,
    name: today.name,
    from,
    to,
    jobs: history.get('employment', to) / history.get('employment', from) - 1,
    jobRecords: behind('employment'),
    figures: figures.map(one => ({ ...one, fitted: crisis.fitted.includes(one.id) })),
    ofToday: ofToday.map(id => indicatorOf(id).what),
  };
}

function indicatorOf(id: IndicatorId): Indicator {
  return (INDICATORS as readonly Indicator[]).find(one => one.id === id)!;
}
