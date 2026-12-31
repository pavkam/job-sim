/**
 * A country of the graph as the engine and the app read it: one flat list of facts, each with its year, its origin and its method.
 * Functions can't travel to the worker of the app, so the build ships these facts, and the engine makes the same objects from them.
 */
import { detailOf, type Country as EngineCountry, type Fact, type OwnRange } from '../src/contract';
import { LENT, tableOf } from '../src/engine/data/library';
import { CHECKED, SECTIONS, type Section } from './bridge';
import * as checks from './checks';
import { checksIn, WHOLE, type Check, type Look } from './kit/check';
import type { Country, OnlyOnMap, World } from './kit/country';
import type { Outward } from './kit/link';
import {
  withWords,
  wordsAt,
  type Method,
  type Part,
  type PublishedError,
  type Sealed,
  type Source,
} from './kit/number';
import { detailPublishedLowered } from './methods';
import { exposure } from './work/exposure';
import { worldSupply } from './work/supply';
import { wholeWorld } from './world';

export interface Packed {
  readonly value: number;
  readonly year: number;
  readonly quality: Part['quality'];
  readonly source: Source;
  readonly at: string;
  readonly note: string;
  readonly method?: Method;
  /** What the publisher says about how far off it may be. */
  readonly error?: PublishedError;
  /** Between which two ends we think an estimate of ours lies. */
  readonly range?: OwnRange;
}
const LINKS = {
  sellsTo: 'exports_to',
  holdsStateBondsOf: 'holds_state_bonds_in',
  holdsBondsOf: 'holds_bonds_in',
  holdsSharesOf: 'holds_shares_in',
  ownsCompaniesIn: 'owns_companies_in',
  profitsControlledFrom: 'foreign_profit_owner',
  banksLendTo: 'bank_loans_to',
  paysCustomsTo: 'customs_rate_paid',
} as const satisfies Record<keyof Outward, string>;

/** What stands in a table under these names, if anything does. */
const under = (table: unknown, names: readonly string[]): unknown =>
  names.reduce<unknown>(
    (all, name) => (all as Readonly<Record<string, unknown>> | undefined)?.[name],
    table,
  );

/** Every number of a value, by the names of its cell. */
function* cellsOf(value: unknown, names: readonly string[] = []): Generator<[string[], number]> {
  if (typeof value === 'number') {
    yield [[...names], value];
    return;
  }
  for (const [name, own] of Object.entries(value as Readonly<Record<string, unknown>>)) {
    yield* cellsOf(own, [...names, name]);
  }
}

export function factsOf(country: Country | OnlyOnMap | World): ReadonlyMap<string, Packed> {
  const facts = new Map<string, Packed>();
  const add = (indicator: string, known: Sealed): void => {
    if (known.parts.length === 0) {
      // The app shows one source for each fact. A number that was worked out has several, and an assumption has none.
      throw new Error(
        `${country.code}: ${indicator} is an assumption or worked out, and the app can't show that yet`,
      );
    }
    for (const { quality, from, method, value, error, range } of known.parts) {
      for (const [names, one] of cellsOf(value)) {
        const said = under(error?.said, names);
        const ends = under(range?.ends, names) as Pick<OwnRange, 'low' | 'high'> | undefined;
        const key = names.length === 0 ? indicator : `${indicator}:${names.join('|')}`;
        if (facts.has(key)) {
          throw new Error(`${country.code} says ${key} twice`);
        }
        const cell = names.join('.');
        facts.set(key, {
          value: one,
          year: from.year,
          quality,
          source: from.source,
          at: wordsAt(from.at, cell),
          note: wordsAt(from.note, cell),
          ...(method && { method }),
          ...(error && said !== undefined && { error: { ...error, said } }),
          ...(range && ends && { range: { low: ends.low, high: ends.high, why: range.why } }),
        });
      }
    }
  };
  for (const section of Object.keys(SECTIONS) as Section[]) {
    const own = (country[section] ?? {}) as Readonly<Record<string, Sealed | undefined>>;
    const names: Readonly<Record<string, string>> = SECTIONS[section];
    for (const [name, known] of Object.entries(own)) {
      const indicator = names[name];
      // The app has the world's table once and lends it, so it isn't shipped with every country that uses it.
      const lent = known === worldSupply && country.code !== 'WLD';
      if (known !== undefined && indicator !== undefined && !lent) {
        add(indicator, known);
      }
    }
  }
  if (country.taxation?.brings !== undefined) {
    add('tax_by_type', country.taxation.brings);
  }
  if (country.code === 'WLD') {
    add('automation_exposure', exposure.programs);
    add('robot_exposure', exposure.robots);
  } else if (country.currency !== undefined) {
    for (const [indicator, known] of Object.entries(country.currency.facts(country.code))) {
      add(
        indicator,
        withWords(known, words => words.replaceAll('{country}', country.name)),
      );
    }
  }
  const outward = country.links;
  for (const name of Object.keys(LINKS) as (keyof Outward)[]) {
    const known = outward?.[name];
    if (known !== undefined) {
      add(LINKS[name], known);
    }
  }
  return facts;
}

/** Who looked at each number of a place, and what came out, by the names of factsOf. A check of a whole table counts for each of its numbers. */
export function checksOf(
  country: Country | OnlyOnMap | World,
): ReadonlyMap<string, readonly Look[]> {
  const cells = new Map<string, string[]>();
  for (const key of factsOf(country).keys()) {
    const [indicator = '', category] = key.split(':');
    const own = cells.get(indicator) ?? [];
    own.push(category === undefined ? WHOLE : category.replaceAll('|', '.'));
    cells.set(indicator, own);
  }
  const looks = new Map<string, readonly Look[]>();
  const all: Readonly<Record<string, Readonly<Record<string, readonly Check[]>>>> = checks;
  for (const [section, facts] of Object.entries(CHECKED)) {
    for (const [fact, indicator] of Object.entries(facts)) {
      const own = cells.get(indicator);
      const said = all[section]?.[fact];
      if (own === undefined || said === undefined) {
        continue;
      }
      const found = checksIn(said, country.code, own);
      const whole = found.get(WHOLE) ?? [];
      for (const cell of own) {
        const key = cell === WHOLE ? indicator : `${indicator}:${cell.replaceAll('.', '|')}`;
        looks.set(key, cell === WHOLE ? whole : [...(found.get(cell) ?? []), ...whole]);
      }
    }
  }
  return looks;
}

/** What comes from the survey that asks for income or for spending. */
const SURVEYED = ['income_share_by_band', 'gini'];

let ofTheWorld: ReadonlyMap<string, Packed> | undefined;

/** The country as the engine takes it. */
export function forEngine(country: Country): EngineCountry {
  const facts: Record<string, Fact> = {};
  let guessed = 0;
  const own = factsOf(country);
  for (const [key, { value, year, quality, method }] of own) {
    guessed += Number(quality === 'estimated');
    const lowered = method === detailPublishedLowered;
    const spending =
      country.households.surveyCounts === 'spending' && SURVEYED.includes(key.split(':')[0]!);
    const counts = spending ? 'spending' : lowered ? 'lowered' : undefined;
    facts[key] = { value, year, quality, ...(counts && { counts }) };
  }
  for (const [indicator, known] of [
    ['automation_exposure', exposure.programs],
    ['robot_exposure', exposure.robots],
    ...(country.industries.buysFrom === worldSupply
      ? ([['sector_inputs', worldSupply]] as const)
      : []),
  ] as const) {
    for (const { quality, from, value } of known.parts) {
      for (const [names, one] of cellsOf(value)) {
        facts[`${indicator}:${names.join('|')}`] = { value: one, year: from.year, quality };
      }
    }
  }
  // What few countries count is lent one by one, as the app does with its files.
  ofTheWorld ??= factsOf(wholeWorld);
  for (const [key, { value, year, quality }] of ofTheWorld) {
    if (LENT.has(tableOf(key)) && !(key in facts)) {
      facts[key] = { value, year, quality };
    }
  }
  return {
    iso3: country.code,
    name: country.name,
    region: country.region,
    incomeLevel: country.incomeLevel,
    detail: detailOf(guessed, own.size),
    facts,
  };
}
