import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { pointIn } from '../app/bigScreen';
import { drawTo, finished, valueInYear, withYear, YEARS_DRAWN } from './guess';
import type { Guess, Point } from './guess';
import { apart, bandOf, pathOf, pointAt, valueAt, xOf, yOf, type Frame } from './lines';
import { changeWords, endWords, MONTHS, YEARS, type LessonQuestion } from './questions';
import { useBox } from './useBox';
import styles from './lessons.module.css';

interface Props {
  readonly question: LessonQuestion;
  readonly guess: Guess | undefined;
  /** Only while the model hasn't answered. */
  readonly onGuess: ((guess: Guess, isDone: boolean) => void) | undefined;
  readonly onPlay: () => void;
  readonly given: readonly number[] | undefined;
  /** What the model says, and up to which month it is shown. */
  readonly model: readonly number[] | undefined;
  readonly time: number;
  /** Weaker and stronger effects, once the line is finished. */
  readonly range: { readonly low: readonly number[]; readonly high: readonly number[] } | undefined;
}

const ALL_YEARS = Array.from({ length: YEARS_DRAWN }, (_, year) => year);
const MARKS = [-1, -0.5, 0.5, 1] as const;
const GAP = 44;
/** An arrow key moves the line by this part of the scale, a page key by five times as much. */
const STEP = 1 / 20;

const markWords = (value: number) =>
  `${Number((Math.abs(value) * 100).toFixed(1))}% ${value < 0 ? 'lower' : 'higher'}`;

interface End {
  readonly name: string;
  readonly value: number;
  readonly className: string | undefined;
}

/** One chart for a whole question: the guess is drawn into it, and the model answers in it. */
export function GuessChart(props: Props) {
  const [ref, box] = useBox<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.chart}>
      {box && box.width > 0 && <Drawing {...props} width={box.width} height={box.height} />}
    </div>
  );
}

function Drawing({
  question,
  guess,
  onGuess,
  onPlay,
  given,
  model,
  time,
  range,
  width,
  height,
}: Props & { readonly width: number; readonly height: number }) {
  const { scale, given: givenLine } = question;
  const fadeId = useId();
  /** Where the hand is while it draws. */
  const [hand, setHand] = useState<Point>();
  const isDrawing = hand !== undefined;
  const isSmall = width < 560;
  const frame: Frame = {
    left: isSmall ? 100 : 112,
    right: width - (isSmall ? 120 : 168),
    top: 112,
    bottom: height - (isSmall ? 184 : 136),
    scale,
  };
  const { left, right, top, bottom } = frame;
  const zero = yOf(frame, 0);
  const isOver = model !== undefined && time >= MONTHS;
  const isEmpty = !guess;

  const pull = (event: PointerEvent<SVGSVGElement>) => {
    const { x, y } = pointIn(event.currentTarget, event);
    const to = pointAt(frame, x, y);
    const next = drawTo(guess, hand, to);
    setHand(to);
    onGuess?.(next, false);
  };
  const letGo = () => {
    if (isDrawing && guess) {
      onGuess?.(finished(guess), true);
    }
    setHand(undefined);
  };

  const times = givenLine?.times;
  const dotted = isOver && given && times ? given.map(value => value * times.by) : undefined;
  const ends: End[] = [
    ...(given && givenLine
      ? [{ name: givenLine.name, value: given[MONTHS]!, className: styles.givenText }]
      : []),
    ...(dotted && times
      ? [{ name: times.name, value: dotted[MONTHS]!, className: styles.givenText }]
      : []),
    ...(guess && !isDrawing
      ? [{ name: 'your guess', value: guess.values[MONTHS]!, className: styles.guessText }]
      : []),
    ...(isOver ? [{ name: 'the model', value: model[MONTHS]!, className: styles.modelText }] : []),
  ];
  const heights = apart(
    ends.map(({ value }) => yOf(frame, value)),
    GAP,
    [top, bottom],
  );
  /** Every year, or every second or third where they would touch. */
  const yearStep = Math.ceil((44 * YEARS_DRAWN) / (right - left));

  return (
    <>
      <svg
        width={width}
        height={height}
        data-open={onGuess !== undefined}
        aria-hidden="true"
        onPointerDown={event => {
          if (onGuess && event.button === 0) {
            event.currentTarget.setPointerCapture(event.pointerId);
            pull(event);
          }
        }}
        onPointerMove={event => {
          if (isDrawing) {
            pull(event);
          }
        }}
        onPointerUp={letGo}
        onPointerCancel={letGo}
      >
        {MARKS.map(mark => (
          <g key={mark}>
            <path className={styles.mark} d={`M${left} ${yOf(frame, mark * scale)}H${right}`} />
            <text x={left - 12} y={yOf(frame, mark * scale) + 5} textAnchor="end">
              {markWords(mark * scale)}
            </text>
          </g>
        ))}
        <text x={left - (isEmpty ? 28 : 12)} y={zero + 5} textAnchor="end">
          as before
        </text>
        {ALL_YEARS.filter(year => year % yearStep === 0).map(year => (
          <text key={year} x={xOf(frame, 12 * year + 6)} y={bottom + 32} textAnchor="middle">
            {YEARS.from + year}
          </text>
        ))}
        {range && (
          <>
            <defs>
              <linearGradient id={`${fadeId}g`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#000" />
                <stop offset="0.08" stopColor="#fff" />
                <stop offset="0.92" stopColor="#fff" />
                <stop offset="1" stopColor="#000" />
              </linearGradient>
              <mask id={fadeId}>
                <rect
                  x={left}
                  y={top - 16}
                  width={right - left}
                  height={bottom - top + 32}
                  fill={`url(#${fadeId}g)`}
                />
              </mask>
            </defs>
            <path
              className={styles.range}
              d={bandOf(frame, range.low, range.high)}
              mask={`url(#${fadeId})`}
            />
          </>
        )}
        <path className={styles.zero} d={`M${left} ${zero}H${right}`} />
        {given && <path className={styles.given} d={pathOf(frame, given)} />}
        {dotted && <path className={styles.dotted} d={pathOf(frame, dotted)} />}
        {guess && (
          <>
            <path className={styles.guess} d={pathOf(frame, guess.values, guess.upTo)} />
            {guess.upTo < MONTHS && (
              <path
                className={styles.level}
                d={`M${xOf(frame, guess.upTo)} ${yOf(frame, guess.values[MONTHS]!)}H${right}`}
              />
            )}
          </>
        )}
        {model && time > 0 && (
          <g className={styles.model}>
            <path d={pathOf(frame, model, time)} />
            <circle cx={xOf(frame, time)} cy={yOf(frame, valueAt(model, time))} r="6" />
          </g>
        )}
        {isEmpty && onGuess && (
          <>
            <g className={styles.start}>
              <circle cx={left} cy={zero} r="9" />
              <circle className={styles.ring} cx={left} cy={zero} r="17" />
            </g>
            <text className={styles.invite} x={isSmall ? 32 : left + 48} y={zero - 24}>
              Draw your guess from here to {YEARS.to}
            </text>
          </>
        )}
        {hand && <Hand frame={frame} point={hand} width={width} />}
        {ends.map(({ name, value, className }, k) => (
          <g key={name} className={className}>
            <text x={right + 16} y={heights[k]! - 2}>
              {name}
            </text>
            <text className={styles.endValue} x={right + 16} y={heights[k]! + 16}>
              {className === styles.guessText ? changeWords(value) : endWords(value, question)}
            </text>
          </g>
        ))}
      </svg>
      {onGuess && (
        <YearSliders
          frame={frame}
          guess={guess}
          onGuess={next => onGuess(next, true)}
          onPlay={onPlay}
        />
      )}
    </>
  );
}

/** The point under the hand and its value, on the side away from the line. */
function Hand({
  frame,
  point: { month, value },
  width,
}: {
  readonly frame: Frame;
  readonly point: Point;
  readonly width: number;
}) {
  const [x, y] = [xOf(frame, month), yOf(frame, value)];
  const isTight = x > width - 200;
  return (
    <>
      <circle className={styles.hand} cx={x} cy={y} r="9" />
      <text
        className={styles.invite}
        x={x + (isTight ? -16 : 16)}
        y={y + (value < 0 ? 32 : -16)}
        textAnchor={isTight ? 'end' : 'start'}
      >
        {changeWords(value)}
      </text>
    </>
  );
}

/** The same guess by keyboard: one value a year. */
function YearSliders({
  frame,
  guess,
  onGuess,
  onPlay,
}: {
  readonly frame: Frame;
  readonly guess: Guess | undefined;
  readonly onGuess: (guess: Guess) => void;
  readonly onPlay: () => void;
}) {
  const [present, setPresent] = useState(0);
  const slidersRef = useRef<HTMLDivElement>(null);
  const { scale } = frame;

  const onKeyDown = (event: KeyboardEvent, year: number) => {
    const go = (to: number) => {
      const next = Math.min(YEARS_DRAWN - 1, Math.max(0, to));
      setPresent(next);
      slidersRef.current?.querySelectorAll<HTMLElement>('[role=slider]')[next]?.focus();
    };
    const move = (steps: number) => {
      const value = valueInYear(guess, year) + steps * STEP * scale;
      // Whole steps, so that twenty up and twenty down end at zero again.
      const rounded = Math.round(value / (STEP * scale)) * STEP * scale;
      onGuess(withYear(guess, year, Math.min(scale, Math.max(-scale, rounded))));
    };
    const keys: Readonly<Record<string, () => void>> = {
      ArrowLeft: () => go(year - 1),
      ArrowRight: () => go(year + 1),
      Home: () => go(0),
      End: () => go(YEARS_DRAWN - 1),
      ArrowUp: () => move(1),
      ArrowDown: () => move(-1),
      PageUp: () => move(5),
      PageDown: () => move(-5),
      Enter: onPlay,
    };
    const act = keys[event.key];
    if (act && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      act();
    }
  };

  return (
    <div
      ref={slidersRef}
      role="group"
      aria-label="Your guess, one value for each year. Left and right choose the year, up and down change it, Enter shows what the model says."
    >
      {ALL_YEARS.map(year => {
        const value = valueInYear(guess, year);
        return (
          <div
            key={year}
            role="slider"
            className={styles.year}
            tabIndex={year === present ? 0 : -1}
            aria-label={`End of ${YEARS.from + year}`}
            aria-orientation="vertical"
            aria-valuemin={-scale * 100}
            aria-valuemax={scale * 100}
            aria-valuenow={Math.round(value * 1000) / 10}
            aria-valuetext={changeWords(value)}
            style={{ left: xOf(frame, 12 * (year + 1)), top: yOf(frame, value) }}
            onKeyDown={event => onKeyDown(event, year)}
          >
            <span data-below={value < 0}>
              {YEARS.from + year}: {changeWords(value)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
