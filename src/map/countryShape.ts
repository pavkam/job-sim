/** One country as canvas paths, fitted to a box. For any drawing that needs a country in the middle. */
import { WORLD } from '../contract';
import {
  frameOf,
  loadCountry,
  loadOutlines,
  loadRegions,
  projectAll,
  type Frame,
  type Outline,
} from './outlines';
import { distance, equalEarth, type Point } from './projection';

export interface CountryShape {
  readonly outline: Path2D;
  /** Borders of states and provinces, or null when there are none. */
  readonly regions: Path2D | null;
  /** Pixels for a place on the globe. */
  project(lon: number, lat: number): Point;
}

export interface Fit {
  readonly width: number;
  readonly height: number;
  readonly padding?: number;
  /** Leaves out what lies beyond the main land, which the edge of the box would cut, as Alaska beside the other states. */
  readonly uncut?: boolean;
}

const WORLD_FRAME: Frame = {
  projection: equalEarth,
  // Cape Horn to the north of Greenland: Antarctica is not on our map.
  box: { x0: -2.72, y0: -1.31, x1: 2.72, y1: 0.98 },
};

/** How high the world is drawn for its width. */
export const WORLD_FLATNESS =
  (WORLD_FRAME.box.y1 - WORLD_FRAME.box.y0) / (WORLD_FRAME.box.x1 - WORLD_FRAME.box.x0);

export async function countryShape(
  iso3: string,
  { width, height, padding = 0, uncut = false }: Fit,
): Promise<CountryShape> {
  const whole = iso3 === WORLD;
  const own = await (whole ? loadOutlines('50m') : loadCountry(iso3));
  const [first] = own;
  if (!first) {
    throw new Error(`No outline for ${iso3}`);
  }
  const frame = whole ? WORLD_FRAME : frameOf(first);
  const { box, projection } = frame;
  const scale = Math.min(
    (width - 2 * padding) / (box.x1 - box.x0),
    (height - 2 * padding) / (box.y1 - box.y0),
  );
  const dx = width / 2 - (scale * (box.x0 + box.x1)) / 2;
  const dy = height / 2 - (scale * (box.y0 + box.y1)) / 2;
  const project = (lon: number, lat: number): Point => {
    const [x, y] = projection.project(lon, lat);
    return [x * scale + dx, y * scale + dy];
  };
  const pixels = { centre: projection.centre, project };
  const ends = {
    x0: box.x0 * scale + dx,
    y0: box.y0 * scale + dy,
    x1: box.x1 * scale + dx,
    y1: box.y1 * scale + dy,
  };
  const trace = (list: readonly Outline[]) => {
    const path = new Path2D();
    for (const { rings } of list) {
      for (const ring of rings) {
        if (!projection.centre || distance(ring.middle, projection.centre) < 80) {
          const line = projectAll(ring.degrees, pixels);
          if (!uncut || isInside(line, ends)) {
            addLine(path, line);
            path.closePath();
          }
        }
      }
    }
    return path;
  };
  const borders = whole ? [] : await loadRegions(iso3);
  let regions: Path2D | null = null;
  if (borders.length > 0) {
    regions = new Path2D();
    for (const line of borders) {
      addLine(regions, projectAll(line, pixels));
    }
  }
  return {
    outline: trace(own),
    regions,
    project,
  };
}

/** Up to a pixel outside still counts, for rounding. */
const isInside = (flat: Float32Array, { x0, y0, x1, y1 }: Frame['box']) =>
  flat.every((at, i) =>
    i % 2 === 0 ? at >= x0 - 1 && at <= x1 + 1 : at >= y0 - 1 && at <= y1 + 1,
  );

function addLine(path: Path2D, flat: Float32Array): void {
  for (let i = 0; i < flat.length; i += 2) {
    if (i === 0) {
      path.moveTo(flat[0]!, flat[1]!);
    } else {
      path.lineTo(flat[i]!, flat[i + 1]!);
    }
  }
}
