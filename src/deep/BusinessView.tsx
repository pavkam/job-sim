import { Fragment, use, useMemo, useState, type CSSProperties } from 'react';
import { formatMoney } from '../app/format';
import { withArticle } from '../app/names';
import { biggestCut, BUYER_NAMES, type Run } from '../contract';
import { ChangeBar, sayPercent } from '../design/values';
import { useAsked } from '../stage/asked';
import { Explain } from '../stage/Explain';
import { PlaceContext } from '../stage/place';
import { usePhone, useTablet } from '../world/usePhone';
import { oversoldWords } from '../world/whyGone';
import styles from './deep.module.css';
import { FarmComparison } from './FarmComparison';
import {
  businessPlaces,
  hardestFirst,
  mostOfStart,
  rowsOf,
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

/** Below restaurants and shops: what their cheap and their dear places sell. The model has no jobs for each, so only among the sales. */
const TIERS = [
  { of: 'cheapPlaces', name: 'Cheap ones sell', tier: 'cheap' },
  { of: 'dearPlaces', name: 'Expensive ones sell', tier: 'dear' },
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
  const inOne = phone || tablet;
  const most = useMemo(() => mostOfStart(run, shown), [run, shown]);
  const { name: what, figure } = SHOWN.find(({ of }) => of === shown)!;
  const sectors = sectorsAt(run, entry);
  const rowsBy = new Map(sectors.map(sector => [sector.id, rowsOf(sector, shown)]));
  const { rows, at } = businessPlaces(
    order.map(id => ({ id, rows: rowsBy.get(id) ?? 1 })),
    inOne,
  );
  const { inWorld, scenario } = useAsked(run);
  const place = use(PlaceContext);
  // Only inside a world run do other countries buy less.
  const oversold = inWorld === undefined ? undefined : oversoldWords(run, withArticle(place));
  const buyer = shown === 'sales' ? biggestCut(run, entry) : undefined;
  const customers = buyer && (
    <p className={styles.buyer}>
      <strong>{BUYER_NAMES[buyer]}</strong> cut spending most among working groups.{' '}
      <Explain
        run={run}
        entry={entry}
        figure={{ of: 'metric', id: 'consumption' }}
        name="Household spending"
      />
    </p>
  );
  const theft = run.metrics.crimeCost;
  const theftNow = theft.values[entry] ?? 0;
  const crime = (
    <p className={styles.theft}>
      Crime costs companies <strong>{formatMoney(theftNow)}</strong> a year
      {theftNow > theft.baseline * 1.0005 &&
        `, ${formatMoney(theftNow - theft.baseline)} more`}.{' '}
      <Explain
        run={run}
        entry={entry}
        figure={{ of: 'metric', id: 'crimeCost' }}
        name="Cost of crime to business"
      />
    </p>
  );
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
        {!inOne && customers}
        {!inOne && crime}
      </div>
      {inOne && customers}
      <div className={styles.business} style={{ '--rows': rows } as CSSProperties}>
        <ol aria-label={`Kinds of business, most ${shown} lost first`}>
          {sectors.map(sector => {
            const { id, tiers } = sector;
            const now = sector[shown];
            const { column, row } = at.get(id) ?? { column: 0, row: 0 };
            const name = sectorName(id);
            return (
              <li
                key={id}
                className={styles.sector}
                style={{
                  transform: `translate(calc(${column} * (100% + var(--column-gap))), calc(${row} * var(--row)))`,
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
                {shown === 'sales' &&
                  tiers &&
                  TIERS.map(({ of, name: which, tier }) => (
                    <Fragment key={of}>
                      <span className={styles.tier}>
                        {which}{' '}
                        <Explain
                          run={run}
                          entry={entry}
                          figure={{ of, id }}
                          name={`${which}: ${name}`}
                        />
                      </span>
                      <ChangeBar
                        now={tiers[tier]}
                        start={1}
                        most={most}
                        title={`${sayPercent(tiers[tier])} of their sales at the start`}
                      />
                      <span className={styles.change}>{signed(tiers[tier] - 1)}</span>
                    </Fragment>
                  ))}
              </li>
            );
          })}
        </ol>
      </div>
      {oversold && <p className={styles.theft}>{oversold}</p>}
      {inOne && crime}
      <FarmComparison iso3={inWorld ?? scenario.where} />
    </>
  );
}
