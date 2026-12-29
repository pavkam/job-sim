import { GROUP_IDS } from '../contract';
import { drawFigure, FIGURE_BOX, FIGURE_IN_SEAT, SEAT_RATIO } from '../design/figure';
import type { Pose } from '../design/figure';
import { color, groupColor } from '../design/tokens';

/** Room around a figure for its outline. */
const PAD = 2;
const OUTLINE = 1.15;

/** A picture of a figure, with the middle of its feet `x` and `y` from the corner. All in CSS pixels. */
export interface Sprite {
  readonly image: OffscreenCanvas;
  readonly width: number;
  readonly height: number;
  readonly x: number;
  readonly y: number;
}

/** Everyone who isn't from one of the 8 groups: out of work before the start, so nobody knows which work they did. */
export const PLAIN = GROUP_IDS.length;
const KINDS = [...GROUP_IDS, 'plain'] as const;
const colourOf = (kind: (typeof KINDS)[number]) =>
  kind === 'plain' ? color.markSober : groupColor[kind];

export interface Sprites {
  /** Each by the position of the group, then PLAIN. */
  readonly stand: readonly Sprite[];
  readonly ghost: readonly Sprite[];
  readonly walk: readonly (readonly [Sprite, Sprite])[];
}

/** Draws every figure once for this seat and screen, so that a frame only copies pictures. */
export function makeSprites(seatWidth: number, ratio: number): Sprites {
  const unit = (seatWidth * SEAT_RATIO * FIGURE_IN_SEAT) / FIGURE_BOX.height;
  const width = (FIGURE_BOX.width + 2 * FIGURE_BOX.overhang) * unit + 2 * PAD;
  const height = FIGURE_BOX.height * unit + 2 * PAD;

  const picture = (draw: (pen: OffscreenCanvasRenderingContext2D) => void): Sprite => {
    const image = new OffscreenCanvas(Math.ceil(width * ratio), Math.ceil(height * ratio));
    const pen = image.getContext('2d')!;
    pen.scale(ratio, ratio);
    pen.translate(PAD + FIGURE_BOX.overhang * unit, PAD);
    pen.scale(unit, unit);
    draw(pen);
    return {
      image,
      width: image.width / ratio,
      height: image.height / ratio,
      x: PAD + (FIGURE_BOX.overhang + FIGURE_BOX.width / 2) * unit,
      y: PAD + FIGURE_BOX.height * unit,
    };
  };
  const figure = (kind: (typeof KINDS)[number], pose: Pose, fill: string, cut: string) =>
    picture(pen => drawFigure(pen, kind, pose, fill, cut));
  /** A white rim keeps a walker visible on the ground and in front of others. */
  const walker = (kind: (typeof KINDS)[number], pose: Pose) => {
    const rim = figure(kind, pose, '#fff', '#fff');
    return picture(pen => {
      pen.resetTransform();
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 6) * Math.PI;
        const reach = OUTLINE * ratio;
        pen.drawImage(rim.image, Math.cos(angle) * reach, Math.sin(angle) * reach);
      }
      pen.drawImage(figure(kind, pose, colourOf(kind), '#fff').image, 0, 0);
    });
  };

  let walk: Sprites['walk'] | undefined;
  return {
    stand: KINDS.map(kind => figure(kind, 'stand', colourOf(kind), color.plate)),
    ghost: KINDS.map(kind => figure(kind, 'stand', color.ghost, color.plate)),
    // Drawn when the first one walks. Small rows never need them, because nobody walks at that size.
    get walk() {
      walk ??= KINDS.map(kind => [walker(kind, 'stride'), walker(kind, 'pass')]);
      return walk;
    },
  };
}
