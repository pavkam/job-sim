import { area, curveMonotoneX, line as linePath } from 'd3-shape';
import { memo, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { pointIn } from '../app/bigScreen';
import { formatPeople } from '../app/format';
import { FigureIcon } from '../stage/FigureIcon';
import { factKey, GROUP_NAMES } from '../contract';
import { groupShortName } from '../design/tokens';
import type { GroupId, Iso3 } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import styles from './curves.module.css';
import { PresetMenu } from './PresetMenu';
import { reachOf, ZERO_AT } from './scale';
import {
  clearLine,
  drawLine,
  lengthOf,
  PAY_MAX,
  possibleLosses,
  onTrail,
  pullLine,
  pullValues,
  readyLine,
  shiftLine,
  softReach,
  stepped,
  stretchLine,
  totalOf,
} from './shape';
import type { CurveId, GroupCurves, Line, LineId, Span, Trail } from './shape';
import { sayPercent, sayWhole } from '../design/values';
import { useGlide } from './useGlide';
import { useSize } from './useSize';
import { YearLabel } from './YearLabel';

/** The country, to say where a number comes from. */
export interface Where {
  readonly iso3: Iso3;
  readonly name: string;
}

interface Props {
  readonly group: GroupId;
  readonly curves: GroupCurves;
  readonly from: number;
  readonly to: number;
  /** Shared by all graphs, so that they compare. */
  readonly scale: number;
  readonly workers: number | undefined;
  readonly employed?: number | undefined;
  readonly where: Where | undefined;
  /** Someone came to change this curve, so it has the focus from the start. */
  readonly asked: boolean;
  /** Called before a change that undo should return from. One that goes on from the last keeps the scale that one began at. */
  readonly onGrab: (group: GroupId, curve: CurveId, goesOn?: boolean) => void;
  readonly onChange: (group: GroupId, curves: GroupCurves) => void;
  readonly onRelease: () => void;
}

type Edge = 'start' | 'end';
type Drag =
  | {
      readonly kind: 'pull';
      readonly curve: CurveId;
      /** The hand began on the line between losses and new jobs. Which of the two it means shows when it goes up or down. */
      readonly isOpen: boolean;
      /** Not moved yet, so perhaps it is only a click. */
      readonly isStill: boolean;
      readonly startY: number;
      /** Where the hand is. */
      readonly year: number;
      /** Where it began. Sideways it draws. */
      readonly startX: number;
      readonly trail: Trail;
      /** Between the pointer and the line when it was grabbed, so that the line doesn't jump. */
      readonly offset: number;
      readonly scale: number;
      readonly before: GroupCurves;
    }
  | {
      readonly kind: 'edge';
      readonly curve: LineId;
      readonly edge: Edge;
      /** In another year than the press. Until then it is only a click, which chooses the year. */
      readonly isMoved: boolean;
      readonly before: GroupCurves;
    };

type Pull = Extract<Drag, { kind: 'pull' }>;

const SIDE = 20;
const FOOT = 22;
const HEAD = 22;
const NEAR = 10;
/** Half the height of the words beside a point, and some air. */
const TIP = 27;
/** Half a job of 100, with Shift five of them, and 5% of pay. */
const STEPS_IN_ONE = { share: 200, shareFar: 20, pay: 20 } as const;
/** A press that moves less than this only chooses the year. */
const PULLS = 4;
/** Closer to the zero line, the stem of a handle leaves the press to the curve. */
const STEM_FROM = 14;
/** So close to zero, both lines are in reach. */
const AT_ZERO = 8;
/** So far up or down a hand has chosen one of them. */
const CHOOSES = 3;
/** So far sideways a hand means to draw. Less is only a tremble while it pulls. */
const DRAWS = 12;
/** A narrower card says "a year" only above the zero line. Below, it would cover the last year of the losses. */
const ROOM_FOR_YEAR = 240;
/** A narrower card says only the year beside minus and plus. */
const ROOM_FOR_ALONE = 280;
/** A hand that draws stays at its height unless it clearly leaves it, so that flat becomes flat. */
const LEVEL = 6;

const LINE_NAMES: Readonly<Record<CurveId, string>> = {
  lost: 'Jobs lost',
  created: 'New jobs',
  pay: 'Pay of new jobs',
};

const WORK_NAMES: typeof LINE_NAMES = {
  lost: 'Work taken over',
  created: 'New work',
  pay: 'Pay of new work',
};

/** What the year shown does alone, and what the whole line comes to, or the year is taken for the total. */
function describe(
  curves: GroupCurves,
  curve: CurveId,
  k: number,
  work: boolean,
): readonly [string, string?] {
  if (curve === 'pay') {
    return [
      `${work ? 'new work pays' : 'new jobs pay'} ${Math.round(curves.pay[k]! * 100)}% of the old pay`,
    ];
  }
  const { values } = curves[curve];
  const all = totalOf(curve === 'lost' ? possibleLosses(values) : values);
  return [
    `${sayPercent(values[k]!)} ${curve === 'lost' ? (work ? 'of work taken over' : 'of jobs') : work ? 'new work' : 'new jobs'}`,
    `All years: ${sayWhole(all)}`,
  ];
}

interface CurveRow {
  readonly curve: CurveId;
  readonly words: string;
  readonly less: string;
  readonly more: string;
}

/** What can be set for one year. New jobs have number and pay together, because the line of a few jobs is too thin to hit. */
function rowsOf(
  curves: GroupCurves,
  curve: CurveId,
  k: number,
  work: boolean,
): readonly CurveRow[] {
  if (curve === 'lost') {
    return [
      {
        curve,
        words: `${sayPercent(curves.lost.values[k]!)} ${work ? 'of work' : 'of jobs'}`,
        less: work ? 'less work taken over' : 'fewer jobs lost',
        more: work ? 'more work taken over' : 'more jobs lost',
      },
    ];
  }
  const jobs = curves.created.values[k]!;
  const created: CurveRow = {
    curve: 'created',
    words: `${sayPercent(jobs)} ${work ? 'new work' : 'new jobs'}`,
    less: work ? 'less new work' : 'fewer new jobs',
    more: work ? 'more new work' : 'more new jobs',
  };
  return jobs === 0
    ? [created]
    : [
        created,
        {
          curve: 'pay',
          words: `Paid ${Math.round(curves.pay[k]! * 100)}% of old pay`,
          less: 'less pay',
          more: 'more pay',
        },
      ];
}

/** Average pay of the new jobs, weighted by when they come. */
function averagePay({ created, pay }: GroupCurves): number {
  const jobs = totalOf(created.values);
  return jobs === 0 ? 0 : created.values.reduce((sum, value, k) => sum + value * pay[k]!, 0) / jobs;
}

function CurveGraphInner(props: Props) {
  const { group, curves, from, to, scale, workers, where, asked, employed } = props;
  const work = employed !== undefined;
  const names = work ? WORK_NAMES : LINE_NAMES;
  const { onGrab, onChange, onRelease } = props;
  const span: Span = useMemo(() => ({ from, to }), [from, to]);
  const years = lengthOf(span);
  const rootRef = useRef<HTMLElement>(null);
  const [frame, size] = useSize<HTMLDivElement>();
  const [drag, setDrag] = useState<Drag | null>(null);
  const [hover, setHover] = useState<{ curve: CurveId; year: number } | null>(null);
  /** The year that a hand touched last keeps its label, with minus and plus. */
  const [kept, setKept] = useState<{ curve: CurveId; year: number } | null>(null);
  const [focus, setFocus] = useState<{ curve: CurveId; year: number } | null>(null);

  const { lost, created, pay } = curves;
  const wanted = Math.max(scale, reachOf(lost.values, created.values));
  const target = useMemo(
    () => [
      wanted,
      lost.start,
      lost.end,
      created.start,
      created.end,
      ...lost.values,
      ...created.values,
      ...pay,
    ],
    [wanted, lost, created, pay],
  );
  const shown = useGlide(target, drag !== null);
  const top = shown[0]!;
  const shownLost = shown.slice(5, 5 + years);
  const shownCreated = shown.slice(5 + years, 5 + 2 * years);
  const shownPay = shown.slice(5 + 2 * years);

  const width = size?.width ?? 0;
  const height = size?.height ?? 0;
  const zero = HEAD + (height - HEAD - FOOT) * ZERO_AT;
  const room = Math.max(1, height - FOOT - zero);
  const x = (k: number) => SIDE + (k / Math.max(1, years - 1)) * (width - 2 * SIDE);
  const down = (value: number) => zero + (value / top) * room;
  const up = (value: number) => zero - (value / top) * room;
  const yearAt = (px: number) => {
    const k = Math.round(((px - SIDE) / Math.max(1, width - 2 * SIDE)) * (years - 1));
    return from + Math.min(years - 1, Math.max(0, k));
  };
  const heightOf = (curve: CurveId, k: number): number => {
    if (curve === 'lost') {
      return down(lost.values[k]!);
    }
    return up(created.values[k]! * (curve === 'pay' ? pay[k]! : 1));
  };

  const place = (event: PointerEvent<Element>) => {
    const { x, y } = pointIn(frame.current!, event);
    return [x, y] as const;
  };
  /** Below zero is loss, above is new jobs. Close to the edge of the solid part it is their pay. */
  const curveAt = (px: number, py: number): { curve: CurveId; year: number } => {
    const year = yearAt(px);
    if (py > zero) {
      return { curve: 'lost', year };
    }
    const toPay = Math.abs(py - heightOf('pay', year - from));
    const toLine = Math.abs(py - heightOf('created', year - from));
    const hasPay = created.values[year - from]! * room > top * 8;
    return { curve: hasPay && toPay < NEAR && toPay < toLine ? 'pay' : 'created', year };
  };

  const setLine = (curve: LineId, line: Line) => onChange(group, { ...curves, [curve]: line });

  const holdOf = (curve: CurveId, year: number, py: number) => {
    const gap = heightOf(curve, year - from) - py;
    return {
      curve,
      year,
      trail: new Map([[year, curve === 'pay' ? 0 : curves[curve].values[year - from]!]]),
      offset: Math.abs(gap) < NEAR ? gap : 0,
    };
  };

  const grabLine = (event: PointerEvent<Element>) => {
    if (event.button !== 0) {
      return;
    }
    const [px, py] = place(event);
    const { curve, year } = curveAt(px, py);
    const isOpen =
      curve !== 'pay' &&
      Math.abs(py - zero) <= AT_ZERO &&
      Math.abs(heightOf(curve, year - from) - zero) <= AT_ZERO;
    const next: Pull = {
      kind: 'pull',
      isOpen,
      isStill: true,
      startX: px,
      startY: py,
      scale: top,
      before: curves,
      ...holdOf(curve, year, py),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag(next);
  };

  const pullTo = (grabbed: Pull, px: number, py: number, alone: boolean) => {
    let held = grabbed;
    if (held.isStill && Math.hypot(px - held.startX, py - held.startY) < PULLS) {
      return;
    }
    if (held.isOpen) {
      if (Math.abs(py - held.startY) < CHOOSES) {
        return;
      }
      const chosen = py > held.startY ? 'lost' : 'created';
      held = { ...held, isOpen: false, ...holdOf(chosen, held.year, held.startY) };
    }
    if (held.isStill) {
      const { curve, year, startY } = held;
      // Away from the line it comes to the hand, and from there the hand draws.
      const isAway = curve !== 'pay' && held.offset === 0;
      const value = ((curve === 'lost' ? startY - zero : zero - startY) / room) * held.scale;
      const trail: Trail = isAway ? new Map([[year, Math.min(1, Math.max(0, value))]]) : held.trail;
      held = { ...held, isStill: false, trail };
      onGrab(group, held.curve);
      setDrag(held);
    }
    const k = held.year - from;
    const y = py + held.offset;
    const { before, curve, year } = held;
    if (curve === 'pay') {
      const jobs = before.created.values[k]!;
      const share = ((zero - y) / room) * held.scale;
      const value = Math.min(PAY_MAX, Math.max(0, share / jobs));
      const reach = alone ? 0 : softReach(before.created);
      onChange(group, { ...before, pay: pullValues(before.pay, k, value, reach, PAY_MAX) });
      return;
    }
    const line = before[curve];
    const wantedValue = ((curve === 'lost' ? y - zero : zero - y) / room) * held.scale;
    const draws =
      held.trail.size > 1 || (yearAt(px) !== year && Math.abs(px - held.startX) > DRAWS);
    const now = draws ? yearAt(px) : year;
    const level = held.trail.get(year)!;
    const stays = draws && Math.abs(wantedValue - level) < (LEVEL / room) * held.scale;
    const value = stays ? level : Math.min(1, Math.max(0, wantedValue));
    const trail = onTrail(held.trail, year, now, value);
    setDrag({ ...held, year: now, trail });
    onChange(group, {
      ...before,
      [curve]: draws
        ? drawLine(line, span, trail)
        : pullLine(line, span, year, value, alone ? 0 : softReach(line)),
    });
  };

  const grabEdge = (event: PointerEvent<Element>, curve: LineId, edge: Edge) => {
    if (event.button !== 0) {
      return;
    }
    event.stopPropagation();
    frame.current!.setPointerCapture(event.pointerId);
    setDrag({ kind: 'edge', curve, edge, isMoved: false, before: curves });
  };

  const move = (event: PointerEvent<Element>) => {
    const [px, py] = place(event);
    if (!drag) {
      setHover(kept ? null : curveAt(px, py));
    } else if (drag.kind === 'pull') {
      pullTo(drag, px, py, event.shiftKey);
    } else {
      const line = drag.before[drag.curve];
      const year = yearAt(px);
      if (!drag.isMoved) {
        if (year === line[drag.edge]) {
          return;
        }
        onGrab(group, drag.curve);
        setDrag({ ...drag, isMoved: true });
      }
      setLine(drag.curve, movedEdge(line, span, drag.edge, year));
    }
  };

  const release = () => {
    if (drag) {
      // The marker stays where the hand let go, not where it was before the pull.
      setHover(null);
      setFocus(null);
      if (drag.kind === 'pull') {
        setKept({ curve: drag.curve, year: drag.year });
      } else {
        const year = drag.before[drag.curve][drag.edge];
        setKept(drag.isMoved ? null : { curve: drag.curve, year });
      }
      setDrag(null);
      onRelease();
    }
  };

  /** Changes one year and no other, so that exact numbers can be set. */
  const step = (
    curve: CurveId,
    year: number,
    by: 1 | -1,
    { far = false, first = true }: { readonly far?: boolean; readonly first?: boolean } = {},
  ) => {
    const k = year - from;
    if (first) {
      onGrab(group, curve);
    }
    if (curve === 'pay') {
      const value = Math.min(PAY_MAX, Math.max(0, stepped(pay[k]!, by, STEPS_IN_ONE.pay)));
      onChange(group, { ...curves, pay: pullValues(pay, k, value, 0, PAY_MAX) });
    } else {
      const line = curves[curve];
      const next = stepped(line.values[k]!, by, STEPS_IN_ONE[far ? 'shareFar' : 'share']);
      setLine(curve, pullLine(line, span, year, Math.min(1, Math.max(0, next)), 0));
    }
    onRelease();
  };

  const clear = (curve: CurveId) => {
    const which = curve === 'lost' ? 'lost' : 'created';
    onGrab(group, curve);
    setLine(which, clearLine(curves[which]));
    onRelease();
  };

  const keyOnLine = (event: KeyboardEvent, curve: CurveId) => {
    const line = curve === 'lost' ? lost : created;
    const year = focus?.curve === curve ? focus.year : line.start;
    const go = { ArrowLeft: year - 1, ArrowRight: year + 1, Home: line.start, End: line.end }[
      event.key
    ];
    if (go !== undefined) {
      event.preventDefault();
      setFocus({ curve, year: Math.min(to, Math.max(from, go)) });
      return;
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      clear(curve);
      return;
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      step(curve, year, event.key === 'ArrowUp' ? 1 : -1, { far: event.shiftKey });
    }
  };

  /** The line as it was when a year handle got the keyboard, and what the keys made of it. Stretching those again would flatten it. */
  const stretchedRef = useRef<{ readonly origin: Line; readonly made: WeakSet<Line> } | null>(null);

  const keyOnEdge = (event: KeyboardEvent, curve: LineId, edge: Edge) => {
    const line = curves[curve];
    const by = {
      ArrowLeft: -1,
      ArrowDown: -1,
      ArrowRight: 1,
      ArrowUp: 1,
      // As far as it goes.
      Home: from - to,
      End: to - from,
    }[event.key];
    if (by === undefined) {
      return;
    }
    event.preventDefault();
    const goesOn = stretchedRef.current?.made.has(line) ?? false;
    const stretched =
      goesOn && stretchedRef.current
        ? stretchedRef.current
        : { origin: line, made: new WeakSet([line]) };
    stretchedRef.current = stretched;
    onGrab(group, curve, goesOn);
    const { start, end } = movedEdge(line, span, edge, line[edge] + by);
    const next = event.shiftKey
      ? shiftLine(line, span, by)
      : stretchLine(stretched.origin, span, start, end);
    stretched.made.add(next);
    setLine(curve, next);
    onRelease();
  };

  const paths = useMemo(() => {
    if (width === 0) {
      return null;
    }
    const xAt = (k: number) => SIDE + (k / Math.max(1, years - 1)) * (width - 2 * SIDE);
    /** Points of a line between its flags. A single year becomes a short bar, or it could not be seen. */
    const points = (line: Line, y: (k: number) => number): [number, number][] => {
      const first = line.start - from;
      const last = line.end - from;
      return first === last
        ? [-0.3, 0.3].map(side => [xAt(first + side), y(first)])
        : Array.from({ length: last - first + 1 }, (_, i) => [xAt(first + i), y(first + i)]);
    };
    const edge = linePath().curve(curveMonotoneX);
    const fill = area().curve(curveMonotoneX).y0(zero);
    const toUp = (value: number) => zero - (value / top) * room;
    const toDown = (value: number) => zero + (value / top) * room;
    const possible = possibleLosses(shownLost);
    const newJobs = points(created, k => toUp(shownCreated[k]!));
    const paid = points(created, k => toUp(shownCreated[k]! * shownPay[k]!));
    return {
      created: fill(newJobs) ?? '',
      createdLine: edge(newJobs) ?? '',
      paid: fill(paid) ?? '',
      paidLine: edge(paid) ?? '',
      lost: fill(points(lost, k => toDown(possible[k]!))) ?? '',
      lostLine: edge(points(lost, k => toDown(shownLost[k]!))) ?? '',
    };
  }, [width, years, from, zero, room, top, lost, created, shownLost, shownCreated, shownPay]);

  const lostTotal = totalOf(possibleLosses(lost.values));
  const goneIn = yearWithoutJobs(lost, from);
  const createdTotal = totalOf(created.values);
  const pulled = drag?.kind === 'pull' ? drag : null;
  const pointed = pulled ?? (drag ? null : (focus ?? kept ?? hover));
  const pointedAt = pointed && pointed.year >= from && pointed.year <= to ? pointed : null;
  const [pointedWords, allYears] = pointedAt
    ? describe(curves, pointedAt.curve, pointedAt.year - from, work)
    : [];
  const chosen = pointedAt !== null && pointedAt === kept ? kept : null;
  const gridAt = wanted / 2;
  const name = GROUP_NAMES[group];

  const lineSlider = (curve: CurveId, path: string) => {
    const line = curve === 'lost' ? lost : created;
    const year = focus?.curve === curve ? focus.year : line.start;
    const value = (curve === 'pay' ? pay : line.values)[year - from] ?? 0;
    return (
      <path
        d={path}
        className={styles[`${curve}Line`]}
        data-line={curve}
        role="slider"
        tabIndex={0}
        aria-label={`${names[curve]}, ${name}. Left and right change the year, up and down the value of that year alone.`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value * 1000) / 10}
        aria-valuetext={`${year}${curve === 'pay' ? '' : ' alone'}: ${describe(curves, curve, year - from, work).join('. ')}`}
        onKeyDown={event => keyOnLine(event, curve)}
        onFocus={event => {
          if (event.currentTarget.matches(':focus-visible')) {
            setKept(null);
            setFocus({ curve, year });
          }
        }}
        onBlur={() => setFocus(null)}
      />
    );
  };

  const flag = (curve: LineId, edge: Edge) => {
    const line = curves[curve];
    const year = line[edge];
    const at = x(shown[(curve === 'lost' ? 1 : 3) + (edge === 'start' ? 0 : 1)]! - from);
    const lostSide = curve === 'lost';
    const tip = lostSide ? height - FOOT : HEAD;
    // Labels lean away from each other when a line is short, and stay inside at the edges.
    const crowded = x(line.end - from) - x(line.start - from) < 44;
    const anchor =
      at < 36 || (crowded && at < width - 100)
        ? 'start'
        : at > width - 36 || crowded
          ? 'end'
          : 'middle';
    const shift = anchor === 'middle' ? 0 : anchor === 'start' ? -4 : 4;
    return (
      <g
        key={`${curve}-${edge}`}
        className={lostSide ? styles.lostFlag : styles.createdFlag}
        transform={`translate(${at} 0)`}
        role="slider"
        tabIndex={0}
        aria-label={`${names[curve]}, ${name}: ${edge === 'start' ? 'first' : 'last'} year. With Shift the whole line moves.`}
        aria-valuemin={from}
        aria-valuemax={to}
        aria-valuenow={year}
        onPointerDown={event => grabEdge(event, curve, edge)}
        onKeyDown={event => keyOnEdge(event, curve, edge)}
        onBlur={() => {
          stretchedRef.current = null;
        }}
      >
        <line y1={zero} y2={tip} pointerEvents="none" />
        {/* The stem moves the year too, but where it meets the zero line a hand means the curve. */}
        <line className={styles.stem} y1={zero + (lostSide ? STEM_FROM : -STEM_FROM)} y2={tip} />
        <circle cy={tip} r={4.5} />
        <text x={shift} y={lostSide ? height - 3 : 13} textAnchor={anchor}>
          {crowded ? edge === 'start' && yearsWords(line) : year}
        </text>
        <rect
          x={-12}
          y={lostSide ? height - FOOT - 18 : 0}
          width={24}
          height={FOOT + 18}
          className={styles.hit}
        />
      </g>
    );
  };

  useEffect(() => {
    if (!kept) {
      return;
    }
    const onPress = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setKept(null);
      }
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setKept(null);
      }
    };
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('keydown', onKey);
    };
  }, [kept]);

  const lostId = useId();
  const drawn = paths !== null;
  useEffect(() => {
    if (asked && drawn) {
      rootRef.current
        ?.querySelector<SVGElement>('[data-line="lost"]')
        ?.focus({ preventScroll: true });
    }
  }, [asked, drawn]);

  return (
    <section
      ref={rootRef}
      className={styles.graph}
      data-card={group}
      data-asked={asked}
      aria-label={name}
    >
      <header>
        <FigureIcon group={group} size={24} />
        <h3 title={name}>{groupShortName[group]}</h3>
        {workers !== undefined && (
          <span>
            {formatPeople(workers, 'short', { steady: true })}
            {where && (
              <InfoButton
                name={`People working: ${groupShortName[group]}, ${where.name}`}
                question={{
                  kind: 'facts',
                  iso3: where.iso3,
                  keys: ['employment', factKey('employment_by_group', group)],
                }}
              />
            )}
          </span>
        )}
        <PresetMenu
          labels={names}
          name={name}
          values={lost.values}
          onPick={(which, preset) => {
            onGrab(group, which);
            setLine(which, readyLine(curves[which], which, span, preset));
            onRelease();
          }}
        />
      </header>
      <div
        ref={frame}
        className={styles.plot}
        data-curve={pointedAt?.curve}
        data-dragging={drag !== null}
        onMouseDown={event => {
          // The hand is on the line itself, so no frame for the keyboard appears or stays.
          event.preventDefault();
          if (document.activeElement instanceof SVGElement) {
            document.activeElement.blur();
          }
        }}
        onPointerDown={grabLine}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={() => setHover(null)}
        onDoubleClick={event => {
          const { x, y } = pointIn(event.currentTarget, event);
          clear(curveAt(x, y).curve);
        }}
      >
        {paths && (
          <svg width={width} height={height}>
            {[up(gridAt), down(gridAt)].map((y, i) => (
              <line
                key={i ? 'down' : 'up'}
                className={styles.grid}
                x1={0}
                x2={width}
                y1={y}
                y2={y}
              />
            ))}
            <path className={styles.created} d={paths.created} />
            <path className={styles.paid} d={paths.paid} />
            <path className={styles.lost} d={paths.lost} />
            <line className={styles.zero} x1={0} x2={width} y1={zero} y2={zero} />
            {goneIn !== null && goneIn < to && (
              <text
                className={styles.goneText}
                x={x(goneIn - from) + (goneIn - from > years / 2 ? -8 : 8)}
                y={zero + 18}
                textAnchor={goneIn - from > years / 2 ? 'end' : 'start'}
              >
                No jobs left from {goneIn + 1}
              </text>
            )}
            {flag('lost', 'start')}
            {flag('lost', 'end')}
            {flag('created', 'start')}
            {flag('created', 'end')}
            {lineSlider('created', paths.createdLine)}
            {lineSlider('pay', paths.paidLine)}
            {lineSlider('lost', paths.lostLine)}
            <clipPath id={`${lostId}in`}>
              <path d={paths.lost} />
            </clipPath>
            <clipPath id={`${lostId}out`}>
              <path clipRule="evenodd" d={`M0 0H${width}V${height}H0Z${paths.lost}`} />
            </clipPath>
            {(
              [
                ['created', up(gridAt), {}],
                // Where large losses reach behind it, the letters are light. They lie under the dark ones,
                // because Safari draws all of them when there are no losses behind.
                ['onLost', down(gridAt), { clipPath: `url(#${lostId}in)` }],
                ['lost', down(gridAt), { clipPath: `url(#${lostId}out)` }],
              ] as const
            ).map(([side, y, part]) => (
              <text
                key={side}
                className={styles.gridText}
                data-side={side}
                // Left of the stem of the last year, or it would run through the letters.
                x={width - SIDE - 6}
                y={y - 5}
                textAnchor="end"
                aria-hidden={side === 'onLost'}
                {...part}
              >
                {sayPercent(gridAt)}
                {side !== 'created' && width < ROOM_FOR_YEAR ? '' : ' a year'}
              </text>
            ))}
            {pointedAt && (
              <circle
                className={styles.grip}
                data-curve={pointedAt.curve}
                cx={x(pointedAt.year - from)}
                cy={heightOf(pointedAt.curve, pointedAt.year - from)}
                r={pulled ? 8 : 6}
              />
            )}
          </svg>
        )}
        {pointedAt && !chosen && size && (
          <output
            className={styles.tip}
            data-side={x(pointedAt.year - from) > width / 2 ? 'left' : 'right'}
            style={{
              left: x(pointedAt.year - from),
              // Never over the years at the ends of the lines.
              top: Math.min(
                height - FOOT - TIP,
                Math.max(HEAD + TIP, heightOf(pointedAt.curve, pointedAt.year - from)),
              ),
            }}
          >
            <b>{pointedAt.year}</b>
            {pointedAt.curve !== 'pay' && ' alone:'} {pointedWords}
            {allYears && <small>{allYears}</small>}
          </output>
        )}
      </div>
      <footer>
        <p>
          <i className={styles.lostKey} />
          <b>{sayWhole(lostTotal)}</b> {work ? 'of work taken over' : 'of its jobs lost'} by{' '}
          {goneIn ?? lost.end}
        </p>
        {work && (
          <p>
            <b>{sayPercent(lostTotal * employed)}</b> lose jobs,{' '}
            <b>{sayPercent(lostTotal * (1 - employed))}</b> risk lower earnings
          </p>
        )}
        <p>
          <i className={styles.createdKey} />
          <b>{work ? sayPercent(createdTotal * employed) : sayWhole(createdTotal)}</b>{' '}
          {work ? 'in new jobs' : 'new'} by {created.end}
          {createdTotal > 0 && (
            <>
              , at <b>{Math.round(averagePay(curves) * 100)}%</b> of old pay
            </>
          )}
        </p>
      </footer>
      {chosen && (
        <YearLabel
          year={chosen.year}
          head={width < ROOM_FOR_ALONE ? String(chosen.year) : `${chosen.year} alone`}
          rows={rowsOf(curves, chosen.curve, chosen.year - from, work).map(({ curve, ...row }) => ({
            ...row,
            onStep: (by, first) => step(curve, chosen.year, by, { first }),
          }))}
          allYears={sayWhole(chosen.curve === 'lost' ? lostTotal : createdTotal)}
        />
      )}
    </section>
  );
}

/** Two years that stand too close for two labels share one. */
const yearsWords = ({ start, end }: Line) => (start === end ? start : `${start} to ${end}`);

/** The year in which the last job goes, if more is pulled away than there is. */
function yearWithoutJobs(line: Line, from: number): number | null {
  let left = 1;
  const k = line.values.findIndex(value => (left -= value) < 0.005);
  return k < 0 ? null : from + k;
}

function movedEdge(line: Line, span: Span, edge: Edge, year: number): Line {
  return edge === 'start'
    ? stretchLine(line, span, Math.min(year, line.end), line.end)
    : stretchLine(line, span, line.start, Math.max(year, line.start));
}

/** One group: jobs lost below the line, new jobs above it, and the solid part of those is what they pay. */
export const CurveGraph = memo(CurveGraphInner);
