import { useMemo } from 'react';
import { formatMoney, formatPercent } from '../app/format';
import { WORLD } from '../contract';
import type { Run } from '../contract';
import type { StageClock } from '../stage/clock';
import { dateWords } from '../stage/words';
import styles from './deep.module.css';
import { Explain } from '../stage/Explain';
import { COIN_KEYS, budgetAt, coinFor } from './logic';
import type { CoinRow } from './logic';
import { movesLater } from '../stage/words';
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
function rescueWords(run: Run, paid: number): string {
  const { values } = run.metrics.bankRescue;
  const all = values[run.months] ?? 0;
  if (all < HARDLY) {
    return 'no bank needs the state';
  }
  // There is no bill yet.
  if (paid < HARDLY) {
    return '';
  }
  const { month, year } = dateWords(run, values.findIndex(one => one >= all / 4) - 1);
  // Without a verb in the present: the month on the screen may lie before that date or after it.
  const whose = run.scenario.where === WORLD ? 'states’' : 'state’s';
  return `${whose} bill, a quarter due by ${month.slice(0, 3)} ${year}`;
}

/** "$2.6 trillion more than before", or what it was where the state had money over and now borrows, or the other way round. */
function balanceChange(value: number, before: number, later: boolean): string {
  const change = Math.abs(value - before);
  if (change < Math.abs(before) * 0.0005 + 1) {
    return later ? 'no change yet' : 'no change';
  }
  if (value < 0 !== before < 0) {
    return before < 0
      ? `borrowed ${formatMoney(-before)} before`
      : `had ${formatMoney(before)} over before`;
  }
  return `${formatMoney(change)} ${Math.abs(value) > Math.abs(before) ? 'more' : 'less'} a year than before`;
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
          change={value =>
            balanceChange(
              value,
              balance.baseline,
              movesLater(balance.values, balance.baseline, entry),
            )
          }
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
          change={value => rescueWords(run, value)}
        />
      </div>
    </>
  );
}
