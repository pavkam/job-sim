/**
 * A story for one country happens everywhere, so those who buy from it buy less as well. Here a country runs together with the countries that
 * buy most in the world. All others trade, but aren't run: they do what those that are run do on average (links.ts).
 * With all countries among the buyers it is the world run (world.ts), to nine digits: the order in which countries are summed differs.
 */
import { yearCount, type Country, type Run, type Scenario, type Taxonomy } from '../contract';
import type { PackedEffect } from './files';
import { linkCountries } from './links';
import type { Currency } from './model/currency';
import { definitionOf } from './model/define';
import { readEffects } from './model/effects';
import type { Abroad, Simulation } from './model/simulation';
import { prepare } from './model/start';
import type { Trader } from './trade';
import { scenarioIn } from './world';

/** What each country sells and buys abroad at the start, the largest buyers first. */
export function tradersOf(
  countries: readonly Country[],
  effects: readonly PackedEffect[],
  taxonomy: Taxonomy,
): readonly Trader[] {
  return countries
    .map(country => {
      const { exports, imports } = prepare(country, readEffects(effects, country), taxonomy);
      return { country, exports, imports: Math.max(0, imports) };
    })
    .sort((a, b) => b.imports - a.imports);
}

/**
 * How many of those who buy most are run. Held against our own world run in 20 countries after 1, 5 and 15 years, with a limit that was
 * written down before: with 12 and 16 it was missed, with 24 it holds under today's rules. Under the new ones it is missed where all output is
 * kept, so there the world is to be run once and kept. Never chosen by a real crisis. See docs/model/equations.md.
 */
export const LARGEST_BUYERS = 24;

export interface AmongBuyers {
  readonly months: number;
  /** Months in order, from 1. */
  step(month: number): void;
  finish(): Run;
  /** What the country hears from the others. */
  readonly abroad: Abroad;
  /** Of what it sells abroad, the part that goes to countries that are run. */
  readonly known: number;
}

const moneyOf = (country: Country): Currency => definitionOf(country).money.currency;

/** Whoever holds on to another's money hears that bank: the country that issues it, and whom that one follows itself. */
function banksOf(country: Country, traders: readonly Trader[]): readonly Country[] {
  const { follows, code } = moneyOf(country);
  if (follows === undefined || follows === code) {
    return [];
  }
  const issuer = traders.find(one => moneyOf(one.country).code === follows)?.country;
  return issuer === undefined ? [] : [issuer, ...banksOf(issuer, traders)];
}

/** Runs `country` with the `most` largest buyers, LARGEST_BUYERS in earnest. `scenario` is told for one country or for the world: everybody goes through the same. */
export function beginAmongBuyers(
  country: Country,
  scenario: Scenario,
  traders: readonly Trader[],
  most: number,
  begin: (country: Country, scenario: Scenario, abroad: Abroad) => Simulation,
): AmongBuyers {
  const buyers = traders
    .slice(0, most)
    .map(one => one.country)
    .filter(({ iso3 }) => iso3 !== country.iso3);
  const run = [country, ...buyers, ...banksOf(country, traders)].filter(
    (one, k, all) => all.findIndex(({ iso3 }) => iso3 === one.iso3) === k,
  );
  const here = new Set(run.map(({ iso3 }) => iso3));
  const months = yearCount(scenario) * 12;
  const links = linkCountries(
    run,
    months,
    (one, abroad) => begin(one, scenarioIn({ ...scenario, where: one.iso3 }, one.iso3), abroad),
    traders.filter(one => !here.has(one.country.iso3)),
  );
  return {
    months,
    step: month => {
      links.step(month);
    },
    finish: () => links.running[0]!.finish(),
    abroad: links.abroad[0]!,
    known: links.known[0]!,
  };
}
