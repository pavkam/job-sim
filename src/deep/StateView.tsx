import { useMemo } from 'react';
import { formatMoney, formatPercent } from '../app/format';
import type { Run } from '../contract';
import type { StageClock } from '../stage/clock';
import { dateWords } from '../stage/words';
import styles from './deep.module.css';
import { Explain } from '../stage/Explain';
import { COIN_KEYS, budgetAt, coinFor } from './logic';
import type { CoinRow } from './logic';
import { SmallChart } from './SmallChart';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly entry: number;
}

function Coins({
  row,
  run,
  entry,
}: {
  readonly row: CoinRow;
  readonly run: Run;
  readonly entry: number;
}) {
  return (
    <li className={styles.coinRow}>
      <h4>
        {row.name}{' '}
        <Explain
          run={run}
          entry={entry}
          figure={{ of: 'metric', id: row.metric }}
          name={row.name}
        />
      </h4>
      <p aria-label={`${row.coins} coins${row.lost ? `, ${row.lost} no longer come in` : ''}`}>
        {COIN_KEYS.slice(0, row.coins + row.lost).map((key, k) => (
          <span
            key={key}
            className={
              k >= row.coins
                ? styles.coinLost
                : row.kind === 'borrowed'
                  ? styles.coinRing
                  : styles.coin
            }
          />
        ))}
      </p>
    </li>
  );
}

/** A smaller part of GDP than this is shown as nothing. */
const HARDLY = 0.0005;

/**
 * When the state has paid a quarter of what it pays in this run. The first months cost next to nothing, so the month in which it
 * begins would say little. No run knows when a state really would, and the (i) says so.
 */
function rescueWords(run: Run): string {
  const { values } = run.metrics.bankRescue;
  const all = values[run.months] ?? 0;
  if (all < HARDLY) {
    return 'no bank needs the state';
  }
  const { month, year } = dateWords(run, values.findIndex(paid => paid >= all / 4) - 1);
  return `a quarter paid by ${month.slice(0, 3)} ${year}`;
}

/** Two sides of coins, "Comes in" and "Goes out", always the same number. Debt and borrowing below. */
export function StateView({ run, clock, entry }: Props) {
  const coin = useMemo(() => coinFor(run), [run]);
  const budget = budgetAt(run, entry, coin);
  const debt = run.metrics.publicDebt;
  const balance = run.metrics.budgetBalance;
  const rescue = run.metrics.bankRescue;
  return (
    <>
      <p className={styles.legend}>
        <span>
          <span className={styles.coin} aria-hidden="true" /> {formatMoney(coin)} a year
        </span>{' '}
        <span>
          <span className={styles.coinRing} aria-hidden="true" /> borrowed
        </span>{' '}
        <span>
          <span className={styles.coinLost} aria-hidden="true" /> tax that no longer comes in
        </span>
      </p>
      <div className={styles.columns}>
        <section aria-label="Comes in">
          <h3 className={styles.side}>Comes in</h3>
          <ul className={styles.coinRows}>
            {budget.comesIn.map(row => (
              <Coins key={row.id} row={row} run={run} entry={entry} />
            ))}
          </ul>
        </section>
        <section aria-label="Goes out">
          <h3 className={styles.side}>Goes out</h3>
          <ul className={styles.coinRows}>
            {budget.goesOut.map(row => (
              <Coins key={row.id} row={row} run={run} entry={entry} />
            ))}
          </ul>
        </section>
      </div>
      <div className={styles.charts}>
        <SmallChart
          run={run}
          clock={clock}
          entry={entry}
          name="State budget"
          figure={{ of: 'metric', id: 'budgetBalance' }}
          values={balance.values}
          baseline={balance.baseline}
          words={value =>
            value < 0 ? `borrows ${formatMoney(-value)}` : `${formatMoney(value)} over`
          }
          change={value => {
            const more = balance.baseline - value;
            return Math.abs(more) < Math.abs(balance.baseline) * 0.0005 + 1
              ? 'no change yet'
              : `${formatMoney(Math.abs(more))} ${more > 0 ? 'worse' : 'better'} a year`;
          }}
        />
        <SmallChart
          run={run}
          clock={clock}
          entry={entry}
          name="State debt"
          figure={{ of: 'metric', id: 'publicDebt' }}
          values={debt.values}
          baseline={debt.baseline}
          words={value => `${formatPercent(value)} of GDP`}
        />
        <SmallChart
          run={run}
          clock={clock}
          entry={entry}
          name="Bank rescues"
          figure={{ of: 'metric', id: 'bankRescue' }}
          values={rescue.values}
          baseline={rescue.baseline}
          words={value => (value >= HARDLY ? `${formatPercent(value)} of GDP` : 'none')}
          change={() => rescueWords(run)}
        />
      </div>
    </>
  );
}
