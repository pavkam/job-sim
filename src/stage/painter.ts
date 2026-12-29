import { GROUP_IDS, nodeIndex } from '../contract';
import type { Run } from '../contract';
import { SEAT_RATIO } from '../design/figure';
import { color } from '../design/tokens';
import { markGrid } from './fine';
import type { MarkGrid } from './fine';
import { seatAt } from './layout';
import type { StageLayout } from './layout';
import { legAt, newSpot, place, riseFrom } from './moment';
import type { Moment, Spot } from './moment';
import { restAt, works } from './choreography';
import type { Choreography, Rest } from './choreography';
import type { Cast } from './scene';
import { makeSprites, PLAIN } from './sprites';
import type { Sprite, Sprites } from './sprites';

type Pen = CanvasRenderingContext2D;

const STEPS_PER_WALK = 7;
const BOB = 0.8;
const ON_THE_WAY = -1;
/** An early death fades in over this many months: 700 ms at Normal. */
const MARK_MONTHS = 2;
const SEATS = 65_536;
/** Everyone goes to a new seat when a group opens or closes. They don't all start at once. */
const GLIDE_MS = 500;
const GLIDE_SPREAD_MS = 200;
const CALM_FADE_MS = 200;
/** Those on their way change over to the passage or back. */
const AROUND_MS = 400;
const GLIDE_STEPS = 5;

interface Scene {
  readonly cast: Cast;
  readonly run: Run;
  readonly ratio: number;
  readonly sprites: Sprites;
  /** One set for each size of seat in the places. */
  readonly byNode: readonly Sprites[];
  readonly crime: MarkGrid;
  readonly deaths: MarkGrid;
  readonly crimeSprite: Sprite;
  readonly bare: boolean;
}

/** Where a figure is drawn, and how wide its seat is there. */
interface Stand {
  x: number;
  y: number;
  seat: number;
  shown: boolean;
}

interface Glide {
  readonly from: Scene;
  readonly legs: Int32Array;
  readonly calm: boolean;
  start: number | null;
}

/**
 * Two canvases: people who stand are drawn again only when someone sat down or left, walkers in every frame.
 */
export class StagePainter {
  private readonly standing: HTMLCanvasElement;
  private readonly moving: HTMLCanvasElement;
  private scene: Scene | null = null;
  /** Last leg of each figure, to find the next one quickly. */
  private leg = new Int32Array(0);
  /** Where each figure stood in the last drawing, or ON_THE_WAY. */
  private stood = new Int32Array(0);
  /** Where people sit after scrubbing, kept until another month is chosen. */
  private rest = new WeakMap<Choreography, { readonly time: number; readonly seats: Rest }>();
  private glide: Glide | null = null;
  /** How far people have changed over to the passage under the list. */
  private around = 0;
  private turnedAt: number | null = null;
  /** The figures for each width of a seat, so that a group opens without drawing them again. */
  private readonly sets = new Map<number, Sprites>();
  private readonly spot: Spot = newSpot();
  private readonly walkers: Spot[] = [];
  private readonly who: number[] = [];

  constructor(standing: HTMLCanvasElement, moving: HTMLCanvasElement) {
    this.standing = standing;
    this.moving = moving;
  }

  /** The unit of the marks for crime and early deaths. */
  setScene(
    cast: Cast,
    run: Run,
    ratio: number,
    /** Without the marks for crime and early deaths. */
    bare = false,
    calm = false,
  ): { readonly crime: number; readonly deaths: number } {
    const { layout, plan, peoplePerFigure } = cast;
    const [width, height] = [Math.round(layout.width * ratio), Math.round(layout.height * ratio)];
    for (const canvas of [this.standing, this.moving]) {
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    }
    // The same people in another order go there. Other people just appear.
    const old = this.scene;
    this.glide =
      old?.run === run &&
      old.cast.plan !== plan &&
      old.cast.plan.figures === plan.figures &&
      old.cast.layout.width === layout.width &&
      old.cast.layout.height === layout.height
        ? { from: old, legs: this.leg, calm, start: null }
        : null;
    if (!old) {
      this.around = layout.passage?.open ? 1 : 0;
    }
    if (old?.ratio !== ratio || old.cast.layout.width !== layout.width) {
      this.sets.clear();
    }
    const setFor = (seatWidth: number) => {
      const known = this.sets.get(seatWidth) ?? makeSprites(seatWidth, ratio);
      this.sets.set(seatWidth, known);
      return known;
    };
    const grid = (id: 'crime' | 'diedEarly', size: { width: number; height: number }) =>
      markGrid(
        layout.plates[nodeIndex(id)]!,
        { pad: layout.pad, head: layout.heads[nodeIndex(id)]! },
        size,
        run.people[nodeIndex(id)]!.reduce((a, b) => Math.max(a, b), 0),
        peoplePerFigure,
      );
    const crimeSeat = Math.max(6, layout.seatWidth * 0.74);
    const crime = grid('crime', { width: crimeSeat, height: crimeSeat * SEAT_RATIO });
    const deaths = grid('diedEarly', { width: 5, height: 15 });
    this.scene = {
      cast,
      run,
      ratio,
      sprites: setFor(layout.seatWidth),
      byNode: layout.seating.map(({ seatWidth }) => setFor(seatWidth)),
      crime,
      deaths,
      crimeSprite: setFor(crimeSeat).stand[PLAIN]!,
      bare,
    };
    this.leg = Int32Array.from(plan.legs);
    this.stood = new Int32Array(plan.figures).fill(ON_THE_WAY - 1);
    return { crime: crime.each, deaths: deaths.each };
  }

  /** People are on their way to new seats. Another scene would put them there at once. */
  isGliding(): boolean {
    return this.glide !== null;
  }

  /** True while people are still on their way to new seats, so that there is more to draw even if the time stands still. */
  draw(moment: Moment, now: number): boolean {
    const { scene } = this;
    if (!scene) {
      return false;
    }
    if (this.glide && this.drawGlide(scene, this.glide, moment, now)) {
      return true;
    }
    const { plan, layout } = scene.cast;
    const isTurning = this.turn(layout, now);
    const seats = moment.rest > 0 ? this.seatsAt(scene, moment.restTime) : null;
    let changed = false;
    let moving = 0;
    for (let figure = 0; figure < plan.figures; figure += 1) {
      const leg = legAt(plan, figure, moment.time, this.leg[figure]!);
      this.leg[figure] = leg;
      place(plan, layout, figure, leg, moment.time, this.spot, this.around);
      if (seats) {
        riseFrom(layout, seats.node[figure]!, seats.seat[figure]!, moment.rest, this.spot);
      }
      let now = ON_THE_WAY;
      if (this.spot.doing === 'stand') {
        now = this.spot.node * SEATS + this.spot.seat;
      } else {
        this.walkers[moving] = Object.assign(this.walkers[moving] ?? newSpot(), this.spot);
        this.who[moving] = figure;
        moving += 1;
      }
      if (this.stood[figure] !== now) {
        this.stood[figure] = now;
        changed = true;
      }
    }
    if (changed) {
      this.drawStanding(scene);
    }
    this.drawMoving(scene, moment, moving);
    return isTurning;
  }

  /** Moves the ways of all walkers a little further to the passage or back. True while there is more to do. */
  private turn({ passage }: StageLayout, now: number): boolean {
    const goal = passage?.open ? 1 : 0;
    const passed = this.turnedAt === null ? 0 : now - this.turnedAt;
    const step = Math.min(1, passed / AROUND_MS);
    this.around =
      goal > this.around ? Math.min(goal, this.around + step) : Math.max(goal, this.around - step);
    const isTurning = this.around !== goal;
    this.turnedAt = isTurning ? now : null;
    return isTurning;
  }

  private seatsAt({ cast: { plan } }: Scene, time: number): Rest {
    let known = this.rest.get(plan);
    if (known?.time !== time) {
      known = { time, seats: restAt(plan, time) };
      this.rest.set(plan, known);
    }
    return known.seats;
  }

  /** Where someone is in a scene at a moment, for a glide from there or to there. */
  private stands(scene: Scene, legs: Int32Array, figure: number, moment: Moment, to: Stand): void {
    const { plan, layout } = scene.cast;
    const { spot } = this;
    legs[figure] = legAt(plan, figure, moment.time, legs[figure]!);
    place(plan, layout, figure, legs[figure], moment.time, spot, this.around);
    if (moment.rest > 0) {
      const { node, seat } = this.seatsAt(scene, moment.restTime);
      riseFrom(layout, node[figure]!, seat[figure]!, moment.rest, spot);
    }
    const walks = spot.doing === 'walk' && spot.risen > 0.5;
    if (walks || spot.doing === 'slide') {
      to.x = spot.x;
      to.y = spot.y;
      to.seat = walks ? layout.seatWidth * spot.scale : layout.seating[spot.node]!.seatWidth;
      to.shown = true;
      return;
    }
    const [node, seat] =
      spot.doing === 'walk'
        ? [spot.restNode, spot.restSeat]
        : spot.doing === 'fade' && spot.progress < 0.5
          ? [spot.fromNode, spot.fromSeat]
          : [spot.node, spot.seat];
    [to.x, to.y] = seatAt(layout, node, seat);
    to.seat = layout.seating[node]!.seatWidth;
    to.shown = !isFine(node);
  }

  private readonly before: Stand = { x: 0, y: 0, seat: 0, shown: true };
  private readonly after: Stand = { x: 0, y: 0, seat: 0, shown: true };

  /** Everyone goes the straight way from the old seat to the new one, while the run goes on. */
  private drawGlide(scene: Scene, glide: Glide, moment: Moment, now: number): boolean {
    glide.start ??= now;
    const passed = now - glide.start;
    if (passed >= (glide.calm ? CALM_FADE_MS : GLIDE_MS + GLIDE_SPREAD_MS)) {
      this.glide = null;
      return false;
    }
    const all = Math.min(1, passed / (glide.calm ? CALM_FADE_MS : GLIDE_MS));
    const under = begin(this.standing, scene.ratio);
    under.globalAlpha = 1 - all;
    drawGhosts(under, glide.from, () => false);
    under.globalAlpha = all;
    drawGhosts(under, scene, () => false);
    under.globalAlpha = 1;
    const pen = begin(this.moving, scene.ratio);
    if (!scene.bare) {
      this.drawMarks(pen, scene, moment);
    }
    const { before, after } = this;
    const base = scene.cast.layout.seatWidth;
    const show = (sprite: Sprite, { x, y, seat }: Stand) => {
      const scale = seat / base;
      pen.drawImage(
        sprite.image,
        x - sprite.x * scale,
        y - sprite.y * scale,
        sprite.width * scale,
        sprite.height * scale,
      );
    };
    for (let figure = 0; figure < scene.cast.plan.figures; figure += 1) {
      this.stands(glide.from, glide.legs, figure, moment, before);
      this.stands(scene, this.leg, figure, moment, after);
      if (!before.shown || !after.shown) {
        continue;
      }
      const stand = scene.sprites.stand[this.kind(scene, figure)]!;
      const far = Math.hypot(after.x - before.x, after.y - before.y);
      if (far < 0.5) {
        show(stand, after);
        continue;
      }
      if (glide.calm) {
        pen.globalAlpha = 1 - all;
        show(stand, before);
        pen.globalAlpha = all;
        show(stand, after);
        pen.globalAlpha = 1;
        continue;
      }
      const wait = ((figure * 0.618) % 1) * GLIDE_SPREAD_MS;
      const progress = Math.min(1, Math.max(0, (passed - wait) / GLIDE_MS));
      const p = progress * progress * (3 - 2 * progress);
      after.x = before.x + (after.x - before.x) * p;
      after.y = before.y + (after.y - before.y) * p;
      after.seat = before.seat + (after.seat - before.seat) * p;
      const pose = Math.floor(progress * GLIDE_STEPS + (figure % 7) / 3.5) % 2;
      const walks = progress > 0 && progress < 1 && far > 24;
      show(walks ? scene.sprites.walk[this.kind(scene, figure)]![pose]! : stand, after);
    }
    // When all have arrived, those who stand are drawn anew.
    this.stood.fill(ON_THE_WAY - 1);
    return true;
  }

  private drawStanding(scene: Scene): void {
    const pen = begin(this.standing, scene.ratio);
    const { plan, layout } = scene.cast;
    const taken = new Set(this.stood);
    drawGhosts(pen, scene, (node, seat) => taken.has(node * SEATS + seat));
    for (let figure = 0; figure < plan.figures; figure += 1) {
      const at = this.stood[figure]!;
      const node = Math.floor(at / SEATS);
      if (at >= 0 && !isFine(node)) {
        const [x, y] = seatAt(layout, node, at % SEATS);
        stamp(pen, scene.byNode[node]!.stand[this.kind(scene, figure)]!, x, y, scene.ratio);
      }
    }
  }

  private drawMoving(scene: Scene, moment: Moment, count: number): void {
    const pen = begin(this.moving, scene.ratio);
    if (!scene.bare) {
      this.drawMarks(pen, scene, moment);
    }
    for (let i = 0; i < count; i += 1) {
      const spot = this.walkers[i]!;
      const figure = this.who[i]!;
      const kind = this.kind(scene, figure);
      if (spot.doing === 'fade') {
        this.drawFading(pen, scene, spot, kind);
        continue;
      }
      if (spot.doing === 'slide') {
        stamp(pen, scene.byNode[spot.node]!.stand[kind]!, spot.x, spot.y, scene.ratio);
        continue;
      }
      // Steps follow the way itself, so a paused walker keeps its pose. Each one starts with another foot.
      const steps = Math.floor(spot.progress * STEPS_PER_WALK + (figure % 7) / 3.5);
      const sprite = scene.sprites.walk[kind]![steps % 2]!;
      const { x, y, scale } = spot;
      if (spot.risen < 1) {
        const [seatX, seatY] = seatAt(scene.cast.layout, spot.restNode, spot.restSeat);
        pen.globalAlpha = 1 - spot.risen;
        stamp(pen, scene.byNode[spot.restNode]!.stand[kind]!, seatX, seatY, scene.ratio);
      }
      pen.globalAlpha = besideHeads(scene.cast.layout, spot) * spot.risen;
      pen.drawImage(
        sprite.image,
        x - sprite.x * scale,
        y - sprite.y * scale - (steps % 2 ? BOB : 0),
        sprite.width * scale,
        sprite.height * scale,
      );
    }
    pen.globalAlpha = 1;
  }

  private drawFading(pen: Pen, scene: Scene, spot: Spot, kind: number): void {
    const { layout } = scene.cast;
    for (const [node, seat, alpha] of [
      [spot.fromNode, spot.fromSeat, 1 - spot.progress],
      [spot.node, spot.seat, spot.progress],
    ] as const) {
      if (!isFine(node)) {
        const [x, y] = seatAt(layout, node, seat);
        pen.globalAlpha = alpha;
        stamp(pen, scene.byNode[node]!.stand[kind]!, x, y, scene.ratio);
      }
    }
    pen.globalAlpha = 1;
  }

  private drawMarks(pen: Pen, scene: Scene, moment: Moment): void {
    const { crime, deaths, crimeSprite, ratio, run } = scene;
    eachMark(pen, run, 'crime', crime, moment, (x, y) =>
      stamp(pen, crimeSprite, x + crime.width / 2, y + crime.height, ratio),
    );
    pen.fillStyle = color.markSober;
    eachMark(pen, run, 'diedEarly', deaths, moment, (x, y) => pen.fillRect(x, y, 1.75, 11));
  }

  private kind({ cast }: Scene, figure: number): number {
    return Math.min(PLAIN, cast.plan.origin[figure]!);
  }
}

/** The seats that were taken at the start and are free now. */
function drawGhosts(pen: Pen, scene: Scene, taken: (node: number, seat: number) => boolean): void {
  const { plan, layout } = scene.cast;
  plan.startSeats.forEach((count, node) => {
    if (!works(node)) {
      return;
    }
    const kind = node < GROUP_IDS.length ? node : layout.opened!.group;
    const ghost = scene.byNode[node]!.ghost[kind]!;
    for (let seat = 0; seat < count; seat += 1) {
      if (!taken(node, seat)) {
        const [x, y] = seatAt(layout, node, seat);
        stamp(pen, ghost, x, y, scene.ratio);
      }
    }
  });
}

/** The text of a place lies above the walkers. They fade as they pass behind it, so that no arm or bag sticks out. */
function besideHeads(layout: StageLayout, { x, y, scale }: Spot): number {
  const width = layout.seatWidth * scale;
  const height = width * SEAT_RATIO;
  let hidden = 0;
  for (let node = GROUP_IDS.length; node < layout.plates.length; node += 1) {
    const plate = layout.plates[node]!;
    const bottom = plate.y + layout.heads[node]!;
    const across =
      Math.min(x + width / 2, plate.x + plate.width) - Math.max(x - width / 2, plate.x);
    const down = Math.min(y, bottom) - Math.max(y - height, plate.y);
    if (across > 0 && down > 0) {
      hidden += (across * down) / (width * height);
    }
  }
  return Math.max(0, 1 - hidden) ** 2;
}

const FINE = [nodeIndex('crime'), nodeIndex('diedEarly')];
const isFine = (node: number) => FINE.includes(node);

/** Whole marks only. New ones fade in, and the picture depends on nothing but the moment. */
function eachMark(
  pen: Pen,
  run: Run,
  id: 'crime' | 'diedEarly',
  grid: MarkGrid,
  { time }: Moment,
  draw: (x: number, y: number) => void,
): void {
  const people = run.people[nodeIndex(id)]!;
  const at = Math.min(time, run.months);
  const before = people[Math.floor(at)]!;
  const after = people[Math.min(run.months, Math.floor(at) + 1)]!;
  const marks = (before + (after - before) * (at % 1)) / grid.each;
  const perFade = ((after - before) / grid.each) * MARK_MONTHS;
  for (let i = 0; i < Math.floor(marks); i += 1) {
    pen.globalAlpha = perFade > 0 ? Math.min(1, (marks - i - 1) / perFade) : 1;
    draw(
      grid.x + (i % grid.perRow) * grid.width,
      grid.y + Math.floor(i / grid.perRow) * grid.height,
    );
  }
  pen.globalAlpha = 1;
}

function begin(canvas: HTMLCanvasElement, ratio: number): Pen {
  const pen = canvas.getContext('2d')!;
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
  pen.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);
  return pen;
}

/** Draws on whole pixels of the screen, so that people who stand are sharp. */
function stamp(pen: Pen, sprite: Sprite, x: number, y: number, ratio: number): void {
  pen.drawImage(
    sprite.image,
    Math.round((x - sprite.x) * ratio) / ratio,
    Math.round((y - sprite.y) * ratio) / ratio,
    sprite.width,
    sprite.height,
  );
}
