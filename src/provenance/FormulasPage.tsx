/**
 * Every formula of the app as the panel behind an (i) shows it, each in a box as wide as the panel: the methods of
 * model/methods.ts and the rules of docs/model/equations.md. Not linked; tests/e2e/formulas.spec.ts measures that none is wider
 * than its box. At #/formulas.
 */
import { useEffect, useState } from 'react';
import type { LibraryFile } from '../engine/files';
import { Formula } from './Formula';
import styles from './FormulasPage.module.css';

/** Wide sample numbers where a formula has a line with numbers: the widest the panel writes. */
const SAMPLE = { value: 177_400_000, unit: 'people' } as const;

export function FormulasPage() {
  const [library, setLibrary] = useState<LibraryFile | undefined>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const leaving = new AbortController();
    fetch(new URL('data/library.json', document.baseURI), { signal: leaving.signal })
      .then(async response => setLibrary((await response.json()) as LibraryFile))
      .catch(() => {
        if (!leaving.signal.aborted) {
          setFailed(true);
        }
      });
    return () => leaving.abort();
  }, []);
  if (failed) {
    return <main className={styles.page}>The formulas could not be loaded.</main>;
  }
  if (library === undefined) {
    return <main className={styles.page}>Loading the formulas…</main>;
  }
  const methods = Object.values(library.methods).filter(({ formula }) => formula !== '');
  return (
    <main className={styles.page}>
      <h1>Every formula</h1>
      <ul>
        {methods.map(method => (
          <li key={method.id} className={styles.box} data-formula={method.id}>
            <strong>{method.title}</strong>
            <Formula formula={method.formula} math={method.formulaMath} where={method.where} />
            {method.numbersMath && (
              <Formula
                formula={method.formula}
                math={method.formulaMath}
                numbers={{
                  math: method.numbersMath,
                  values: Object.fromEntries(
                    (method.values ?? []).map(({ symbol }) => [symbol, SAMPLE]),
                  ),
                }}
              />
            )}
          </li>
        ))}
        {Object.values(library.equations ?? {}).map(({ label, title, spoken, math, where }) => (
          <li key={label} className={styles.box} data-formula={label}>
            <strong>{title}</strong>
            <Formula formula={spoken} math={math} where={where} />
          </li>
        ))}
      </ul>
    </main>
  );
}
