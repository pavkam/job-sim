/** One small file for each country out of the fine map of the world, for screens that show a single country. */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import type { GeometryCollection, Topology } from 'topojson-specification';

type World = Topology<{ countries: GeometryCollection<{ iso3: string | null }> }>;
type Arcs = number | readonly Arcs[];

const codeOf = (geometry: World['objects']['countries']['geometries'][number]): string | null =>
  geometry.properties && 'iso3' in geometry.properties ? geometry.properties.iso3 : null;

/** The same country with only the lines that it needs. */
export function only(world: World, iso3: string): World {
  const { geometries } = world.objects.countries;
  const kept: number[] = [];
  const renumber = (arcs: Arcs): Arcs => {
    if (typeof arcs !== 'number') {
      return arcs.map(renumber);
    }
    // A line that is walked backwards has the number ~index.
    const index = arcs < 0 ? ~arcs : arcs;
    if (!kept.includes(index)) {
      kept.push(index);
    }
    const now = kept.indexOf(index);
    return arcs < 0 ? ~now : now;
  };
  const own = geometries
    .filter(geometry => codeOf(geometry) === iso3)
    .map(geometry =>
      'arcs' in geometry ? { ...geometry, arcs: renumber(geometry.arcs) } : geometry,
    ) as typeof geometries;
  return {
    type: 'Topology',
    ...(world.transform && { transform: world.transform }),
    objects: { countries: { type: 'GeometryCollection', geometries: own } },
    arcs: kept.map(index => world.arcs[index]!),
  };
}

export async function writeCountries(world: World, folder: string): Promise<void> {
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
  const codes = world.objects.countries.geometries.flatMap(geometry => codeOf(geometry) ?? []);
  await Promise.all(
    codes.map(code => writeFile(`${folder}/${code}.json`, JSON.stringify(only(world, code)))),
  );
  console.log('one file each for', codes.length, 'countries');
}
