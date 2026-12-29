import { Link } from 'react-router';
import { useGuesses } from '../lessons/guesses';
import { JobsOf } from '../lessons/JobsOf';
import { QUESTIONS } from '../lessons/questions';
import styles from './MapQuestion.module.css';

const twoRows = () => 50;

/** In the empty sea below Africa: the first question that this person has not guessed yet. */
export function MapQuestion({ isAway }: { readonly isAway: boolean }) {
  const all = useGuesses(state => state.all);
  const next = QUESTIONS.find(({ id }) => !all[id]);
  return (
    <section
      className={styles.question}
      aria-label="Guess first, then see"
      data-away={isAway}
      data-map-clear
      inert={isAway}
    >
      {next ? (
        <>
          <h2>{next.question}</h2>
          <JobsOf question={next} columnsAt={twoRows} />
          <p>
            <Link className={styles.draw} to={`/questions/${next.id}`}>
              Draw your guess
            </Link>
            <Link to="/questions">All six questions</Link>
          </p>
        </>
      ) : (
        <p>
          <Link to="/questions">Your six guesses</Link>
        </p>
      )}
    </section>
  );
}
