import { isAboutAsBefore } from '../app/aboutAsBefore';
import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { type CauseShare, type GroupId, type SimulatedFigure, type Unit } from '../contract';
import { formatValue } from '../app/format';
import {
  type About,
  beginningsOf,
  aboutOf,
  STEPS_AT_ONCE,
  type ChainEnd,
  type ChainStep,
  type Simulated,
  type Turns,
} from './chain';
import { Beginning } from './Beginning';
import { AnswerDifference } from './WithAnswer';
import { HowSure, SureLine } from './HowSure';
import { roughChange, roughMoney } from '../stage/rough';
import { useRough } from './studies';
import { useChain } from './useChain';
import { useBenefits } from './useBenefits';
import { useSpare } from './useSpare';
import { useSure } from './useSure';
import {
  amountWords,
  baselineOf,
  changeWords,
  TOO_CLOSE,
  LEAST_PART,
  pointsMoved,
  said100,
  sayValue,
  whenOf,
} from './words';
import { sayChance, sayRange } from '../design/values';
import answers from './WithAnswer.module.css';
import styles from './Why.module.css';

interface Props {
  readonly question: Simulated;
  readonly name: string;
  /** Goes straight to "How sure is this?". */
  readonly toSure: boolean;
  readonly onPoint: (figure: SimulatedFigure | null) => void;
  /** Leaves for the curves the person drew. */
  readonly onCurves: (group: GroupId | undefined) => void;
}

/** "Why it moved". In a run with an answer to the job losses it says first what that changed. */
export function Why(props: Props) {
  const { figure, scenario, inWorld } = props.question;
  const [isChain, setIsChain] = useState(props.toSure);
  if (figure.id === 'policyCost') {
    // What the answer does stands in its bill, above the tabs (src/policies/BillPanel.tsx).
    return (
      <article className={styles.why}>
        <p>What this answer does and what it costs stands above, in its bill.</p>
      </article>
    );
  }
  if (scenario.policy === undefined || inWorld !== undefined) {
    return <Chain {...props} />;
  }
  return (
    <>
      <div className={answers.which} role="group" aria-label="Compared with">
        <button type="button" aria-pressed={!isChain} onClick={() => setIsChain(false)}>
          Than without this answer
        </button>
        <button type="button" aria-pressed={isChain} onClick={() => setIsChain(true)}>
          Than without the job losses
        </button>
      </div>
      {isChain ? (
        <Chain {...props} />
      ) : (
        <article className={styles.why}>
          <AnswerDifference question={props.question} />
        </article>
      )}
    </>
  );
}

/** The whole chain at once, from the number down to the curve that the person drew. */
function Chain({ question, name, toSure, onPoint, onCurves }: Props) {
  const [turns, setTurns] = useState<Turns>({});
  const [most, setMost] = useState(STEPS_AT_ONCE);
  const { steps, end, failed } = useChain(question, turns, most);
  const last = steps.at(-1);
  const isSpare = useSpare(question);
  const benefits = useBenefits(question);
  const {
    applies,
    ranges,
    sure,
    failed: isUnsure,
    isMissing,
  } = useSure(question, steps[0]?.explanation);

  /** Takes another way at one step. What was chosen below it belongs to the old way. */
  function turn(index: number, cause: string) {
    const above = Object.entries(turns).filter(([at]) => Number(at) < index);
    setTurns({ ...Object.fromEntries(above), [index]: cause });
  }

  function press(event: KeyboardEvent) {
    const latest = Math.max(...Object.keys(turns).map(Number));
    if (event.key === 'ArrowLeft' && latest >= 0) {
      event.preventDefault();
      setTurns(Object.fromEntries(Object.entries(turns).filter(([at]) => Number(at) < latest)));
    }
  }

  return (
    <article className={styles.why} onKeyDown={press} aria-busy={end === undefined && !failed}>
      {!last && !failed && <h2>{name}</h2>}
      <ol className={styles.chain}>
        {steps.map((step, index) => (
          <li
            key={wayTo(steps, index)}
            onPointerEnter={() => onPoint(step.question.figure)}
            onPointerLeave={() => onPoint(null)}
            onFocus={() => onPoint(step.question.figure)}
            onBlur={() => onPoint(null)}
          >
            {index === 0 ? (
              <>
                <Headline step={step} />
                <SureLine ranges={ranges} sure={sure} />
              </>
            ) : (
              <Reason
                name={steps[index - 1]!.cause?.name ?? step.explanation.title}
                step={step}
                before={end === 'apart' && step === last ? steps[index - 1] : undefined}
                isWhole={isPart(steps[0]!.question.figure) && step.question.figure.of === 'metric'}
              />
            )}
            <Others step={step} onTurn={cause => turn(index, cause)} />
            {step.cause ? (
              <p className={styles.because}>
                because
                {step.cause.share < 0.995 && (
                  <>
                    <span
                      className={styles.bar}
                      style={{ width: `${step.cause.share * 7.5}rem` }}
                    />
                    {Math.round(step.cause.share * 100)}% of it
                  </>
                )}
              </p>
            ) : (
              step !== last && <p className={styles.because}>moves with</p>
            )}
          </li>
        ))}
        {last && end !== undefined && end !== 'apart' && (
          <li key={wayTo(steps, steps.length)}>
            <End
              end={end}
              last={last}
              which={beginningsOf(steps)}
              about={aboutOf(steps)}
              onCurves={onCurves}
              onMore={() => setMost(most + STEPS_AT_ONCE)}
            />
          </li>
        )}
      </ol>
      {failed && <p role="alert">The rest of the chain could not be calculated.</p>}
      {isSpare && end !== undefined && (
        <p className={styles.spare}>
          Companies could make more than people buy. So if they made a little more or less without
          the workers, it would hardly matter here.
        </p>
      )}
      {benefits && end !== undefined && <p className={styles.spare}>{benefits}</p>}
      {applies && (
        <HowSure
          question={question}
          ranges={ranges}
          sure={sure}
          failed={isUnsure}
          isMissing={isMissing}
          wanted={toSure}
          settled={end !== undefined || failed}
        />
      )}
    </article>
  );
}

/** Names a step by the way that leads to it, so that a turn exchanges only what stands below. */
function wayTo(steps: readonly ChainStep[], index: number): string {
  const causes = steps.slice(0, index).map(({ cause }) => cause?.cause.id ?? 'itself');
  return ['start', ...causes].join(' ');
}

function Headline({ step: { question, explanation } }: { readonly step: ChainStep }) {
  const rough = useRough(question);
  const { title, value, unit } = explanation;
  const baseline = baselineOf(explanation);
  const when = whenOf(question);
  if (value === undefined || baseline === undefined || !unit) {
    return <h2>{title}</h2>;
  }
  if (baseline === 0) {
    return (
      <>
        <h2>
          {title}: {formatValue(value, unit)}
        </h2>
        <p>none without the shock, in {when}</p>
      </>
    );
  }
  const id = said100(question);
  if (id) {
    const { between } = explanation;
    return (
      <>
        <h2>
          {title}: {between ? sayChance(value) : sayValue(value, unit, id)}
        </h2>
        {between && <p>{sayRange(between.low, between.high)}</p>}
        <p>
          {between ? sayChance(baseline) : sayValue(baseline, unit, id)} without the shock, in{' '}
          {when}
        </p>
      </>
    );
  }
  const isShare = unit === 'share' || unit === 'share_of_gdp';
  const isNear = isAboutAsBefore(question.figure, value, baseline);
  const [change, rest] = rough
    ? [roughChange(value, baseline), `against ${roughMoney(baseline)} without the shock`]
    : isNear
      ? ['about as before', changeWords(value, baseline, isShare)]
      : changeWords(value, baseline, isShare).split(/ (?=than|as without)/);
  return (
    <>
      <h2>
        {title}: {change}
      </h2>
      <p>
        {rest}, in {when}
        {isNear && !rough && TOO_CLOSE}
      </p>
      {rough && <p>{rough}</p>}
    </>
  );
}

function amountOf(question: Simulated, value: number, baseline: number, unit: Unit): string {
  const id = said100(question);
  if (id) {
    return pointsMoved(value - baseline, id);
  }
  if (baseline === 0) {
    return formatValue(value, unit);
  }
  return unit === 'index'
    ? // 0.16 of an index says nothing, 16% does.
      changeWords(value, baseline, false).replace(' than without the shock', '')
    : amountWords(value - baseline, unit);
}

/** What stands below a reason when the number behind it went the other way as a whole. */
const APART: Readonly<Record<string, string>> = {
  'averagePay crowding': 'This is worked out for each kind of work by itself.',
  'housePrices jobless': 'This still comes from the months before.',
  'publicDebt balance': 'This still comes from the months before.',
};

const isPart = ({ of }: SimulatedFigure) => of !== 'metric' && of !== 'gap';

function Reason({
  name,
  step: { question, explanation },
  before,
  isWhole,
}: {
  readonly name: string;
  readonly step: ChainStep;
  /** The step above, if this number as a whole went the other way. */
  readonly before: ChainStep | undefined;
  /** The chain began with a part of the country, and this is a number of all of it. */
  readonly isWhole: boolean;
}) {
  const { title, value, unit } = explanation;
  const baseline = baselineOf(explanation);
  const known = value !== undefined && baseline !== undefined && unit !== undefined;
  const why = before && APART[`${before.question.figure.id} ${before.cause?.cause.id}`];
  return (
    <>
      <h3>{name}</h3>
      {why && <p>{why}</p>}
      {known && !before && (
        <p>
          {name !== title && `${title}: `}
          {amountOf(question, value, baseline, unit)}
          {isWhole && ', all kinds of work together'}
        </p>
      )}
    </>
  );
}

/** The causes beside the main one. A click takes the chain that way. */
function Others({
  step: { also, against },
  onTurn,
}: {
  readonly step: ChainStep;
  readonly onTurn: (cause: string) => void;
}) {
  const line = (label: string, causes: readonly CauseShare[]) => {
    const seen = causes.filter(({ share }) => share >= LEAST_PART);
    return (
      seen.length > 0 && (
        <p className={styles.others}>
          {label}
          {seen.map(({ cause, name, share }) => (
            <button key={cause.id} type="button" onClick={() => onTurn(cause.id)}>
              {name} {Math.round(share * 100)}%
            </button>
          ))}
        </p>
      )
    );
  };
  return (
    <>
      {line('Also:', also)}
      {line('Against it:', against)}
    </>
  );
}

interface EndProps {
  readonly end: Exclude<ChainEnd, 'apart'>;
  readonly last: ChainStep;
  readonly which: readonly ('lost' | 'created')[];
  readonly about: About;
  readonly onCurves: (group: GroupId | undefined) => void;
  readonly onMore: () => void;
}

function End({ end, last: { question, cause }, which, about, onCurves, onMore }: EndProps) {
  switch (end) {
    case 'drawn':
      return (
        <Beginning
          scenario={question.scenario}
          about={about}
          elsewhere={question.inWorld !== undefined}
          which={which}
          onCurves={onCurves}
        />
      );
    case 'round':
      return (
        <>
          <h3>{cause?.name}</h3>
          <p>
            And so on, round and round. <Link to="/how-it-works">How it works</Link>
          </p>
        </>
      );
    case 'more':
      return (
        <button type="button" className={styles.further} onClick={onMore}>
          Follow it further
        </button>
      );
    case 'open':
      return <h3>{cause?.name}</h3>;
    default:
      return <p>Nothing has moved it so far.</p>;
  }
}
