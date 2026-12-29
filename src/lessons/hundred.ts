/** A hundred people of whom some lose their job, for the question itself and for the list of questions. */
import { factKey, shareOut, type Country, type GroupId } from '../contract';
import { pixelRatio } from '../app/bigScreen';
import { drawFigure, FIGURE_BOX, FIGURE_IN_SEAT } from '../design/figure';

export const HUNDRED = 100;

/** The order in which people go: mixed, the same every time, and without a pattern to the eye. */
const ORDER = Array.from({ length: HUNDRED }, (_, k) => k).toSorted((a, b) => mixed(a) - mixed(b));

function mixed(k: number): number {
  let h = Math.imul(k + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

export const shareKey = (id: GroupId) => factKey('employment_by_group', id);

/** The kind of work of each of the hundred, as they are shared out in this country. Nobody before it is loaded. */
export function hundredOf(country: Country | undefined, groups: readonly GroupId[]): GroupId[] {
  if (!country) {
    return [];
  }
  const counts = shareOut(
    groups.map(id => country.facts[shareKey(id)]?.value ?? 0),
    HUNDRED,
  );
  return groups.flatMap((id, k) => Array<GroupId>(counts[k]!).fill(id));
}

interface Look {
  /** How many stand side by side in a canvas of this width. */
  readonly columnsAt: (width: number) => number;
  /** How many of them have lost their job. */
  readonly gone: number;
  readonly colourOf: (group: GroupId, isGone: boolean) => string;
  readonly ground: string;
}

/** Fills the canvas with them, now and whenever its size changes. Gives back how to stop. */
export function drawHundred(
  canvas: HTMLCanvasElement,
  people: readonly GroupId[],
  { columnsAt, gone, colourOf, ground }: Look,
): () => void {
  const pen = canvas.getContext('2d')!;
  const left = new Set(ORDER.slice(0, gone));
  const draw = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    const ratio = pixelRatio();
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const columns = columnsAt(width);
    const [seatWidth, seatHeight] = [width / columns, (height * columns) / HUNDRED];
    const scale = (seatHeight * FIGURE_IN_SEAT) / FIGURE_BOX.height;
    people.forEach((group, k) => {
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.translate((k % columns) * seatWidth, Math.floor(k / columns) * seatHeight);
      pen.scale(scale, scale);
      pen.translate(FIGURE_BOX.overhang, 0);
      drawFigure(pen, group, 'stand', colourOf(group, left.has(k)), ground);
    });
  };
  draw();
  const watcher = new ResizeObserver(draw);
  watcher.observe(canvas);
  return () => watcher.disconnect();
}
