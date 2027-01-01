/** A story about machines happens everywhere. Only the country shown needs to keep its full run. */
import { WORLD, yearCount, type Scenario } from '../contract';
import { beginAmongBuyers, LARGEST_BUYERS, tradersOf } from './amongBuyers';
import type { Library } from './data/library';
import { keepLast } from './keepLast';
import { linkCountries } from './links';
import { beginRun } from './model/run';
import type { Abroad } from './model/simulation';
import { Cancelled, type Pace } from './pace';
import { TAXONOMY } from './taxonomy';
import type { Report } from './world';

export type Heard = ReadonlyMap<string, Abroad>;
export type SavedStory = (scenario: Scenario) => Promise<Abroad | undefined>;

/** Other countries do not change their plans when just this one adopts a policy. */
function everywhere(scenario: Scenario): Scenario {
  const story = { ...scenario, where: WORLD };
  delete story.policy;
  delete story.buyers;
  return story;
}

/** The order of object keys can change in a share link. All the values matter, including the seed and both dials. */
export function storyKey(scenario: Scenario): string {
  return JSON.stringify(everywhere(scenario), (_, value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return value;
    }
    const fields = value as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(fields)
        .sort()
        .map(key => [key, fields[key]]),
    );
  });
}

/** All the same countries, in the same order as the world map. No need to add their totals or build their charts. */
export async function hearWorld(
  library: Library,
  scenario: Scenario,
  report: Report,
  pace: Pace,
): Promise<Heard> {
  const [countries, effects] = await Promise.all([library.all(), library.effects()]);
  await pace(0);
  const story = everywhere(scenario);
  const months = yearCount(story) * 12;
  const links = linkCountries(
    countries,
    months,
    (country, abroad) =>
      beginRun(country, { ...story, where: country.iso3 }, effects, TAXONOMY, abroad, {
        linksOnly: true,
      }),
    [],
    'discard',
  );
  for (let month = 1; month <= months; month++) {
    links.step(month);
    await pace(countries.length);
    report({ doing: 'months', done: month, of: months, part: month / months });
  }
  return new Map(countries.map((country, i) => [country.iso3, links.abroad[i]!]));
}

interface Buyers {
  readonly buyers: Scenario['buyers'];
  readonly abroad?: Abroad;
}

const here = (scenario: Scenario) => scenario.where + ' ' + storyKey(scenario);

export function storyBuyers(library: Library, saved?: SavedStory) {
  const world = keepLast(
    (scenario, report, pace) => hearWorld(library, scenario, report, pace),
    2,
    storyKey,
  );
  const stored = keepLast<Abroad | undefined>(async scenario => saved?.(scenario), 6, here);
  let traders: ReturnType<typeof tradersOf> | undefined;
  const few = keepLast(
    async (scenario, report, pace): Promise<Abroad> => {
      const [country, countries, effects] = await Promise.all([
        library.country(scenario.where),
        library.all(),
        library.effects(),
      ]);
      await pace(0);
      traders ??= tradersOf(countries);
      const work = beginAmongBuyers(
        country,
        everywhere(scenario),
        traders,
        LARGEST_BUYERS,
        (one, own, abroad) => beginRun(one, own, effects, TAXONOMY, abroad, { linksOnly: true }),
      );
      for (let month = 1; month <= work.months; month++) {
        work.step(month);
        await pace(LARGEST_BUYERS + 1);
        if (month % 3 === 0) {
          report({ doing: 'months', done: month, of: work.months, part: month / work.months });
        }
      }
      return work.abroad;
    },
    4,
    here,
  );

  async function of(scenario: Scenario, report?: Report, pace?: Pace): Promise<Buyers> {
    if (!scenario.buyers || scenario.buyers === 'unchanged' || scenario.where === WORLD) {
      return { buyers: scenario.buyers };
    }
    const known = world.ready(scenario);
    const file = known ? (await known).get(scenario.where) : await stored(scenario);
    await pace?.(0);
    if (file) {
      return { buyers: 'world', abroad: file };
    }
    if (scenario.buyers === 'world') {
      const abroad = (await world(scenario, report)).get(scenario.where);
      if (!abroad) {
        throw new Error('The world did not include ' + scenario.where);
      }
      return { buyers: 'world', abroad };
    }
    try {
      return { buyers: 'first', abroad: await few(scenario, report) };
    } catch (error) {
      if (error instanceof Cancelled) {
        throw error;
      }
      // Even if only the file for this country was available offline, it can still run on its own.
      return { buyers: 'unchanged' };
    }
  }
  return {
    of,
    forget: (key: string) => {
      world.forget(key);
      few.forget(key);
      stored.forget(key);
    },
  };
}
