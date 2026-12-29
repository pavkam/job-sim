import { area, curveMonotoneX, curveStep } from 'd3-shape';
import type { GroupId } from '../contract';
import type { CurveDraft } from './shape';
import { countryCurve } from './stories';
import styles from './stories.module.css';

const WIDTH = 300;
const HEIGHT = 84;
const ZERO = 34;
/** The same for all stories, so that they compare: 5 of 100 jobs in a year reach the edge. */
const FULL = 0.05;

interface Props {
  readonly draft: CurveDraft;
  /** People working in each group today, to weigh the groups. */
  readonly workers: Readonly<Record<GroupId, number>> | undefined;
}

/** Lost and new jobs of a whole country, small. */
export function CountryCurve({ draft, workers }: Props) {
  const { lost, created } = countryCurve(draft, workers);
  const step = WIDTH / (lost.length - 1);
  const shape = (values: readonly number[], way: 1 | -1) => {
    // A single year is a block. A curve through it would promise a slow beginning.
    const few = values.filter(value => value > 0).length < 5;
    return (
      area<number>()
        .x((_, k) => k * step)
        .y0(ZERO)
        .y1(value => ZERO + (way * value * (HEIGHT - ZERO)) / FULL)
        .curve(few ? curveStep : curveMonotoneX)(values) ?? ''
    );
  };
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={styles.curve}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className={styles.created} d={shape(created, -1)} />
      <path className={styles.lost} d={shape(lost, 1)} />
      <line x1={0} x2={WIDTH} y1={ZERO} y2={ZERO} />
    </svg>
  );
}
