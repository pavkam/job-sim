/** Every effect that was looked up, folded by what it is about. A search opens what it finds. */
import { useMemo, useState } from 'react';
import { WORLD, type SourceRecord } from '../contract';
import { InfoButton } from '../provenance/InfoButton';
import { SourceLink } from '../provenance/SourceLink';
import { CONFIDENCE_WORDS, shortTitle } from '../provenance/words';
import { behindEffect, type SaidEffect } from './effects';
import { found, inTopics } from './found';
import styles from './How.module.css';
import { countsIn } from './topics';

/** The sheet of an effect brings what it says, so the simulator isn't asked for records. */
const NOTHING_ASKED = { kind: 'facts', iso3: WORLD, keys: [] } as const;

export function EffectInfo({ effect }: { readonly effect: SaidEffect }) {
  return (
    <InfoButton
      question={NOTHING_ASKED}
      name={effect.sentence}
      known={() => behindEffect(effect, countsIn(effect.id))}
    />
  );
}

/** Nine tables of one office read as nine times the same name. The (i) has every one of them. */
const namedOnce = (sources: readonly SourceRecord[]) =>
  sources.filter(
    (source, index) => sources.findIndex(one => shortTitle(one) === shortTitle(source)) === index,
  );

export function EveryEffect({ said }: { readonly said: ReadonlyMap<string, SaidEffect> }) {
  const [typed, setTyped] = useState('');
  const all = useMemo(() => [...said.values()], [said]);
  const used = all.filter(({ id }) => countsIn(id) !== 'none');
  const ours = used.filter(one => one.ours).length;
  const isSearching = typed.trim() !== '';
  const shown = isSearching ? all.filter(effect => found(effect, typed)) : all;
  const parts = [
    { name: 'In the simulation', effects: shown.filter(({ id }) => countsIn(id) !== 'none') },
    {
      name: 'Looked up, but not in the simulation',
      effects: shown.filter(({ id }) => countsIn(id) === 'none'),
    },
  ].filter(({ effects }) => effects.length > 0);

  return (
    <>
      <p className={styles.soft}>
        The simulation uses {used.length}: {used.length - ours} come from research, {ours} are our
        own judgement until a study replaces them. All of them can be wrong within their range.
      </p>
      <input
        type="search"
        className={styles.find}
        placeholder="Find an effect"
        aria-label="Find an effect"
        value={typed}
        onChange={event => setTyped(event.target.value)}
      />
      <p role="status" className={styles.soft}>
        {isSearching &&
          (shown.length === 0 ? 'No effect with these words.' : countWords(shown.length))}
      </p>
      {parts.map(({ name, effects }) => (
        <div key={name} className={styles.topics}>
          <h3>{name}</h3>
          {inTopics(effects).map(topic => (
            // Another key, so that a search opens the groups and its end closes them again. In between they obey the person.
            <details key={`${topic.id} ${isSearching}`} open={isSearching}>
              <summary>
                {topic.name} <span>{countWords(topic.effects.length)}</span>
              </summary>
              <EffectTable effects={topic.effects} />
            </details>
          ))}
        </div>
      ))}
    </>
  );
}

const countWords = (count: number) => `${count} ${count === 1 ? 'effect' : 'effects'}`;

function EffectTable({ effects }: { readonly effects: readonly SaidEffect[] }) {
  return (
    <div className={styles.scroll}>
      <table className={`${styles.table} ${styles.effects}`}>
        <thead>
          <tr>
            <th scope="col">Effect</th>
            <th scope="col">It could be</th>
            <th scope="col">How sure</th>
            <th scope="col">From</th>
          </tr>
        </thead>
        <tbody>
          {effects.map(said => (
            <tr key={said.id}>
              <th scope="row">
                {/* The (i) never stands alone on a line. */}
                {said.sentence.slice(0, said.sentence.lastIndexOf(' ') + 1)}
                <span className={styles.end}>
                  {said.sentence.slice(said.sentence.lastIndexOf(' ') + 1)}
                  <EffectInfo effect={said} />
                </span>
              </th>
              <td className={styles.range} data-range={said.range !== undefined}>
                {said.range ?? 'no range'}
              </td>
              <td className={styles.range}>{CONFIDENCE_WORDS[said.effect.confidence]}</td>
              <td>
                {said.ours
                  ? 'Our own judgement'
                  : namedOnce(said.effect.sources).map((source, index) => (
                      <span key={source.id}>
                        {index > 0 && ', '}
                        <SourceLink source={source} short />
                      </span>
                    ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
