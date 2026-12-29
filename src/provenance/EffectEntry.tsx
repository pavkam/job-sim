import type { EffectRecord } from '../contract';
import { effectNumber, isOurs, placesOf, sayEffect } from '../how/effects';
import { plainText } from './plain';
import { sentence, sentenceCase } from './checks';
import { Properties, Property } from './Properties';
import { SourceLink } from './SourceLink';
import { CONFIDENCE_WORDS, day } from './words';
import styles from './EffectEntry.module.css';

interface Props {
  /** One effect, or the same effect once for each band of income. */
  readonly parts: readonly EffectRecord[];
  /** Said where the run goes further than the study looked. */
  readonly beyond?: string | undefined;
}

/** How strongly one thing moves another: a sentence with the value we use, and the range that studies give. */
export function EffectEntry({ parts, beyond }: Props) {
  const effect = parts[0]!;
  const { lagMonths, sources, locator, confidence, note, borrowed } = effect;
  const ours = isOurs(effect);
  const least = Math.min(...parts.map(({ low }) => low));
  const most = Math.max(...parts.map(({ high }) => high));
  // The range fills the middle of the line, so that it reads as a part of what could be.
  const at = (value: number) => (most > least ? 20 + ((value - least) / (most - least)) * 60 : 50);
  const bands = joinBands(parts);
  const said = sentence(note);
  // Each publisher once. All of what they published stands under "Exact place".
  const publishers = sources.filter(
    ({ publisher }, k) => sources.findIndex(one => one.publisher === publisher) === k,
  );
  return (
    <li className={styles.effect}>
      <p>{sayEffect(parts).sentence}</p>
      {bands.length > 1 && <p className={styles.line}>People by income, the lowest first:</p>}
      {bands.map(({ name, part }) => (
        <div key={name} className={styles.band} data-named={bands.length > 1}>
          {bands.length > 1 && <span>{name}</span>}
          <Scale part={part} at={at} />
        </div>
      ))}
      <p className={styles.line}>
        {ours ? (
          'Our own judgement. No study we found measures this.'
        ) : (
          <>
            {CONFIDENCE_WORDS[confidence]}
            {', from '}
            {publishers.map((source, index) => (
              <span key={source.id}>
                {index > 0 && ', '}
                <SourceLink source={source} short />
              </span>
            ))}
            {borrowed && `, measured in ${placesOf(effect)}`}.
          </>
        )}
        {lagMonths > 0 && ` It shows after ${lagMonths} month${lagMonths === 1 ? '' : 's'}.`}
      </p>
      {beyond && <p className={styles.beyond}>{beyond}</p>}
      {(said !== '' || !ours) && (
        <details className={styles.more}>
          <summary>{ours ? 'Why this number' : 'Exact place'}</summary>
          {ours ? (
            <p>{said}</p>
          ) : (
            <Properties>
              {sources.map(source => (
                <div key={source.id} className={styles.source}>
                  <Property icon="source" name="Source">
                    <SourceLink source={source} />
                  </Property>
                  <Property icon="read" name="Read on">
                    {day(source.accessed)}
                  </Property>
                  <Property icon="licence" name="Licence">
                    {sentenceCase(source.licence)}
                  </Property>
                </div>
              ))}
              <Property icon="place" name="Place in it" long={locator.length > 60}>
                {plainText(locator)}
              </Property>
              {said && (
                <Property icon="note" name="Note" long>
                  {said}
                </Property>
              )}
            </Properties>
          )}
        </details>
      )}
    </li>
  );
}

/** Tenths beside each other with the same value stand in one line: "1 to 20". */
function joinBands(parts: readonly EffectRecord[]) {
  const bands: { from: number; to: number; part: EffectRecord }[] = [];
  parts.forEach((part, index) => {
    const last = bands.at(-1);
    const same =
      last?.part.default === part.default &&
      last.part.low === part.low &&
      last.part.high === part.high;
    if (last && same) {
      last.to = index + 1;
    } else {
      bands.push({ from: index + 1, to: index + 1, part });
    }
  });
  const width = 100 / parts.length;
  return bands.map(({ from, to, part }) => ({
    name: `${Math.round((from - 1) * width) + 1} to ${Math.round(to * width)}`,
    part,
  }));
}

function Scale({
  part: { id, low, high, default: used },
  at,
}: {
  readonly part: EffectRecord;
  readonly at: (value: number) => number;
}) {
  const number = (value: number) => effectNumber(id, value);
  // The number we use stays under its dot. An end that would touch it steps aside, by about half of both widths.
  const room = (value: number) =>
    `${(number(value).length + number(used).length) / 2 + 0.5}ch + 8px`;
  return (
    <div
      className={styles.scale}
      role="img"
      aria-label={`We use ${number(used)}, range ${number(low)} to ${number(high)}`}
    >
      <span className={styles.range} style={{ left: `${at(low)}%`, right: `${100 - at(high)}%` }} />
      <span className={styles.dot} style={{ left: `${at(used)}%` }} />
      {low !== used && (
        <span
          className={styles.end}
          style={{ left: `min(${at(low)}%, ${at(used)}% - (${room(low)}))` }}
        >
          {number(low)}
        </span>
      )}
      <strong className={styles.end} style={{ left: `${at(used)}%` }}>
        {number(used)}
      </strong>
      {high !== used && (
        <span
          className={styles.end}
          style={{ left: `max(${at(high)}%, ${at(used)}% + ${room(high)})` }}
        >
          {number(high)}
        </span>
      )}
    </div>
  );
}
