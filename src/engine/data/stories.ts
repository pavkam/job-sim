/** The build writes what each country heard, not the runs of the other 179. Exact input, one small file per request. */
import { yearCount, type Scenario } from '../../contract';
import { MATERIALS } from '../commodities';
import type { Abroad } from '../model/simulation';
import { storyKey, type SavedStory } from '../storyBuyers';
import type { Load } from './library';

export interface StoryFile {
  readonly stamp: string;
  readonly key: string;
  readonly iso3: string;
  readonly heard: Abroad;
}

/** A typed array as an array of numbers keeps all its digits. Do not lose an expectation rule to JSON. */
export function writeStory(file: StoryFile): string {
  return JSON.stringify(file, (key, value: unknown) => {
    if (typeof value === 'function' || (typeof value === 'number' && !Number.isFinite(value))) {
      throw new Error('Cannot store ' + key + ' in a story');
    }
    if (value instanceof Float64Array || value instanceof Float32Array) {
      return Array.from(value);
    }
    return value;
  });
}

/** A missing or stale file is just a cache miss. The stamp changes with the engine, contract or data. */
export function savedStories(load: Load, stamp: string): SavedStory {
  let index: Promise<Readonly<Record<string, string>>> | undefined;
  const root = 'stories/' + stamp + '/';
  return async (scenario: Scenario) => {
    try {
      index ??= load(root + 'index.json') as Promise<Readonly<Record<string, string>>>;
      const key = storyKey(scenario);
      const id = (await index)[key];
      if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
        return undefined;
      }
      const file = (await load(root + id + '/' + scenario.where + '.json')) as StoryFile;
      if (file.stamp !== stamp || file.iso3 !== scenario.where || file.key !== key) {
        return undefined;
      }
      const { heard } = file;
      const length = yearCount(scenario) * 12 + 1;
      const { anchor, together, heldTo } = heard.bank ?? {};
      const lines = [
        heard.exportsLost,
        heard.exportsInSlump,
        heard.profitsReceived,
        heard.moneys?.dollar,
        heard.moneys?.euro,
        heard.moved?.exports,
        heard.moved?.replaced,
        ...(heard.materials
          ? MATERIALS.flatMap(id => [heard.materials?.prices[id], heard.materials?.fall[id]])
          : []),
        ...(anchor ? [anchor.change, anchor.bonds, anchor.lasts] : []),
        ...(heldTo ? [heldTo.change] : []),
        ...(together
          ? [together.above, together.felt, together.outputGap, together.inflation, together.short]
          : []),
      ];
      if (
        !lines.every(
          line => Array.isArray(line) && line.length === length && line.every(Number.isFinite),
        ) ||
        (heard.materials && !MATERIALS.every(id => Number.isFinite(heard.materials?.net[id]))) ||
        heard.worth?.length !== length ||
        !heard.worth.every(value => Number.isFinite(value.prices) && Number.isFinite(value.trade))
      ) {
        return undefined;
      }
      return heard;
    } catch {
      index = undefined;
      return undefined;
    }
  };
}
