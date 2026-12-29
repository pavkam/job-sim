import { area, curveMonotoneX, line } from 'd3-shape';
import { useMemo } from 'react';
import { useGlide } from '../curves/useGlide';
import { useSize } from '../curves/useSize';
import { sayWhole } from '../design/values';
import type { StepId } from './dials';
import { SPAN, YEARS, type Course } from './draw';
import { placeMark, type Mark } from './marks';
import styles from './scenario.module.css';

const LAYERS = ['reach', 'use', 'lost', 'created'] as const;
type Layer = (typeof LAYERS)[number];

const NAMES: Readonly<Record<Layer, string>> = {
  reach: 'AI could do',
  use: 'AI does',
  lost: 'Jobs lost',
  created: 'New jobs',
};

const WITH_ROBOTS: Readonly<Partial<Record<Layer, string>>> = {
  reach: 'AI and robots could do',
  use: 'AI and robots do',
};

/** What a step is about. The others stay in sight, but quieter. */
const ABOUT: Readonly<Record<StepId, Layer>> = {
  ability: 'reach',
  use: 'use',
  robots: 'reach',
  people: 'lost',
  newWork: 'created',
};

const [TOP, BOTTOM, LEFT] = [12, 28, 44];
/** Room for the names at the right end, and the height of one. */
const [RIGHT, LINE] = [150, 20];

/** Names stand at the end of their line, but never on each other. The lowest one stays above the axis. */
function spread(wanted: readonly number[], low: number): number[] {
  const order = wanted.map((_, i) => i).toSorted((a, b) => wanted[b]! - wanted[a]!);
  const places = [...wanted];
  let limit = low;
  for (const i of order) {
    places[i] = Math.min(wanted[i]!, limit);
    limit = places[i] - LINE;
  }
  return places;
}

interface Props {
  readonly course: Course;
  readonly step: StepId;
  readonly robots: boolean;
  readonly marks: readonly Mark[];
  /** How far AI can get without robots, or 1. */
  readonly ceiling: number;
}

/** All work of a country from now on: what AI could do of it, what it does, and what that means for jobs. */
export function Picture({ course, step, robots, marks, ceiling }: Props) {
  const [ref, size] = useSize<HTMLDivElement>();
  const target = useMemo(() => LAYERS.flatMap(layer => course[layer]), [course]);
  const shown = useGlide(target, false);
  const of = (layer: Layer) => {
    const from = LAYERS.indexOf(layer) * YEARS.length;
    return shown.slice(from, from + YEARS.length);
  };
  const said = (layer: Layer) => sayWhole(course[layer].at(-1)!);
  const nameOf = (layer: Layer) => (robots ? WITH_ROBOTS[layer] : undefined) ?? NAMES[layer];

  const { width = 0, height = 0 } = size ?? {};
  const right = robots ? RIGHT + 60 : RIGHT;
  const low = height - BOTTOM;
  const x = (k: number) => LEFT + (k * (width - LEFT - right)) / (YEARS.length - 1);
  const y = (share: number) => low - share * (low - TOP);
  const filled = area<number>((_, k) => x(k), low, y).curve(curveMonotoneX);
  const edge = line<number>((_, k) => x(k), y).curve(curveMonotoneX);
  const places = spread(
    LAYERS.map(layer => y(of(layer).at(-1)!)),
    low - 4,
  );
  const hands = width - right - LEFT < 220 ? 'Needs robots' : 'Work with hands needs robots';
  const words = LAYERS.map(layer => `${nameOf(layer)}: ${said(layer)}`).join('. ');

  return (
    <div ref={ref} className={styles.plot}>
      {size && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={[
            `Shares of all work and all jobs by ${SPAN.to}. ${words}`,
            ...marks.map(({ year, words }) => `${year}: ${words}`),
            ...(ceiling < 1
              ? [
                  `Without robots AI can't do more than ${sayWhole(ceiling)}, because work with hands needs them`,
                ]
              : []),
          ].join('. ')}
          data-about={ABOUT[step]}
        >
          {[0, 0.25, 0.5, 0.75, 1].map(share => (
            <g key={share} className={styles.grid}>
              <line x1={LEFT} x2={width - right} y1={y(share)} y2={y(share)} />
              <text x={LEFT - 8} y={y(share)} dy="0.32em" textAnchor="end">
                {sayWhole(share)}
              </text>
            </g>
          ))}
          {LAYERS.map(layer => (
            <g key={layer} data-layer={layer}>
              {layer !== 'created' && <path className={styles.area} d={filled(of(layer)) ?? ''} />}
              <path className={styles.edge} d={edge(of(layer)) ?? ''} />
            </g>
          ))}
          {ceiling < 1 && (
            <g className={styles.mark}>
              <line x1={LEFT} x2={width - right} y1={y(ceiling)} y2={y(ceiling)} />
              <text x={width - right - 6} y={y(ceiling) - 11} dy="0.32em" textAnchor="end">
                {hands}
              </text>
            </g>
          )}
          {marks.map((mark, row) => {
            const at = x(mark.year - SPAN.from);
            // Above the names at the right end there is room up to the edge.
            const isAbove = TOP + (row + 1.5) * LINE < Math.min(...places);
            const { said, before } = placeMark(mark, {
              at,
              from: LEFT,
              to: isAbove ? width : width - right,
              letter: width < 480 ? 6.2 : 8,
            });
            return (
              <g key={mark.words} className={styles.mark}>
                <line x1={at} x2={at} y1={TOP + row * LINE} y2={low} />
                <text
                  x={at + (before ? -6 : 6)}
                  y={TOP + (row + 0.5) * LINE}
                  dy="0.32em"
                  textAnchor={before ? 'end' : 'start'}
                >
                  {said}
                </text>
              </g>
            );
          })}
          {YEARS.map((year, k) =>
            k % (width < 480 ? 9 : 3) === 0 ? (
              <text key={year} className={styles.year} x={x(k)} y={height - 6} textAnchor="middle">
                {year}
              </text>
            ) : null,
          )}
          {LAYERS.map((layer, i) => (
            <g key={layer} data-layer={layer} className={styles.name}>
              <path
                d={`M${width - right + 3} ${y(of(layer).at(-1)!)}L${width - right + 14} ${places[i]!}`}
              />
              <text x={width - right + 18} y={places[i]} dy="0.32em">
                {nameOf(layer)} <tspan>{said(layer)}</tspan>
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
