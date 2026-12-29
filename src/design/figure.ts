/**
 * The human figure, drawn in a box 10 wide and 20 high with the feet on the lower edge.
 * What a person carries or wears tells the groups apart without colour. It reaches from -1.4 to 11.6, so leave
 * 2 units of room on each side. 'plain' has no trade: for crime, and where the data doesn't say who works in what. Draw it once into a sprite for each size, never per frame.
 */
import type { GroupId } from '../contract/ids';

export type Pose = 'stand' | 'stride' | 'pass';

/** Width of a seat for one figure compared with its height, and the figure's height inside that seat. */
export const SEAT_RATIO = 1.72;
export const FIGURE_IN_SEAT = 0.9;
export const FIGURE_BOX = { width: 10, height: 20, overhang: 2 } as const;

type Context = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export function drawFigure(
  context: Context,
  group: GroupId | 'plain',
  pose: Pose,
  fill: string,
  cut: string,
): void {
  const box = (x: number, y: number, w: number, h: number, colour = fill, radius = 0.3) => {
    context.fillStyle = colour;
    context.beginPath();
    context.roundRect(x, y, w, h, radius);
    context.fill();
  };
  const shape = (colour: string, points: readonly (readonly [number, number])[]) => {
    context.fillStyle = colour;
    context.beginPath();
    points.forEach(([x, y]) => context.lineTo(x, y));
    context.fill();
  };
  const leg = (hip: number, foot: number, width: number) =>
    shape(fill, [
      [hip, 13],
      [hip + width, 13],
      [foot + width, 19.7],
      [foot, 19.7],
    ]);

  context.fillStyle = fill;
  context.beginPath();
  context.arc(5, 3.1, 2.35, 0, 2 * Math.PI);
  context.fill();
  box(1.3, 6, 7.4, 7.6, fill, 1.3);

  if (pose === 'stand') {
    leg(2.3, 2.3, 2.5);
    leg(5.2, 5.2, 2.5);
  } else if (pose === 'stride') {
    leg(2.6, 0.5, 2.5);
    leg(4.9, 7.3, 2.5);
  } else {
    leg(3, 2.6, 2.3);
    leg(4.6, 5.2, 2.3);
  }

  switch (group) {
    case 'plain':
      break;
    case 'farming': // wide hat
      context.beginPath();
      context.ellipse(5, 2, 4.9, 0.95, 0, 0, 2 * Math.PI);
      context.fill();
      box(2.8, 0, 4.4, 2, fill, 1);
      break;
    case 'factory': // hard hat
      context.beginPath();
      context.arc(5, 2.4, 3.1, Math.PI, 0);
      context.fill();
      box(1.7, 2, 7.6, 0.9);
      break;
    case 'trades': // cap and toolbox
      box(7.6, 11.6, 4, 3.4);
      box(2.6, 0.4, 6.6, 1.5);
      break;
    case 'services': // apron
      box(3.2, 8.6, 3.6, 4.6, cut);
      break;
    case 'care': // cross
      box(4.3, 7, 1.4, 4.8, cut, 0);
      box(2.6, 8.7, 4.8, 1.4, cut, 0);
      break;
    case 'office': // folder
      box(5.2, 8, 3.5, 4.4, cut);
      break;
    case 'knowledge': // open collar
      shape(cut, [
        [3.4, 6],
        [6.6, 6],
        [5, 10.6],
      ]);
      break;
    case 'executive': // tie and briefcase
      box(-1.4, 12, 4, 3.2);
      shape(cut, [
        [4.3, 6],
        [5.7, 6],
        [5.5, 11],
        [4.5, 11],
      ]);
      break;
  }
}
