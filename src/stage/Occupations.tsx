import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { formatMoney, formatPeople } from '../app/format';
import { factKey, WORLD } from '../contract';
import type { GroupId, Run, Taxonomy } from '../contract';
import { ChangeBar, mostOf, sayLeft } from '../design/values';
import { InfoButton } from '../provenance/InfoButton';
import type { StageClock } from './clock';
import { Explain } from './Explain';
import { gridOf } from './grid';
import type { Box, Opened } from './layout';
import type { Team } from './open';
import { usePlaceIn } from './place';
import compared from './compared.module.css';
import styles from './stage.module.css';
import { changeInPeople, usePays } from './teamWords';
import { useEntry } from './useClock';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  readonly group: GroupId;
  readonly taxonomy: Taxonomy;
  readonly teams: readonly Team[];
  readonly opened: Opened;
}

const place = ({ x, y, width, height }: Box) => ({ left: x, top: y, width, height });

/** By which rule the lost jobs of a group are shared among its occupations. */
export function SharedBy({ run, teams }: Pick<Props, 'run' | 'teams'>) {
  const { where, lossesWithin } = run.scenario;
  const all = teams.flatMap(({ ids }) => ids);
  return (
    <>
      {lossesWithin === 'exposure'
        ? 'Lost jobs shared by what AI can do of the work'
        : 'Lost jobs shared evenly'}
      <InfoButton
        beside
        name="How the lost jobs are shared"
        what={
          lossesWithin === 'exposure'
            ? 'The curve says how many jobs the whole group loses. Within the group, an occupation loses more if generative AI can do more of its tasks. The scores come from the ILO. That losses follow them is our own rule, not a finding: a job that AI can do in part may also just change.'
            : 'The curve says how many jobs the whole group loses. Within the group, we let every occupation lose the same part, because the curve says nothing more. Below are the shares at the start.'
        }
        question={{
          kind: 'facts',
          iso3: lossesWithin === 'exposure' ? WORLD : where,
          keys: all.map(id =>
            factKey(
              lossesWithin === 'exposure' ? 'automation_exposure' : 'employment_by_occupation',
              id,
            ),
          ),
        }}
      />
    </>
  );
}

/** Leads to the curve of a group. At the right end of the line that says how its losses are shared. */
export function ChangeCurve({ run, group }: { readonly run: Run; readonly group: GroupId }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className={styles.changeCurve}
      onClick={() => void navigate(`/country/${run.scenario.where}/shape`, { state: { group } })}
    >
      Change its curve
    </button>
  );
}

/** The words of an opened group: its occupations with their people, and by which rule they lose their jobs. */
export function Occupations({ run, clock, group, taxonomy, teams, opened }: Props) {
  const entry = useEntry(clock);
  const inPlace = usePlaceIn();
  const { where } = run.scenario;
  const pays = usePays(run, taxonomy, teams);
  const most = useMemo(() => mostOf(pays.filter(pay => pay !== undefined)), [pays]);
  const nameOf = (id: string) => taxonomy.occupations.find(one => one.id === id)?.name ?? id;
  return (
    <div className={styles.occupations}>
      <ul>
        {teams.map(({ ids, name, people }, k) => {
          const box = opened.words[k]!;
          const pay = pays[k]?.[entry];
          const title = name ?? 'Everyone else';
          // The (i) stays with the last word, never alone on the next line.
          const lastWord = title.lastIndexOf(' ') + 1;
          return (
            <li
              key={ids[0]}
              style={{ ...place(box), ...gridOf(opened), paddingTop: opened.firstLine }}
            >
              <h4>
                {title.slice(0, lastWord)}
                <span className={styles.together}>
                  {title.slice(lastWord)}
                  {name === undefined ? (
                    <InfoButton
                      beside
                      name={inPlace(title)}
                      what={`The smaller occupations of this group together: ${ids.map(nameOf).join('. ')}.`}
                      question={{
                        kind: 'facts',
                        iso3: where,
                        keys: ids.map(id => factKey('employment_by_occupation', id)),
                      }}
                    />
                  ) : (
                    <Explain
                      run={run}
                      entry={entry}
                      figure={{ of: 'occupation', id: ids[0]! }}
                      name={title}
                    />
                  )}
                </span>
              </h4>
              <p className={styles.openNumber}>
                {formatPeople(people[entry]!, 'short', { steady: true })}
              </p>
              <p className={styles.openMore}>
                <span className={styles.fewer}>
                  {changeInPeople(people[entry]!, people[0]!)}
                  {pay !== undefined && <span className={compared.unseen}>,</span>}
                </span>
                {pay !== undefined && (
                  <>
                    {' '}
                    <ChangeBar
                      now={pay}
                      start={pays[k]![0]!}
                      most={most}
                      title={`Pay a year: ${sayLeft(pay, pays[k]![0]!, formatMoney)}`}
                    />{' '}
                    {formatMoney(pay, 'word', { steady: true })} a year
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ul>
      <p
        className={styles.openRule}
        style={{ ...place(opened.rule), paddingLeft: opened.columns.arrow, paddingTop: 4 }}
      >
        <SharedBy run={run} teams={teams} />
        <ChangeCurve run={run} group={group} />
      </p>
    </div>
  );
}
