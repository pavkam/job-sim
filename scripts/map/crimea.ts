/**
 * Natural Earth draws who controls a place, so it has Crimea with Russia. The app draws the borders that the
 * General Assembly of the UN affirmed in resolution 68/262, so here Crimea goes back to Ukraine.
 */
import { mergeArcs } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';

interface Coded {
  readonly iso3: string | null;
}

type World<P extends Coded> = Topology<{ countries: GeometryCollection<P> }>;

const BOX = { west: 32.4, south: 44.3, east: 36.7, north: 46.3 };

export const isInCrimea = ([lon = 0, lat = 0]: readonly number[]): boolean =>
  lon > BOX.west && lon < BOX.east && lat > BOX.south && lat < BOX.north;

/** The rings of a country as lists of lines, one list for each piece of land. */
function piecesOf<P extends Coded>(world: World<P>, iso3: string) {
  const { geometries } = world.objects.countries;
  const index = geometries.findIndex(
    ({ properties }) => properties && 'iso3' in properties && properties.iso3 === iso3,
  );
  const geometry = geometries[index];
  if (geometry?.type !== 'MultiPolygon') {
    throw new Error('Russia and Ukraine both have several pieces of land on this map');
  }
  return { index, geometry, pieces: geometry.arcs };
}

const lineOf = (arc: number) => (arc < 0 ? ~arc : arc);

/** Moves Crimea in place, before anything is simplified. Gives the border that is gone, as lines of [lon, lat]. */
export function giveCrimeaBack<P extends Coded>(world: World<P>): number[][][] {
  const russia = piecesOf(world, 'RUS');
  const ukraine = piecesOf(world, 'UKR');
  const isCrimea = (piece: number[][]) =>
    piece.flat().every(arc => world.arcs[lineOf(arc)]!.every(isInCrimea));
  const crimea = russia.pieces.filter(isCrimea);
  if (crimea.length !== 1) {
    throw new Error(`Crimea should be one piece of land, not ${crimea.length}`);
  }
  const its = new Set(crimea.flat(2).map(lineOf));
  const border = ukraine.pieces
    .flat(2)
    .map(lineOf)
    .filter(arc => its.has(arc));
  if (border.length === 0) {
    throw new Error('Crimea and Ukraine have no border in common');
  }
  const whole = mergeArcs(world, [
    { type: 'MultiPolygon', arcs: ukraine.pieces },
    { type: 'MultiPolygon', arcs: crimea },
  ] as unknown as Parameters<typeof mergeArcs>[1]);
  const { geometries } = world.objects.countries;
  geometries[ukraine.index] = { ...ukraine.geometry, arcs: whole.arcs };
  geometries[russia.index] = {
    ...russia.geometry,
    arcs: russia.pieces.filter(piece => !isCrimea(piece)),
  };
  return border.map(arc => world.arcs[arc]!);
}
