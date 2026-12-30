import { line as linePath } from 'd3-shape';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { pointIn } from '../app/bigScreen';
import { useGlide } from '../curves/useGlide';
import { useSize } from '../curves/useSize';
import type { StageClock } from './clock';
import { standApart, type Reach } from './fourLines';
import styles from './Together.module.css';

export interface GraphLine {
  /** Its colour: the CSS gives one to each `data-line`. */
  readonly id: string;
  /** One value a month, as it is drawn. */
  readonly values: Float64Array;
  /** The same in the run beside it. */
  readonly theirs?: Float64Array | undefined;
  /** Not of the run but what it is held against: dashed all the way. */
  readonly isAside?: boolean;
}

interface Props {
  readonly lines: readonly GraphLine[];
  readonly reach: Reach;
  /** Where the lines begin, if that is one place for all. */
  readonly start?: number | undefined;
  /** How far the line in front may be off, as it is drawn. */
  readonly band?: { readonly low: ArrayLike<number>; readonly high: ArrayLike<number> } | undefined;
  readonly clock: StageClock;
  /** The line that was asked for. The others step back. */
  readonly front: string | null;
  readonly onLeave: () => void;
  /** The height of a name. */
  readonly row: number;
  /** From the end of a line to its name. */
  readonly far: number;
  /** The names, given where the middle of each stands. */
  readonly names: (tops: readonly number[]) => ReactNode;
}

/** Room above and below the lines, for their width and the dot. */
const PAD = 7;

/** Several lines in one graph, played up to the month on screen, and at the end of each its name. A pull moves the month. */
export function LineGraph({
  lines,
  reach,
  start,
  band,
  clock,
  front,
  onLeave,
  row,
  far,
  names,
}: Props) {
  const [boxRef, size] = useSize<HTMLDivElement>();
  const width = size?.width ?? 0;
  const height = size?.height ?? 0;
  const { months } = clock;
  const clipId = useId();
  const boxId = useId();
  const [low = 0, high = 0] = useGlide(reach, false);
  const y = useCallback(
    (value: number) =>
      PAD + (1 - (value - low) / Math.max(1e-12, high - low)) * Math.max(0, height - 2 * PAD),
    [low, high, height],
  );
  const x = useCallback((month: number) => (month / months) * width, [months, width]);
  const paths = useMemo(() => {
    const path = linePath<number>(
      (_, k) => x(k),
      value => y(value),
    );
    return lines.map(({ values, theirs }) => ({
      own: path(Array.from(values)) ?? '',
      theirs: theirs && (path(Array.from(theirs)) ?? ''),
    }));
  }, [lines, x, y]);
  const last = lines[0]!.values.length - 1;
  const tops = useMemo(
    () =>
      standApart(
        lines.map(({ values }) => Math.min(height, Math.max(0, y(values[last]!)))),
        row,
        height,
      ),
    [lines, last, y, height, row],
  );
  /** Where a line leaves the graph. */
  const gone = useMemo(
    () =>
      lines.flatMap(({ id, values }) => {
        const k = values.findIndex(value => y(value) < 0 || y(value) > height);
        return k > 0 ? [{ id, x: x(k), isUp: y(values[k]!) < 0 }] : [];
      }),
    [lines, x, y, height],
  );
  const area = useMemo(() => {
    if (!band) {
      return undefined;
    }
    const edge = (values: readonly number[], at: (k: number) => number) =>
      linePath<number>(
        (_, k) => x(at(k)),
        value => y(value),
      )([...values]);
    const there = edge(Array.from(band.high), k => k);
    const andBack = edge(Array.from(band.low).reverse(), k => band.low.length - 1 - k);
    return there && andBack && `${there}L${andBack.slice(1)}Z`;
  }, [band, x, y]);

  const playedRef = useRef<SVGRectElement>(null);
  const headRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const move = () => {
      const time = clock.now();
      const k = Math.max(0, Math.min(last - 1, Math.floor(time)));
      playedRef.current?.setAttribute('width', String(x(time)));
      headRef.current?.setAttribute('transform', `translate(${x(time)} 0)`);
      headRef.current?.querySelectorAll('circle').forEach((dot, at) => {
        const { values } = lines[at]!;
        const cy = y(values[k]! + (values[k + 1]! - values[k]!) * (time - k));
        dot.setAttribute('cy', String(cy));
        // A line that has left the graph has no dot in it.
        dot.style.visibility = cy < 0 || cy > height ? 'hidden' : '';
      });
    };
    move();
    return clock.subscribe(move);
  }, [clock, lines, last, x, y, height]);

  const seek = (event: PointerEvent<HTMLDivElement>) => {
    if (event.buttons === 1) {
      clock.seek(Math.round((pointIn(event.currentTarget, event).x / Math.max(1, width)) * months));
    }
  };
  const isBehind = (id: string) => front !== null && front !== id;
  return (
    <div className={styles.body}>
      <div
        ref={boxRef}
        className={styles.lines}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          seek(event);
        }}
        onPointerMove={seek}
      >
        {size && (
          <svg width={width + far} height={height} aria-hidden="true">
            <clipPath id={boxId}>
              <rect width={width} height={height} />
            </clipPath>
            <clipPath id={clipId}>
              <rect ref={playedRef} width={0} height={height} />
            </clipPath>
            <g clipPath={`url(#${boxId})`}>
              {area && <path className={styles.band} d={area} />}
              {start !== undefined && (
                <line className={styles.start} x1={0} x2={width} y1={y(start)} y2={y(start)} />
              )}
              {lines.map(({ id, isAside }, at) => (
                <g key={id} data-line={id} data-behind={isBehind(id)}>
                  {paths[at]!.theirs && <path className={styles.theirs} d={paths[at]!.theirs} />}
                  {isAside ? (
                    <path className={styles.aside} d={paths[at]!.own} />
                  ) : (
                    <>
                      <path className={styles.ahead} d={paths[at]!.own} />
                      <path
                        className={styles.played}
                        d={paths[at]!.own}
                        clipPath={`url(#${clipId})`}
                      />
                    </>
                  )}
                </g>
              ))}
            </g>
            {gone.map(one => (
              <path
                key={one.id}
                className={styles.gone}
                data-line={one.id}
                d={one.isUp ? 'M-5 7 0 0 5 7' : 'M-5-7 0 0 5-7'}
                transform={`translate(${one.x} ${one.isUp ? 0 : height})`}
              />
            ))}
            {lines.map(({ id, values }, at) => {
              const end = Math.min(height - 1, Math.max(1, y(values[last]!)));
              return (
                <g key={id} data-line={id} data-behind={isBehind(id)}>
                  <path
                    className={styles.leader}
                    d={`M${x(last)} ${end}L${width + far} ${tops[at]}`}
                  />
                </g>
              );
            })}
            <g ref={headRef}>
              <line className={styles.head} y1={0} y2={height} />
              {lines.map(({ id }) => (
                <circle key={id} data-line={id} data-behind={isBehind(id)} r={4} />
              ))}
            </g>
          </svg>
        )}
      </div>
      <ul className={styles.names} onPointerLeave={onLeave}>
        {names(tops)}
      </ul>
    </div>
  );
}
