import { useMemo } from 'react';
import { formatMoney, formatPeople } from '../app/format';
import { GROUP_IDS, nodeIndex, WORLD } from '../contract';
import type { Run, WorldRun } from '../contract';
import type { GroupId } from '../contract';
import { groupColor } from '../design/tokens';
import { NOT_LIKELY, reasonsAt } from '../stage/beyond';
import type { StageClock } from '../stage/clock';
import { Explain } from '../stage/Explain';
import { Scale, sayChance, sayLevel, sayRange, ChanceBar } from '../design/values';
import { dateWords } from '../stage/words';
import styles from './deep.module.css';
import { countsSpending } from '../app/facts';
import { gapNameIn } from '../app/worldGap';
import { useCountry } from '../app/simulator';
import { COIN_KEYS, fifthCoins, inequalityWords } from './logic';
import { SmallChart } from './SmallChart';
import { useWorldRun } from '../world/context';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly entry: number;
}

const FIFTHS = [
  { id: 'lowest', name: 'Lowest 20%' },
  { id: 'second', name: 'Second 20%' },
  { id: 'middle', name: 'Middle 20%' },
  { id: 'fourth', name: 'Fourth 20%' },
  { id: 'highest', name: 'Highest 20%' },
] as const;

/** The shortest names of the groups (DESIGN.md, Phone and Watch), so that a name and its (i) fit on one line. */
const PAY_NAMES: Readonly<Record<GroupId, string>> = {
  farming: 'Farming',
  factory: 'Factory',
  trades: 'Building',
  services: 'Shops, food',
  care: 'Care, health',
  office: 'Office',
  knowledge: 'Professionals',
  executive: 'Managers',
};

/** In a run of the whole world unrest belongs to single countries, as on the map. */
function unrestInWorld({ unrest }: WorldRun, entry: number): string {
  const now = unrest.filter(times => times.some(({ from, to }) => entry >= from && entry <= to));
  return now.length === 0
    ? 'In this run, no country has serious unrest now.'
    : `In this run, ${now.length === 1 ? '1 country has' : `${now.length} countries have`} serious unrest now.`;
}

function UnrestWords({ run, entry }: { readonly run: Run; readonly entry: number }) {
  const world = useWorldRun();
  const now = run.unrest.find(({ from, to }) => entry >= from && entry <= to);
  const next = run.unrest.find(({ from }) => from > entry);
  const when = (at: number) => {
    const { month, year } = dateWords(run, at - 1);
    return `${month} ${year}`;
  };
  let words: string;
  if (run.scenario.where === WORLD && world) {
    words = unrestInWorld(world, entry);
  } else if (now) {
    words = `Unrest, since ${when(now.from)}.`;
  } else if (next) {
    words = `In this run, unrest breaks out in ${when(next.from)}.`;
  } else if (run.unrest.length > 0) {
    words = 'In this run, unrest broke out and has ended.';
  } else {
    words = 'In this run, there is no serious unrest.';
  }
  return (
    <p className={now ? styles.unrestNow : styles.unrest}>
      {words}{' '}
      <span className={styles.soft}>
        This is one example of when it could happen, drawn from the chance. The money figures count
        the expected damage instead.
      </span>
    </p>
  );
}

/** Pay by group, who earns what, and how people fare. */
export function SocietyView({ run, clock, entry }: Props) {
  const highest = useMemo(
    () => Math.max(1, ...GROUP_IDS.flatMap(id => Array.from(run.groups[id].pay))),
    [run],
  );
  const coins = fifthCoins(run, entry);
  const { value: country } = useCountry(run.scenario.where);
  const bySpending = countsSpending(country);
  const gini = run.metrics.gini.values[entry] ?? 0;
  const resentment = run.metrics.resentment;
  const chance = run.metrics.unrestChance;
  const worry = run.metrics.worry;
  const crime = run.people[nodeIndex('crime')]!;
  const ill = run.people[nodeIndex('ill')]!;
  const died = run.people[nodeIndex('diedEarly')]!;
  // Babies are not among the adults who died early, and are counted a year, not in all: a row of their own, only where they are.
  const infants = run.metrics.infantDeaths;
  const anyInfants = infants.values.some(value => value > 0);
  // As beside the places of Watch.
  const more = (value: number) => `${formatPeople(value)} more`;
  return (
    <>
      <div className={`${styles.columns} ${styles.society}`}>
        <section aria-label="Pay by group">
          <h3 className={styles.count}>Average pay in a year</h3>
          <ul className={styles.pay}>
            {GROUP_IDS.map(id => {
              const pay = run.groups[id].pay;
              const value = pay[entry] ?? 0;
              const change = pay[0]! > 0 ? value / pay[0]! - 1 : 0;
              const name = PAY_NAMES[id];
              return (
                <li key={id}>
                  <span className={styles.payName}>
                    {name}{' '}
                    <Explain
                      run={run}
                      entry={entry}
                      figure={{ of: 'pay', id }}
                      name={`Pay, ${name}`}
                    />
                  </span>
                  <span className={styles.payBar} aria-hidden="true">
                    <span
                      style={{ width: `${(value / highest) * 100}%`, background: groupColor[id] }}
                    />
                  </span>
                  <span className={styles.payValue}>{formatMoney(value)}</span>
                  <span className={styles.payChange}>
                    {Math.abs(change) < 0.0005
                      ? 'as before'
                      : `${change < 0 ? '−' : '+'}${(Math.abs(change) * 100).toFixed(1)}%`}
                  </span>
                </li>
              );
            })}
          </ul>
          <UnrestWords run={run} entry={entry} />
          <p className={`${styles.soft} ${styles.ties}`}>
            Family and social ties: the research found too little solid evidence to show them here.
          </p>
        </section>
        <section aria-label="Who earns what">
          <h3 className={styles.count}>
            Shares of all {bySpending ? 'spending' : 'income'}{' '}
            <Explain
              run={run}
              entry={entry}
              figure={{ of: 'gap', id: 'fifths' }}
              name={gapNameIn(run.scenario.where, country)}
            />
          </h3>
          <ol className={styles.fifths}>
            {FIFTHS.map(({ id, name }, k) => (
              <li key={id}>
                <span>{name}</span>
                <span className={styles.fifthCoins} aria-label={`${coins[k]}%`}>
                  {COIN_KEYS.slice(0, coins[k] ?? 0).map(key => (
                    <span key={key} className={styles.coin} />
                  ))}
                </span>
                <strong>{coins[k]}%</strong>
              </li>
            ))}
          </ol>
          <p className={styles.inequality}>
            {inequalityWords(run, entry, bySpending ? 'spend' : 'earn')}{' '}
            <span className={styles.soft}>
              (Gini {(gini * 100).toFixed(1)})
              {bySpending && ' The survey here counts spending, which is more equal than income.'}
            </span>
          </p>
          <div className={styles.chartGrid}>
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Worry about losing the job"
              figure={{ of: 'metric', id: 'worry' }}
              values={worry.values}
              baseline={worry.baseline}
              picture={value => <Scale level={value} />}
              words={sayLevel}
            />
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Resentment"
              figure={{ of: 'metric', id: 'resentment' }}
              values={resentment.values}
              baseline={resentment.baseline}
              picture={value => <Scale level={value} />}
              words={sayLevel}
            />
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Chance of unrest"
              figure={{ of: 'metric', id: 'unrestChance' }}
              values={chance.values}
              baseline={chance.baseline}
              picture={value => (
                <ChanceBar
                  chance={value}
                  low={run.unrestRange.low[entry] ?? 0}
                  high={run.unrestRange.high[entry] ?? 0}
                />
              )}
              words={sayChance}
              change={() =>
                reasonsAt(run, entry).length > 0
                  ? NOT_LIKELY
                  : sayRange(run.unrestRange.low[entry] ?? 0, run.unrestRange.high[entry] ?? 0)
              }
            />
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Living from crime"
              figure={{ of: 'people', id: 'crime' }}
              values={crime}
              baseline={0}
              words={more}
              change={null}
            />
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Too ill to work"
              figure={{ of: 'people', id: 'ill' }}
              values={ill}
              baseline={0}
              words={more}
              change={null}
            />
            <SmallChart
              compact
              run={run}
              clock={clock}
              entry={entry}
              name="Died early"
              figure={{ of: 'people', id: 'diedEarly' }}
              values={died}
              baseline={0}
              words={more}
              change={null}
            />
            {anyInfants && (
              <SmallChart
                compact
                run={run}
                clock={clock}
                entry={entry}
                name="Babies who die, a year"
                figure={{ of: 'metric', id: 'infantDeaths' }}
                values={infants.values}
                baseline={0}
                words={value => `${formatPeople(value)} more a year`}
                change={null}
              />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
