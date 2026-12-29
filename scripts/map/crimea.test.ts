import { readFileSync } from 'node:fs';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { describe, expect, it } from 'vitest';

type World = Topology<{ countries: GeometryCollection<{ iso3: string | null }> }>;

const read = (name: string): World =>
  JSON.parse(readFileSync(`public/map/${name}.json`, 'utf8')) as World;

const ownersOf = (world: World, place: [number, number]) =>
  feature(world, world.objects.countries)
    .features.filter(country => geoContains(country, place))
    .map(({ properties }) => properties.iso3);

const PLACES: [string, [number, number]][] = [
  ['Simferopol', [34.1, 44.95]],
  ['Dzhankoi', [34.39, 45.71]],
  ['Kerch', [36.3, 45.3]],
  ['Kherson', [33.2, 46.5]],
];

describe.each(['world-50m', 'world-10m'])('Crimea in %s', name => {
  const world = read(name);

  it.each(PLACES)('%s is in Ukraine and nowhere else', (_, place) => {
    expect(ownersOf(world, place)).toEqual(['UKR']);
  });

  it('leaves the rest of Russia where it was', () => {
    expect(ownersOf(world, [38.98, 45.04]), 'Krasnodar').toEqual(['RUS']);
    expect(ownersOf(world, [20.9, 54.65]), 'Kaliningrad').toEqual(['RUS']);
  });
});

it('is in the file of Ukraine alone', () => {
  expect(ownersOf(read('countries/UKR'), [34.1, 44.95])).toEqual(['UKR']);
  expect(ownersOf(read('countries/RUS'), [34.1, 44.95])).toEqual([]);
});
