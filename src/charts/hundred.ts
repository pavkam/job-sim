/** Where each of a hundred people and each of a hundred coins stands. Pure arithmetic, drawn by HundredPeople. */
import { FIGURE_IN_SEAT, SEAT_RATIO } from '../design/figure';

export interface Places {
  readonly figureHeight: number;
  /** Middle of the feet of each person, or middle of each coin. */
  readonly x: Float32Array;
  readonly y: Float32Array;
}

export const HUNDRED = 100;
const ALL = Array.from({ length: HUNDRED }, (_, k) => k);

/** The row of each of a hundred, in order: [2, 98] gives two in row 0 and the rest in row 1. */
export function rowsOf(counts: readonly number[]): number[] {
  return counts.flatMap((count, row) => Array<number>(count).fill(row));
}

export interface Rows {
  readonly left: number;
  readonly right: number;
  /** All the room the rows share. */
  readonly height: number;
}

const TALLEST = 56;
const SMALLEST = 16;
/** A row is never lower than its name needs. In a low window the rows close up before the people get small. */
const EASY = { least: 36, gap: 6 };
const TIGHT = { least: 26, gap: 3 };
const EASY_FROM = 24;

/** Where the rows stand: each as high as its lines need, and what is left shared out, so the rows fill the room. */
export interface WorkRows {
  readonly figureHeight: number;
  /** Seat height and how many fit in a line. */
  readonly seat: number;
  readonly inLine: number;
  readonly tops: readonly number[];
  readonly heights: readonly number[];
}

/**
 * The figures keep one size in all rows, as tall as the room allows from 56 down to 16 in steps of 2. A row takes one more
 * line before the figures get smaller, so 85 farmers in 100 take several lines and a row with one person takes one.
 */
export function workRows(counts: readonly number[], width: number, height: number): WorkRows {
  const shape = (figure: number, { least, gap }: typeof EASY) => {
    const seat = figure / FIGURE_IN_SEAT;
    const inLine = Math.max(1, Math.floor((width * SEAT_RATIO) / seat));
    const own = counts.map(count =>
      Math.max(least, Math.ceil(Math.max(1, count) / inLine) * seat + gap),
    );
    return { seat, inLine, own, total: own.reduce((sum, one) => sum + one, 0) };
  };
  const tallest = (rows: typeof EASY) => {
    let figure = TALLEST;
    while (figure > SMALLEST && shape(figure, rows).total > height) {
      figure -= 2;
    }
    return figure;
  };
  const easy = tallest(EASY);
  const rows = easy >= EASY_FROM ? EASY : TIGHT;
  const figure = tallest(rows);
  const { seat, inLine, own, total } = shape(figure, rows);
  const spare = Math.max(0, height - total) / Math.max(1, counts.length);
  const heights = own.map(one => one + spare);
  const tops = heights.map((_, row) => heights.slice(0, row).reduce((sum, one) => sum + one, 0));
  return { figureHeight: figure, seat, inLine, tops, heights };
}

/** People by their work, in the rows of workRows. Within a row they fill each column of lines before the next. */
export function peopleByWork(counts: readonly number[], rows: Rows): Places & WorkRows {
  const shaped = workRows(counts, rows.right - rows.left, rows.height);
  const wide = shaped.seat / SEAT_RATIO;
  const taken = counts.map(() => 0);
  const x = new Float32Array(HUNDRED);
  const y = new Float32Array(HUNDRED);
  rowsOf(counts).forEach((row, person) => {
    const place = taken[row]!++;
    const own = Math.min(Math.ceil(counts[row]! / shaped.inLine), counts[row]!);
    x[person] = rows.left + (Math.floor(place / own) + 0.5) * wide;
    y[person] =
      shaped.tops[row]! +
      (shaped.heights[row]! - own * shaped.seat) / 2 +
      ((place % own) + 1) * shaped.seat;
  });
  return { ...shaped, x, y };
}

export const MONEY = {
  rowCount: 5,
  figure: 24,
  /** Twenty people stand in two lines of ten. */
  peopleLeft: 132,
  seat: 17,
  line: 28,
  coinsLeft: 326,
  coin: 12,
  coinStep: 15,
  coinsInLine: 17,
  /** Room for "≈ $100" at the right end. */
  amount: 60,
} as const;

/**
 * Five rows of twenty. Who goes where is mixed on purpose: we don't know which work the people of a row do, so no trade
 * may be seen walking into the lowest or the highest one.
 */
export function peopleByFifth(rowHeight: number): Places {
  const x = new Float32Array(HUNDRED);
  const y = new Float32Array(HUNDRED);
  for (const person of ALL) {
    const place = (person * 37) % HUNDRED;
    const [row, seat] = [Math.floor(place / 20), place % 20];
    x[person] = MONEY.peopleLeft + ((seat % 10) + 0.5) * MONEY.seat;
    y[person] =
      (row + 0.5) * rowHeight + (seat < 10 ? 0 : MONEY.line) - (MONEY.line - MONEY.figure) / 2;
  }
  return { figureHeight: MONEY.figure, x, y };
}

/**
 * The coins of each row, by number. Coins that can stay do so, only the surplus moves to the rows that need more.
 */
export function dealCoins(
  counts: readonly number[],
  before: readonly (readonly number[])[] | null,
): number[][] {
  if (!before) {
    let next = 0;
    return counts.map(count => Array.from({ length: count }, () => next++));
  }
  const moving: number[] = [];
  const rows = counts.map((count, row) => {
    const own = before[row] ?? [];
    moving.push(...own.slice(count));
    return own.slice(0, count);
  });
  rows.forEach((row, k) => {
    while (row.length < counts[k]!) {
      row.push(moving.shift()!);
    }
  });
  return rows;
}

export function placeCoins(
  dealt: readonly (readonly number[])[],
  rowHeight: number,
  width: number,
): Places {
  const room = Math.floor((width - MONEY.coinsLeft - MONEY.amount) / MONEY.coinStep);
  const inLine = Math.min(MONEY.coinsInLine, Math.max(5, room));
  const x = new Float32Array(HUNDRED);
  const y = new Float32Array(HUNDRED);
  dealt.forEach((coins, row) => {
    const lines = Math.ceil(coins.length / inLine);
    // Up to four lines are centred. A row that holds nearly everything grows over its middle, not into its neighbour.
    const step = Math.min(MONEY.coinStep, rowHeight / Math.max(1, lines));
    const top = (row + 0.5) * rowHeight - ((lines - 1) * step) / 2;
    coins.forEach((coin, k) => {
      x[coin] = MONEY.coinsLeft + ((k % inLine) + 0.5) * MONEY.coinStep;
      y[coin] = top + Math.floor(k / inLine) * step;
    });
  });
  return { figureHeight: 0, x, y };
}

/** On a phone there is no room beside the names: twenty people in a line, and in the money rows the coins under them. */
export const PHONE = {
  inLine: 20,
  figure: 28,
  line: 36,
  moneyFigure: 24,
  /** Height of a money row: its name, its people, its coins. */
  moneyRow: 100,
  feet: 54,
  coinsTop: 60,
  coin: 9,
  coinStep: 10,
} as const;

/** By their work, one group after the other, in five lines of twenty. */
export function peopleInBlock(width: number): Places {
  const wide = width / PHONE.inLine;
  return {
    figureHeight: PHONE.figure,
    x: Float32Array.from(ALL, person => ((person % PHONE.inLine) + 0.5) * wide),
    y: Float32Array.from(
      ALL,
      person => Math.floor(person / PHONE.inLine) * PHONE.line + (PHONE.line + PHONE.figure) / 2,
    ),
  };
}

/** Five rows of twenty, mixed as in peopleByFifth. */
export function fifthsOnPhone(width: number): Places {
  const wide = width / PHONE.inLine;
  const placeOf = (person: number) => (person * 37) % HUNDRED;
  return {
    figureHeight: PHONE.moneyFigure,
    x: Float32Array.from(ALL, person => ((placeOf(person) % PHONE.inLine) + 0.5) * wide),
    y: Float32Array.from(
      ALL,
      person => Math.floor(placeOf(person) / PHONE.inLine) * PHONE.moneyRow + PHONE.feet,
    ),
  };
}

export function coinsOnPhone(dealt: readonly (readonly number[])[], width: number): Places {
  const inLine = Math.max(1, Math.floor(width / PHONE.coinStep));
  const x = new Float32Array(HUNDRED);
  const y = new Float32Array(HUNDRED);
  const room = PHONE.moneyRow - PHONE.coinsTop - PHONE.coin;
  dealt.forEach((coins, row) => {
    const lines = Math.ceil(coins.length / inLine);
    const step = Math.min(PHONE.coinStep, room / Math.max(1, lines - 1));
    coins.forEach((coin, k) => {
      x[coin] = ((k % inLine) + 0.5) * PHONE.coinStep;
      y[coin] =
        row * PHONE.moneyRow + PHONE.coinsTop + PHONE.coin / 2 + Math.floor(k / inLine) * step;
    });
  });
  return { figureHeight: 0, x, y };
}
