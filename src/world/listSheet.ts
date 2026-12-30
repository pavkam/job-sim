/** The sheet behind the list beside the world map: the countries in it, each with what its number was made from. */
import { formatPeople, formatValue } from '../app/format';
import { HARD_TO_RANK, metricInfo, type Explanation, type WorldRun } from '../contract';
import { informalPart, jobsIn, type Jobs } from './jobsGone';
import { sayValue } from '../provenance/words';
import { inForm, LIST_FROM_WORKERS, type Form, type WorldFact } from './facts';
import type { Steps } from './legend';

interface Shown {
  readonly world: WorldRun;
  readonly topic: WorldFact;
  /** Which of its two forms ranks the list. */
  readonly form: Form;
  /** Three-letter codes in the order of the list. */
  readonly countries: readonly string[];
  readonly entry: number;
  /** "August 2037" */
  readonly when: string;
  readonly nameOf: (iso3: string) => string;
}

export function behindList(shown: Shown): Explanation {
  const { world, topic, form, countries, entry, when, nameOf } = shown;
  const fact = inForm(topic, form);
  const other = fact === topic ? topic.number : topic;
  const { name, unit } = metricInfo(fact.metric);
  const series = world.series[fact.metric];
  const say = (value: number) =>
    fact.metric === 'resentment' ? sayValue(value, unit, 'resentment') : formatValue(value, unit);
  return {
    title: fact.listName,
    what: `${fact.name}, in ${when}. ${fact.counted ? `${fact.counted} ` : ''}Each country is counted in its own run inside this run of the whole world`,
    quality: 'simulated',
    steps: countries.map(iso3 => {
      const c = world.countries.indexOf(iso3);
      const at = (m: number) => series[c * (world.total.months + 1) + m] ?? 0;
      const value = fact.value(world, c, entry);
      const said = [fact, other].flatMap(one => {
        const value = one?.value(world, c, entry);
        return one && value !== undefined ? [one.format(value)] : [];
      });
      const note = fact.note?.(world, c, entry);
      const jobs = fact.metric === 'employed' ? jobsIn(world, c, entry) : undefined;
      return {
        text: `${nameOf(iso3)}: ${said.join(', ')}${note ? `. ${note}` : ''}`,
        formula: jobs
          ? jobsWords(jobs)
          : fact.id === 'outOfWork' && value !== undefined
            ? `${say(at(entry))} of the ${formatPeople(value / at(entry))} people who work or look for work`
            : `${name}: ${say(at(0))} at the start, ${say(at(entry))} now`,
      };
    }),
    facts: [],
    effects: [],
    causes: [],
    limits: `Countries with fewer than ${formatPeople(LIST_FROM_WORKERS)} working people are left out${fact.id === 'shareGone' ? ', because there a few lost jobs make a large share' : ''}. ${hardWords(nameOf)} For the records behind a country click it and choose “Watch this country”.`,
  };
}

/** The numbers that the jobs gone follow from: 604 million less 551 million. */
const jobsWords = ({ start, working, informal }: Jobs) =>
  `${formatPeople(start)} worked at the start. ${
    informalPart({ start, working, informal }) !== undefined
      ? `Now ${formatPeople(working - informal)} do, without the ${formatPeople(informal)} who turned to informal work`
      : `Now ${formatPeople(working)} do`
  }`;

/** Why some countries are never in the list nor on the scale. */
export function hardWords(nameOf: (iso3: string) => string): string {
  const names = HARD_TO_RANK.map(nameOf);
  const list =
    names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)!}` : names[0];
  return `${list} are left out: their sources disagree too much. On the map they are hatched.`;
}

/** The same and the small countries in one sentence, for the narrow column under the list. */
export const leftOutWords = (nameOf: (iso3: string) => string): string =>
  `Left out: countries with fewer than ${formatPeople(LIST_FROM_WORKERS)} working people, and ${HARD_TO_RANK.map(nameOf).join(' and ')}, whose sources disagree (hatched on the map).`;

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
        text: steps.isOpen
          ? 'An estimate from the job losses and new jobs in the scenario, until all months are worked out. Then the limits follow from the countries themselves'
          : fact.quarters
            ? 'Each of the last four colours holds about a quarter of the countries, by the largest share of jobs that each has lost in the whole run. The first goes up to half of the second limit. All limits are rounded, and at least a twentieth apart, so that countries that are alike look alike'
            : 'Each colour holds about a fifth of the countries, counted over the whole run. The limits between them are rounded',
        formula: limits
          .slice(0, -1)
          .map((from, k) =>
            steps.isOpen && k === steps.breaks.length
              ? `${fact.format(from)} and more`
              : `${fact.format(from)} to ${fact.format(limits[k + 1]!)}`,
          )
          .join('; '),
      },
    ],
    facts: [],
    effects: [],
    causes: [],
    limits: `${hardWords(nameOf)}${fact.counted ? ` ${fact.counted}` : ''}`,
  };
}
