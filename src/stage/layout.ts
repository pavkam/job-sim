/** Where everything on the stage stands, in CSS pixels. Measures from DESIGN.md, Watch. */
import { GROUP_IDS, NODE_COUNT } from '../contract';
import { SEAT_RATIO } from '../design/figure';
import type { Choreography } from './choreography';

export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface Seating {
  /** Middle of the feet on the first seat. */
  readonly x: number;
  readonly y: number;
  readonly seatWidth: number;
  readonly seatHeight: number;
  /** People at work fill columns from the left, people elsewhere fill rows from the top. */
  readonly along: 'columns' | 'rows';
  /** Seats in a column or in a row. */
  readonly run: number;
}

export interface StageLayout {
  readonly width: number;
  readonly height: number;
  /** The plates of the 8 groups, then of the 6 places. */
  readonly plates: readonly Box[];
  readonly names: readonly Box[];
  readonly middle: Box;
  /** The country, or on a narrow stage only the way through the middle. */
  readonly map: Box;
  /** No room for the country: date and mood stand in the band below. */
  readonly narrow: boolean;
  readonly seating: readonly Seating[];
  /** Width of a seat at work. Below LEAST_SEAT a figure can't be read and should stand for more people. */
  readonly seatWidth: number;
  /** No smaller crowd gets larger seats than this. */
  readonly seatLimit: number;
  /** Whether the places hold everyone in the fullest month without seats that are too close. */
  readonly placesFit: boolean;
  /** Height of the text at the top of a place, by node. The groups have none. */
  readonly heads: readonly number[];
  /** Room at the sides of a plate. */
  readonly pad: number;
  /** Where the line with the unit stands, under the rows. */
  readonly unitY: number;
  readonly opened?: Opened;
  /** Places on top, rows below, and people walk through the rows. */
  readonly phone?: true;
  /** Under the list of "What could be done?", which has words where people would cross. */
  readonly passage?: Passage;
}

/** A way around the middle: down beside the rows, across at this height, and up beside the places. */
export interface Passage {
  readonly y: number;
  /** Whether people take it. */
  readonly open: boolean;
}

/** A group opened into its occupations. Its plate reaches over the names, because occupations have long ones. */
export interface Opened {
  readonly group: number;
  /** Its name, and what stands beside it. */
  readonly head: Box;
  /** The words of each occupation, left of its people. */
  readonly words: readonly Box[];
  /** The rule by which they lose their jobs. */
  readonly rule: Box;
}

const MARGIN = 24;
const GAP = 24;
const AIR = 8;
const PLATE_GAP = 16;
const ROW_GAP = 6;
/** Room above and below the people in a row. */
export const ROW_AIR = 5;
const ROW_LEAST = 40;
const UNIT_LINE = 28;
const SEAT_MOST = 20;
/** Place names and counts stand above the figures. The fine places have one line more, for their unit. */
const PLACE_HEAD = 56;
const FINE_HEAD = 80;
/** For the number of the other future. */
export const OTHER_LINE = 20;
/** In the middle column: the date and a sentence of two lines above the country, one more when nobody walks. Below, the way to other countries and the mood. */
const WORDS_ABOVE = 172;
const MOVED_LINES = 52;
const MOOD_BELOW = 116;
/** The pill of "What could be done?" with its gap: the map gives up this much for it (DESIGN.md). */
const PILL_ROOM = 48;
/** The short story has longer words above the country, and one line below it instead of all that. */
const STORY_ABOVE = 208;
/** In a narrower column the last sentence takes a line more. */
const STORY_WIDE = 320;
const STORY_LINE = 28;
const STORY_BELOW = 64;
const PLACE_ROWS = [0.4, 0.31, 0.29];
export const LEAST_SEAT = 7;
/** A country lower than this is a speck, so it isn't drawn. */
export const LEAST_MAP = 64;
/** Places may pack their seats down to this part of a seat at work. */
const CLOSEST = 0.6;
/** Least room for people in a place, and for the marks of crime and early deaths. */
const PLACE_LEAST = 28;
const FINE_LEAST = 40;

/** From here down the country has no room. */
export const isNarrow = (width: number) => width <= 1024;
/** A tablet held upright: the boxes are smaller, and the numbers below stand in three columns. */
export const isUpright = (width: number) => width < 920;
const columnsFor = (width: number) => {
  if (width >= 1700) {
    return { names: 200, country: 460, places: 520, pad: 16, gap: PLATE_GAP };
  }
  if (width >= 1360) {
    return { names: 184, country: 340, places: 384, pad: 16, gap: PLATE_GAP };
  }
  if (isUpright(width)) {
    return { names: 170, country: 0, places: 288, pad: 6, gap: 8 };
  }
  return { names: 170, country: isNarrow(width) ? 0 : 290, places: 336, pad: 8, gap: PLATE_GAP };
};

/** Rows of people about as wide as each other, with the largest seats that fit the highest month. */
export function packRows(
  { startSeats, mostSeats }: Pick<Choreography, 'startSeats' | 'mostSeats'>,
  {
    inner,
    free,
    least,
    air = ROW_AIR,
  }: {
    readonly inner: number;
    readonly free: number;
    readonly least: number;
    readonly air?: number;
  },
) {
  const groups = GROUP_IDS.map((_, g) => g);
  const heightOf = (rows: readonly number[], seat: number) =>
    rows.reduce((sum, count) => sum + Math.max(least, count * seat * SEAT_RATIO + 2 * air), 0);
  let best = { seat: 0, rows: groups.map(() => 1), used: 0 };
  for (let columnCount = 4; columnCount <= 240; columnCount += 1) {
    // Everyone has a seat in the fullest month, and no plate is left half empty by rounding.
    const rows = groups.map(g =>
      Math.max(1, Math.ceil(Math.max(startSeats[g]!, mostSeats[g]!) / columnCount)),
    );
    const widest = Math.max(1, ...groups.map(g => Math.ceil(mostSeats[g]! / rows[g]!) * 1.04));
    const seat = Math.min(SEAT_MOST, inner / widest);
    const used = heightOf(rows, seat);
    if (used <= free + 0.01 && seat > best.seat) {
      best = { seat, rows, used };
    }
  }
  if (best.seat >= LEAST_SEAT) {
    return best;
  }
  // A low window: seats as large as the height allows, though the rows don't reach the end of the plate.
  for (let columnCount = 4; columnCount <= 240; columnCount += 1) {
    const rows = groups.map(g =>
      Math.max(1, Math.ceil(Math.max(startSeats[g]!, mostSeats[g]!) / columnCount)),
    );
    const widest = Math.max(1, ...groups.map(g => Math.ceil(mostSeats[g]! / rows[g]!) * 1.04));
    let seat = Math.min(SEAT_MOST, inner / widest);
    while (seat > Math.max(best.seat, 0.5) && heightOf(rows, seat) > free + 0.01) {
      seat *= 0.97;
    }
    if (seat > best.seat) {
      best = { seat, rows, used: heightOf(rows, seat) };
    }
  }
  return best;
}

/** The largest seat that the height allows when every group has one row. */
export const seatInOneRow = (free: number, air: number) =>
  (free / GROUP_IDS.length - 2 * air) / SEAT_RATIO;

export function layOut(
  width: number,
  height: number,
  { startSeats, mostSeats }: Pick<Choreography, 'startSeats' | 'mostSeats'>,
  {
    compared = false,
    note = false,
    calm = false,
    story = false,
    pill = false,
  }: {
    compared?: boolean;
    /** Lines of doubt, "likely fewer", one for each country that has them. */
    note?: boolean | number;
    calm?: boolean;
    story?: boolean;
    pill?: boolean;
  } = {},
): StageLayout {
  const more = (compared ? OTHER_LINE : 0) + Number(note) * OTHER_LINE;
  // Only too ill, crime and early deaths can say "likely fewer": the doubt lines go on their heads alone (UX, task 313).
  const compareLine = compared ? OTHER_LINE : 0;
  const doubtLines = more - compareLine;
  /** The head of one place, 0 to 5: with support, no income, stopped looking, too ill, crime, died early. */
  const headOf = (k: number) =>
    (k < 4 ? PLACE_HEAD : FINE_HEAD) + compareLine + (k >= 3 ? doubtLines : 0);
  /** A row of two places takes the larger head of the two. */
  const rowHead = (row: number) => Math.max(headOf(row * 2), headOf(row * 2 + 1));
  const columns = columnsFor(width);
  const crowdX = MARGIN + columns.names + AIR;
  const crowdWidth = width - crowdX - columns.country - columns.places - 2 * GAP - MARGIN;
  const inner = crowdWidth - 2 * AIR;
  const groups = GROUP_IDS.map((_, g) => g);

  // Rows of people: about as wide as each other, with the largest seats that fit the highest month.
  const free = height - 2 * AIR - UNIT_LINE - ROW_GAP * (groups.length - 1);
  // In a low window the rows share what there is. Otherwise nobody would find a seat.
  const rowLeast = Math.min(ROW_LEAST, free / groups.length);
  const best = packRows({ startSeats, mostSeats }, { inner, free, least: rowLeast });
  const seatHeight = best.seat * SEAT_RATIO;
  const slack = (free - best.used) / groups.length;
  const plates: Box[] = [];
  const names: Box[] = [];
  const seating: Seating[] = [];
  let y = AIR;
  for (const g of groups) {
    const rows = best.rows[g]!;
    const plateHeight = Math.max(rowLeast, rows * seatHeight + 2 * ROW_AIR) + slack;
    plates.push({ x: crowdX, y, width: crowdWidth, height: plateHeight });
    names.push({ x: MARGIN, y, width: columns.names, height: plateHeight });
    seating.push({
      x: crowdX + AIR + best.seat / 2,
      y: y + (plateHeight - rows * seatHeight) / 2 + seatHeight,
      seatWidth: best.seat,
      seatHeight,
      along: 'columns',
      run: rows,
    });
    y += plateHeight + ROW_GAP;
  }

  const placesX = width - MARGIN - columns.places;
  const placeWidth = (columns.places - columns.gap) / 2;
  const across = placeWidth - 2 * columns.pad;
  // Without the country, the way to other countries stands under the places.
  const placeSpace = height - 2 * AIR - 2 * PLATE_GAP - (isNarrow(width) ? UNIT_LINE : 0);
  /** Height that a row of two places needs for its fullest month, with seats of this width. */
  const needs = (row: number, seat: number) => {
    // Crime and early deaths have marks with a unit of their own.
    const most =
      row === 2 ? 0 : Math.max(...[0, 1].map(k => mostSeats[GROUP_IDS.length + row * 2 + k] ?? 0));
    const deep = Math.ceil(most / Math.max(1, Math.floor(across / seat))) * seat * SEAT_RATIO;
    return row === 2 ? rowHead(2) + FINE_LEAST : rowHead(row) + AIR + Math.max(PLACE_LEAST, deep);
  };
  const needed = (seat: number) => PLACE_ROWS.map((_, row) => needs(row, seat));
  const total = (heights: readonly number[]) => heights.reduce((sum, value) => sum + value, 0);
  let placeSeat = best.seat;
  while (total(needed(placeSeat)) > placeSpace && placeSeat * 0.97 > best.seat * CLOSEST) {
    placeSeat *= 0.97;
  }
  const least = needed(placeSeat);
  const spare = placeSpace - total(least);
  // What nobody needs goes to the rows that are still smaller than usual.
  const wanted = PLACE_ROWS.map((share, row) => Math.max(0, share * placeSpace - least[row]!));
  // What is missing, all three rows give up alike.
  const placeHeights = least.map(
    (value, row) => value + (spare > 0 ? (spare * wanted[row]!) / total(wanted) : spare / 3),
  );
  /** Nobody needs more than the least room, so fewer people wouldn't help. */
  const isLeast = [0, 1].every(row => least[row]! <= rowHead(row) + AIR + PLACE_LEAST);
  let placeY = AIR;
  placeHeights.forEach((plateHeight, row) => {
    for (const column of [0, 1]) {
      const x = placesX + column * (placeWidth + columns.gap);
      plates.push({ x, y: placeY, width: placeWidth, height: plateHeight });
      seating.push({
        x: x + columns.pad + placeSeat / 2,
        y: placeY + headOf(row * 2 + column) + placeSeat * SEAT_RATIO,
        seatWidth: placeSeat,
        seatHeight: placeSeat * SEAT_RATIO,
        along: 'rows',
        run: Math.max(1, Math.floor(across / placeSeat)),
      });
    }
    placeY += plateHeight + PLATE_GAP;
  });
  if (seating.length !== NODE_COUNT) {
    throw new Error('Every node needs a place on the stage');
  }

  const middle = {
    x: crowdX + crowdWidth + GAP,
    y: AIR,
    width: columns.country,
    height: height - 2 * AIR,
  };
  const narrow = isNarrow(width);
  const above = story
    ? STORY_ABOVE + (columns.country < STORY_WIDE ? STORY_LINE : 0)
    : WORDS_ABOVE + (calm ? MOVED_LINES : 0);
  const below = story ? STORY_BELOW : MOOD_BELOW + (pill ? PILL_ROOM : 0);
  const mapHeight = narrow
    ? middle.height * 0.5
    : Math.min(middle.height * 0.52, middle.width * 0.8, middle.height - above - below);
  const centred = (middle.height - mapHeight) / 2;
  return {
    width,
    height,
    plates,
    names,
    middle,
    narrow,
    map: {
      ...middle,
      y: middle.y + (narrow ? centred : Math.max(above, centred)),
      height: mapHeight,
    },
    seating,
    seatWidth: best.seat,
    seatLimit: seatInOneRow(free, ROW_AIR),
    placesFit: spare >= 0 || isLeast,
    heads: plates.map((_, node) => (node < GROUP_IDS.length ? 0 : headOf(node - GROUP_IDS.length))),
    pad: columns.pad,
    unitY: height - AIR - 20,
  };
}

/** Above the edge under which the passage runs, which is the end of the middle column or what stands there. */
const PASSAGE_ABOVE = 24;

/** The same stage with the passage. `below` is what stands under it in the middle column. */
export const withPassage = (
  layout: StageLayout,
  { below, open }: { readonly below: number; readonly open: boolean },
): StageLayout => ({
  ...layout,
  passage: { y: layout.middle.y + layout.middle.height - below - PASSAGE_ABOVE, open },
});

/** Middle of the gap on the left and on the right of the middle column. */
export const gapsBeside = ({ middle }: StageLayout): readonly [number, number] => [
  middle.x - GAP / 2,
  middle.x + middle.width + GAP / 2,
];

/** Middle of the feet of someone on this seat. */
export function seatAt(layout: StageLayout, node: number, seat: number): readonly [number, number] {
  const { x, y, seatWidth, seatHeight, along, run } = layout.seating[node]!;
  const first = Math.floor(seat / run);
  const second = seat % run;
  return along === 'columns'
    ? [x + first * seatWidth, y + second * seatHeight]
    : [x + second * seatWidth, y + first * seatHeight];
}

/** On a low screen and on others. */
const OPEN_HEAD = [26, 30] as const;
const OPEN_RULE = [22, 24] as const;
/** More room for words than the name of a group needs. */
const MORE_WORDS = 120;
/** A line of 14. A longer name than this takes two of them, and the numbers under it one more. */
const WORDS_LINE = 17;
const LONG_NAME = 42;
/** Room for the arrow, which hangs left of the name. */
const CARD_AIR = 16;

/** Makes room for the occupations of one group. The places and the country stay as they are. */
export function openUp(
  closed: StageLayout,
  { mostSeats }: Pick<Choreography, 'mostSeats'>,
  group: number,
  teamNames: readonly (string | undefined)[],
): StageLayout {
  const crowd = closed.plates[group]!;
  const right = crowd.x + crowd.width;
  const { x: left, width: namesWidth } = closed.names[group]!;
  const low = closed.height < 560;
  const line = low ? 20 : 28;
  const gap = low ? 4 : 8;
  const others = GROUP_IDS.length - 1;
  const block = closed.height - 2 * AIR - UNIT_LINE - others * (line + gap);
  const teams = mostSeats.slice(NODE_COUNT);

  // The people keep their size, unless there are too many for the room.
  const wordsWidth = namesWidth + MORE_WORDS;
  const teamX = left + wordsWidth + AIR;
  const across = right - AIR - teamX;
  const headHeight = OPEN_HEAD[low ? 0 : 1];
  const ruleHeight = OPEN_RULE[low ? 0 : 1];
  const room = block - headHeight - ruleHeight;
  const words = teams.map(
    (_, k) => ((teamNames[k]?.length ?? 0) > LONG_NAME ? 3 : 2) * WORDS_LINE + 1,
  );
  // Words alone never make people smaller.
  const squeeze = Math.min(1, room / words.reduce((sum, value) => sum + value, 0));
  const least = words.map(height => height * squeeze);
  let seat = closed.seatWidth;
  const rowsAt = (width: number) =>
    teams.map(most => Math.max(1, Math.ceil(most / Math.max(1, Math.floor(across / width)))));
  const heightsAt = (width: number) =>
    rowsAt(width).map((rows, k) => Math.max(least[k]!, rows * width * SEAT_RATIO + ROW_AIR));
  const total = (heights: readonly number[]) => heights.reduce((sum, value) => sum + value, 0);
  while (total(heightsAt(seat)) > room + 0.01 && seat > 1) {
    seat *= 0.98;
  }
  const spare = Math.max(0, room - total(heightsAt(seat))) / teams.length;

  const plates = [...closed.plates];
  const names = [...closed.names];
  const seating = [...closed.seating];
  let y = AIR;
  let opened: Opened | undefined;
  GROUP_IDS.forEach((_, g) => {
    if (g === group) {
      plates[g] = {
        x: left - CARD_AIR,
        y,
        width: right - left + CARD_AIR,
        height: block,
      };
      const head = { x: left, y, width: right - left - AIR, height: headHeight };
      names[g] = head;
      let teamY = y + headHeight;
      const rows = rowsAt(seat);
      const boxes = heightsAt(seat).map((needed, k) => {
        const height = needed + spare;
        const tall = rows[k]! * seat * SEAT_RATIO;
        seating.push({
          x: teamX + seat / 2,
          y: teamY + (height - tall) / 2 + seat * SEAT_RATIO,
          seatWidth: seat,
          seatHeight: seat * SEAT_RATIO,
          along: 'columns',
          run: rows[k]!,
        });
        const box = { x: left, y: teamY, width: wordsWidth, height };
        plates.push({ x: teamX - AIR, y: teamY, width: right - teamX + AIR, height });
        teamY += height;
        return box;
      });
      opened = { group, head, words: boxes, rule: { ...head, y: teamY, height: ruleHeight } };
      y += block + gap;
      return;
    }
    // Everyone stays a person, at half the size.
    const most = mostSeats[g]!;
    let small = closed.seatWidth / 2;
    const rowsFor = (width: number) =>
      Math.max(1, Math.ceil(most / Math.max(1, Math.floor((crowd.width - 2 * AIR) / width))));
    while (rowsFor(small) * small * SEAT_RATIO > line - 2 && small > 1) {
      small *= 0.98;
    }
    const rows = rowsFor(small);
    plates[g] = { ...closed.plates[g]!, y, height: line };
    names[g] = { ...closed.names[g]!, y, height: line };
    seating[g] = {
      x: crowd.x + AIR + small / 2,
      y: y + (line - rows * small * SEAT_RATIO) / 2 + small * SEAT_RATIO,
      seatWidth: small,
      seatHeight: small * SEAT_RATIO,
      along: 'columns',
      run: rows,
    };
    y += line + gap;
  });
  return {
    ...closed,
    plates,
    names,
    seating,
    heads: [...closed.heads, ...teams.map(() => 0)],
    ...(opened && { opened }),
  };
}
