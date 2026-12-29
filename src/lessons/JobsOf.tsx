import { useEffect, useMemo, useRef } from 'react';
import { useCountry } from '../app/simulator';
import { color } from '../design/tokens';
import { drawHundred, hundredOf } from './hundred';
import type { LessonQuestion } from './questions';

interface Props {
  readonly question: LessonQuestion;
  /** How many stand side by side in this width. The same function every time. */
  readonly columnsAt: (width: number) => number;
}

/** The hundred people whom a question is about, on the deep ground. Those who lose their job are yellow. */
export function JobsOf({ question: { where, groups, lost }, columnsAt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { value: country } = useCountry(where);
  const people = useMemo(() => hundredOf(country, groups), [country, groups]);
  useEffect(
    () =>
      drawHundred(canvasRef.current!, people, {
        columnsAt,
        gone: lost,
        colourOf: (_, isGone) => (isGone ? color.sun : color.onDeepSoft),
        ground: color.deep,
      }),
    [people, lost, columnsAt],
  );
  return <canvas ref={canvasRef} aria-hidden="true" />;
}
