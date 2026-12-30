import { use, useMemo, useState } from 'react';
import { formatMoney } from '../app/format';
import { withArticle } from '../app/names';
import type { Run } from '../contract';
import { ChangeBar, sayPercent } from '../design/values';
import { useAsked } from '../stage/asked';
import { Explain } from '../stage/Explain';
import { PlaceContext } from '../stage/place';
import { usePhone, useTablet } from '../world/usePhone';
import { oversoldWords } from '../world/whyGone';
import styles from './deep.module.css';
import {
  businessRows,
  hardestFirst,
  mostOfStart,
  sectorName,
  sectorsAt,
  type Shown,
} from './logic';

interface Props {
  readonly run: Run;
  readonly entry: number;
}

/** What the switch says, and the figure behind each number. */
const SHOWN = [
  { of: 'jobs', name: 'Jobs', figure: 'sectorPeople' },
  { of: 'sales', name: 'Sales', figure: 'sectorSales' },
] as const;

/** Always one decimal, "−3.0%", so that the column of numbers lines up. */
const signed = (change: number) =>
  Math.abs(change) < 0.0005
    ? 'as before'
    : `${change < 0 ? '−' : '+'}${(Math.abs(change) * 100).toFixed(1)}%`;

/** Every kind of business with what is left of its jobs or its sales, hardest hit first. */
export function BusinessView({ run, entry }: Props) {
  const [shown, setShown] = useState<Shown>('jobs');
  // By the month whose numbers stand there, or a smaller loss could stand above a larger one.
  const order = useMemo(() => hardestFirst(run, entry, shown), [run, entry, shown]);
  // On a phone and a tablet one kind under the other in a single column, with full names (DESIGN.md, phone, tablet).
  const phone = usePhone();
  const tablet = useTablet();
  const most = useMemo(() => mostOfStart(run, shown), [run, shown]);
  const { name: what, figure } = SHOWN.find(({ of }) => of === shown)!;
  const rank = new Map(order.map((id, k) => [id, k]));
  const rows = businessRows(phone || tablet, order.length);
  const { inWorld } = useAsked(run);
  const place = use(PlaceContext);
  // Only inside a world run do other countries buy less.
  const oversold = inWorld === undefined ? undefined : oversoldWords(run, withArticle(place));
  const theft = run.metrics.crimeCost;
  const theftNow = theft.values[entry] ?? 0;
  return (
    <>
      <div className={styles.shown}>
        <div role="group" aria-label="Show">
          {SHOWN.map(({ of, name }) => (
            <button key={of} type="button" aria-pressed={of === shown} onClick={() => setShown(of)}>
              {name}
            </button>
          ))}
        </div>
        <p>against the start</p>
      </div>
      <div className={styles.business} style={{ height: `calc(${rows} * var(--row))` }}>
        <ol aria-label={`Kinds of business, most ${shown} lost first`}>
          {sectorsAt(run, entry).map(sector => {
            const { id } = sector;
            const now = sector[shown];
            const k = rank.get(id) ?? 0;
            const name = sectorName(id);
            return (
              <li
                key={id}
                className={styles.sector}
                style={{
                  transform: `translate(calc(${Math.floor(k / rows)} * (100% + var(--column-gap))), calc(${k % rows} * var(--row)))`,
                }}
              >
                <span className={styles.sectorName}>
                  {name}{' '}
                  <Explain
                    run={run}
                    entry={entry}
                    figure={{ of: figure, id }}
                    name={`${what} in ${name}`}
                  />
                </span>
                <ChangeBar
                  now={now}
                  start={1}
                  most={most}
                  title={`${sayPercent(now)} of its ${shown} at the start`}
                />
                <span className={styles.change}>{signed(now - 1)}</span>
              </li>
            );
          })}
        </ol>
      </div>
      {oversold && <p className={styles.theft}>{oversold}</p>}
      <p className={styles.theft}>
        Theft and other crime cost companies <strong>{formatMoney(theftNow)}</strong> a year
        {theftNow > theft.baseline * 1.0005 &&
          `, ${formatMoney(theftNow - theft.baseline)} more than without the job losses`}
        .{' '}
        <Explain
          run={run}
          entry={entry}
          figure={{ of: 'metric', id: 'crimeCost' }}
          name="Cost of crime to business"
        />
      </p>
    </>
  );
}
