import { useEffect, useMemo, useRef } from 'react';
import { useCountry } from '../app/simulator';
import { color, groupColor } from '../design/tokens';
import { InfoButton } from '../provenance/InfoButton';
import { drawHundred, hundredOf, shareKey } from './hundred';
import { MONTHS, type LessonQuestion } from './questions';
import styles from './lessons.module.css';

interface Props {
  readonly question: LessonQuestion;
  readonly time: number;
}

/** A hundred of those whom the shock can hit. In the first year some of them go. */
export function WhoIsHit({ question: { where, groups, lost, caption }, time }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { value: country } = useCountry(where);
  const people = useMemo(() => hundredOf(country, groups), [country, groups]);
  // All the jobs go in the first year.
  const gone = Math.round(lost * Math.min(1, time / Math.min(12, MONTHS)));

  useEffect(
    () =>
      drawHundred(canvasRef.current!, people, {
        columnsAt: () => 20,
        gone,
        colourOf: (group, isGone) => (isGone ? color.line : groupColor[group]),
        ground: color.ground,
      }),
    [people, gone],
  );

  return (
    <figure className={styles.who}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <figcaption>
        {caption}
        <InfoButton
          question={{ kind: 'facts', iso3: where, keys: groups.map(shareKey) }}
          name={`Who works in what, ${country?.name ?? where}`}
          what={`The picture has 100 figures. Each is 1% of all people whose jobs can go in this question, and its colour says what kind of work they do. The question says that ${lost}% of them lose their job.`}
        />
      </figcaption>
    </figure>
  );
}
