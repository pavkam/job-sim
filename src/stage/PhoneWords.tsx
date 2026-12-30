import { use, useMemo } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { formatCount, formatPeople } from '../app/format';
import { GROUP_IDS, GROUP_NAMES, nodeIndex } from '../contract';
import type { GroupId, PlaceId, Run, SimulatedFigure } from '../contract';
import { ChangeBar, mostOf } from '../design/values';
import { usePanel } from '../policies/panel';
import { useSheet } from '../provenance/openSheet';
import { useAsked } from './asked';
import { Caption } from './Caption';
import type { StageClock } from './clock';
import type { Box } from './layout';
import { useOther } from './other';
import { PairLine } from './Pair';
import { NotAForecast } from './NotAForecast';
import styles from './phone.module.css';
import { usePlaceIn } from './place';
import { changeInPay } from './teamWords';
import type { Cast } from './scene';
import { MomentContext } from './spoken';
import { useEntry } from './useClock';

/** Narrower phones have no room for "With benefits" over a place. */
const ROOM_FOR_WITH = 375;
/** Below this height a row has one line of words. */
const TWO_LINES = 30;
/** From here on the bar of the pay has room under them. */
const WITH_BAR = 33;

const ROWS: Readonly<Record<GroupId, string>> = {
  farming: 'Farming',
  factory: 'Factory',
  trades: 'Building',
  services: 'Shops, food',
  care: 'Care, health',
  office: 'Office',
  knowledge: 'Professionals',
  executive: 'Managers',
};
const PLACES = [
  ['benefits', 'With support', 'Out of work, with support'],
  ['noIncome', 'No income', 'Out of work, no income'],
  ['leftWorkforce', 'Stopped', 'Stopped looking or retired'],
  ['ill', 'Too ill', 'Too ill to work'],
] as const satisfies readonly (readonly [PlaceId, string, string])[];

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly cast: Cast;
}

interface TouchProps {
  readonly run: Run;
  readonly entry: number;
  readonly figure: SimulatedFigure;
  readonly name: string;
  readonly box?: Box;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}

/** There is no room for small (i), so the number itself opens where it comes from. */
export function Touch({ run, entry, figure, name, box, className, children }: TouchProps) {
  const open = useSheet();
  const inPlace = usePlaceIn();
  const asked = useAsked(run);
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      style={box && { left: box.x, top: box.y, width: box.width, height: box.height }}
      onClick={() =>
        open({
          question: { kind: 'simulated', ...asked, month: entry, figure },
          name: inPlace(name),
          tab: 'origin',
        })
      }
    >
      {children}
    </button>
  );
}

function payWords(run: Run, id: GroupId, entry: number): string {
  const { isSame, isLower, percent } = changeInPay(run, id, entry);
  return isSame ? 'same pay' : `pay ${isLower ? '−' : '+'}${percent}`;
}

/** The words on the stage of a phone. A touch on a row opens its occupations, on a place it tells where the number comes from. */
export function PhoneWords({ run, clock, cast: { layout, peoplePerFigure } }: Props) {
  const entry = useEntry(clock);
  const moment = use(MomentContext);
  const opened = usePanel(state => state.group);
  const openGroup = usePanel(state => state.openGroup);
  const closeGroup = usePanel(state => state.closeGroup);
  const other = useOther();
  const most = useMemo(() => mostOf(GROUP_IDS.map(id => run.groups[id].pay)), [run]);
  /** All rows or none, or a row without one would look as if its pay hadn't moved. */
  const hasBars = GROUP_IDS.every((_, g) => layout.names[g]!.height >= WITH_BAR);
  const count = (id: PlaceId) =>
    formatPeople(run.people[nodeIndex(id)]![entry]!, 'short', {
      steady: true,
    });
  return (
    <>
      <div className={styles.scale}>
        <NotAForecast run={run} clock={clock} />
        <span>
          1 figure ={' '}
          {layout.width < 360
            ? formatPeople(peoplePerFigure, 'short')
            : `${formatCount(peoplePerFigure)} people`}
        </span>
      </div>
      {GROUP_IDS.map((id, g) => {
        const name = layout.names[g]!;
        const plate = layout.plates[g]!;
        return (
          <button
            key={id}
            type="button"
            data-row={id}
            data-bars={hasBars}
            aria-expanded={id === opened}
            className={name.height >= TWO_LINES ? styles.row : styles.rowLow}
            style={
              {
                left: name.x,
                top: name.y,
                width: plate.x + plate.width - name.x,
                height: name.height,
                '--words': `${plate.x - name.x}px`,
              } as CSSProperties
            }
            onClick={() => (id === opened ? closeGroup() : openGroup(id))}
          >
            <b title={GROUP_NAMES[id]}>
              {name.height >= TWO_LINES ? ROWS[id] : ROWS[id].split(',')[0]}
            </b>
            <span>
              {formatPeople(run.people[g]![entry]!, 'short', { steady: true })}
              {name.height >= TWO_LINES && `, ${payWords(run, id, entry)}`}
            </span>
            {hasBars && (
              <ChangeBar
                now={run.groups[id].pay[entry]!}
                start={run.groups[id].pay[0]!}
                most={most}
              />
            )}
          </button>
        );
      })}
      {PLACES.map(([id, name, full], k) => (
        <Touch
          key={id}
          run={run}
          entry={entry}
          figure={{ of: 'people', id }}
          name={full}
          className={styles.place}
          box={layout.plates[GROUP_IDS.length + k]}
        >
          <b>{id === 'benefits' && layout.width < ROOM_FOR_WITH ? 'Benefits' : name}</b>
          <span>{count(id)}</span>
        </Touch>
      ))}
      <div className={styles.foot} style={{ top: layout.unitY }}>
        <p className={styles.sober}>
          <Touch
            run={run}
            entry={entry}
            figure={{ of: 'people', id: 'crime' }}
            name="Living from crime"
          >
            Living from crime <b>{count('crime')}</b>
          </Touch>
          <Touch
            run={run}
            entry={entry}
            figure={{ of: 'people', id: 'diedEarly' }}
            name="Died early"
          >
            Died early <b>{count('diedEarly')}</b>
          </Touch>
        </p>
        <div className={styles.said}>
          {other?.iso3 === undefined ? (
            moment && <Caption run={run} clock={clock} />
          ) : (
            <PairLine run={run} other={other} phone />
          )}
        </div>
      </div>
    </>
  );
}
