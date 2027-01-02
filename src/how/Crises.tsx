import type { CSSProperties } from 'react';
import type { ComparedFigure, CrisisComparison } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { useSheet } from '../provenance/openSheet';
import {
  behindJobs,
  behindReal,
  comparedNumber,
  comparedOf,
  modelNumber,
  placeOn,
  rowsOf,
  scaleOf,
  type Scale,
} from './compared';
import styles from './Crises.module.css';

const PARTS = [
  { kind: 'level', name: 'How high it got, in %' },
  { kind: 'change', name: 'How far it moved' },
] as const;

/** The model beside real crises. Misses are as visible as hits. */
export function Crises({ crises }: { readonly crises: readonly CrisisComparison[] }) {
  // Only what each record is. How its scale runs, after a colon, says nothing about a time.
  const ofToday = [...new Set(crises.flatMap(crisis => crisis.ofToday))].map(
    what => what.split(': ')[0],
  );
  const fitted = crises.some(({ figures }) => figures.some(figure => figure.fitted));
  return (
    <>
      <p className={styles.legend}>
        <span>
          <i className={styles.dot} /> what really happened
        </span>
        <span>
          <i className={styles.bar} /> the model, from a lost job that takes its output with it to
          one that doesn’t
        </span>
      </p>
      <div className={styles.scroll}>
        <table className={styles.table} style={{ '--crises': crises.length } as CSSProperties}>
          <thead>
            <tr>
              <td />
              {crises.map(crisis => (
                <th key={crisis.iso3} scope="col">
                  {crisis.name}
                  <small>
                    {crisis.from} to {crisis.to}, {Math.round(Math.abs(crisis.jobs) * 100)}% of jobs
                    gone
                    <InfoButton
                      question={{ kind: 'facts', iso3: crisis.iso3, keys: [] }}
                      name={`Jobs gone, ${crisis.name}`}
                      known={() => behindJobs(crisis)}
                    />
                  </small>
                </th>
              ))}
            </tr>
          </thead>
          {PARTS.map(({ kind, name }) => {
            const scale = scaleOf(crises, kind);
            return (
              <tbody key={kind}>
                <tr className={styles.part}>
                  <th scope="rowgroup" colSpan={crises.length + 1}>
                    <span>{name}</span>
                  </th>
                </tr>
                {rowsOf(crises, kind).map(row => (
                  <tr key={row.id}>
                    <th scope="row">
                      {row.name}
                      <small>{comparedOf(row)}</small>
                    </th>
                    {crises.map(crisis => {
                      const figure = crisis.figures.find(({ id }) => id === row.id);
                      return (
                        <td key={crisis.iso3}>
                          {figure ? (
                            <Compared crisis={crisis} figure={figure} scale={scale} />
                          ) : (
                            <span className={styles.missing}>no record</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
      <div className={styles.notes}>
        {fitted && (
          <p>* We set one of our own rules so that this fits. It proves nothing about the model.</p>
        )}
        {crises.some(c => c.iso3 === 'THA' && c.from === 1997) && (
          <p>
            Thailand has no comparable central bank rate for 1997 or 1998. Its first record here is
            from 2000, so the comparison uses today’s rate.
          </p>
        )}
        {ofToday.length > 0 && (
          <p>Taken from today, because there is no record of that time: {ofToday.join('; ')}.</p>
        )}
      </div>
    </>
  );
}

interface ComparedProps {
  readonly crisis: CrisisComparison;
  readonly figure: ComparedFigure;
  readonly scale: Scale;
}

function Compared({ crisis, figure, scale }: ComparedProps) {
  const open = useSheet();
  const { name, kind, real, model, modelOutputKept, fitted } = figure;
  const [from, to] = [model, modelOutputKept]
    .map(value => placeOn(scale, value))
    .sort((a, b) => a - b);
  const really = real === undefined ? 'no record' : comparedNumber(kind, real);
  const known = behindReal(crisis, figure);
  return (
    <button
      type="button"
      className={styles.cell}
      aria-haspopup="dialog"
      aria-label={`${name}, ${crisis.name}: really ${really}, in the model ${modelNumber(figure)}${fitted ? ', fitted' : ''}`}
      onClick={() =>
        open({
          question: { kind: 'facts', iso3: crisis.iso3, keys: [] },
          name: known.title,
          tab: 'origin',
          known,
        })
      }
    >
      <span className={styles.line}>
        {kind === 'change' && (
          <i className={styles.zero} style={{ left: `${placeOn(scale, 0)}%` }} />
        )}
        <i
          className={styles.bar}
          style={{ left: `${from}%`, width: `calc(${to! - from!}% + 10px)` }}
        />
        {real !== undefined && (
          <i className={styles.dot} style={{ left: `${placeOn(scale, real)}%` }} />
        )}
      </span>
      <strong data-none={real === undefined}>{really}</strong>
      <span className={styles.model}>
        {modelNumber(figure)}
        {fitted && '*'}
      </span>
    </button>
  );
}
