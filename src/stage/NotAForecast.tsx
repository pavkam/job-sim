import { useId } from 'react';
import { Link } from 'react-router';
import { withArticle } from '../app/names';
import { useCountries } from '../app/simulator';
import type { Run } from '../contract';
import { useShockFrom, useWorldRun } from '../world/context';
import { tiedWords, useTiedHere } from '../world/tied';
import { noLimitWords, outsideAt, reasonsAt, studiesAt } from './beyond';
import type { StageClock } from './clock';
import styles from './notice.module.css';
import { useEntry } from './useClock';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly className?: string | undefined;
}

/**
 * At the top of Watch: what the figures are not. From the month on in which the run leaves what the model was built on, it warns
 * instead, in the same line. A click says why.
 */
export function NotAForecast({ run, clock, className = '' }: Props) {
  const entry = useEntry(clock);
  const whyId = useId();
  const world = useWorldRun();
  const shock = useShockFrom();
  const { value: countries } = useCountries();
  const outside = world && outsideAt(world, entry);
  const reasons = reasonsAt(run, entry);
  const studies = studiesAt(run, entry);
  const isShockBeyond = shock !== null && (outside?.countries.includes(shock) ?? false);
  const isBeyond = reasons.length > 0 || isShockBeyond;
  const tied = useTiedHere(run, entry);
  return (
    <div className={`${styles.notice} ${className}`} data-beyond={isBeyond || tied !== undefined}>
      <span aria-live="polite">
        <button type="button" popoverTarget={whyId}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {isBeyond || tied ? (
              <path d="M8 1.6 15 14.2H1zM8 6.2v4M8 12v.2" />
            ) : (
              <>
                <circle cx="8" cy="8" r="6.9" />
                <path d="M8 7.2v4.1M8 4.6v.2" />
              </>
            )}
          </svg>
          {isBeyond
            ? 'Too extreme for this model'
            : tied
              ? 'Its loss is probably too large'
              : 'Simulation, not a forecast'}
        </button>
      </span>
      <div id={whyId} popover="auto" className={styles.why}>
        {tied && (
          <p>
            <b>{tiedWords(tied)}</b> When that money gets dearer, what the country sells gets dearer
            abroad. The model then lets it lose buyers as if others made the same, also where it
            sells oil or gas.
          </p>
        )}
        {isBeyond ? (
          <>
            {reasons.length > 0 && (
              <>
                <p>This goes further than any real crisis that we compared the model with:</p>
                <ul>
                  {reasons.map(({ name, when, real }) => (
                    <li key={name}>
                      <b>{name}</b> {when}. {real}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {isShockBeyond && (
              <p>
                In {withArticle(countries?.find(({ iso3 }) => iso3 === shock)?.name ?? shock)},
                where the jobs disappear, more of them are missing than in any real crisis that we
                compared the model with.
              </p>
            )}
            <p>
              The model was not made for this. <b>Read the direction, not the numbers.</b>
            </p>
          </>
        ) : (
          <>
            <p>
              It shows what would follow from the job losses you chose, worked out from published
              figures and studies.
            </p>
            <p>
              It doesn’t say what will happen. It leaves out growth, new laws and all that the model
              doesn’t know, and its effects may be larger or smaller.
            </p>
            <p>This line warns when a figure goes further than in the real crises we compared.</p>
          </>
        )}
        {shock === null && outside !== null && outside.countries.length > 0 && (
          <p>
            In{' '}
            {outside.countries.length === outside.of
              ? `all ${outside.of}`
              : `${outside.countries.length} of ${outside.of}`}{' '}
            countries more jobs are missing than in any real crisis that we compared the model with.
          </p>
        )}
        <p>{noLimitWords()} have no such limit yet, since records of some crises are missing.</p>
        {studies && (
          <p>
            {studies.effects === 1
              ? 'One effect in the model is'
              : `${studies.effects} effects in the model are`}{' '}
            used further than the studies behind {studies.effects === 1 ? 'it' : 'them'} looked, the
            first since {studies.since}. That makes the numbers less sure.
          </p>
        )}
        <Link to="/how-it-works">How it works</Link>
      </div>
    </div>
  );
}
