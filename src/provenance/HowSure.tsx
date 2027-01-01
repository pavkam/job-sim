import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router';
import { useLoaded, useSimulator } from '../app/simulator';
import { WORLD, type Ranges } from '../contract';
import { DEPENDS_ON } from '../how/depends';
import { groupEffects } from '../how/effects';
import type { Simulated } from './chain';
import type { Sure } from './sure';
import { SourceLink } from './SourceLink';
import { effectWords } from './words';
import styles from './HowSure.module.css';
import { sayWhole } from '../design/values';

interface Props {
  readonly question: Simulated;
  readonly ranges: Ranges | undefined;
  readonly sure: Sure | undefined;
  readonly failed: boolean;
  /** This computer doesn't work it out for the whole world. */
  readonly isMissing: boolean;
  /** The sheet was opened for this section. */
  readonly wanted: boolean;
  /** Everything above has its height. */
  readonly settled: boolean;
}

/** "2% to 9% lower in 90% of runs", under the big number. For the world "about 2% to 9% lower in 16 runs". */
export function SureLine({ ranges, sure }: Pick<Props, 'ranges' | 'sure'>) {
  return (
    ranges &&
    sure &&
    sure.verdict !== 'still' && (
      <p>
        {ranges.rough
          ? `${roughly(sure.words)} in ${ranges.draws} runs`
          : `${sure.words} in ${sayWhole(ranges.share)} of runs`}
      </p>
    )
  );
}

/** "How sure is this?": the same run many times with weaker and stronger effects, and what it depends on most. */
export function HowSure({ question, ranges, sure, failed, isMissing, wanted, settled }: Props) {
  const isWorld = question.scenario.where === WORLD;
  const headRef = useRef<HTMLHeadingElement>(null);
  const isThere = sure !== undefined;

  useEffect(() => {
    if (wanted) {
      headRef.current?.focus({ preventScroll: true });
    }
  }, [wanted]);

  useEffect(() => {
    // What stands above and here comes in parts. Whoever has gone on by then isn't pulled back.
    if (wanted && document.activeElement === headRef.current) {
      headRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [wanted, settled, isThere]);

  return (
    <section className={styles.section}>
      <h3 ref={headRef} tabIndex={-1}>
        How sure is this?
      </h3>
      {isMissing ? (
        <p>
          For the whole world this takes many runs of all countries, too much for this device. Open
          one country to see it there.
        </p>
      ) : failed ? (
        <p role="alert">This could not be worked out. Close this and try again.</p>
      ) : ranges && sure ? (
        <Answer ranges={ranges} sure={sure} />
      ) : ranges ? (
        <p className={styles.soft}>
          This figure was unavailable in some runs, so there is no comparable range.
        </p>
      ) : (
        <p className={styles.soft}>
          {isWorld
            ? 'The range is still being worked out. The whole world has to run many times for it.'
            : 'We are running this many times with weaker and stronger effects. It takes some seconds.'}
        </p>
      )}
      {!isMissing && (
        <p className={styles.soft}>
          Causes that were measured together are varied together. How strongly is our judgement.
        </p>
      )}
      <p className={styles.soft}>
        {isMissing
          ? 'In real crises the model was sometimes far off: '
          : 'What the model leaves out isn’t in this range. In real crises it was sometimes far off: '}
        <Link to="/how-it-works" state={{ to: 'crises' }}>
          see three of them
        </Link>
      </p>
    </section>
  );
}

const roughly = (words: string) => (/^(about|up to|almost)/.test(words) ? words : `about ${words}`);

function leadOf({ verdict, falls }: Sure): string {
  switch (verdict) {
    case 'sure':
      return `It ${falls ? 'falls' : 'rises'} in nearly every run. How far is less sure: `;
    case 'hardly':
      return 'It could also stay almost the same: ';
    case 'open':
      return 'Not even the direction is sure: ';
    case 'narrow':
    case 'still':
      return 'So far it makes little difference how strong the effects are: ';
  }
}

function Answer({ ranges, sure }: { readonly ranges: Ranges; readonly sure: Sure }) {
  const { verdict, near, far, best, bar } = sure;
  const isOpen = verdict === 'open';
  const percent = (part: number) => `${part * 100}%`;
  return (
    <>
      <p>
        {leadOf(sure)}
        {ranges.rough ? (
          <>we ran the whole world {ranges.draws} times, and in these runs it is </>
        ) : (
          <>
            we ran this {ranges.draws} times with weaker and stronger effects, and in{' '}
            {sayWhole(ranges.share)} of runs it is{' '}
          </>
        )}
        <strong>{sure.words}</strong>
        {verdict === 'still' ? ' as without the shock.' : ' than without the shock.'}
      </p>
      {ranges.rough && (
        <p>
          Every cause was drawn within its range, and the same way in all countries. The band runs
          from the lowest to the highest of those runs. It is rough.
        </p>
      )}
      {verdict !== 'still' && verdict !== 'narrow' && (
        <>
          <div className={styles.bar} aria-hidden="true">
            {!isOpen && <span className={styles.solid} style={{ width: percent(bar.near) }} />}
            <span className={styles.none} style={{ left: percent(bar.none) }} />
            <span className={styles.best} style={{ left: percent(bar.best) }} />
          </div>
          <ul className={styles.key}>
            <li>
              <i className={styles.none} />
              no change
            </li>
            <li>
              <i className={isOpen ? styles.half : styles.solid} />
              from {near}
            </li>
            <li>
              <i className={styles.half} />
              to {far}
            </li>
            <li>
              <i className={styles.best} />
              our best guess: {best}
            </li>
          </ul>
        </>
      )}
      {sure.drivers.length > 0 && <Drivers sure={sure} />}
    </>
  );
}

function Drivers({ sure }: { readonly sure: Sure }) {
  const simulator = useSimulator();
  const promise = useMemo(() => simulator.effects(), [simulator]);
  const { value: effects } = useLoaded(promise);
  const said = useMemo(() => effects && groupEffects(effects), [effects]);
  return (
    <>
      <h4>What it depends on most</h4>
      <ul className={styles.drivers}>
        {sure.drivers.map(({ effect: id, words }) => {
          const known = said?.get(id);
          return (
            <li key={id}>
              <span>{DEPENDS_ON[id] ?? effectWords(id)}</span>
              <b>{words}</b>
              {known && (
                <small>
                  {known.ours
                    ? 'our own judgement'
                    : known.effect.sources.map(source => (
                        <SourceLink key={source.id} source={source} short />
                      ))}
                </small>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
