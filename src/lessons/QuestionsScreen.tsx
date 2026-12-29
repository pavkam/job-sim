import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { useSimulator } from '../app/simulator';
import { STAMP } from '../share/stamp';
import { answerJob } from './answers';
import { growInto } from './grow';
import { useGuesses, type Guessed } from './guesses';
import { apart, pathOf, yOf, type Frame } from './lines';
import { changeWords, endWords, MONTHS, QUESTIONS, type LessonQuestion } from './questions';
import { useBox } from './useBox';
import { WhoseJobs } from './WhoseJobs';
import styles from './lessons.module.css';

/** All six at once. The page fills up with one's own guesses. */
export function QuestionsScreen() {
  const all = useGuesses(state => state.all);
  useFreshAnswers();
  useEffect(() => {
    // The line of a row grows into the chart of its question, so that screen has to be there when a row is clicked.
    void import('./QuestionScreen');
  }, []);
  return (
    <main className={styles.all}>
      <header>
        <h1>Guess first, then see</h1>
        <p>Draw what you think will happen. Then see what the model says, and why.</p>
      </header>
      <ol>
        {QUESTIONS.map(question => (
          <Row key={question.id} question={question} guessed={all[question.id]} />
        ))}
      </ol>
    </main>
  );
}

/** A line of the model that came from older data is worked out again. The guess stays. */
function useFreshAnswers() {
  const simulator = useSimulator();
  const keep = useGuesses(state => state.keep);
  useEffect(() => {
    let isHere = true;
    const renew = async () => {
      for (const question of QUESTIONS) {
        const guessed = useGuesses.getState().all[question.id];
        if (isHere && guessed && guessed.stamp !== STAMP) {
          const { line } = await answerJob(simulator, question).promise;
          keep(question.id, guessed.guess, line);
        }
      }
    };
    // Without a new answer the old one stays, as it was seen.
    renew().catch(() => undefined);
    return () => {
      isHere = false;
    };
  }, [simulator, keep]);
}

function Row({
  question,
  guessed,
}: {
  readonly question: LessonQuestion;
  readonly guessed: Guessed | undefined;
}) {
  const navigate = useNavigate();
  const lineRef = useRef<HTMLDivElement>(null);
  const to = `/questions/${question.id}`;
  const said = guessed
    ? `You: ${changeWords(guessed.guess[MONTHS]!)}. The model: ${endWords(guessed.model[MONTHS]!, question)}.`
    : 'Not guessed yet.';
  return (
    <li>
      <Link
        to={to}
        className={styles.row}
        onClick={event => {
          const isPlain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey;
          if (isPlain && lineRef.current) {
            event.preventDefault();
            growInto(lineRef.current, () => void navigate(to));
          }
        }}
      >
        <span className={styles.ask}>{question.question}</span>
        <span className={styles.unseen}>{said}</span>
        <span ref={lineRef} className={styles.line} aria-hidden="true">
          {guessed ? (
            <Small question={question} guessed={guessed} />
          ) : (
            <WhoseJobs question={question} />
          )}
          <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true">
            <path d="m6 3 5 5-5 5" />
          </svg>
        </span>
      </Link>
    </li>
  );
}

function Small({
  question,
  guessed,
}: {
  readonly question: LessonQuestion;
  readonly guessed: Guessed;
}) {
  const { scale } = question;
  const [ref, box] = useBox<HTMLSpanElement>();
  const { width = 0, height = 0 } = box ?? {};
  const frame: Frame = {
    left: 40,
    right: width - (width < 560 ? 144 : 200),
    top: 8,
    bottom: height - 8,
    scale,
  };
  const zero = height / 2;
  const [guess, model] = [guessed.guess[MONTHS]!, guessed.model[MONTHS]!];
  const [guessAt, modelAt] = apart([yOf(frame, guess), yOf(frame, model)], 22, [14, height - 14]);
  return (
    <span ref={ref}>
      {frame.right > frame.left && (
        <svg width={width} height={height}>
          <path className={styles.zero} d={`M${frame.left} ${zero}H${frame.right}`} />
          <path className={styles.guess} d={pathOf(frame, guessed.guess)} />
          <g className={styles.model}>
            <path d={pathOf(frame, guessed.model)} />
          </g>
          <text className={styles.modelText} x={frame.right + 16} y={modelAt! + 5}>
            {endWords(model, question)}
          </text>
          <text className={styles.guessText} x={frame.right + 16} y={guessAt! + 5}>
            you: {changeWords(guess)}
          </text>
        </svg>
      )}
    </span>
  );
}
