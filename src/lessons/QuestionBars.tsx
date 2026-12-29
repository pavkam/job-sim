import { Link } from 'react-router';
import { useGuesses } from './guesses';
import { QUESTIONS } from './questions';
import styles from './lessons.module.css';

/** In the top bar while a question is open: the way back to all of them, and one short bar for each. */
export function QuestionBars({ id }: { readonly id: string }) {
  const all = useGuesses(state => state.all);
  return (
    <nav className={styles.bars} aria-label="Six questions">
      <Link to="/questions">All questions</Link>
      <ol>
        {QUESTIONS.map((one, k) => (
          <li key={one.id}>
            <Link
              to={`/questions/${one.id}`}
              aria-current={one.id === id ? 'page' : undefined}
              aria-label={`Question ${k + 1}${all[one.id] ? ', guessed' : ''}: ${one.question}`}
              title={one.question}
              data-done={all[one.id] !== undefined}
            />
          </li>
        ))}
      </ol>
    </nav>
  );
}
