import { useEffect, useLayoutEffect, useRef, useState, type Ref } from 'react';
import { contrastAt, type Contrast, type ContrastAt, type Run } from '../contract';
import { windowSize } from '../app/bigScreen';
import { InfoButton } from '../provenance/InfoButton';
import { withArticle } from '../app/names';
import { useCountry } from '../app/simulator';
import { useSize } from '../curves/useSize';
import { color } from '../design/tokens';
import { ChangeBar, sayWhole } from '../design/values';
import { countryShape, type CountryShape } from '../map/countryShape';
import { usePixelRatio } from '../stage/usePixelRatio';
import { dateWords } from '../stage/words';
import {
  capitalFirst,
  sentence,
  harderMonth,
  jobsGoneAt,
  oneDecimalShare,
  smallerAt,
  twoWords,
} from './twoCountries';
import styles from './twoCountries.module.css';

interface Props {
  /** This country's run, and the other's scaled to it (scaledTo). */
  readonly own: Run;
  readonly other: Run;
  readonly ownIso3: string;
  readonly otherIso3: string;
  /** Plain names: "United States", "Germany". */
  readonly ownName: string;
  readonly otherName: string;
  /** The box of the middle, where the caption and the one map stand otherwise. */
  readonly width: number;
  readonly height: number;
  /** Goes to the month the middle speaks of, and stays there. */
  readonly onMonth: (month: number) => void;
  /** Why one is hit harder, from the model (simulator.contrast). Until it is there, the sentence names no reason. */
  readonly contrast?: Contrast | undefined;
}

/** The outline of one country in its half, in the ground colour of the stage. */
function Outline({
  iso3,
  width,
  height,
}: {
  readonly iso3: string;
  readonly width: number;
  readonly height: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ratio = usePixelRatio();
  const [shape, setShape] = useState<CountryShape | null>(null);
  useEffect(() => {
    let wanted = true;
    void countryShape(iso3, { width, height, padding: 4 }).then(found => {
      if (wanted) {
        setShape(found);
      }
    });
    return () => {
      wanted = false;
    };
  }, [iso3, width, height]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen || !shape) {
      return;
    }
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen.scale(ratio, ratio);
    pen.fillStyle = color.land;
    pen.fill(shape.outline);
  }, [shape, width, height, ratio]);
  return (
    <canvas
      ref={canvasRef}
      className={styles.outline}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

/** The (i) of the sentence: up to three reasons, each with what it would change. */
function Reasons({
  at,
  harder,
  from,
  informal,
  own: ownSaid,
}: {
  readonly at: ContrastAt;
  readonly harder: string;
  readonly from: string;
  /** The poorer country where far fewer jobs are gone: it isn't spared (lead, task 179). */
  readonly informal?: string | undefined;
  /** This country, whose GDP the sheet shows below. */
  readonly own: string;
}) {
  const own = -(at.harder === 'other' ? at.other : at.own);
  const title = reasonsTitle(at, harder, informal);
  return (
    <section className={styles.reasons} aria-label={title}>
      <h2>{title}</h2>
      {at.reasons.length === 0 ? (
        informal && (
          <p>
            In {informal} many turn to informal work, which pays less. They don’t count as jobs
            lost.
          </p>
        )
      ) : (
        <>
          <p>
            We ran {harder} again and changed one thing at a time. The parts don’t add up exactly,
            because they act on each other.
          </p>
          <ul>
            {at.reasons.map(reason => (
              <li key={reason.cause}>
                <b>
                  {reason.name}
                  {reason.estimated && ' ≈'}
                </b>
                <span>
                  {capitalFirst(reason.because)}. With {from}’s {reason.name.toLowerCase()}, the
                  economy of {harder} would be {oneDecimalShare(-reason.borrowed)}% smaller, not{' '}
                  {oneDecimalShare(own)}%.
                </span>
              </li>
            ))}
          </ul>
          {at.reasons.some(reason => reason.estimated) && (
            <p className={styles.soft}>
              ≈ rests on an estimate of ours in one of the two countries.
            </p>
          )}
          {informal && (
            <p>
              Fewer jobs are gone in {informal}: many there turn to informal work, which pays less.
              They don’t count as jobs lost.
            </p>
          )}
        </>
      )}
      <p className={styles.soft}>Below is the GDP of {ownSaid}.</p>
    </section>
  );
}

/** Without reasons the sheet only explains the jobs, and says so (UX, task 313). */
const reasonsTitle = (at: ContrastAt, harder: string, informal: string | undefined) =>
  at.reasons.length === 0 && informal
    ? `Why fewer jobs are gone in ${informal}`
    : `Why ${harder} is hit harder`;

/** One country: its outline gets the height that its name, share and jobs leave, however many lines the name takes. */
function OneCountry({
  iso3,
  name,
  run,
  month,
  boxRef,
  room,
  hasJobs,
  width,
}: {
  readonly iso3: string;
  readonly name: string;
  readonly run: Run;
  readonly month: number;
  readonly boxRef: Ref<HTMLDivElement>;
  /** The height for its outline, or undefined where one of the two has none. */
  readonly room: number | undefined;
  readonly hasJobs: boolean;
  readonly width: number;
}) {
  return (
    <div className={styles.country}>
      <div ref={boxRef} className={styles.shapeBox}>
        {room !== undefined && <Outline iso3={iso3} width={width} height={room} />}
      </div>
      <p className={styles.name} title={name}>
        {name}
      </p>
      <p className={styles.smaller}>{oneDecimalShare(smallerAt(run, month))}% smaller</p>
      <ChangeBar now={1 - smallerAt(run, month)} start={1} />
      {hasJobs && (
        <p className={styles.jobs}>{sayWhole(jobsGoneAt(run, month) / 100)} of jobs gone</p>
      )}
    </div>
  );
}

/**
 * Which of the two is hit harder and the largest reason, with the reasons behind an (i). The middle has it under the
 * outlines; tablets and phones under their one line (tester, task 179).
 */
export function TwoWhy({
  own,
  other,
  ownName,
  otherName,
  contrast,
  small,
  className = styles.why,
  brief = false,
  inline = false,
}: {
  readonly own: Run;
  readonly other: Run;
  readonly ownName: string;
  readonly otherName: string;
  readonly contrast: Contrast | undefined;
  readonly small: boolean;
  readonly className?: string | undefined;
  /** Tablets: only who is hit harder; phones: only the (i). The reasons wait behind it. */
  readonly brief?: false | 'head' | 'icon';
  /** Inside a line of other words. */
  readonly inline?: boolean;
}) {
  const { month } = harderMonth(own, other);
  const ownSaid = withArticle(ownName);
  const otherSaid = withArticle(otherName);
  const words = twoWords(own, other, month, ownSaid, otherSaid);
  // The model's reading wins once it is there: it also says which is hit harder.
  const at = contrast && contrastAt(contrast, 'gdp', month);
  // Far fewer jobs gone in a poorer country: many there turn to informal work, as the world map says.
  const ownGone = jobsGoneAt(own, month);
  const otherGone = jobsGoneAt(other, month);
  const spared =
    Math.abs(ownGone - otherGone) >= 3 ? (ownGone < otherGone ? own : other) : undefined;
  const { value: sparedCountry } = useCountry(spared?.scenario.where ?? own.scenario.where);
  const poorer = !(sparedCountry?.incomeLevel.toLowerCase().startsWith('high') ?? true);
  const informal = spared && poorer ? (spared === own ? ownSaid : otherSaid) : undefined;
  // Where the model calls them alike there is no reason to name, but the jobs still need theirs (tester, task 376).
  const behind = at && { ...at, reasons: at.harder ? at.reasons : [] };
  const harderSaid = at?.harder === 'other' ? otherSaid : ownSaid;
  const easierSaid = at?.harder === 'other' ? ownSaid : otherSaid;
  const why =
    brief === 'icon'
      ? ''
      : brief === 'head'
        ? `${words.head.replace(/\.$/, '')}.`
        : // Where the model calls them alike, sentence() already says what the jobs do (UX, task 313).
          [sentence(words, at), at && !at.harder ? undefined : words.but].filter(Boolean).join(' ');
  /** The (i) never stands alone on a line. */
  const lastWord = why.lastIndexOf(' ') + 1;
  const Tag = inline ? 'span' : 'p';
  return (
    <Tag className={className} data-small={small}>
      {why.slice(0, lastWord)}
      <span className={styles.end}>
        {why.slice(lastWord)}
        {behind && (behind.reasons.length > 0 || informal !== undefined) && (
          <InfoButton
            beside
            name={reasonsTitle(behind, harderSaid, informal)}
            question={{
              kind: 'simulated',
              scenario: own.scenario,
              month,
              figure: { of: 'metric', id: 'gdp' },
            }}
            lead={
              <Reasons
                at={behind}
                harder={harderSaid}
                from={easierSaid}
                informal={informal}
                own={ownSaid}
              />
            }
          />
        )}
      </span>
    </Tag>
  );
}

/**
 * What the middle leaves out when it is too low: first the reason, which waits behind the (i), then the lines of jobs,
 * at last the sentence. Its (i) then stands beside the month.
 */
const LAST_CUT = 3;

/** How much has to go so that no text lies over another. It starts anew with everything whenever `what` changes. */
function useCuts(what: string) {
  const pairRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState({ what, count: 0 });
  const count = cut.what === what ? cut.count : 0;
  useLayoutEffect(() => {
    const pair = pairRef.current;
    if (!pair || count >= LAST_CUT) {
      return;
    }
    const { top, bottom } = pair.getBoundingClientRect();
    const runsOver = [...pair.querySelectorAll('p')].some(line => {
      const box = line.getBoundingClientRect();
      return box.top < top - 1 || box.bottom > bottom + 1;
    });
    if (runsOver) {
      setCut({ what, count: count + 1 });
    }
  }, [what, count]);
  return { pairRef, count };
}

/**
 * The middle with two countries (DESIGN.md, "Two countries"): both outlines, under each how much smaller the economy is
 * and how many percent of the jobs are gone, and one sentence on which is hit harder. It speaks of one month, the one in which
 * the harder-hit economy is lowest, and stays there while the run plays.
 */
export function BothCountries({
  own,
  other,
  ownIso3,
  otherIso3,
  ownName,
  otherName,
  width,
  height,
  onMonth,
  contrast,
}: Props) {
  const { month, ownHarder } = harderMonth(own, other);
  const date = dateWords(own, month);
  const ownSaid = withArticle(ownName);
  const otherSaid = withArticle(otherName);
  // Below 800 high the outlines go, never the words.
  const screen = windowSize();
  const outlines = height >= 340 && screen.height >= 800;
  const half = Math.max(0, Math.floor((width - 24) / 2));
  const [ownRef, ownBox] = useSize<HTMLDivElement>();
  const [otherRef, otherBox] = useSize<HTMLDivElement>();
  // The outline keeps the air below it that its own style gives it.
  const rooms = [ownBox, otherBox].map(box => Math.floor((box?.height ?? 0) - 8));
  // Both or none: one alone would look like a mistake.
  const [ownRoom, otherRoom] = outlines && Math.min(...rooms) > 60 ? rooms : [];
  const { pairRef, count: cuts } = useCuts(
    [ownName, otherName, month, width, height, contrast !== undefined].join(),
  );
  const isLeast = cuts === LAST_CUT;
  const why = (
    <TwoWhy
      own={own}
      other={other}
      ownName={ownName}
      otherName={otherName}
      contrast={contrast}
      small={screen.width < 1360}
      brief={isLeast ? 'icon' : cuts > 0 ? 'head' : false}
      inline={isLeast}
      className={isLeast ? styles.end : styles.why}
    />
  );
  return (
    <section
      className={styles.two}
      data-least={isLeast}
      style={{ width, height }}
      aria-label={`${ownName} and ${otherName}`}
    >
      {/* Not the month on the clock, so it says which. */}
      <h3 className={styles.when}>
        The economy in{' '}
        <button type="button" title="Show this month" onClick={() => onMonth(month)}>
          {date.month} {date.year}
        </button>
        {isLeast ? (
          why
        ) : (
          <>
            ,<br />
            when {ownHarder ? ownSaid : otherSaid} is lowest
          </>
        )}
      </h3>
      <div ref={pairRef} className={styles.pair}>
        <OneCountry
          iso3={ownIso3}
          name={ownName}
          run={own}
          month={month}
          boxRef={ownRef}
          room={ownRoom}
          hasJobs={cuts < 2}
          width={half}
        />
        <OneCountry
          iso3={otherIso3}
          name={otherName}
          run={other}
          month={month}
          boxRef={otherRef}
          room={otherRoom}
          hasJobs={cuts < 2}
          width={half}
        />
      </div>
      {!isLeast && why}
    </section>
  );
}
