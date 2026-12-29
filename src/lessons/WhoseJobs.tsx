import { JobsOf } from './JobsOf';
import type { LessonQuestion } from './questions';
import styles from './lessons.module.css';

/** Four rows instead of two on a narrow screen, as in the styles. */
const columnsAt = (width: number) => (width < 340 ? 25 : 50);

/** Before a guess, the row of a question shows whom it is about. The model's line would give the answer away. */
export function WhoseJobs({ question }: { readonly question: LessonQuestion }) {
  return (
    <span className={styles.hundred}>
      <JobsOf question={question} columnsAt={columnsAt} />
      <span>
        <b>{question.lost} of 100</b> {question.who}
      </span>
    </span>
  );
}
