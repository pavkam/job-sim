/** What was taken from each source, for the page of all sources. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { SourceUse, SourcesFile } from '../../src/sources/file.ts';
import { serviceOf } from '../sources/series.ts';
import { listOf } from '../../src/engine/files.ts';
import type { Data } from './data.ts';

/** The official names of occupations and industries, and how to get from one list to another. */
const NAMES = ['ilostat_isco08_titles', 'ilostat_isic4_titles', 'bls_soc_crosswalks'];

export function sourcesOf(data: Data, root: string): SourcesFile {
  const uses = new Map(
    data.tables.sources.map(({ cells }) => [
      cells.source_id ?? '',
      {
        indicators: new Set<string>(),
        places: new Set<string>(),
        guessed: new Set<string>(),
        years: new Set<number>(),
      },
    ]),
  );
  const counts = new Map<string, { numbers: number; checks: number; effects: number }>();
  const count = (id: string, what: 'numbers' | 'checks' | 'effects') => {
    const known = counts.get(id) ?? { numbers: 0, checks: 0, effects: 0 };
    counts.set(id, { ...known, [what]: known[what] + 1 });
  };
  for (const { cells } of [...data.tables.facts, ...data.tables.episodes]) {
    const id = cells.source_id ?? '';
    const use = uses.get(id);
    use?.indicators.add(cells.indicator ?? '');
    (cells.quality === 'estimated' ? use?.guessed : use?.places)?.add(cells.iso3 ?? '');
    use?.years.add(Number(cells.year));
    count(id, 'numbers');
  }
  for (const { cells } of [...data.tables.checks, ...data.tables.episode_checks]) {
    if (cells.second_source_id) {
      count(cells.second_source_id, 'checks');
    }
  }
  for (const { cells } of data.tables.effects) {
    listOf(cells.source_ids ?? '').forEach(id => count(id, 'effects'));
  }
  // Names and groups come with the lists of countries and kinds of work.
  const named = new Set([...NAMES, ...data.countries.map(({ cells }) => cells.source_id ?? '')]);
  return {
    sources: data.tables.sources.flatMap(({ cells }): SourceUse[] => {
      const id = cells.source_id ?? '';
      const use = uses.get(id);
      const amount = counts.get(id) ?? { numbers: 0, checks: 0, effects: 0 };
      if (!use || (!counts.has(id) && !named.has(id))) {
        // Read once, but nothing in the app stands on it.
        return [];
      }
      const years = [...use.years];
      return [
        {
          id,
          title: cells.title ?? '',
          publisher: cells.publisher ?? '',
          url: cells.url ?? '',
          accessed: cells.accessed ?? '',
          licence: cells.licence ?? '',
          retrieval: serviceOf(id),
          indicators: [...use.indicators],
          places: use.places.size,
          guessed: [...use.guessed].filter(iso3 => !use.places.has(iso3)).length,
          ...(years.length > 0 && { years: [Math.min(...years), Math.max(...years)] as const }),
          ...amount,
        },
      ];
    }),
    packages: packagesIn(root).map(({ name, licence }) => ({ name, licence })),
  };
}

interface Package {
  readonly name: string;
  readonly version: string;
  readonly licence: string;
  readonly text: string;
}

interface Lock {
  readonly packages: Readonly<
    Record<
      string,
      {
        readonly version?: string;
        readonly license?: string;
        readonly dev?: boolean;
        readonly devOptional?: boolean;
      }
    >
  >;
}

/** The libraries that travel inside the app. Tools that only build it don't. */
export function packagesIn(root: string): Package[] {
  const { packages } = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8')) as Lock;
  return Object.entries(packages)
    .filter(
      ([path, { dev, devOptional }]) =>
        path !== '' && !dev && !devOptional && existsSync(join(root, path)),
    )
    .map(([path, { version = '', license = '' }]) => {
      const own = readdirSync(join(root, path)).find(file => /^licen[cs]e/i.test(file));
      return {
        name: path.replace(/^.*node_modules\//, ''),
        version,
        licence: license,
        text: own ? readFileSync(join(root, path, own), 'utf8').trim() : '',
      };
    });
}

/** Their licences ask that this text goes wherever the app goes. */
export function noticesOf(root: string): string {
  const font = join(root, 'src/design/fonts/OFL.txt');
  return [
    ...packagesIn(root).map(
      ({ name, version, licence, text }) => `${name} ${version} (${licence})\n\n${text}`,
    ),
    `Jost, the typeface (SIL Open Font License 1.1)\n\n${readFileSync(font, 'utf8').trim()}`,
    `Noto Sans Math, the typeface of the formulas (SIL Open Font License 1.1)\n\n${readFileSync(
      join(root, 'src/provenance/fonts/OFL.txt'),
      'utf8',
    ).trim()}`,
  ].join(`\n\n${'-'.repeat(80)}\n\n`);
}
