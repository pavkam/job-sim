/**
 * Countries whose money is held to another. When that money gets dearer, theirs does too, and the model probably makes them lose
 * too much: it lets them lose buyers as if all of them sold goods that others make as well.
 */
import { useEffect, useMemo, useState } from 'react';
import { countryOf, useLoaded, useSimulator } from '../app/simulator';
import {
  WORLD,
  type Country,
  type Iso3,
  type Run,
  type Simulator,
  type WorldRun,
} from '../contract';
import { useAsked } from '../stage/asked';
import { whyGoneIn } from './whyGone';

/** By the codes in the facts monetary_regime and anchor_currency. */
const MONEYS: Readonly<Record<string, string>> = {
  USD: 'the dollar',
  EUR: 'the euro',
  INR: 'the Indian rupee',
  ZAR: 'the South African rand',
  AUD: 'the Australian dollar',
  CHF: 'the Swiss franc',
  HKD: 'the Hong Kong dollar',
  SGD: 'the Singapore dollar',
};

export interface Held {
  /** "the dollar" */
  readonly money: string;
  /** Whether it has no money of its own and uses that one. */
  readonly isUsed: boolean;
}

const after = (facts: Country['facts'], start: string): string | undefined =>
  Object.keys(facts)
    .find(key => key.startsWith(start))
    ?.slice(start.length);

/** The one money that a country's own is held to, or that it uses. Nothing where that is a mix, or where its own moves freely. */
export function heldTo({ facts }: Pick<Country, 'facts'>): Held | undefined {
  const [regime, anchor = ''] = after(facts, 'monetary_regime:')?.split('|') ?? [];
  if (regime !== 'peg' && regime !== 'union' && regime !== 'dollarised') {
    return undefined;
  }
  const money = MONEYS[after(facts, 'anchor_currency:') ?? anchor];
  return money === undefined ? undefined : { money, isUsed: regime === 'dollarised' };
}

/** From half a percent on a dearer money and a loss are more than noise. */
const LEAST = 0.005;

/** From which month on its money has become dearer. Infinity where it never does. */
export function dearerFrom({ money }: Pick<Run, 'money'>): number {
  const first = money?.worth.findIndex(worth => worth >= 1 + LEAST) ?? -1;
  return first < 0 ? Infinity : first;
}

export const tiedWords = ({ money, isUsed }: Held): string =>
  `${isUsed ? `It uses ${money}` : `Its money is tied to ${money}`}. Our model probably makes its loss too large.`;

/** The same under a list: "Their money is tied to the dollar. …", or with names where that is true only of some of them. */
export function tiedListWords(
  tied: readonly { readonly name: string; readonly held: Held }[],
  listed: number,
): string {
  return [...new Set(tied.map(({ held }) => held.money))]
    .map(money => {
      const all = tied.filter(({ held }) => held.money === money);
      const names = new Intl.ListFormat('en-GB').format(all.map(({ name }) => name));
      const whose = all.length === listed && listed > 1 ? 'Their money' : `The money of ${names}`;
      return `${whose} is tied to ${money}. Our model probably makes ${all.length === 1 ? 'its loss' : 'their losses'} too large.`;
    })
    .join(' ');
}

const NOTHING = Promise.resolve(undefined);

/** For the country on the screen while the jobs disappear elsewhere. Nothing before it has lost something by it. */
export function useTiedHere(run: Run, month: number): Held | undefined {
  const { inWorld } = useAsked(run);
  const simulator = useSimulator();
  const from = useMemo(() => {
    const { values, baseline } = run.metrics.gdp;
    return Math.max(
      dearerFrom(run),
      values.findIndex(value => value <= baseline * (1 - LEAST)),
    );
  }, [run]);
  const isElsewhere = inWorld !== undefined && inWorld !== WORLD;
  const { value: country } = useLoaded(isElsewhere ? countryOf(simulator, inWorld) : NOTHING);
  return country && month >= from ? heldTo(country) : undefined;
}

interface Tied {
  readonly held: Held;
  readonly from: number;
}

/** All that hold on to one money have the same worth, so one of them is asked for all. */
const asked = new WeakMap<WorldRun, Map<string, Promise<number>>>();

async function tiedIn(
  simulator: Simulator,
  world: WorldRun,
  iso3: Iso3,
): Promise<Tied | undefined> {
  const held = heldTo(await countryOf(simulator, iso3));
  if (!held) {
    return undefined;
  }
  const answers = asked.get(world) ?? new Map<string, Promise<number>>();
  asked.set(world, answers);
  const answer =
    answers.get(held.money) ??
    whyGoneIn(simulator, world, iso3).then(why => {
      if (!why) {
        // Another question took its place. The next one asks again.
        answers.delete(held.money);
      }
      return why ? dearerFrom(why.run) : Infinity;
    });
  answers.set(held.money, answer);
  return { held, from: await answer };
}

/** Of these countries in a run of the world, those whose money is held to one that has got dearer by this month. */
export function useTied(
  world: WorldRun,
  countries: readonly Iso3[],
  month: number,
): readonly { readonly iso3: Iso3; readonly held: Held }[] {
  const simulator = useSimulator();
  const [known, setKnown] = useState<ReadonlyMap<string, Tied>>(() => new Map());
  const which = countries.join(' ');
  useEffect(() => {
    let current = true;
    for (const iso3 of which.split(' ').filter(Boolean)) {
      tiedIn(simulator, world, iso3).then(
        tied => {
          if (current && tied) {
            setKnown(before => new Map(before).set(iso3, tied));
          }
        },
        // Without it the sentence is left out.
        () => undefined,
      );
    }
    return () => {
      current = false;
    };
  }, [simulator, world, which]);
  return countries.flatMap(iso3 => {
    const tied = known.get(iso3);
    return tied && month >= tied.from ? [{ iso3, held: tied.held }] : [];
  });
}
