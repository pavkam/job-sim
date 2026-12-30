import { useId, useMemo, useState } from 'react';
import { useCountry } from '../app/simulator';
import type { Country, KindLine, Run } from '../contract';
import { SignSwitch } from '../design/SignSwitch';
import { useSheet } from '../provenance/openSheet';
import { useAsked } from './asked';
import type { StageClock } from './clock';
import {
  COST_NAMES,
  costAt,
  costFigure,
  costLine,
  costsIn,
  costWords,
  knowsUsual,
  reachCosts,
  sinceWords,
  useAgainst,
  usualAt,
} from './costLines';
import { Explain } from './Explain';
import { LineGraph } from './LineGraph';
import { NumberButton } from './NumberButton';
import { usePlaceIn } from './place';
import { useSpoken } from './spoken';
import styles from './Together.module.css';
import { useEntry } from './useClock';
import { isWhole } from './whole';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly size?: 'wide' | 'phone';
}

/** Five of them have to fit. */
const ROW = 24;
const PRICES = { of: 'money', id: 'priceLevel' } as const;

/** What necessities, homes, goods and services cost, in one graph. */
export function Costs({ run, clock, size = 'wide' }: Props) {
  const { against: chosen, choose } = useAgainst();
  const [front, setFront] = useState<KindLine | null>(null);
  const nameId = useId();
  const { from, where } = run.scenario;
  const { value: country } = useCountry(where);
  const hasUsual = knowsUsual(country);
  const against = hasUsual ? chosen : 'without';
  /** The country whose usual rise counts too, or nothing where prices are held against no shock. */
  const sinceIn = against === 'start' ? country : undefined;
  const lines = useMemo(
    () => [
      ...costsIn(run).map(id => ({
        id,
        values: costLine(run, entry => costAt(run, id, entry, sinceIn)),
      })),
      // Without the shock everything rises alike. Held against that, it is the line at nought.
      ...(sinceIn
        ? [
            {
              id: 'usual',
              values: costLine(run, entry => usualAt(run, sinceIn, entry)),
              isAside: true,
            } as const,
          ]
        : []),
    ],
    [run, sinceIn],
  );
  const reach = useMemo(() => reachCosts(lines.map(({ values }) => values)), [lines]);
  const signs = useMemo(
    () =>
      [
        {
          id: 'without',
          sign: 'no shock',
          inWords: 'Against the same month without the shock',
        },
        {
          id: 'start',
          sign: String(from),
          inWords: `Against ${from}, with the usual rise of prices`,
        },
      ] as const,
    [from],
  );
  return (
    lines.length > 0 && (
      <section
        className={styles.together}
        data-graph="costs"
        data-size={size}
        aria-labelledby={nameId}
      >
        <header>
          <h3 id={nameId}>
            What things cost
            {!hasUsual && <span>, against no shock</span>}
          </h3>
          {hasUsual && (
            <div className={styles.against}>
              <span aria-hidden="true">against</span>
              <SignSwitch
                label="Hold prices against"
                signs={signs}
                chosen={against}
                onChoose={choose}
              />
            </div>
          )}
        </header>
        <LineGraph
          lines={lines}
          reach={reach}
          start={0}
          clock={clock}
          front={front}
          onLeave={() => setFront(null)}
          row={ROW}
          far={10}
          names={tops =>
            lines.map(({ id }, at) => {
              const top = (tops[at] ?? 0) - ROW / 2;
              return id === 'usual' ? (
                sinceIn && (
                  <Usual
                    key={id}
                    run={run}
                    clock={clock}
                    sinceIn={sinceIn}
                    top={top}
                    isBehind={front !== null}
                  />
                )
              ) : (
                <Name
                  key={id}
                  id={id}
                  run={run}
                  clock={clock}
                  sinceIn={sinceIn}
                  top={top}
                  isBehind={front !== null && front !== id}
                  onFront={setFront}
                />
              );
            })
          }
        />
        {/* So the row of prices can lie outside of these lines. */}
        {!lines.some(({ id }) => id === 'homes') && (
          <p className={styles.missing}>All prices also include homes, which come later.</p>
        )}
      </section>
    )
  );
}

interface NameProps {
  readonly id: KindLine;
  readonly run: Run;
  readonly clock: StageClock;
  readonly sinceIn: Country | undefined;
  readonly top: number;
  readonly isBehind: boolean;
  readonly onFront: (id: KindLine | null) => void;
}

/** At the end of its line: the name and how much dearer or cheaper it is. */
function Name({ id, run, clock, sinceIn, top, isBehind, onFront }: NameProps) {
  const entry = useEntry(clock);
  const asked = useAsked(run);
  const open = useSheet();
  const inPlace = usePlaceIn();
  const figure = useMemo(() => costFigure(id), [id]);
  const spoken = useSpoken(figure);
  const { short, name } = COST_NAMES[id];
  const change = costAt(run, id, entry, sinceIn);
  return (
    <li
      style={{ top, height: ROW }}
      data-line={id}
      data-spoken={spoken}
      data-behind={isBehind}
      onPointerEnter={() => onFront(id)}
      onFocus={() => onFront(id)}
      onBlur={() => onFront(null)}
    >
      <i aria-hidden="true" />
      <span className={styles.name}>
        <span title={name}>{short}</span>
        <Explain run={run} entry={entry} figure={figure} name={name} />
      </span>
      <NumberButton
        of={short}
        does="Why it moved"
        className={styles.number}
        onClick={() =>
          open({
            question: { kind: 'simulated', ...asked, month: entry, figure },
            name: inPlace(name),
            tab: 'why',
            beside: true,
          })
        }
      >
        <strong>
          {sinceIn ? sinceWords(change) : costWords(change, entry < run.months || !isWhole(run))}
        </strong>
      </NumberButton>
    </li>
  );
}

/** What everything would cost without the shock. The (i) of prices says both and how they belong together. */
function Usual({
  run,
  clock,
  sinceIn,
  top,
  isBehind,
}: Pick<NameProps, 'run' | 'clock' | 'top' | 'isBehind'> & { readonly sinceIn: Country }) {
  const entry = useEntry(clock);
  const change = usualAt(run, sinceIn, entry);
  return (
    <li style={{ top, height: ROW }} data-line="usual" data-behind={isBehind}>
      <i aria-hidden="true" />
      <span className={styles.name}>
        <span title="Without the shock">No shock</span>
        <Explain run={run} entry={entry} figure={PRICES} name="Prices" />
      </span>
      <span className={styles.says}>{sinceWords(change)}</span>
    </li>
  );
}
