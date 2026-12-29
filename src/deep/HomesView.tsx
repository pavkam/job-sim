import { useMemo } from 'react';
import { formatMoney, formatPercent } from '../app/format';
import type { MetricId, Run } from '../contract';
import { sayWhole } from '../design/values';
import type { StageClock } from '../stage/clock';
import { Explain } from '../stage/Explain';
import styles from './deep.module.css';
import { ofHundred, shuffled } from './logic';
import { SmallChart } from './SmallChart';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly entry: number;
}

const HOUSE = 'M1 7.5 7 2l6 5.5V14H1z';

/** 100 small houses: those whose loan isn't paid lose their light. 100 windows: the empty ones go dark. */
export function HomesView({ run, clock, entry }: Props) {
  const houseOrder = useMemo(() => shuffled(100, 11), []);
  const windowOrder = useMemo(() => shuffled(100, 23), []);
  const unpaid = ofHundred(run.metrics.mortgageDefaults.values[entry] ?? 0);
  const empty = ofHundred(run.metrics.officeVacancy.values[entry] ?? 0);
  const darkHouse = new Set(houseOrder.slice(0, unpaid));
  const darkWindow = new Set(windowOrder.slice(0, empty));
  const chart = (id: MetricId, name: string, words: (value: number) => string, title = name) => {
    const series = run.metrics[id];
    return (
      <SmallChart
        key={id}
        run={run}
        clock={clock}
        entry={entry}
        name={name}
        title={title}
        figure={{ of: 'metric', id }}
        values={series.values}
        baseline={series.baseline}
        words={words}
      />
    );
  };
  return (
    <>
      <div className={styles.columns}>
        <section aria-label="Homes">
          <h3 className={styles.count}>
            Not repaid: {sayWhole(run.metrics.mortgageDefaults.values[entry] ?? 0)} of home loans{' '}
            <Explain
              run={run}
              entry={entry}
              figure={{ of: 'metric', id: 'mortgageDefaults' }}
              name="Mortgages not repaid"
            />
          </h3>
          <svg
            className={styles.houses}
            preserveAspectRatio="xMinYMin"
            viewBox="4 0 196 160"
            role="img"
            aria-label={`${unpaid}% of the houses are dark`}
          >
            {Array.from({ length: 100 }, (_, k) => (
              <path
                key={k}
                d={HOUSE}
                transform={`translate(${(k % 10) * 20 + 3} ${Math.floor(k / 10) * 16})`}
                className={darkHouse.has(k) ? styles.dark : styles.lit}
              />
            ))}
          </svg>
        </section>
        <section aria-label="Offices">
          <h3 className={styles.count}>
            Empty: {sayWhole(run.metrics.officeVacancy.values[entry] ?? 0)} of offices{' '}
            <Explain
              run={run}
              entry={entry}
              figure={{ of: 'metric', id: 'officeVacancy' }}
              name="Empty offices"
            />
          </h3>
          <svg
            className={styles.tower}
            preserveAspectRatio="xMinYMin"
            viewBox="10 0 100 160"
            role="img"
            aria-label={`${empty}% of the windows are dark`}
          >
            <rect className={styles.towerBody} x={10} y={0} width={100} height={160} rx={2} />
            {Array.from({ length: 100 }, (_, k) => (
              <rect
                key={k}
                x={16 + (k % 10) * 9.2}
                y={6 + Math.floor(k / 10) * 15.2}
                width={6}
                height={10}
                className={darkWindow.has(k) ? styles.windowDark : styles.windowLit}
              />
            ))}
          </svg>
        </section>
      </div>
      <div className={styles.charts}>
        {chart('housePrices', 'House prices', value => `${sayWhole(value)} of the start`)}
        {chart('badLoans', 'Bad loans', value => `${formatPercent(value)} of all loans`)}
        {chart('bankLosses', 'Bank losses', value => formatMoney(value))}
        {chart(
          'insuranceLosses',
          "Insurers' theft losses",
          value => formatMoney(value),
          'Theft losses',
        )}
      </div>
    </>
  );
}
