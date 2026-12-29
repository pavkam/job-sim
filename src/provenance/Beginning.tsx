import { useMemo } from 'react';
import { factOf, GROUP_IDS, GROUP_NAMES, type GroupId, type Scenario } from '../contract';
import { withArticle } from '../app/names';
import { useCountry } from '../app/simulator';
import { drawingOf, type About, type Drawing, type Drawn } from './chain';
import styles from './Why.module.css';

interface Props {
  readonly scenario: Scenario;
  /** The kind of work that the number is about, whose own curves are told. */
  readonly about: About;
  /** The jobs disappear in one country and the number is that of another place. */
  readonly elsewhere: boolean;
  /** The curves it begins with, the main one first. */
  readonly which: readonly ('lost' | 'created')[];
  readonly onCurves: (group: GroupId | undefined) => void;
}

/** The first cause of all: the curves of the scenario, and whether they came ready-made or were drawn. */
export function Beginning({
  scenario,
  about: { lost: ofLost, created: ofCreated },
  elsewhere,
  which: [which = 'lost', second],
  onCurves,
}: Props) {
  const { value: country } = useCountry(scenario.where);
  const [drawing, other] = useMemo(() => {
    const shares = Object.fromEntries(
      GROUP_IDS.map(id => [
        id,
        (country && factOf(country, 'employment_by_group', id)?.value) ?? 1,
      ]),
    ) as Record<GroupId, number>;
    return [which, second].map(
      line => line && drawingOf(scenario, line, shares, line === 'lost' ? ofLost : ofCreated),
    );
  }, [scenario, which, second, country, ofLost, ofCreated]);
  const lost = which === 'lost';
  const words = ({ share, by }: Drawn) =>
    `${Math.round(share * 100)} ${lost ? 'of 100 jobs lost' : 'new jobs for every 100'} by ${by}`;
  const { largest, only, everyone, story, changed } = drawing ?? {};
  /** The curve to go to. Where all are the same there is none to pick. */
  const one = changed ?? (everyone ? undefined : largest);
  return (
    <>
      <h3>
        It starts with the {lost ? 'job losses' : 'new jobs'}
        {elsewhere && country && ` in ${withArticle(country.name)}`}
      </h3>
      {largest && (
        <p>
          {everyone
            ? 'In every kind of work'
            : `${only ? '' : 'Most of them: '}${GROUP_NAMES[largest.group]}`}
          , {words(largest)}
          {story && `, as the ready-made scenario “${story}” has it`}
        </p>
      )}
      {changed && (story !== undefined || changed.group !== largest?.group) && (
        <p>
          Changed by hand: {GROUP_NAMES[changed.group]}, {words(changed)}
        </p>
      )}
      {second && other && <p>{besides(second, other)}</p>}
      <button type="button" className={styles.curve} onClick={() => onCurves(one?.group)}>
        Change {one ? 'this curve' : 'the curves'}
      </button>
    </>
  );
}

/** The other curves in one line, so that nobody takes the new jobs for the start of a crisis, or forgets them. */
function besides(line: 'lost' | 'created', { largest, only, everyone }: Drawing): string {
  const amount = Math.round(largest.share * 100);
  const group = GROUP_NAMES[largest.group].toLowerCase();
  const where = everyone ? '' : only ? ` in ${group}` : `, most of them in ${group}`;
  return line === 'created'
    ? `Some of those who lost their job take a new one. There are ${amount} for every 100 jobs by ${largest.by}${where}.`
    : `At the same time ${amount} of 100 jobs are lost by ${largest.by}${where}.`;
}
