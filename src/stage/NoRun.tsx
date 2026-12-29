import { NOT_LOADED } from '../engine/data/download';
import styles from './stage.module.css';

/** In place of a run that didn't come: what happened, what to do, and the exact reason for whoever reports it. */
export function NoRun({ reason = '' }: { readonly reason?: string | undefined }) {
  return (
    <main className={styles.failed} role="alert">
      <h1>
        {reason.startsWith(NOT_LOADED)
          ? 'Some of the numbers did not arrive'
          : 'This run could not be calculated'}
      </h1>
      <p>
        {reason.startsWith(NOT_LOADED)
          ? 'The connection broke off or the server is busy. Your scenario is kept.'
          : 'This is our fault, not yours. Your scenario is kept.'}
      </p>
      <button type="button" onClick={() => location.reload()}>
        Try again
      </button>
      {reason && <p className={styles.reason}>{reason}</p>}
    </main>
  );
}
