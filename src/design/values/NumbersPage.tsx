/** Every number of the app in all its states, on every ground. Only while developing, at #/numbers. */
import type { ReactNode } from 'react';
import { Chance, ChangeBar, Level, sayLeft, Share } from './index';
import { formatMoney, formatPercent } from '../../app/format';
import styles from './NumbersPage.module.css';

const SHARES = [0, 0.0004, 0.012, 0.123, 0.5, 0.88, 0.997, 1];
const LEVELS = [0, 0.18, 0.63, 0.84, 0.996, 1];
const CHANCES = [
  [0, 0, 0],
  [0.004, 0.0001, 0.05],
  [0.02, 0.018, 0.022],
  [0.12, 0.005, 0.33],
  [0.35, 0.01, 0.9],
  [0.97, 0.8, 1],
] as const;
const PAY = 74_600;
const CHANGES = [1, 0.999, 0.99, 0.95, 0.88, 0.5, 0.05, 0, 1.03, 1.25];
const MOST = Math.max(...CHANGES);

function Kind({ name, children }: { readonly name: string; readonly children: ReactNode }) {
  return (
    <div>
      <h3>{name}</h3>
      <ul>{children}</ul>
    </div>
  );
}

const changed = (share: number) =>
  share === 1
    ? 'no change'
    : `${formatPercent(Math.abs(share - 1), 1)} ${share < 1 ? 'lower' : 'higher'}`;

function Values() {
  return (
    <>
      <Kind name="Share">
        {SHARES.map(share => (
          <li key={share}>
            <Share share={share} amount={share === 0.88 ? '149 million' : undefined} />
          </li>
        ))}
      </Kind>
      <Kind name="Level">
        {LEVELS.map(level => (
          <li key={level}>
            <Level level={level} />
          </li>
        ))}
      </Kind>
      <Kind name="Chance">
        {CHANCES.map(([chance, low, high]) => (
          <li key={chance}>
            <Chance chance={chance} low={low} high={high} />
          </li>
        ))}
        <li>
          <Chance stacked chance={0.35} low={0.01} high={0.9} />
        </li>
      </Kind>
      <Kind name="Change">
        {CHANGES.map(share => (
          <li key={share}>
            <ChangeBar
              now={PAY * share}
              start={PAY}
              most={MOST}
              title={sayLeft(PAY * share, PAY, formatMoney)}
            />{' '}
            {changed(share)}
          </li>
        ))}
      </Kind>
    </>
  );
}

export function NumbersPage() {
  return (
    <main className={styles.page} tabIndex={-1}>
      {(['light', 'plate', 'deep'] as const).map(ground => (
        <section key={ground} data-ground={ground === 'deep' ? 'deep' : 'light'} data-on={ground}>
          <h2>
            {{ light: 'On the ground', plate: 'On a plate', deep: 'On the deep band' }[ground]}
          </h2>
          {(['small', 'text', 'headline'] as const).map(size => (
            <div key={size} className={styles[size]}>
              <Values />
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
