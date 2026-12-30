import { useCallback, useEffect, useMemo, useRef } from 'react';
import { taxonomyOf, useLoaded, useSimulator } from '../app/simulator';
import { formatMoney, formatPeople } from '../app/format';
import { factKey, GROUP_NAMES, nodeIndex } from '../contract';
import type { GroupId, Run, Taxonomy } from '../contract';
import { usePanel } from '../policies/panel';
import { useSheet } from '../provenance/openSheet';
import { useAsked } from './asked';
import type { StageClock } from './clock';
import { Explain } from './Explain';
import { FigureIcon } from './FigureIcon';
import { Restaurants, SharedBy } from './Occupations';
import { restaurantsIn, teamsOf } from './open';
import type { Team } from './open';
import styles from './phone.module.css';
import { usePlaceIn } from './place';
import { changeInPeople, usePays } from './teamWords';
import { useEntry } from './useClock';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly group: GroupId;
}

interface RowsProps {
  readonly run: Run;
  readonly entry: number;
  readonly taxonomy: Taxonomy;
  readonly teams: readonly Team[];
}

/** One occupation a row. A touch tells where its numbers come from, as everywhere on a phone. */
function Rows({ run, entry, taxonomy, teams }: RowsProps) {
  const open = useSheet();
  const inPlace = usePlaceIn();
  const asked = useAsked(run);
  const pays = usePays(run, taxonomy, teams);
  const nameOf = (id: string) => taxonomy.occupations.find(one => one.id === id)?.name ?? id;
  const explain = ({ ids, name }: Team) =>
    open(
      name === undefined
        ? {
            question: {
              kind: 'facts',
              iso3: run.scenario.where,
              keys: ids.map(id => factKey('employment_by_occupation', id)),
            },
            name: inPlace('Everyone else'),
            what: `The smaller occupations of this group together: ${ids.map(nameOf).join('. ')}.`,
            tab: 'origin',
          }
        : {
            question: {
              kind: 'simulated',
              ...asked,
              month: entry,
              figure: { of: 'occupation', id: ids[0]! },
            },
            name: inPlace(name),
            tab: 'origin',
          },
    );
  return (
    <ul>
      {teams.map((team, k) => {
        const [now, start] = [team.people[entry]!, team.people[0]!];
        const pay = pays[k]?.[entry];
        return (
          <li key={team.ids[0]}>
            <button type="button" aria-haspopup="dialog" onClick={() => explain(team)}>
              <span>
                {team.name ?? 'Everyone else'}
                <small>
                  {formatPeople(now, 'short', { steady: true })}
                  {pay !== undefined && `, ${formatMoney(pay, 'word', { steady: true })} a year`}
                </small>
              </span>
              <b>{changeInPeople(now, start)}</b>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** On a phone: the occupations of a group in a sheet from below, while the run goes on above it (DESIGN.md, "Open a group"). */
export function GroupSheet({ run, clock, group }: Props) {
  const entry = useEntry(clock);
  const close = usePanel(state => state.closeGroup);
  const sheetRef = useRef<HTMLElement>(null);
  const simulator = useSimulator();
  const { value: taxonomy } = useLoaded(useMemo(() => taxonomyOf(simulator), [simulator]));
  const teams = useMemo(
    () => (taxonomy ? teamsOf(run, taxonomy.occupations, group) : []),
    [run, taxonomy, group],
  );
  const people = run.people[nodeIndex(group)]!;

  const backToRow = useCallback(() => {
    close();
    document.querySelector<HTMLButtonElement>(`[data-row='${group}']`)?.focus();
  }, [close, group]);
  // Whoever comes by keyboard goes on in the sheet. Another row exchanges its content and keeps the focus.
  useEffect(() => sheetRef.current?.focus(), []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        backToRow();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [backToRow]);

  return (
    <section
      ref={sheetRef}
      className={styles.sheet}
      tabIndex={-1}
      aria-label={`${GROUP_NAMES[group]}: occupations`}
    >
      <header>
        <FigureIcon group={group} size={32} />
        <div>
          <h2>
            {GROUP_NAMES[group]}
            <Explain
              run={run}
              entry={entry}
              figure={{ of: 'people', id: group }}
              name={`People working: ${GROUP_NAMES[group]}`}
            />
          </h2>
          <p>
            {formatPeople(people[entry]!, 'short', { steady: true })},{' '}
            {changeInPeople(people[entry]!, people[0]!)}
          </p>
        </div>
        <button type="button" aria-label="Close" onClick={backToRow}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
      </header>
      {taxonomy && teams.length > 0 && (
        <>
          <Rows run={run} entry={entry} taxonomy={taxonomy} teams={teams} />
          {restaurantsIn(run, group) && (
            <p className={styles.sharedBy}>
              <Restaurants run={run} group={group} entry={entry} />
            </p>
          )}
          <p className={styles.sharedBy}>
            <SharedBy run={run} teams={teams} />
          </p>
        </>
      )}
    </section>
  );
}
