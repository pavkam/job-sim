import type { CheckLine } from './checks';
import { CheckSign } from './Properties';
import { accessNote } from '../sources/availability';
import { SourceLink } from './SourceLink';
import { day } from './words';
import styles from './CheckList.module.css';

/** What each check found. The day stands once above, where all were done on the same one. */
export function CheckList({ lines }: { readonly lines: readonly CheckLine[] }) {
  const days = [...new Set(lines.flatMap(line => line.days))];
  const shared = days.length === 1 ? days[0] : undefined;
  return (
    <section className={styles.checks}>
      <h4>
        Checks
        {shared && <span>{day(shared)}</span>}
      </h4>
      <ul>
        {lines.map(line => {
          const { kind, sign, title, source, text, value, year, notes } = line;
          return (
            <li key={[kind, sign, title, value, text].join('|')}>
              <CheckSign sign={sign} />
              <div className={styles.found}>
                <p className={styles.who}>
                  {source && kind === 'second_source' && sign !== 'none' ? (
                    <SourceLink source={source} name={title} />
                  ) : (
                    title
                  )}
                </p>
                {text && <p>{text}</p>}
                {source && accessNote(source) && <p>{accessNote(source)}</p>}
                {!shared && <p>{`Checked on ${line.days.map(day).join(' and ')}`}</p>}
              </div>
              {(value !== undefined || year !== undefined) && (
                <p className={styles.value}>
                  {value !== undefined && <strong>{value}</strong>}
                  {year !== undefined && <span>{year}</span>}
                </p>
              )}
              {notes.length > 0 && (
                <details className={styles.more}>
                  <summary>More</summary>
                  {notes.map(note => (
                    <p key={note}>{note}</p>
                  ))}
                </details>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
