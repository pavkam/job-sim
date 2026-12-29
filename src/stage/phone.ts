/** The stage on a phone: four places in a row on top, the eight rows below, then two lines of words. */
import { GROUP_IDS, NODE_COUNT } from '../contract';
import { SEAT_RATIO } from '../design/figure';
import type { Choreography } from './choreography';
import { LEAST_SEAT, NOTICE_LINE, packRows, seatInOneRow } from './layout';
import type { Box, Seating, StageLayout } from './layout';

const MARGIN = 16;
const AIR = 8;
const PLACE_HEIGHT = 92;
/** On a low window. */
const PLACE_HEIGHT_LOW = 76;
/** Its name and number. */
const PLACE_HEAD = 38;
const PLACE_GAP = 6;
const PLACE_PAD = 6;
/** Places may pack their seats down to this part of a seat at work. */
const CLOSEST = 0.6;
/** The last way out on the smallest phones, when most people are without work. */
const SMALLEST = 5;
const ROWS_LEFT = 128;
const ROW_GAP = 4;
const ROW_LEAST = 34;
/** Above and below the people of a row. */
const ROW_AIR = 2;
/** The notice and the scale of the figures, above the places. */
const HEAD = NOTICE_LINE + 4;
/** Crime and early deaths as numbers, then the caption. */
export const FOOT = 72;
/** Crime and early deaths stay on a phone whatever the caption says (task 259, B7). */
const FOOT_WORDS = 24;

export const isPhone = (width: number) => width <= 640;

export function layOutPhone(
  width: number,
  height: number,
  { startSeats, mostSeats }: Pick<Choreography, 'startSeats' | 'mostSeats'>,
): StageLayout {
  const plates: Box[] = [];
  const names: Box[] = [];
  const seating: Seating[] = [];
  const across = width - 2 * MARGIN;

  const placeHeight = height < 480 ? PLACE_HEIGHT_LOW : PLACE_HEIGHT;
  const top = HEAD + placeHeight + AIR;
  const rowsWidth = width - MARGIN - ROWS_LEFT;
  const free = height - top - FOOT - ROW_GAP * (GROUP_IDS.length - 1);
  const rowLeast = Math.min(ROW_LEAST, free / GROUP_IDS.length);
  const best = packRows(
    { startSeats, mostSeats },
    { inner: rowsWidth - 2 * PLACE_PAD, free, least: rowLeast, air: ROW_AIR },
  );
  const seatHeight = best.seat * SEAT_RATIO;
  const slack = Math.max(0, free - best.used) / GROUP_IDS.length;
  let y = top;
  for (const rows of best.rows) {
    const rowHeight = Math.max(rowLeast, rows * seatHeight + 2 * ROW_AIR) + slack;
    plates.push({ x: ROWS_LEFT, y, width: rowsWidth, height: rowHeight });
    names.push({ x: MARGIN, y, width: ROWS_LEFT - MARGIN, height: rowHeight });
    seating.push({
      x: ROWS_LEFT + PLACE_PAD + best.seat / 2,
      y: y + (rowHeight - rows * seatHeight) / 2 + seatHeight,
      seatWidth: best.seat,
      seatHeight,
      along: 'columns',
      run: rows,
    });
    y += rowHeight + ROW_GAP;
  }

  const placeWidth = (across - 3 * PLACE_GAP) / 4;
  const inner = placeWidth - 2 * PLACE_PAD;
  const most = Math.max(...mostSeats.slice(GROUP_IDS.length, GROUP_IDS.length + 4));
  const deep = (seat: number) =>
    Math.ceil(most / Math.max(1, Math.floor(inner / seat))) * seat * SEAT_RATIO;
  const room = placeHeight - PLACE_HEAD - 4;
  // With few figures left their seats at work are large. Then those without work may stand as close as can still be read.
  const closest = Math.min(best.seat * CLOSEST, LEAST_SEAT);
  let seat = best.seat;
  while (deep(seat) > room && seat * 0.97 > closest) {
    seat *= 0.97;
  }
  // Then figures for more people each are tried first. When there are none, all still have to fit.
  const placesFit = deep(seat) <= room;
  while (deep(seat) > room && seat > SMALLEST) {
    seat *= 0.97;
  }
  for (let k = GROUP_IDS.length; k < NODE_COUNT; k += 1) {
    const place = k - GROUP_IDS.length;
    // Crime and early deaths have no plate, only a number in the last line. People go there.
    const [x, plateY, plateWidth, plateHeight, head] =
      place < 4
        ? [MARGIN + place * (placeWidth + PLACE_GAP), HEAD, placeWidth, placeHeight, PLACE_HEAD]
        : [MARGIN + (place - 4) * (across / 2), height - FOOT, across / 2, FOOT_WORDS, 0];
    plates.push({ x, y: plateY, width: plateWidth, height: plateHeight });
    seating.push({
      x: x + PLACE_PAD + seat / 2,
      y: plateY + head + seat * SEAT_RATIO,
      seatWidth: seat,
      seatHeight: seat * SEAT_RATIO,
      along: 'rows',
      run: Math.max(1, Math.floor(inner / seat)),
    });
  }

  const rows = { x: ROWS_LEFT, y: top, width: rowsWidth, height: y - ROW_GAP - top };
  return {
    width,
    height,
    plates,
    names,
    middle: rows,
    narrow: true,
    map: rows,
    seating,
    seatWidth: best.seat,
    seatLimit: seatInOneRow(free, ROW_AIR),
    placesFit,
    heads: plates.map((_, node) =>
      node >= GROUP_IDS.length && node < GROUP_IDS.length + 4 ? PLACE_HEAD : 0,
    ),
    pad: PLACE_PAD,
    unitY: height - FOOT,
    phone: true,
  };
}
