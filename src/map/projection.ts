/**
 * Two projections that both show areas truthfully and at the same scale, so a map can turn from one into the other:
 * Equal Earth for the whole world, and Lambert's azimuthal one around a country, which shows that country without distortion.
 * Coordinates are on a sphere of radius 1 with y pointing down, as on a canvas.
 */

export type Point = readonly [x: number, y: number];

export interface Projection {
  /** Where the map is centred and true to shape, or null for the whole world. */
  readonly centre: Point | null;
  project(lon: number, lat: number): Point;
}

const RAD = Math.PI / 180;
const M = Math.sqrt(3) / 2;
const [A1, A2, A3, A4] = [1.340264, -0.081106, 0.000893, 0.003796] as const;

function projectEqualEarth(lon: number, lat: number): Point {
  const l = Math.asin(M * Math.sin(lat * RAD));
  const l2 = l * l;
  const l6 = l2 * l2 * l2;
  const x = (lon * RAD * Math.cos(l)) / (M * (A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2)));
  return [x, -l * (A1 + A2 * l2 + l6 * (A3 + A4 * l2))];
}

/** Šavrič, Patterson and Jenny, 2018. */
export const equalEarth: Projection = { centre: null, project: projectEqualEarth };

/** Centred on a place, and laid over the world map so that this place stays where it is. */
export function around(centre: Point): Projection {
  const [lon0, lat0] = centre;
  const sin0 = Math.sin(lat0 * RAD);
  const cos0 = Math.cos(lat0 * RAD);
  const [dx, dy] = projectEqualEarth(lon0, lat0);
  return {
    centre,
    project(lon, lat) {
      const sin = Math.sin(lat * RAD);
      const cos = Math.cos(lat * RAD);
      const turn = Math.cos((lon - lon0) * RAD);
      // The far side of the globe runs to the rim. Exactly opposite has no direction, hence the floor.
      const k = Math.sqrt(2 / Math.max(1e-6, 1 + sin0 * sin + cos0 * cos * turn));
      return [
        dx + k * cos * Math.sin((lon - lon0) * RAD),
        dy - k * (cos0 * sin - sin0 * cos * turn),
      ];
    },
  };
}

/** Angle between two places seen from the middle of the globe, in degrees. */
export function distance([lon1, lat1]: Point, [lon2, lat2]: Point): number {
  const cos =
    Math.sin(lat1 * RAD) * Math.sin(lat2 * RAD) +
    Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.cos((lon1 - lon2) * RAD);
  return Math.acos(Math.min(1, Math.max(-1, cos))) / RAD;
}

export interface Box {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

export function boxOf(points: ArrayLike<number>): Box {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i < points.length; i += 2) {
    x0 = Math.min(x0, points[i]!);
    x1 = Math.max(x1, points[i]!);
    y0 = Math.min(y0, points[i + 1]!);
    y1 = Math.max(y1, points[i + 1]!);
  }
  return { x0, y0, x1, y1 };
}

export function joinBoxes(boxes: readonly Box[]): Box {
  return {
    x0: Math.min(...boxes.map(b => b.x0)),
    y0: Math.min(...boxes.map(b => b.y0)),
    x1: Math.max(...boxes.map(b => b.x1)),
    y1: Math.max(...boxes.map(b => b.y1)),
  };
}
