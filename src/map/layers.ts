/** The outlines of the world at the levels of detail in which the map draws them. */
import { loadOutlines, projectAll, type Outline, type Ring } from './outlines';
import { boxOf, distance, type Box, type Projection } from './projection';

/** Parts further from the middle than this are left out of a country's view: they lie on the far side of the globe. */
export const FAR = 85;

/** Positions of a ring under a projection, with their box. */
interface Placed {
  readonly points: Float32Array;
  readonly box: Box;
}

/** A layer of outlines in one level of detail. */
export class Layer {
  readonly outlines: readonly Outline[];
  private readonly placed = new WeakMap<Projection, Map<Ring, Placed>>();
  private readonly paths = new WeakMap<Projection, Map<Outline, Path2D>>();

  constructor(outlines: readonly Outline[]) {
    this.outlines = outlines;
  }

  place(ring: Ring, projection: Projection): Placed {
    let known = this.placed.get(projection);
    if (!known) {
      known = new Map();
      this.placed.set(projection, known);
    }
    let placed = known.get(ring);
    if (!placed) {
      const points = projectAll(ring.degrees, projection);
      placed = { points, box: boxOf(points) };
      known.set(ring, placed);
    }
    return placed;
  }

  /** The path of a country at rest, kept for the next frames. */
  path(outline: Outline, projection: Projection): Path2D {
    let known = this.paths.get(projection);
    if (!known) {
      known = new Map();
      this.paths.set(projection, known);
    }
    let path = known.get(outline);
    if (!path) {
      path = new Path2D();
      for (const ring of outline.rings) {
        if (!isFar(ring, projection)) {
          trace(path, this.place(ring, projection).points);
        }
      }
      known.set(outline, path);
    }
    return path;
  }
}

export function isFar(ring: Ring, { centre }: Projection): boolean {
  return centre !== null && distance(ring.middle, centre) > FAR;
}

export function trace(path: Path2D, points: Float32Array): void {
  path.moveTo(points[0]!, points[1]!);
  for (let i = 2; i < points.length; i += 2) {
    path.lineTo(points[i]!, points[i + 1]!);
  }
  path.closePath();
}

/** Leaves out the points that make no difference at the size of the whole world. */
function thin(outlines: readonly Outline[], step: number): Outline[] {
  return outlines.map(outline => ({
    ...outline,
    rings: outline.rings.map(ring => {
      const kept: number[] = [];
      let [px, py] = [Infinity, Infinity];
      for (let i = 0; i < ring.degrees.length; i += 2) {
        const [x, y] = [ring.degrees[i]!, ring.degrees[i + 1]!];
        if (Math.abs(x - px) + Math.abs(y - py) >= step || i === ring.degrees.length - 2) {
          kept.push(x, y);
          [px, py] = [x, y];
        }
      }
      return kept.length >= 8 ? { ...ring, degrees: Float32Array.from(kept) } : ring;
    }),
  }));
}

/** What every map of the world needs. */
export interface Layers {
  readonly world: Layer;
  /** For the size at which the whole world is seen. */
  readonly rough: Layer;
}

let layers: Layers | null = null;

/** Null until they have been loaded once. After that a new map can be drawn in the same moment. */
export const layersNow = (): Layers | null => layers;

export async function loadLayers(): Promise<Layers> {
  const outlines = await loadOutlines('50m');
  layers ??= { world: new Layer(outlines), rough: new Layer(thin(outlines, 0.22)) };
  return layers;
}
