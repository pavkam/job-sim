/**
 * Builds the map outlines in public/map from Natural Earth (public domain).
 * Usage: node scripts/map/build-outlines.ts
 * The download goes to data/raw and is only parsed, never run.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import type { FeatureCollection, Geometry, MultiLineString, Polygon, MultiPolygon } from 'geojson';
import { quantize } from 'topojson-client';
import { topology } from 'topojson-server';
import { presimplify, simplify } from 'topojson-simplify';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { giveCrimeaBack, isInCrimea } from './crimea.ts';
import { writeCountries } from './split.ts';
import { fetchOpen } from '../data/lib/download.mjs';

const RELEASE = 'v5.1.2';
const BASE = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${RELEASE}/geojson`;
const RAW = `data/raw/natural-earth-${RELEASE}`;
const OUT = 'public/map';

/** Natural Earth leaves these out, because ISO has no code for them. The World Bank uses XKX for Kosovo. */
const EXTRA_CODES: Readonly<Record<string, string>> = { KOS: 'XKX' };
/** Nobody lives there for work, so it only takes room on the map. */
const LEFT_OUT = new Set(['ATA']);

interface NaturalEarthCountry {
  ADM0_A3: string;
  ISO_A3_EH: string;
  SOVEREIGNT: string;
  NAME: string;
  NAME_LONG: string;
  CONTINENT: string;
  SUBREGION: string;
  LABEL_X: number;
  LABEL_Y: number;
}

export interface OutlineProperties {
  /** ISO 3166-1 alpha-3, or null for a place that has no code and so no figures of its own. */
  iso3: string | null;
  name: string;
  continent: string;
  subregion: string;
  sovereign: string;
  label: [number, number];
}

async function load<G extends Geometry, P>(name: string): Promise<FeatureCollection<G, P>> {
  const path = `${RAW}/${name}.geojson`;
  try {
    return JSON.parse(await readFile(path, 'utf8')) as FeatureCollection<G, P>;
  } catch {
    const response = await fetchOpen(`${BASE}/${name}.geojson`);
    if (!response.ok) {
      throw new Error(`${name}: HTTP ${response.status}`);
    }
    await mkdir(RAW, { recursive: true });
    await writeFile(path, await response.text());
    return load(name);
  }
}

/** Some outlying places carry the code of their country. Only the country itself keeps it. */
function codeReader(
  all: readonly NaturalEarthCountry[],
): (p: NaturalEarthCountry) => string | null {
  const own = new Set(all.map(p => p.ADM0_A3));
  return p => {
    const extra = EXTRA_CODES[p.ADM0_A3];
    if (extra) {
      return extra;
    }
    const outlying = p.ADM0_A3 !== p.ISO_A3_EH && own.has(p.ISO_A3_EH);
    return /^[A-Z]{3}$/.test(p.ISO_A3_EH) && !outlying ? p.ISO_A3_EH : null;
  };
}

async function outlines(scale: '50m' | '10m', steps: number, smallestTriangle: number) {
  const raw = await load<Polygon | MultiPolygon, NaturalEarthCountry>(
    `ne_${scale}_admin_0_countries`,
  );
  const codeOf = codeReader(raw.features.map(f => f.properties));
  const countries: FeatureCollection<Polygon | MultiPolygon, OutlineProperties> = {
    type: 'FeatureCollection',
    features: raw.features
      .filter(f => !LEFT_OUT.has(f.properties.ADM0_A3))
      .map(f => ({
        type: 'Feature',
        geometry: f.geometry,
        properties: {
          iso3: codeOf(f.properties),
          name: f.properties.NAME_LONG,
          continent: f.properties.CONTINENT,
          subregion: f.properties.SUBREGION,
          sovereign: f.properties.SOVEREIGNT,
          label: [f.properties.LABEL_X, f.properties.LABEL_Y],
        },
      })),
  };
  const codes = countries.features.flatMap(f => f.properties.iso3 ?? []);
  const twice = codes.filter((code, i) => codes.indexOf(code) !== i);
  if (twice.length > 0) {
    throw new Error(`Codes used twice at ${scale}: ${twice.join(', ')}`);
  }
  let topo = topology({ countries }) as unknown as Topology<{
    countries: GeometryCollection<OutlineProperties>;
  }>;
  const crimeaBorder = giveCrimeaBack(topo);
  if (smallestTriangle > 0) {
    topo = simplify(presimplify(topo), smallestTriangle);
  }
  const small = quantize<{ countries: GeometryCollection<OutlineProperties> }>(topo, steps);
  const text = JSON.stringify(small);
  await writeFile(`${OUT}/world-${scale}.json`, text);
  console.log(scale, codes.length, 'countries with a code,', Math.round(text.length / 1024), 'KB');
  console.log(
    '  without a code:',
    countries.features.flatMap(f => (f.properties.iso3 ? [] : f.properties.name)).join(', '),
  );
  return { codes, topology: small, crimeaBorder };
}

/** Borders of states and provinces, one small file for each country: lines of [x, y, dx, dy, …] in 1/1000 degree. */
async function regions(codeByCountry: ReadonlyMap<string, string>, crimeaBorder: number[][][]) {
  const raw = await load<
    MultiLineString | { type: 'LineString'; coordinates: number[][] },
    { ADM0_A3: string }
  >('ne_10m_admin_1_states_provinces_lines');
  // What was a border of countries in the source is one of regions here.
  raw.features.push({
    type: 'Feature',
    properties: { ADM0_A3: 'UKR' },
    geometry: { type: 'MultiLineString', coordinates: crimeaBorder },
  });
  const byCode = new Map<string, number[][]>();
  for (const f of raw.features) {
    // A few records have no geometry, whatever their type says.
    if (!(f.geometry as Geometry | null)) {
      continue;
    }
    const lines =
      f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const code = lines.flat().every(isInCrimea) ? 'UKR' : codeByCountry.get(f.properties.ADM0_A3);
    if (!code) {
      continue;
    }
    const list = byCode.get(code) ?? [];
    byCode.set(code, list);
    for (const line of lines) {
      let px = 0;
      let py = 0;
      const packed: number[] = [];
      for (const [lon = 0, lat = 0] of line) {
        const x = Math.round(lon * 1000);
        const y = Math.round(lat * 1000);
        if (packed.length === 0 || Math.abs(x - px) + Math.abs(y - py) >= 12) {
          packed.push(x - px, y - py);
          px = x;
          py = y;
        }
      }
      const [lon = 0, lat = 0] = line.at(-1) ?? [];
      packed.push(Math.round(lon * 1000) - px, Math.round(lat * 1000) - py);
      list.push(packed);
    }
  }
  await rm(`${OUT}/regions`, { recursive: true, force: true });
  await mkdir(`${OUT}/regions`, { recursive: true });
  let total = 0;
  for (const [code, lines] of byCode) {
    const text = JSON.stringify(lines);
    total += text.length;
    await writeFile(`${OUT}/regions/${code}.json`, text);
  }
  await writeFile(`${OUT}/regions/index.json`, JSON.stringify([...byCode.keys()].sort()));
  console.log('regions', byCode.size, 'countries,', Math.round(total / 1024), 'KB');
}

await mkdir(OUT, { recursive: true });
const world = await outlines('50m', 1e5, 0);
const fine = await outlines('10m', 1e6, 2e-5);
await writeCountries(fine.topology, `${OUT}/countries`);
const raw = await load<Polygon | MultiPolygon, NaturalEarthCountry>('ne_50m_admin_0_countries');
const codeOf = codeReader(raw.features.map(f => f.properties));
await regions(
  new Map(
    raw.features.flatMap(f => {
      const code = codeOf(f.properties);
      return code && world.codes.includes(code) ? [[f.properties.ADM0_A3, code] as const] : [];
    }),
  ),
  fine.crimeaBorder,
);
