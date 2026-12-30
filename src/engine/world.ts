import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRICS,
  NODE_IDS,
  WORLD,
  WORLD_METRIC_IDS,
  yearCount,
  type Country,
  type Flow,
  type GroupId,
  type GroupSeries,
  type MetricId,
  type Run,
  type Scenario,
  type Series,
  type WorldMetricId,
  type Progress,
  type WorldRun,
} from '../contract';
import { beyondLimits, beyondReal } from './model/beyond';
import { debtOfAll } from './model/debt';
import { beyondSpans } from './model/spans';
import type { BankAbroad } from './model/money';
import type { Abroad, Simulation } from './model/simulation';
import { linkBanks } from './banks';
import { linkOwners } from './owners';
import type { Pace } from './pace';
import { linkMoneys } from './moneys';
import { NOTHING_MOVED, sumOfWorth, type WorthNow } from './model/worth';
import { linkPrices, linkTrade } from './trade';

/** What one country goes through in a world run. */
export function scenarioIn(scenario: Scenario, iso3: string): Scenario {
  return scenario.where === WORLD || scenario.where === iso3
    ? { ...scenario, where: iso3 }
    : { ...emptyScenario(iso3, scenario.from, scenario.to), benefits: scenario.benefits };
}

/** Hears which part of the work is done, 0 to 1. */
export type Report = (progress: Progress) => void;
/** Hears the months that are done, long before the last one is. */
export type OnPart = (world: WorldRun) => void;
/**
 * After how many months the world is handed on. Adding up costs by the month, so there are few, each about three times the
 * last: by the time one has played, the next is there.
 */
export const PARTS: readonly number[] = [12, 36, 108];

/** About how much of the work is done when all months are calculated. The rest is adding up. */
const MONTHS_PART = 0.8;

export interface LinkedWorld {
  readonly world: WorldRun;
  /** What each country could no longer sell abroad and what its owners got from there, by month. With it, a country runs alone as it did here. */
  readonly abroad: ReadonlyMap<string, Abroad>;
}

/**
 * Runs all countries together, month by month, and adds them up. What a country buys less in one month is missing in the
 * sales of the others in the next, and profits that leave for owners abroad arrive there in the next, so the order of the
 * countries doesn't matter.
 */
export function runWorld(
  scenario: Scenario,
  countries: readonly Country[],
  begin: (country: Country, scenario: Scenario, abroad: Abroad) => Simulation,
  report: Report = () => undefined,
): LinkedWorld {
  const work = beginWorld(scenario, countries, begin, report);
  for (let month = 1; month <= work.months; month++) {
    work.step(month);
  }
  return work.finish();
}

/** The same, letting the worker hear its messages now and then, so that a cancel stops it there. */
export async function runWorldPaced(
  scenario: Scenario,
  countries: readonly Country[],
  begin: (country: Country, scenario: Scenario, abroad: Abroad) => Simulation,
  report: Report,
  pace: Pace,
  onPart: OnPart = () => undefined,
): Promise<LinkedWorld> {
  const work = beginWorld(scenario, countries, begin, report);
  for (let month = 1; month <= work.months; month++) {
    work.step(month);
    await pace(countries.length);
    if (PARTS.includes(month) && month < work.months) {
      onPart(work.part(month));
    }
  }
  return work.finish();
}

/** A world that goes one month at a time. */
export interface WorldWork {
  readonly months: number;
  /** Months in order, from 1. */
  step(month: number): void;
  /** The world of the first months, when they are done: a shorter run with the same numbers as the whole one has there. */
  part(months: number): WorldRun;
  /** After the last month: each country's run, added up. */
  finish(): LinkedWorld;
}

export function beginWorld(
  scenario: Scenario,
  countries: readonly Country[],
  begin: (country: Country, scenario: Scenario, abroad: Abroad) => Simulation,
  report: Report = () => undefined,
): WorldWork {
  const all = yearCount(scenario) * 12;
  const allPeople = countries.reduce((sum, country) => sum + weightOf(country, 'workforce'), 0);
  const allGdp = countries.reduce((sum, country) => sum + weightOf(country, 'gdp'), 0);

  const moneys = {
    dollar: new Float64Array(all + 1).fill(1),
    euro: new Float64Array(all + 1).fill(1),
  };
  const abroad: {
    exportsLost: Float64Array;
    exportsInSlump: Float64Array;
    profitsReceived: Float64Array;
    moved: { exports: Float64Array; replaced: Float64Array };
    worth: WorthNow[];
    moneys: typeof moneys;
    bank?: BankAbroad;
  }[] = countries.map(() => ({
    moneys,
    exportsLost: new Float64Array(all + 1),
    exportsInSlump: new Float64Array(all + 1),
    profitsReceived: new Float64Array(all + 1),
    moved: { exports: new Float64Array(all + 1), replaced: new Float64Array(all + 1) },
    worth: Array.from({ length: all + 1 }, () => NOTHING_MOVED),
  }));
  const running = countries.map((country, c) =>
    begin(country, scenarioIn(scenario, country.iso3), abroad[c]!),
  );
  const traders = countries.map((country, c) => ({
    country,
    exports: running[c]!.exports,
    imports: running[c]!.imports,
  }));
  const passOn = linkTrade(traders);
  const byPrices = linkPrices(traders);
  const passProfits = linkOwners(countries);
  const currencies = running.map(({ currency }) => currency);
  /** A country whose own money it is, so that its worth can be read there. */
  const homeOf = (money: string): number =>
    currencies.findIndex(({ code, follows }) => code === money && follows === undefined);
  const homes = { dollar: homeOf('USD'), euro: homeOf('EUR') };
  const passWorth = linkMoneys(
    currencies,
    traders.map(({ exports, imports }) => exports + imports),
  );
  const banks = linkBanks(currencies, all);
  banks.heard.forEach((bank, c) => {
    if (bank !== undefined) {
      abroad[c]!.bank = bank;
    }
  });
  const step = (month: number): void => {
    running.forEach(one => one.step(month));
    if (month % 6 === 0) {
      report({
        part: (MONTHS_PART * month) / (all + 1),
        doing: 'months',
        done: month,
        of: all,
      });
    }
    if (month < all) {
      const lost = passOn(running.map(one => one.importsLost()));
      lost.forEach((share, c) => (abroad[c]!.exportsLost[month + 1] = share));
      const inSlump = passOn(running.map(one => one.importsInSlump()));
      inSlump.forEach((share, c) => (abroad[c]!.exportsInSlump[month + 1] = share));
      const moves = byPrices(running.map(one => one.away()));
      running.forEach((_, c) => {
        abroad[c]!.moved.exports[month + 1] = moves.exports[c]!;
        abroad[c]!.moved.replaced[month + 1] = moves.replaced[c]!;
      });
      const received = passProfits(running.map(one => one.profitsSent()));
      received.forEach((value, c) => (abroad[c]!.profitsReceived[month + 1] = value));
      passWorth(running.map(one => one.worthTold())).forEach(
        (worth, c) => (abroad[c]!.worth[month + 1] = worth),
      );
      for (const money of ['dollar', 'euro'] as const) {
        const worth = abroad[homes[money]]?.worth[month + 1];
        if (worth !== undefined) {
          moneys[money][month + 1] = Math.exp(sumOfWorth(worth));
        }
      }
      banks.pass(
        running.map(one => one.moneyTold()),
        month + 1,
      );
    }
  };

  /** Adds up the first months of all countries. Every sum begins anew, so it can be asked for again when more are done. */
  const addUp = (months: number, tell: Report): WorldRun => {
    const entries = months + 1;
    const empty = (): Float64Array => new Float64Array(entries);
    const people = NODE_IDS.map(empty);
    const flows = new Map<string, Flow>();
    const pay = GROUP_IDS.map(empty);
    const marketPay = GROUP_IDS.map(empty);
    const fifths = Array.from({ length: 5 }, empty);
    const unrestRange = { low: empty(), high: empty() };
    const longOut = empty();
    const informal = empty();
    const unrest: Run['unrest'][] = [];
    const beyond: Run['beyond'][] = [];
    const oversold: Run['exportsOversold'][] = [];
    const series = Object.fromEntries(
      WORLD_METRIC_IDS.map(id => [id, new Float32Array(entries * countries.length)]),
    ) as Record<WorldMetricId, Float32Array>;
    const informalBy = new Float32Array(entries * countries.length);
    let metrics: Record<MetricId, Series> | undefined;
    let occupations: Run['occupations'] = [];
    let sectors: Run['sectors'] = [];
    let total = 0;
    countries.forEach((country, c) => {
      const run = running[c]!.finish(months);
      if (c % 20 === 0) {
        tell({
          part: MONTHS_PART + ((1 - MONTHS_PART) * c) / countries.length,
          doing: 'countries',
          done: c,
          of: countries.length,
        });
      }
      const byPeople = weightOf(country, 'workforce') / allPeople;
      const byGdp = weightOf(country, 'gdp') / allGdp;
      total += run.total;
      run.people.forEach((values, node) => add(people[node]!, values, 1));
      for (const { from, to, people: moved } of run.flows) {
        const key = `${from}>${to}`;
        const flow = flows.get(key) ?? { from, to, people: empty() };
        flows.set(key, flow);
        add(flow.people, moved, 1);
      }
      run.fifths.forEach((values, k) => add(fifths[k]!, values, byPeople));
      add(longOut, run.longOut, 1);
      add(informal, run.informal, 1);
      unrest.push(run.unrest);
      beyond.push(run.beyond);
      oversold.push(run.exportsOversold);
      add(unrestRange.low, run.unrestRange.low, byPeople);
      add(unrestRange.high, run.unrestRange.high, byPeople);
      // Pay is averaged over the people in the group, and sales over GDP, see below.
      GROUP_IDS.forEach((id, g) => {
        const own = run.groups[id].pay;
        const working = run.people[g]!;
        pay[g]!.forEach((value, m) => (pay[g]![m] = value + own[m]! * working[m]!));
        const market = run.groups[id].marketPay;
        marketPay[g]!.forEach((value, m) => (marketPay[g]![m] = value + market[m]! * working[m]!));
      });
      if (c === 0) {
        occupations = run.occupations.map(({ id }) => ({ id, people: empty() }));
        sectors = run.sectors.map(({ id }) => ({ id, people: empty(), sales: empty() }));
      }
      run.occupations.forEach((one, k) => add(occupations[k]!.people, one.people, 1));
      run.sectors.forEach((one, k) => {
        add(sectors[k]!.people, one.people, 1);
        add(sectors[k]!.sales, one.sales, byGdp);
      });
      WORLD_METRIC_IDS.forEach(id => series[id].set(run.metrics[id].values, c * entries));
      informalBy.set(run.informal, c * entries);

      metrics ??= emptyLike(run, entries);
      for (const { id, combine } of METRICS) {
        const weight = combine === 'sum' ? 1 : combine === 'people' ? byPeople : byGdp;
        const into = metrics[id];
        const own = run.metrics[id];
        add(into.values, own.values, weight);
        into.causes.forEach((cause, k) => add(cause.values, own.causes[k]!.values, weight));
        metrics[id] = { ...into, baseline: into.baseline + own.baseline * weight };
      }
    });
    if (metrics === undefined) {
      throw new Error('A world needs countries');
    }
    [pay, marketPay].forEach(each =>
      each.forEach((values, g) => {
        values.forEach((value, m) => {
          const working = people[g]![m]!;
          values[m] = working === 0 ? 0 : value / working;
        });
      }),
    );
    metrics.unemploymentRate = ofAllPeople(metrics.unemploymentRate, people);
    metrics.publicDebt = debtOfAll(metrics);
    for (const { id } of METRICS) {
      metrics[id] = withAllOwners(metrics[id]);
    }
    const beyondAny = beyondReal({ metrics, informal, total });
    const allLimits = beyondLimits({ metrics, informal, total });
    const studies = beyondSpans({ metrics });
    return {
      countries: countries.map(({ iso3 }) => iso3),
      unrest,
      beyond,
      exportsOversold: oversold,
      series,
      informal: informalBy,
      total: {
        scenario,
        months,
        total,
        people,
        flows: [...flows.values()],
        metrics,
        groups: Object.fromEntries(
          GROUP_IDS.map((id, g) => [
            id,
            { pay: pay[g]!, marketPay: marketPay[g]! } satisfies GroupSeries,
          ]),
        ) as Record<GroupId, GroupSeries>,
        fifths,
        // Each country has its own times of unrest. The world has none of its own.
        unrest: [],
        unrestRange,
        longOut,
        informal,
        occupations,
        sectors,
        ...(beyondAny && { beyond: beyondAny }),
        ...(allLimits.length > 0 && { beyondAll: allLimits }),
        ...(studies.length > 0 && { beyondStudies: studies }),
      },
    };
  };
  return {
    months: all,
    step,
    part: months => addUp(months, () => undefined),
    finish: () => ({
      world: addUp(all, report),
      abroad: new Map(countries.map(({ iso3 }, c) => [iso3, abroad[c]!])),
    }),
  };
}

const LOOKING = [NODE_IDS.indexOf('benefits'), NODE_IDS.indexOf('noIncome')];

/**
 * The world's unemployment is that of all its people. An average of the countries' rates drifts away from it, because more
 * people leave the workforce in one country than in another. The causes take the small difference, each by its size.
 */
function ofAllPeople(average: Series, people: readonly Float64Array[]): Series {
  const values = average.values.map((_, m) => {
    const looking = LOOKING.reduce((sum, node) => sum + people[node]![m]!, 0);
    const working = GROUP_IDS.reduce((sum, _id, g) => sum + people[g]![m]!, 0);
    return looking / (looking + working);
  });
  const baseline = values[0]!;
  const causes = average.causes.map(cause => ({ ...cause, values: cause.values.slice() }));
  values.forEach((value, m) => {
    const missing = value - baseline - causes.reduce((sum, cause) => sum + cause.values[m]!, 0);
    const size = causes.reduce((sum, cause) => sum + Math.abs(cause.values[m]!), 0);
    if (size > 0) {
      causes.forEach(cause => {
        cause.values[m]! += (missing * Math.abs(cause.values[m]!)) / size;
      });
    }
  });
  return { ...average, values, baseline, causes };
}

function weightOf(country: Country, indicator: 'workforce' | 'gdp'): number {
  return factOf(country, indicator)?.value ?? 0;
}

function add(into: Float64Array, from: Float64Array, weight: number): void {
  for (let m = 0; m < into.length; m++) {
    into[m]! += from[m]! * weight;
  }
}

/** Owners abroad are owners in the world too: what leaves one country for them arrives in another. So the sum has one line for all. */
function withAllOwners(series: Series): Series {
  const causes = series.causes.filter(({ id }) => id !== 'ownersAbroad' && id !== 'profitsAbroad');
  const owners = causes.find(({ id }) => id === 'owners');
  if (owners === undefined) {
    return series;
  }
  const abroad = series.causes.filter(cause => !causes.includes(cause));
  const values = owners.values.map((value, m) =>
    abroad.reduce((sum, cause) => sum + cause.values[m]!, value),
  );
  return {
    ...series,
    causes: causes.map(cause => (cause === owners ? { ...cause, values } : cause)),
  };
}

function emptyLike(run: Run, entries: number): Record<MetricId, Series> {
  return Object.fromEntries(
    METRICS.map(({ id }) => [
      id,
      {
        values: new Float64Array(entries),
        baseline: 0,
        causes: run.metrics[id].causes.map(cause => ({
          ...cause,
          values: new Float64Array(entries),
        })),
      } satisfies Series,
    ]),
  ) as unknown as Record<MetricId, Series>;
}
