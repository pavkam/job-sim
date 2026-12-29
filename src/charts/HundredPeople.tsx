import { useEffect, useRef, type ReactNode } from 'react';
import { pixelRatio, placeOf } from '../app/bigScreen';
import type { GroupId } from '../contract';
import { drawFigure, FIGURE_BOX, type Pose } from '../design/figure';
import { color, groupColor } from '../design/tokens';
import { FigureIcon } from '../stage/FigureIcon';
import {
  coinsOnPhone,
  dealCoins,
  fifthsOnPhone,
  HUNDRED,
  MONEY,
  peopleByFifth,
  peopleByWork,
  peopleInBlock,
  PHONE,
  placeCoins,
  rowsOf,
  type Places,
} from './hundred';
import styles from './HundredPeople.module.css';
import { tellHundred } from './standing';

export interface PeopleRow {
  readonly id: string;
  readonly name: string;
  /** What stands at the right end, such as "17" or "$62". Several are right-aligned columns. */
  readonly value: string | readonly { readonly column: string; readonly text: string }[];
}

interface Props {
  /** How many of the hundred work in each group. A person keeps their group in every view. */
  readonly groups: readonly { readonly id: GroupId; readonly count: number }[];
  readonly rows: readonly PeopleRow[];
  /** A hundred coins over five rows of twenty people. Without it people stand by their work. */
  readonly coins?: readonly number[] | undefined;
  /** Names of the columns, above their numbers. */
  readonly heads?: ReactNode;
}

interface Scene {
  readonly people: Places;
  /** 1 when people show their trade, 0 when they are plain. */
  readonly trade: number;
  readonly dealt: readonly (readonly number[])[] | null;
  readonly coins: Places | null;
  readonly coinWidth: number;
}

const WALK = 900;
const WALK_SPREAD = 350;
const COIN = 500;
const COIN_SPREAD = 300;
/** Coins that are new wait until people have crossed their place. */
const COIN_WAIT = 700;
const LONGEST = COIN_WAIT + COIN + COIN_SPREAD;

const WORK_LEFT = 200;
const WORK_RIGHT = 48;
/** As in the style sheet. */
const ON_PHONE = '(max-width: 640px)';

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** From 0 to 1 for one of the hundred, who all set off at slightly different times. */
const progress = (time: number, one: number, length: number, spread: number) =>
  Math.min(1, Math.max(0, (time - (((one * 61) % HUNDRED) / HUNDRED) * spread) / length));

/** How many right-aligned columns the rows have. The figures leave room for them. */
function columnsOf(rows: readonly PeopleRow[]): number {
  const first = rows[0]?.value;
  return typeof first === 'string' || first === undefined ? 1 : first.length;
}

/** The same hundred people for four questions. They walk to new rows, and money moves as coins. */
export function HundredPeople({ groups, rows, coins, heads }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const rowsRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    // Both are kept: when the screen is left, a last change of size may still come after the page let go of them.
    const canvas = canvasRef.current!;
    const names = rowsRef.current!;
    const pen = canvas.getContext('2d')!;
    const counts = groups.map(({ count }) => count);
    const trades = rowsOf(counts).map(row => groups[row]!.id);
    let frame = 0;

    function sceneNow(before: Scene | null): Scene {
      const isPhone = window.matchMedia(ON_PHONE).matches;
      const width = canvas.clientWidth;
      const rowHeight = canvas.clientHeight / rows.length;
      if (coins) {
        names.style.gridTemplateRows = '';
        const dealt = dealCoins(coins, before?.dealt ?? null);
        return {
          people: isPhone ? fifthsOnPhone(width) : peopleByFifth(rowHeight),
          trade: 0,
          dealt,
          coins: isPhone ? coinsOnPhone(dealt, width) : placeCoins(dealt, rowHeight, width),
          coinWidth: isPhone ? PHONE.coin : MONEY.coin,
        };
      }
      const plain = { trade: 1, dealt: null, coins: null, coinWidth: before?.coinWidth ?? 0 };
      if (isPhone) {
        names.style.gridTemplateRows = '';
        return { ...plain, people: peopleInBlock(width) };
      }
      const right = width - WORK_RIGHT;
      const people = peopleByWork(counts, { left: WORK_LEFT, right, height: canvas.clientHeight });
      // The names stand in the same rows as their people.
      names.style.gridTemplateRows = people.heights.map(one => `${one}px`).join(' ');
      return { ...plain, people };
    }

    function drawPeople(from: Scene, to: Scene, time: number) {
      const all = ease(Math.min(1, time / (WALK + WALK_SPREAD)));
      const height = mix(from.people.figureHeight, to.people.figureHeight, all);
      const trade = mix(from.trade, to.trade, all);
      const scale = height / FIGURE_BOX.height;
      trades.forEach((group, person) => {
        const t = progress(time, person, WALK, WALK_SPREAD);
        const [x0, y0] = [from.people.x[person]!, from.people.y[person]!];
        const [x1, y1] = [to.people.x[person]!, to.people.y[person]!];
        const walking = t > 0 && t < 1 && Math.hypot(x1 - x0, y1 - y0) > 1;
        const step = walking ? Math.floor((time / 1000) * 7 + person) % 2 : 0;
        let pose: Pose = 'stand';
        if (walking) {
          pose = step === 0 ? 'stride' : 'pass';
        }
        pen.save();
        pen.translate(mix(x0, x1, ease(t)), mix(y0, y1, ease(t)) - step * 0.8);
        pen.scale(scale, scale);
        pen.translate(-FIGURE_BOX.width / 2, -FIGURE_BOX.height);
        if (trade < 1) {
          pen.globalAlpha = 1 - trade;
          drawFigure(pen, 'plain', pose, color.markSober, color.plate);
        }
        if (trade > 0) {
          pen.globalAlpha = trade;
          drawFigure(pen, group, pose, groupColor[group], color.plate);
        }
        pen.restore();
      });
    }

    function drawCoins(from: Scene, to: Scene, time: number) {
      const places = to.coins ?? from.coins;
      if (!places) {
        return;
      }
      const start = from.coins ?? places;
      const since = from.coins ? time : time - COIN_WAIT;
      pen.fillStyle = color.sun;
      pen.strokeStyle = color.createdLine;
      pen.lineWidth = 1.25;
      for (let coin = 0; coin < HUNDRED; coin++) {
        const t = ease(progress(since, coin, COIN, COIN_SPREAD));
        // Coins that come or go with the question fade, those that stay in play move.
        pen.globalAlpha = mix(from.coins ? 1 : 0, to.coins ? 1 : 0, t);
        pen.beginPath();
        pen.arc(
          mix(start.x[coin]!, places.x[coin]!, t),
          mix(start.y[coin]!, places.y[coin]!, t),
          to.coinWidth / 2 - 0.6,
          0,
          2 * Math.PI,
        );
        pen.fill();
        pen.stroke();
      }
      pen.globalAlpha = 1;
    }

    function draw(from: Scene, to: Scene, time: number) {
      const ratio = pixelRatio();
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      drawPeople(from, to, time);
      drawCoins(from, to, time);
    }

    function arrange(animate: boolean) {
      cancelAnimationFrame(frame);
      const ratio = pixelRatio();
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      const from = sceneRef.current;
      const to = sceneNow(from);
      sceneRef.current = to;
      if (!from || !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw(to, to, LONGEST);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        draw(from, to, now - start);
        if (now - start < LONGEST) {
          frame = requestAnimationFrame(tick);
        }
      };
      draw(from, to, 0);
      frame = requestAnimationFrame(tick);
    }

    arrange(true);
    let [width, height] = [canvas.clientWidth, canvas.clientHeight];
    const watcher = new ResizeObserver(() => {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
        [width, height] = [canvas.clientWidth, canvas.clientHeight];
        arrange(false);
      }
    });
    watcher.observe(canvas);
    const endTelling = tellHundred(() => {
      const scene = sceneRef.current;
      if (!scene) {
        return [];
      }
      const { left, top } = placeOf(canvas);
      const { x, y, figureHeight: height } = scene.people;
      return trades.map((group, person) => ({
        group,
        x: left + x[person]!,
        y: top + y[person]!,
        height,
        trade: scene.trade,
      }));
    });
    return () => {
      endTelling();
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [groups, coins, rows.length]);

  /** On a phone the people stand above the list, so each kind of work shows its figure again. */
  const trades = new Set<string>(groups.map(({ id }) => id));

  return (
    <div
      className={styles.hundred}
      data-columns={columnsOf(rows)}
      data-view={coins ? 'money' : 'work'}
    >
      {heads}
      <div className={styles.chart}>
        <dl ref={rowsRef} className={styles.rows}>
          {rows.map(({ id, name, value }) => (
            <div key={id} className={styles.row}>
              <dt>
                {trades.has(id) && (
                  <span className={styles.icon}>
                    <FigureIcon group={id as GroupId} size={20} />
                  </span>
                )}
                {name}
              </dt>
              <dd>
                {typeof value === 'string'
                  ? value
                  : value.map(({ column, text }) => (
                      <span key={column} className={styles.column}>
                        {text}
                      </span>
                    ))}
              </dd>
            </div>
          ))}
        </dl>
        <canvas ref={canvasRef} className={styles.people} data-part="people" aria-hidden="true" />
      </div>
    </div>
  );
}
