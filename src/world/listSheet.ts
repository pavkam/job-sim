/** The sheet behind the list beside the world map: the countries in it, each with what its number was made from. */
import { formatPeople, formatValue } from '../app/format';
import { HARD_TO_RANK, metricInfo, type Explanation, type WorldRun } from '../contract';
import { sayValue } from '../provenance/words';
import { LIST_FROM_WORKERS, type Steps, type WorldFact } from './facts';

interface Shown {
  readonly world: WorldRun;
  readonly fact: WorldFact;
  /** Three-letter codes in the order of the list. */
  readonly countries: readonly string[];
  readonly entry: number;
  /** "August 2037" */
  readonly when: string;
  readonly nameOf: (iso3: string) => string;
}

export function behindList({ world, fact, countries, entry, when, nameOf }: Shown): Explanation {
  const { name, unit } = metricInfo(fact.metric);
  const series = world.series[fact.metric];
  const say = (value: number) =>
    fact.metric === 'resentment' ? sayValue(value, unit, 'resentment') : formatValue(value, unit);
  return {
    title: fact.listName,
    what: `${fact.name}, in ${when}. Each country is counted in its own run inside this run of the whole world`,
    quality: 'simulated',
    steps: countries.map(iso3 => {
      const c = world.countries.indexOf(iso3);
      const at = (m: number) => series[c * (world.total.months + 1) + m] ?? 0;
      const value = fact.value(world, c, entry);
      const second = fact.second?.(world, c, entry);
      const shown = [second, value === undefined ? undefined : fact.format(value)]
        .filter(Boolean)
        .join(', ');
      return {
        text: `${nameOf(iso3)}: ${shown}`,
        formula: `${name}: ${say(at(0))} at the start, ${say(at(entry))} now`,
      };
    }),
    facts: [],
    effects: [],
    causes: [],
    limits: `Countries with fewer than ${formatPeople(LIST_FROM_WORKERS)} working people are left out, because there a few lost jobs make a large share. ${hardWords(nameOf)} For the records behind a country click it and choose “Watch this country”.`,
  };
}

/** Why some countries are never in the list nor on the scale (lead, task 313). */
export function hardWords(nameOf: (iso3: string) => string): string {
  const names = HARD_TO_RANK.map(nameOf);
  const list =
    names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)!}` : names[0];
  return `${list} are left out: their sources disagree too much. On the map they are hatched.`;
}

/** The (i) of the map's colours: what each colour means and how the steps were chosen. */
export function behindScale({
  fact,
  steps,
  when,
  nameOf,
}: {
  readonly fact: WorldFact;
  readonly steps: Steps;
  readonly when: string;
  readonly nameOf: (iso3: string) => string;
}): Explanation {
  const limits = [steps.lowest, ...steps.breaks, steps.highest];
  return {
    title: `Colours of the map: ${fact.name}`,
    what: `${fact.name}, in ${when}. Each country is counted in its own run inside this run of the whole world, and coloured by where it stands on this scale`,
    quality: 'simulated',
    steps: [
      {
        text: fact.roundSteps
          ? `Equal round steps from zero, chosen so that the highest country with at least ${formatPeople(LIST_FROM_WORKERS)} working people falls in the last one`
          : 'Each colour holds a fifth of the countries, counted over the whole run',
        formula: limits
          .slice(0, -1)
          .map((from, k) => `${fact.format(from)} to ${fact.format(limits[k + 1]!)}`)
          .join('; '),
      },
    ],
    facts: [],
    effects: [],
    causes: [],
    limits: `${hardWords(nameOf)}${fact.roundSteps ? ' In poorer countries many turn to informal work, which pays less. They don’t count as jobs lost.' : ''}`,
  };
}
