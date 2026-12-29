/** The shapes of the countries, as built by scripts/map/build-outlines.ts. */
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import {
  around,
  boxOf,
  distance,
  joinBoxes,
  type Box,
  type Point,
  type Projection,
} from './projection';

/** One closed line. Holes are rings of their own, drawn in the opposite direction. */
export interface Ring {
  /** lon, lat, lon, lat, … in degrees */
  readonly degrees: Float32Array;
  readonly middle: Point;
  /** Size on a sphere of radius 1. Holes count as nothing. */
  readonly area: number;
  /** Runs along the 180th meridian, where the map is cut but the country is not. */
  readonly cut: boolean;
}

export interface Outline {
  /** Null for a place without an ISO code, which has no figures of its own. */
  readonly iso3: string | null;
  readonly name: string;
  readonly continent: string;
  readonly subregion: string;
  readonly sovereign: string;
  readonly label: Point;
  readonly rings: readonly Ring[];
}

/** 50m is for the world, 10m for looking at one country. */
export type Scale = '50m' | '10m';

interface Properties {
  iso3: string | null;
  name: string;
  continent: string;
  subregion: string;
  sovereign: string;
  label: [number, number];
}

export type WorldTopology = Topology<{ countries: GeometryCollection<Properties> }>;

export function readOutlines(topology: WorldTopology): Outline[] {
  return feature(topology, topology.objects.countries).features.map(({ geometry, properties }) => {
    let polygons: number[][][][] = [];
    if (geometry.type === 'Polygon') {
      polygons = [geometry.coordinates];
    } else if (geometry.type === 'MultiPolygon') {
      polygons = geometry.coordinates;
    }
    return { ...properties, rings: polygons.flatMap(rings => rings.map(readRing)) };
  });
}

function readRing(line: readonly number[][], index: number): Ring {
  const degrees = Float32Array.from(line.flatMap(([lon = 0, lat = 0]) => [lon, lat]));
  const box = boxOf(degrees);
  const middle: Point = [(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2];
  const cut = box.x0 <= -179.99 || box.x1 >= 179.99;
  return { degrees, middle, area: index === 0 ? areaOf(degrees, middle) : 0, cut };
}

function areaOf(degrees: Float32Array, middle: Point): number {
  const flat = projectAll(degrees, around(middle));
  let twice = 0;
  for (let i = 0, j = flat.length - 2; i < flat.length; j = i, i += 2) {
    twice += flat[j]! * flat[i + 1]! - flat[i]! * flat[j + 1]!;
  }
  return Math.abs(twice) / 2;
}

export function projectAll(degrees: Float32Array, projection: Projection): Float32Array {
  const flat = new Float32Array(degrees.length);
  for (let i = 0; i < degrees.length; i += 2) {
    const [x, y] = projection.project(degrees[i]!, degrees[i + 1]!);
    flat[i] = x;
    flat[i + 1] = y;
  }
  return flat;
}

export interface Frame {
  readonly projection: Projection;
  /** What to fit on screen, in the coordinates of `projection`. */
  readonly box: Box;
}

/**
 * What people picture when they think of a country: its largest landmass and the parts near it. Far islands and
 * outlying regions stay on the map but do not make the country small.
 */
export function frameOf(outline: Outline): Frame {
  let frame = frames.get(outline);
  if (!frame) {
    frame = findFrame(outline);
    frames.set(outline, frame);
  }
  return frame;
}

/** Kept, because drawings recognise a projection they have already computed by its identity. */
const frames = new WeakMap<Outline, Frame>();

function findFrame(outline: Outline): Frame {
  const byArea = [...outline.rings].filter(r => r.area > 0).sort((a, b) => b.area - a.area);
  const main = byArea[0];
  if (!main) {
    const projection = around(outline.label);
    const [x, y] = projection.project(...outline.label);
    return { projection, box: { x0: x - 0.01, y0: y - 0.01, x1: x + 0.01, y1: y + 0.01 } };
  }
  const reach = (ring: Ring) => {
    const box = boxOf(ring.degrees);
    return distance([box.x0, ring.middle[1]], [box.x1, ring.middle[1]]) / 2 + (box.y1 - box.y0) / 2;
  };
  const size = reach(main);
  const near = byArea.filter(ring => {
    const gap = distance(ring.middle, main.middle) - (size + reach(ring)) / 2;
    return ring === main || gap < size * 0.2 || (ring.area > main.area * 0.25 && gap < size * 3);
  });
  // The middle of the landmass, weighted by size, found on the globe so that the 180th meridian does no harm.
  let [x, y, z] = [0, 0, 0];
  const rad = Math.PI / 180;
  for (const { middle, area } of near) {
    x += area * Math.cos(middle[1] * rad) * Math.cos(middle[0] * rad);
    y += area * Math.cos(middle[1] * rad) * Math.sin(middle[0] * rad);
    z += area * Math.sin(middle[1] * rad);
  }
  const projection = around([Math.atan2(y, x) / rad, Math.atan2(z, Math.hypot(x, y)) / rad]);
  return { projection, box: joinBoxes(near.map(r => boxOf(projectAll(r.degrees, projection)))) };
}

const MAP_FILES = `${import.meta.env.BASE_URL}map`;

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${MAP_FILES}/${path}`);
  if (!response.ok) {
    throw new Error(`${path}: HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

const loaded = new Map<string, Promise<unknown>>();

/** Loads once. A failed load is forgotten, so that the next call tries again. */
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  const known = loaded.get(key) as Promise<T> | undefined;
  if (known) {
    return known;
  }
  const fresh = load();
  loaded.set(key, fresh);
  fresh.catch(() => loaded.delete(key));
  return fresh;
}

export function loadOutlines(scale: Scale): Promise<Outline[]> {
  return once(scale, async () =>
    readOutlines(await fetchJson<WorldTopology>(`world-${scale}.json`)),
  );
}

/** The fine outline of one country alone. */
export function loadCountry(iso3: string): Promise<Outline[]> {
  return once(`countries/${iso3}`, async () =>
    readOutlines(await fetchJson<WorldTopology>(`countries/${iso3}.json`)),
  );
}

/** Borders of states and provinces as lines of degrees. Empty for the countries that have none. */
export function loadRegions(iso3: string): Promise<Float32Array[]> {
  return once(`regions/${iso3}`, async () => {
    const known = await once('regions', () => fetchJson<string[]>('regions/index.json'));
    if (!known.includes(iso3)) {
      return [];
    }
    return (await fetchJson<number[][]>(`regions/${iso3}.json`)).map(unpackLine);
  });
}

/** Lines are stored as steps of 1/1000 degree from point to point. */
export function unpackLine(packed: readonly number[]): Float32Array {
  const line = new Float32Array(packed.length);
  let [x, y] = [0, 0];
  for (let i = 0; i < packed.length; i += 2) {
    x += packed[i]!;
    y += packed[i + 1]!;
    line[i] = x / 1000;
    line[i + 1] = y / 1000;
  }
  return line;
}
