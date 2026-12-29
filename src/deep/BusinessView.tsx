import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { formatMoney } from '../app/format';
import type { Run } from '../contract';
import type { StageClock } from '../stage/clock';
import { usePlaying } from '../stage/useClock';
import styles from './deep.module.css';
import { usePhone, useTablet } from '../world/usePhone';
import { Explain } from '../stage/Explain';
import {
  businessRows,
  businessScale,
  hardestFirst,
  lastJanuary,
  SALES_EVEN_BELOW,
  salesSpread,
  sectorName,
  sectorsAt,
} from './logic';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly entry: number;
}

/** While paused, the order waits until the hand rests, so scrubbing doesn't shuffle the rows. */
const REST_MS = 400;

/** The order of the rows, renewed each January. At Fast and while scrubbing it waits until you pause. */
function useOrder(run: Run, clock: StageClock, entry: number): readonly string[] {
  const { playing, speed } = usePlaying(clock);
  const january = lastJanuary(entry);
  const wanted = useMemo(() => hardestFirst(run, january), [run, january]);
  const [order, setOrder] = useState(wanted);
  const waits = playing && speed === 'fast';
  useEffect(() => {
    if (waits || order.join() === wanted.join()) {
      return;
    }
    const timer = window.setTimeout(() => setOrder(wanted), playing ? 0 : REST_MS);
    return () => window.clearTimeout(timer);
  }, [wanted, order, waits, playing]);
  return order;
}

/** Every kind of business with its sales and jobs, hardest hit first. */
export function BusinessView({ run, clock, entry }: Props) {
  const order = useOrder(run, clock, entry);
  // On a phone and a tablet one kind under the other in a single column, with full names (DESIGN.md, phone, tablet).
  const phone = usePhone();
  const tablet = useTablet();
  const scale = useMemo(() => businessScale(run), [run]);
  const now = sectorsAt(run, entry);
  /** Where the zero line stands in the bar area, from the left: falls grow to the left of it, rises to the right. */
  const zero = scale.fall / (scale.fall + scale.rise);
  const span = scale.fall + scale.rise;
  const bar = (value: number) => {
    const change = value - 1;
    // "As before" has no bar at all.
    if (Math.abs(change) < 0.0005) {
      return { left: `${(zero * 100).toFixed(3)}%`, width: '0%' };
    }
    const width = Math.min(change < 0 ? zero : 1 - zero, Math.abs(change) / span) * 100;
    return change < 0
      ? { left: `${(zero * 100 - width).toFixed(3)}%`, width: `${width.toFixed(3)}%` }
      : { left: `${(zero * 100).toFixed(3)}%`, width: `${width.toFixed(3)}%` };
  };
  const rank = new Map(order.map((id, k) => [id, k]));
  const rows = businessRows(phone || tablet, order.length);
  const theft = run.metrics.crimeCost;
  const theftNow = theft.values[entry] ?? 0;
  const spread = salesSpread(run, entry);
  const even = spread.high - spread.low < SALES_EVEN_BELOW;
  // Always one decimal, "-3.0%", so that the column of numbers lines up (UX review, task 44).
  const oneDecimal = (share: number) => `${(Math.abs(share) * 100).toFixed(1)}%`;
  const signed = (change: number) =>
    Math.abs(change) < 0.0005 ? 'as before' : `${change < 0 ? '−' : '+'}${oneDecimal(change)}`;
  const salesWords =
    spread.low > -0.0005
      ? 'Sales have hardly moved.'
      : spread.high >= 0
        ? `Sales fall about equally everywhere, by up to ${oneDecimal(spread.low)}.`
        : `Sales fall about equally everywhere, by ${oneDecimal(spread.high)} to ${oneDecimal(spread.low)}.`;
  return (
    <>
      <p className={styles.legend}>
        {!even && (
          <>
            <span className={styles.keySales} /> Sales{' '}
          </>
        )}
        <span className={styles.keyJobs} /> Jobs, with the number: change since the start. Full
        width: {Math.round(scale.full * 100)}%.
        {even && <span className={styles.soft}> {salesWords}</span>}
      </p>
      <div className={styles.business} style={{ height: `calc(${rows} * var(--row))` }}>
        <ol aria-label="Kinds of business, most jobs lost first">
          {now.map(({ id, sales, jobs }) => {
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
                    figure={{ of: 'sectorPeople', id }}
                    name={`Jobs in ${name}`}
                  />
                </span>
                <span
                  className={styles.bars}
                  aria-hidden="true"
                  style={{ '--zero': `${zero * 100}%` } as CSSProperties}
                >
                  {!even && <span className={styles.sales} style={bar(sales)} />}
                  <span className={styles.jobs} data-alone={even} style={bar(jobs)} />
                </span>
                <span className={styles.change}>{signed(jobs - 1)}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className={styles.theft}>
        Theft and other crime cost all companies together <strong>{formatMoney(theftNow)}</strong> a
        year
        {theftNow > theft.baseline * 1.0005 &&
          `, ${formatMoney(theftNow - theft.baseline)} more than without the job losses`}
        .{' '}
        <Explain
          run={run}
          entry={entry}
          figure={{ of: 'metric', id: 'crimeCost' }}
          name="Cost of crime to business"
        />
        <span className={styles.soft}> The model has no number for each kind of business.</span>
      </p>
    </>
  );
}
