/** People on their way from the screen of a country to the cards of their groups, or back, over everything else. */
import type { Standing } from '../charts/standing';
import { GROUP_IDS, type GroupId } from '../contract';
import { drawFigure, FIGURE_BOX, type Pose } from '../design/figure';
import { color, groupColor } from '../design/tokens';
import { pixelRatio, placeOf, windowSize } from './bigScreen';

/** From the first step to the last. The curtain in picture.css takes a little longer. */
const WALK_MS = 700;
/** They don't all set off at once. */
const SPREAD_MS = 220;
const STEPS_A_SECOND = 9;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Spot = Pick<Standing, 'x' | 'y' | 'height'>;

/** Where the figure of a group stands on Shape: in the head of its card, or on a phone among the buttons above the cards. */
function cardOf(group: GroupId): Spot | null {
  for (const figure of document.querySelectorAll(`[data-card='${group}'] canvas`)) {
    const { left, right, bottom, height } = placeOf(figure);
    if (height > 0 && left >= 0 && right <= windowSize().width) {
      return { x: (left + right) / 2, y: bottom, height };
    }
  }
  return null;
}

/** Every group's place on Shape. Empty on any other screen. */
export function cardsNow(): ReadonlyMap<GroupId, Spot> {
  const spots = GROUP_IDS.map(id => [id, cardOf(id)] as const);
  return new Map(spots.filter((entry): entry is readonly [GroupId, Spot] => entry[1] !== null));
}

/** Each of the hundred at the card of their group. */
export const atCards = (
  people: readonly Standing[],
  cards: ReadonlyMap<GroupId, Spot>,
): readonly Standing[] => people.map(one => ({ ...one, ...cards.get(one.group), trade: 1 }));

/** Lets them walk. Returns how to take them away. */
export function walk(from: readonly Standing[], to: readonly Standing[]): () => void {
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  if (!pen || from.length === 0) {
    return () => undefined;
  }
  canvas.dataset.part = 'walkers';
  canvas.ariaHidden = 'true';
  const ratio = pixelRatio();
  const { width, height } = windowSize();
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: 'none',
  });
  document.body.append(canvas);

  let frame = 0;
  let start: number | undefined;
  const draw = (now: number) => {
    start ??= now;
    const time = now - start;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);
    from.forEach((one, k) => {
      const goal = to[k]!;
      const wait = (((k * 61) % from.length) / from.length) * SPREAD_MS;
      const part = Math.min(1, Math.max(0, (time - wait) / (WALK_MS - SPREAD_MS)));
      const t = ease(part);
      const isWalking = part > 0 && part < 1;
      const step = Math.floor((time / 1000) * STEPS_A_SECOND + k) % 2;
      const pose: Pose = isWalking ? (step === 0 ? 'stride' : 'pass') : 'stand';
      const scale = mix(one.height, goal.height, t) / FIGURE_BOX.height;
      const trade = mix(one.trade, goal.trade, t);
      pen.save();
      pen.translate(mix(one.x, goal.x, t), mix(one.y, goal.y, t) - (isWalking ? step : 0));
      pen.scale(scale, scale);
      pen.translate(-FIGURE_BOX.width / 2, -FIGURE_BOX.height);
      if (trade < 1) {
        pen.globalAlpha = 1 - trade;
        drawFigure(pen, 'plain', pose, color.markSober, color.plate);
      }
      if (trade > 0) {
        pen.globalAlpha = trade;
        drawFigure(pen, one.group, pose, groupColor[one.group], color.plate);
      }
      pen.restore();
    });
    if (time < WALK_MS) {
      frame = requestAnimationFrame(draw);
    }
  };
  // The first picture is there before the browser shows anything of the change.
  draw(performance.now());
  start = undefined;
  return () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
}
