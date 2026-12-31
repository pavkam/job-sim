/**
 * Scenarios for the proofs: real countries from public/data, shocks drawn by a seeded generator.
 *
 * Every case carries the seed it was drawn from, so a failing proof names a case that anyone can run again with
 * `drawCase(seed, places)`. Nothing here decides what the engine should do: that is in the proofs and in
 * docs/model/equations.md.
 */
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  POLICIES,
  PRESET_IDS,
  presetYears,
  WORLD,
  yearCount,
  type Country,
  type GroupId,
  type GroupShock,
  type IndicatorId,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { countryIn, CRISES, followDemand, History, withKindsOf, type Crisis } from '../compare';
import { openLibrary, type Load } from '../data/library';
import type { PackedEffect, PackedKind } from '../files';
import { holds } from '../model/centralBank';
import { definitionOf } from '../model/define';
import type { PayEnd } from '../model/kindPayNow';
import type { OwnLeavesEnd } from '../model/ownLeaves';
import { ofLastingDollar } from '../model/parts/ends';
import { beginRun, simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { incomeHere, spentOfIncome } from '../model/spentOfIncome';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';

/** The proofs, over the files of public/data that `load` reads, as the app reads them. Tests pass a reader of the disk. */
export function openProofs(load: Load) {
  const library = openLibrary(load);
  let effects: Promise<readonly PackedEffect[]> | undefined;

  /** Every country that can run on its own, in a fixed order. */
  const places = async (): Promise<readonly string[]> =>
    (await library.list()).map(({ iso3 }) => iso3).filter(iso3 => iso3 !== WORLD);

  return {
    library,
    places,
    /** The past crises that are drawn by the demand that went missing (compare.ts), for the kinds of business of that time. */
    crisisRuns: async (kinds: readonly PackedKind[]): Promise<readonly CrisisRun[]> => {
      const [all, episodes, file] = await Promise.all([
        library.effects(),
        library.episodes(),
        library.sources(),
      ]);
      const known = CRISES.filter(({ iso3 }) =>
        kinds.some(kind => kind.iso3 === iso3 && kind.indicator === 'sector_value_added'),
      );
      return Promise.all(
        known.map(async crisis => {
          const history = new History(crisis.iso3, episodes, file);
          const then = countryIn(await library.country(crisis.iso3), crisis.from, history).country;
          const country = withKindsOf(then, crisis.from, kinds);
          return { crisis, history, country, run: followDemand(country, crisis, history, all) };
        }),
      );
    },
    /** Draws `count` cases from consecutive seeds. */
    drawCases: async (count: number, first = 1): Promise<readonly Case[]> => {
      const among = await places();
      return Array.from({ length: count }, (_, k) => drawCase(first + k, among));
    },
    /** Runs a scenario on the country's own facts, or on the facts given, by today's rules or the new ones. */
    runOf: async (scenario: Scenario, country?: Country, newRules?: NewRules): Promise<Run> => {
      effects ??= library.effects();
      return simulate(
        country ?? (await library.country(scenario.where)),
        scenario,
        await effects,
        TAXONOMY,
        undefined,
        undefined,
        newRules && { newRules },
      );
    },
    /**
     * The country at rest under the new rules, with a bank that holds its rate this far from the start. Or not at rest: the state buys
     * `stateCut` less, as a share of GDP, for good.
     */
    heldAt: async (
      country: Country,
      above: number,
      newRules: NewRules,
      years = 6,
      stateCut = 0,
    ): Promise<Run> => {
      const own = definitionOf(country);
      const currency = { ...own.money.currency, bank: holds(above) };
      const run = beginRun(
        country,
        emptyScenario(country.iso3, 2027, 2026 + years),
        await (effects ??= library.effects()),
        TAXONOMY,
        undefined,
        { alone: true, newRules, stateCut },
        { ...own, money: { ...own.money, currency } },
      );
      for (let month = 1; month <= years * 12; month++) {
        run.step(month);
      }
      return run.finish();
    },
  };
}

const EVERY_NEW_RULE: NewRules = {
  // Each proof adds `hiring` where it is about it. In the app the one never goes without the other.
  bankCounts: 'all idle, though nobody hires them',
  investment: 'by what capital costs',
  interest: 'from who pays to who gets it',
  endedBenefits: 'not spent',
  ownWork: 'nobody lays them off',
};
/**
 * All new rules together, at both ends of what theory leaves open in them. Where people pile up money the rate has to stay low, so those
 * two ends go together (docs/model/expected-path.md). No fact says how many of the bonds that people own pay the rate of the day, so each
 * end takes one of the two (ownersHere.ts). They differ by little. Nor does one say how readily buyers go from who works alone to a
 * cheaper place (ownIncome.ts): each end takes one of the two there as well.
 */
export const NEW_RULES: readonly NewRules[] = [
  {
    ...EVERY_NEW_RULE,
    rate: 'comes back',
    lasting: 'alike',
    owners: 'bonds run for years',
    ownEarns: 'one price',
  },
  {
    ...EVERY_NEW_RULE,
    rate: 'stays',
    lasting: 'pile up',
    owners: 'bonds pay the rate of the day',
    ownEarns: 'own customers',
  },
];

/** Both ends of what theory and the facts leave open in the pay by kind of work. People turn between two kinds of work by 4, at least by 2 and at most by 9. */
export const PAY_ENDS: readonly PayEnd[] = [
  { empty: 0.8, agreed: 'with a new job', freeTime: 2 / 3, turn: 2 },
  { empty: 3, agreed: 'every year', freeTime: 0, turn: 9 },
];
/** The same for leaving one's own work for a job: people turn by 2, at least by 1 and at most by 6. Little sure. */
export const LEAVES_ENDS: readonly OwnLeavesEnd[] = [{ turn: 1 }, { turn: 6 }];

/** Of a dollar a year that lasts, what workers and owners here spend, from the books of a run at its start and the facts. */
export function spentOfLasting(run: Run, country: Country, end: NonNullable<NewRules['lasting']>) {
  const at = (id: MetricId): number => run.metrics[id].baseline;
  // A fact that nobody publishes for a place counts as none, as in the engine.
  const of = (id: IndicatorId, ...category: readonly string[]): number =>
    at('gdp') * (factOf(country, id, ...category)?.value ?? 0);
  const share = (id: IndicatorId): number => factOf(country, id)?.value ?? 0;
  const here = 1 - share('profit_owned_abroad');
  const income = incomeHere({
    pay: at('labourIncome'),
    taxes:
      at('taxOnPay') +
      here * (at('taxOnProfits') + at('taxOnSpending')) +
      of('tax_by_type', 'property') +
      of('tax_by_type', 'other'),
    fromState: at('welfareCost') + at('interestHere'),
    profits: here * at('profits'),
    fromAbroad:
      of('remittances_in_share_gdp') -
      of('remittances_out_share_gdp') +
      of('profit_received_abroad'),
    wear:
      of('business_capital_to_gdp') * share('depreciation_rate') +
      of('dwellings_stock') * share('dwellings_wear'),
  });
  return ofLastingDollar(end, spentOfIncome(at('consumption'), income));
}

export interface CrisisRun {
  readonly crisis: Crisis;
  readonly history: History;
  readonly country: Country;
  readonly run: Run;
}

export interface Case {
  readonly seed: number;
  readonly scenario: Scenario;
}

/** A scenario from one seed: a country, a span of years, shocks of random shape to some groups, and random dials. */
export function drawCase(seed: number, among: readonly string[]): Case {
  const next = random(seed);
  const pick = <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)]!;
  const between = (low: number, high: number): number => low + (high - low) * next();
  const year = (low: number, high: number): number => Math.floor(between(low, high + 1));
  const from = year(2026, 2030);
  const to = from + year(2, 12);
  const quiet = emptyScenario(pick(among), from, to);
  const years = yearCount(quiet);
  const curve = (peak: number): number[] => {
    const start = year(from, to);
    return presetYears(pick(PRESET_IDS), quiet, start, year(start, to), peak);
  };
  const groups = Object.fromEntries(
    GROUP_IDS.map((id): [string, GroupShock] => [
      id,
      next() < 0.6
        ? {
            lost: curve(between(0, 0.1)),
            created: next() < 0.5 ? curve(between(0, 0.05)) : Array<number>(years).fill(0),
            pay: Array.from({ length: years }, () => between(0.3, 1.5)),
          }
        : quiet.groups[id],
    ]),
  ) as Scenario['groups'];
  const dial = (): number => pick([0, 1, 2, between(0, 2), between(0, 2)]);
  return {
    seed,
    scenario: {
      ...quiet,
      groups,
      outputKept: dial(),
      benefits: dial(),
      lossesWithin: pick(['evenly', 'exposure'] as const),
      ...(next() < 0.3 ? { policy: pick(POLICIES).id } : {}),
      seed: Math.floor(next() * 2 ** 31),
    },
  };
}

/** A shock for every group, from a rule for one. */
export function byGroup(shock: (id: GroupId) => GroupShock): Scenario['groups'] {
  return Object.fromEntries(
    GROUP_IDS.map((id): [GroupId, GroupShock] => [id, shock(id)]),
  ) as Scenario['groups'];
}

/** 4% of all jobs lost in each of five years, and what they made still made. */
export function aiStory(where: string): Scenario {
  const quiet = emptyScenario(where, 2027, 2046);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 5 ? 0.04 : 0));
  return { ...quiet, outputKept: 1, groups: byGroup(id => ({ ...quiet.groups[id], lost })) };
}

/** What a failing proof prints: the seed and the whole scenario. */
export function told(one: Case, what: string): string {
  return `${what}\n  seed ${one.seed}, run again with drawCase(${one.seed}, await places())\n  scenario ${JSON.stringify(one.scenario)}`;
}

/** Relative difference, measured against the larger of the two and a floor, so that zero against zero is zero. */
export function apart(a: number, b: number, floor = 1): number {
  return Math.abs(a - b) / Math.max(floor, Math.abs(a), Math.abs(b));
}

/**
 * The country with a money tied to the dollar, so that its bank holds the rate in a run of it alone. For what a proof says with
 * all else equal: a bank that answers people out of work would move the rest as well.
 */
export function withBankHeld(country: Country): Country {
  const facts = Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => !key.startsWith('monetary_regime:')),
  );
  return {
    ...country,
    facts: {
      ...facts,
      'monetary_regime:peg|USD|none': { value: 1, year: 2025, quality: 'estimated' },
    },
  };
}
