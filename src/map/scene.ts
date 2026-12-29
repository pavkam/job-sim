/**
 * Draws the world map on a canvas and moves its camera. Knows nothing about React.
 *
 * Flying into a country does two things at once: the camera closes in, and the map turns from the world projection into one
 * centred on that country, so that it arrives in its true shape. Both projections show areas at the same scale, therefore
 * every point can travel in a straight line between them.
 */
import { interpolateRgb, interpolateZoom, type ZoomView } from 'd3-interpolate';
import { placeOf } from '../app/bigScreen';
import {
  frameOf,
  loadCountry,
  loadOutlines,
  loadRegions,
  type Outline,
  type Ring,
  type Scale,
} from './outlines';
import { FAR, isFar, Layer, layersNow, loadLayers, trace } from './layers';
import { distance, equalEarth, type Box, type Point, type Projection } from './projection';

export interface Inset {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export interface Look {
  /** Water and borders. */
  readonly ground: string;
  /** A country without a figure. */
  readonly none: string;
  /** Around a country without a figure. */
  readonly noneLine: string;
  /** The country under the pointer and the chosen one. */
  readonly chosen: string;
  /** Borders of states and provinces inside the chosen country. */
  readonly region: string;
  readonly hatch: string;
}

export interface Paint {
  readonly colour: string;
  /** Our own estimate. It gets a fine diagonal hatch. */
  readonly estimated: boolean;
}

export interface Target {
  readonly iso3: string;
  /** Pixels from the top left corner of the canvas. */
  readonly x: number;
  readonly y: number;
}

/** The world with a little water around it. Antarctica is left out. */
const WORLD_BOX: Box = { x0: -2.74, y0: -1.33, x1: 2.74, y1: 1 };
const NO_INSET: Inset = { left: 0, top: 0, right: 0, bottom: 0 };
/** Below this size on screen a country also gets a dot, so that small states can be seen and hit. */
const DOT_BELOW = 5;
const DOT_RADIUS = 2.6;
const HIT_RADIUS = 9;
/** Outline of a marked country (DESIGN.md: white, 2.5 px). */
const MARK = '#ffffff';

/** Mixes two colours written as #rrggbb. Other forms switch half way. */
export function mixColour(from: string, to: string, t: number): string {
  const parse = (colour: string) =>
    /^#[0-9a-f]{6}$/i.test(colour)
      ? [1, 3, 5].map(i => Number.parseInt(colour.slice(i, i + 2), 16))
      : null;
  const a = parse(from);
  const b = parse(to);
  if (!a || !b) {
    return t < 0.5 ? from : to;
  }
  return `#${a
    .map((v, i) =>
      Math.round(v + (b[i]! - v) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}
const LARGEST_ZOOM = 14;
/** Milliseconds, as --slow in src/design/tokens.css. */
const FLIGHT = 700;
/**
 * A flight goes on by at most this much from one frame to the next. Where a frame comes late, it takes longer instead of
 * jumping ahead of the figures, which would leave the country alone on an empty sea.
 */
const LONGEST_STEP = 40;
/** The part of the flight home after which all other countries are there. */
const NEIGHBOURS_BACK = 0.35;

interface Flight {
  /** Milliseconds that it has flown, and when that was drawn. */
  flown: number;
  drawnAt: number | null;
  readonly duration: number;
  readonly view: (t: number) => ZoomView;
  readonly fromInset: Inset;
  readonly toInset: Inset;
  readonly fromOthers: number;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export class MapScene {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly look: Look;
  private readonly layers: { rough?: Layer; world?: Layer; fine?: Layer } = { ...layersNow() };

  private width = 1;
  private height = 1;
  private pixelRatio = 1;
  private inset: Inset = NO_INSET;
  /** Longitude and latitude in the middle when the world fills the height of its room and runs over its sides. */
  private start: Point | null = null;
  /** Middle of the free part of the canvas, and how much of the map is as wide as that part. */
  private view: ZoomView = [0, 0, 1];
  private from: Projection = equalEarth;
  private to: Projection = equalEarth;
  /** 0 when the map shows `from`, 1 when it shows `to`. */
  private turned = 1;
  /** How much of the other countries can be seen: 1 on the world map, 0 once a country stands alone. */
  private others = 1;
  private flight: Flight | null = null;
  /** It has shown something, so from now on it flies. The first place is simply there. */
  private isPlaced = false;

  private focus: string | null = null;
  /** The country that the map flies away from. It takes on the colour that it has among the others. */
  private left: string | null = null;
  private hovered: string | null = null;
  private regions: { iso3: string; lines: Float32Array[]; since: number } | null = null;
  private colours: ReadonlyMap<string, Paint> = new Map();
  /** Colours a moment ago, while they fade into the new ones. */
  private fade: {
    readonly from: ReadonlyMap<string, string>;
    readonly start: number;
    readonly duration: number;
  } | null = null;
  private drawnAt = 0;
  /** Countries drawn with a white outline, such as those in unrest. */
  private marked: ReadonlySet<string> = new Set();
  private hatch: CanvasPattern | null = null;
  /** The chosen country, finely drawn. */
  private close: { iso3: string; layer: Layer } | null = null;
  private wantsFine = false;
  private frame = 0;
  private stopped = false;

  constructor(canvas: HTMLCanvasElement, look: Look) {
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('This browser has no 2D canvas');
    }
    this.canvas = canvas;
    this.context = context;
    this.look = look;
  }

  /** The countries, or none until they are loaded. */
  get outlines(): readonly Outline[] {
    return this.layers.world?.outlines ?? [];
  }

  /** Resolves when the map can be seen, still without the fine outlines. */
  async load(): Promise<readonly Outline[]> {
    Object.assign(this.layers, await loadLayers());
    this.redraw();
    return this.outlines;
  }

  /** Every country finely, for zooming into the world. They are large, so they wait until someone does. */
  async loadFine(): Promise<void> {
    if (this.wantsFine) {
      return;
    }
    this.wantsFine = true;
    try {
      await loadOutlines('50m');
      this.layers.fine = new Layer(await loadOutlines('10m' satisfies Scale));
      this.redraw();
    } catch {
      // The map of the world still serves, only less finely. The next touch tries again.
      this.wantsFine = false;
    }
  }

  stop(): void {
    this.stopped = true;
    cancelAnimationFrame(this.frame);
  }

  resize(width: number, height: number, pixelRatio: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.pixelRatio = pixelRatio;
    this.hatch = null;
    this.canvas.width = Math.round(this.width * pixelRatio);
    this.canvas.height = Math.round(this.height * pixelRatio);
    // A flight that is cut short has already chosen its room.
    this.inset = this.flight?.toInset ?? this.inset;
    this.flight = null;
    this.turned = 1;
    const outline = this.outlineOf(this.focus);
    this.to = outline ? frameOf(outline).projection : equalEarth;
    this.others = outline ? 0 : 1;
    this.view = this.homeOf(this.focus, this.inset);
    if (outline && this.focus) {
      this.fetchDetail(this.focus);
    }
    // Changing its size empties a canvas. Drawing in the same step keeps it from flashing.
    this.draw(performance.now());
  }

  /** New colours, faded in over `fadeMs` from the ones on screen. */
  setColours(colours: ReadonlyMap<string, Paint>, fadeMs = 0): void {
    const now = performance.now();
    this.drawnAt = now;
    const from = new Map<string, string>();
    for (const iso3 of new Set([...this.colours.keys(), ...colours.keys()])) {
      from.set(iso3, this.colourOf(iso3) ?? this.look.none);
    }
    this.colours = colours;
    this.fade = fadeMs > 0 ? { from, start: now, duration: fadeMs } : null;
    this.redraw();
  }

  setMarked(marked: ReadonlySet<string>): void {
    this.marked = marked;
    this.redraw();
  }

  /** The colour of a country as drawn now, between the old and the new one while they fade. */
  private colourOf(iso3: string | null): string | undefined {
    const target = iso3 ? this.colours.get(iso3)?.colour : undefined;
    const { fade } = this;
    if (!fade || !iso3) {
      return target;
    }
    const t = clamp((this.drawnAt - fade.start) / fade.duration, 0, 1);
    return mixColour(fade.from.get(iso3) ?? this.look.none, target ?? this.look.none, t);
  }

  setHovered(iso3: string | null): void {
    if (this.hovered !== iso3) {
      this.hovered = iso3;
      this.redraw();
    }
  }

  /** Flies to a country, or back to the whole world for null. */
  show(iso3: string | null, inset: Inset, animate: boolean, start: Point | null = null): void {
    this.start = start;
    const flies = animate && this.isPlaced;
    this.isPlaced = true;
    if (!this.layers.world) {
      this.focus = iso3;
      this.inset = inset;
      return;
    }
    const same = iso3 === this.focus;
    this.left = iso3 === null ? this.focus : null;
    this.focus = iso3;
    const outline = this.outlineOf(iso3);
    if (!same || (outline && !this.to.centre)) {
      this.from = this.current();
      this.to = outline ? frameOf(outline).projection : equalEarth;
      this.turned = 0;
    }
    const goal = this.homeOf(iso3, inset);
    const view = interpolateZoom(this.view, goal);
    this.flight = {
      flown: 0,
      drawnAt: null,
      duration: flies ? FLIGHT : 0,
      view: t => (t >= 1 ? goal : view(t)),
      fromInset: this.inset,
      toInset: inset,
      fromOthers: this.others,
    };
    if (outline && iso3) {
      this.fetchDetail(iso3);
    }
    if (flies) {
      this.redraw();
    } else {
      this.draw(performance.now());
    }
  }

  /** Zooms towards a point on the canvas. Only while the whole world is shown. */
  zoomBy(factor: number, x: number, y: number): void {
    if (this.focus || this.flight) {
      return;
    }
    const home = this.homeOf(null, this.inset);
    const [cx, cy, size] = this.view;
    const next = clamp(size / factor, home[2] / LARGEST_ZOOM, home[2]);
    const { scale, dx, dy } = this.placement();
    const [mx, my] = [(x - dx) / scale, (y - dy) / scale];
    this.moveTo([mx + (cx - mx) * (next / size), my + (cy - my) * (next / size), next]);
  }

  panBy(x: number, y: number): void {
    if (this.focus || this.flight) {
      return;
    }
    const { scale } = this.placement();
    const [cx, cy, size] = this.view;
    this.moveTo([cx - x / scale, cy - y / scale, size]);
  }

  /** The country under a point on the canvas. Small ones win when they are close enough. */
  hit(x: number, y: number, radius = HIT_RADIUS): string | null {
    const layer = this.layers.world;
    if (!layer || this.flight) {
      return null;
    }
    const { scale, dx, dy } = this.placement();
    const [mx, my] = [(x - dx) / scale, (y - dy) / scale];
    let inside: string | null = null;
    let nearest: string | null = null;
    let gap = radius / scale;
    for (const outline of layer.outlines) {
      if (!outline.iso3) {
        continue;
      }
      if (this.isSmall(layer, outline, scale)) {
        const [px, py] = this.to.project(...outline.label);
        const away = Math.hypot(px - mx, py - my);
        if (away < gap) {
          gap = away;
          nearest = outline.iso3;
        }
      }
      if (!inside && this.contains(layer, outline, mx, my)) {
        inside = outline.iso3;
      }
    }
    return nearest ?? inside;
  }

  /** Where a country's name would stand, in pixels, or null when that is off the canvas. */
  positionOf(iso3: string): Point | null {
    const outline = this.outlineOf(iso3);
    if (!outline) {
      return null;
    }
    const { scale, dx, dy } = this.placement();
    const [x, y] = this.to.project(...outline.label);
    const [px, py] = [x * scale + dx, y * scale + dy];
    return px >= 0 && py >= 0 && px <= this.width && py <= this.height ? [px, py] : null;
  }

  private moveTo([x, y, size]: ZoomView): void {
    const home = this.homeOf(null, this.inset)[2];
    const { x0, y0, x1, y1 } = WORLD_BOX;
    const [hx, hy] = [(x0 + x1) / 2, (y0 + y1) / 2];
    // The further in, the further one may go from the middle. Fully zoomed out the map stands still.
    const roomX = Math.max(0, (Math.max(home, x1 - x0) - size) / 2);
    const ratio = this.freeHeight(this.inset) / this.freeWidth(this.inset);
    const roomY = Math.max(0, ((home - size) / 2) * ratio);
    this.view = [clamp(x, hx - roomX, hx + roomX), clamp(y, hy - roomY, hy + roomY), size];
    this.redraw();
  }

  private outlineOf(iso3: string | null): Outline | undefined {
    return iso3 ? this.layers.world?.outlines.find(outline => outline.iso3 === iso3) : undefined;
  }

  private freeWidth(inset: Inset): number {
    return Math.max(80, this.width - inset.left - inset.right);
  }

  private freeHeight(inset: Inset): number {
    return Math.max(80, this.height - inset.top - inset.bottom);
  }

  private homeOf(iso3: string | null, inset: Inset): ZoomView {
    const outline = this.outlineOf(iso3);
    const box = outline ? frameOf(outline).box : WORLD_BOX;
    const [wide, high] = [box.x1 - box.x0, box.y1 - box.y0];
    const [width, height] = [this.freeWidth(inset), this.freeHeight(inset)];
    if (!outline && this.start) {
      const size = Math.min(wide, (high * width) / height);
      const [x] = equalEarth.project(...this.start);
      const middle = clamp(x, box.x0 + size / 2, box.x1 - size / 2);
      return [middle, (box.y0 + box.y1) / 2, Math.max(size, (high * width) / height)];
    }
    // A country keeps some of its neighbourhood in sight. The world fills its place.
    const margin = outline ? 1.25 : 1;
    const size = Math.max(wide, (high * width) / height) * margin;
    return [(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2, size];
  }

  /** The projection as it looks at this moment, also in the middle of a flight that is interrupted. */
  private current(): Projection {
    const { from, to, turned } = this;
    if (turned >= 1 || from === to) {
      return to;
    }
    if (turned <= 0) {
      return from;
    }
    return {
      centre: to.centre ?? from.centre,
      project(lon, lat) {
        const [ax, ay] = from.project(lon, lat);
        const [bx, by] = to.project(lon, lat);
        return [mix(ax, bx, turned), mix(ay, by, turned)];
      },
    };
  }

  private placement(): { scale: number; dx: number; dy: number } {
    const [x, y, size] = this.view;
    const scale = this.freeWidth(this.inset) / size;
    return {
      scale,
      dx: this.inset.left + this.freeWidth(this.inset) / 2 - x * scale,
      dy: this.inset.top + this.freeHeight(this.inset) / 2 - y * scale,
    };
  }

  private isSmall(layer: Layer, outline: Outline, scale: number): boolean {
    let widest = 0;
    for (const ring of outline.rings) {
      const { box } = layer.place(ring, equalEarth);
      widest = Math.max(widest, box.x1 - box.x0, box.y1 - box.y0);
    }
    return widest * scale < DOT_BELOW;
  }

  private contains(layer: Layer, outline: Outline, x: number, y: number): boolean {
    let inside = false;
    for (const ring of outline.rings) {
      if (isFar(ring, this.to)) {
        continue;
      }
      const { points, box } = layer.place(ring, this.to);
      if (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1) {
        continue;
      }
      for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
        const [xi, yi, xj, yj] = [points[i]!, points[i + 1]!, points[j]!, points[j + 1]!];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside;
        }
      }
    }
    return inside;
  }

  /** What only one country needs: its fine coast and the borders of its regions. */
  private fetchDetail(iso3: string): void {
    void loadCountry(iso3).then(
      outlines => {
        if (this.focus === iso3 && this.close?.iso3 !== iso3) {
          this.close = { iso3, layer: new Layer(outlines) };
          this.redraw();
        }
      },
      // The coast of the world map still serves, only less finely.
      () => undefined,
    );
    void loadRegions(iso3).then(
      lines => {
        if (this.focus === iso3 && this.regions?.iso3 !== iso3) {
          this.regions = { iso3, lines, since: performance.now() };
          this.redraw();
        }
      },
      // State borders are an extra. The map is complete without them.
      () => undefined,
    );
  }

  private redraw(): void {
    if (this.frame === 0 && !this.stopped) {
      this.frame = requestAnimationFrame(now => {
        this.frame = 0;
        this.draw(now);
      });
    }
  }

  private step(now: number): void {
    const { flight } = this;
    if (!flight) {
      return;
    }
    flight.flown += clamp(now - (flight.drawnAt ?? now), 0, LONGEST_STEP);
    flight.drawnAt = now;
    const t = flight.duration === 0 ? 1 : clamp(flight.flown / flight.duration, 0, 1);
    const eased = easeInOut(t);
    this.view = flight.view(eased);
    this.inset = {
      left: mix(flight.fromInset.left, flight.toInset.left, eased),
      top: mix(flight.fromInset.top, flight.toInset.top, eased),
      right: mix(flight.fromInset.right, flight.toInset.right, eased),
      bottom: mix(flight.fromInset.bottom, flight.toInset.bottom, eased),
    };
    // The map turns while the camera is close: last on the way in, first on the way out.
    const close = this.to.centre ? (eased - 0.35) / 0.65 : eased / 0.65;
    const linear = clamp(close, 0, 1);
    this.turned = linear * linear * (3 - 2 * linear);
    // Into a country its neighbours go late. On the way out they come at once, or it would stand alone on an empty sea.
    const met = this.to.centre ? (eased - 0.25) / 0.75 : t / NEIGHBOURS_BACK;
    this.others = mix(flight.fromOthers, this.to.centre ? 0 : 1, clamp(met, 0, 1));
    if (t >= 1) {
      this.flight = null;
      this.left = null;
      this.turned = 1;
      if (!this.focus) {
        this.regions = null;
      }
    }
  }

  private draw(now: number): void {
    this.drawnAt = now;
    this.step(now);
    const { context, look } = this;
    const { scale, dx, dy } = this.placement();
    const ratio = this.pixelRatio;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = look.ground;
    context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    const layer = this.layerFor(scale);
    if (!layer) {
      return;
    }
    context.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * dx, ratio * dy);
    context.lineJoin = 'round';
    const paths = this.pathsIn(layer, { scale, dx, dy });
    context.lineWidth = 0.7 / scale;
    // Neighbours first: the chosen country keeps its whole border.
    context.globalAlpha = this.others;
    for (const [outline, path] of paths) {
      if (this.others > 0 && !this.isChosen(outline)) {
        this.fill(outline, path, scale);
        const known = outline.iso3 !== null && this.colours.has(outline.iso3);
        context.strokeStyle = known ? look.ground : look.noneLine;
        context.stroke(path);
      }
    }
    context.globalAlpha = 1;
    for (const [outline, path] of paths) {
      if (this.left !== null && outline.iso3 === this.left) {
        const own = this.colourOf(outline.iso3) ?? look.none;
        context.fillStyle = interpolateRgb(look.chosen, own)(this.others);
        context.fill(path);
      }
    }
    if (this.marked.size > 0 && this.others > 0) {
      context.strokeStyle = MARK;
      context.lineWidth = 2.5 / scale;
      for (const [outline, path] of paths) {
        if (outline.iso3 !== null && this.marked.has(outline.iso3) && !this.isChosen(outline)) {
          context.stroke(path);
        }
      }
      context.lineWidth = 0.7 / scale;
    }
    const { close } = this;
    const own = scale > 1200 && close?.iso3 === this.focus ? close?.layer : undefined;
    for (const outline of own?.outlines ?? paths.keys()) {
      if (this.isChosen(outline)) {
        this.fillChosen(own ?? layer, outline);
      }
    }
    this.drawRegions(scale, now);
    this.drawDots(scale, dx, dy);
    if (this.fade) {
      if (now - this.fade.start < this.fade.duration) {
        this.redraw();
      } else {
        this.fade = null;
      }
    }
    if (this.flight) {
      this.redraw();
    }
  }

  private layerFor(scale: number): Layer | undefined {
    const { rough, world, fine } = this.layers;
    if (scale > 1200 && fine) {
      return fine;
    }
    // Nobody sees the finer coast while it moves, and fewer points keep the flight smooth.
    return scale > (this.flight ? 900 : 420) ? world : rough;
  }

  /** The countries that are in sight, with their paths at this moment. */
  private pathsIn(
    layer: Layer,
    { scale, dx, dy }: { scale: number; dx: number; dy: number },
  ): Map<Outline, Path2D> {
    const { from, to, turned } = this;
    const sight: Box = {
      x0: -dx / scale,
      y0: -dy / scale,
      x1: (this.width - dx) / scale,
      y1: (this.height - dy) / scale,
    };
    const paths = new Map<Outline, Path2D>();
    const still = turned >= 1 || from === to;
    for (const outline of layer.outlines) {
      const near = outline.rings.filter(ring => {
        if (!still && turned > 0.02 && isFar(ring, from)) {
          return false;
        }
        if (isFar(ring, to) && (still || turned > 0.02)) {
          return false;
        }
        const b = layer.place(ring, to).box;
        const a = still ? b : layer.place(ring, from).box;
        return (
          mix(a.x0, b.x0, turned) < sight.x1 &&
          mix(a.x1, b.x1, turned) > sight.x0 &&
          mix(a.y0, b.y0, turned) < sight.y1 &&
          mix(a.y1, b.y1, turned) > sight.y0
        );
      });
      if (near.length === 0) {
        continue;
      }
      if (still) {
        paths.set(outline, layer.path(outline, to));
        continue;
      }
      const path = new Path2D();
      for (const ring of near) {
        this.traceNow(path, layer, ring);
      }
      paths.set(outline, path);
    }
    return paths;
  }

  private isChosen({ iso3 }: Outline): boolean {
    return iso3 !== null && (iso3 === this.focus || (iso3 === this.hovered && !this.focus));
  }

  /**
   * Parts outside the frame, such as Corsica, step back into the sea. Those above the country or behind its name, such as
   * Alaska, go under.
   */
  private fillChosen(layer: Layer, outline: Outline): void {
    const { context, look, to, inset } = this;
    const { scale, dx, dy } = this.placement();
    const alone = this.focus ? 1 - this.others : 0;
    const whole = this.outlineOf(this.focus);
    const box = whole ? frameOf(whole).box : null;
    const main = new Path2D();
    const rest = new Path2D();
    const under = new Path2D();
    for (const ring of outline.rings) {
      if (isFar(ring, to) && (this.turned > 0.02 || this.from === to)) {
        continue;
      }
      const [x, y] = to.project(...ring.middle);
      const inside = !box || (x > box.x0 && x < box.x1 && y > box.y0 && y < box.y1);
      const { box: part } = layer.place(ring, to);
      const isAbove = part.y0 * scale + dy < inset.top || (box !== null && part.y1 < box.y0);
      const isBehindName = isAbove || part.x0 * scale + dx < inset.left;
      this.traceNow(inside ? main : isBehindName ? under : rest, layer, ring);
    }
    context.fillStyle = look.chosen;
    context.globalAlpha = 1 - alone;
    context.fill(under);
    context.globalAlpha = 1;
    context.fillStyle = interpolateRgb(look.chosen, look.none)(alone);
    context.fill(rest);
    context.fillStyle = look.chosen;
    context.fill(main);
  }

  /** Adds a ring where it stands at this moment of a flight. */
  private traceNow(path: Path2D, layer: Layer, ring: Ring): void {
    const { from, to, turned } = this;
    const b = layer.place(ring, to).points;
    if (turned >= 1 || from === to) {
      trace(path, b);
      return;
    }
    const a = layer.place(ring, from).points;
    path.moveTo(mix(a[0]!, b[0]!, turned), mix(a[1]!, b[1]!, turned));
    for (let i = 2; i < a.length; i += 2) {
      path.lineTo(mix(a[i]!, b[i]!, turned), mix(a[i + 1]!, b[i + 1]!, turned));
    }
    path.closePath();
  }

  private fill(outline: Outline, path: Path2D, scale: number): void {
    const { context, look } = this;
    const paint = outline.iso3 ? this.colours.get(outline.iso3) : undefined;
    context.fillStyle = this.colourOf(outline.iso3) ?? look.none;
    context.fill(path);
    if (paint?.estimated) {
      this.hatch ??= hatchPattern(context, look.hatch, this.pixelRatio);
      // The hatch keeps its size on screen, however far the map is zoomed.
      this.hatch?.setTransform(new DOMMatrix().scale(1 / (scale * this.pixelRatio)));
      context.fillStyle = this.hatch ?? look.none;
      context.fill(path);
    }
  }

  private drawRegions(scale: number, now: number): void {
    const { context, look, regions, focus, to } = this;
    if (this.flight || regions?.iso3 !== focus || !regions) {
      return;
    }
    const shown = clamp((now - regions.since) / 350, 0, 1);
    const path = new Path2D();
    for (const line of regions.lines) {
      for (let i = 0; i < line.length; i += 2) {
        const [x, y] = to.project(line[i]!, line[i + 1]!);
        if (i === 0) {
          path.moveTo(x, y);
        } else {
          path.lineTo(x, y);
        }
      }
    }
    context.globalAlpha = shown;
    context.strokeStyle = look.region;
    context.lineWidth = 0.8 / scale;
    context.stroke(path);
    context.globalAlpha = 1;
    if (shown < 1) {
      this.redraw();
    }
  }

  /** Boxes of the words over the map, in pixels of the canvas, a little larger than the words. */
  private clearRects(): { left: number; top: number; right: number; bottom: number }[] {
    if (typeof document === 'undefined') {
      return [];
    }
    const canvas = placeOf(this.canvas);
    const PAD = 8;
    return [...document.querySelectorAll('[data-map-clear]')].map(element => {
      const box = placeOf(element);
      return {
        left: box.left - canvas.left - PAD,
        top: box.top - canvas.top - PAD,
        right: box.right - canvas.left + PAD,
        bottom: box.bottom - canvas.top + PAD,
      };
    });
  }

  private drawDots(scale: number, dx: number, dy: number): void {
    const { context, look } = this;
    // An island's dot never sits on words over the map, as the headline of the start screen (lead, task 313). Those
    // words carry data-map-clear; the island itself stays, too small to see there.
    const clear = this.clearRects();
    const inWords = (x: number, y: number) => {
      const [px, py] = [x * scale + dx, y * scale + dy];
      return clear.some(
        rect => px >= rect.left && px <= rect.right && py >= rect.top && py <= rect.bottom,
      );
    };
    const layer = this.layers.world;
    if (!layer) {
      return;
    }
    const projection = this.current();
    for (const outline of layer.outlines) {
      const far = projection.centre && distance(outline.label, projection.centre) > FAR;
      const known = outline.iso3 !== null && this.colours.has(outline.iso3);
      if (!known || far || !this.isSmall(layer, outline, scale)) {
        continue;
      }
      const [x, y] = projection.project(...outline.label);
      const active = this.isChosen(outline);
      if ((!active && this.others === 0) || (!active && inWords(x, y))) {
        continue;
      }
      context.globalAlpha = active ? 1 : this.others;
      context.beginPath();
      context.arc(x, y, (active ? DOT_RADIUS + 1.5 : DOT_RADIUS) / scale, 0, 2 * Math.PI);
      context.fillStyle = active ? look.chosen : (this.colourOf(outline.iso3) ?? look.none);
      context.fill();
      context.strokeStyle = look.ground;
      context.lineWidth = 0.7 / scale;
      context.stroke();
    }
    context.globalAlpha = 1;
  }
}

function hatchPattern(
  context: CanvasRenderingContext2D,
  colour: string,
  pixelRatio: number,
): CanvasPattern | null {
  const size = Math.round(5 * pixelRatio);
  const tile = new OffscreenCanvas(size, size);
  const pen = tile.getContext('2d');
  if (!pen) {
    return null;
  }
  pen.strokeStyle = colour;
  pen.lineWidth = 0.9 * pixelRatio;
  // One line through the tile and its two neighbours at the corners, so that tiles join.
  for (const shift of [-size, 0, size]) {
    pen.moveTo(shift - 1, size + 1);
    pen.lineTo(shift + size + 1, -1);
  }
  pen.stroke();
  return context.createPattern(tile, 'repeat');
}
