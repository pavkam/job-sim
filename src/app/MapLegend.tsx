import { WORLD } from '../contract';
import { mapRamp } from '../design/tokens';
import { InfoButton } from '../provenance/InfoButton';
import { edgeLabels, MAP_TOPICS, type Colouring, type MapTopic } from './mapTopics';
import styles from './MapLegend.module.css';

interface Props {
  readonly topic: MapTopic;
  readonly colouring: Colouring;
  readonly onTopic: (topic: MapTopic) => void;
  /** The colour of the country under the pointer: its box is outlined, so 9% is seen to share it with 39%. */
  readonly marked?: string | undefined;
}

/** Longer numbers (money, people) get wider boxes, so that two of them never touch. */
const WIDE = 5;

export function MapLegend({ topic, colouring, onTopic, marked }: Props) {
  const { breaks, lowest, highest, paints, anyEstimated, spending } = colouring;
  const labels = edgeLabels(topic, colouring);
  const wide = labels.slice(1, -1).some(label => label.length > WIDE);
  // Ends of four characters and more, "205%" or "$147k", need more room beside the inner numbers.
  const roomy = labels.some(label => label.length >= 4);
  return (
    <section
      data-part="legend"
      className={styles.legend}
      aria-label="Colours of the map"
      data-wide={wide || undefined}
      data-roomy={roomy || spending > 0 || undefined}
    >
      <div className={styles.head}>
        <label className={styles.topic}>
          <span className={styles.spoken}>Colour the map by</span>
          <select
            value={topic.id}
            onChange={event => {
              const next = MAP_TOPICS.find(({ id }) => id === event.target.value);
              if (next) {
                onTopic(next);
              }
            }}
          >
            {MAP_TOPICS.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
          </svg>
        </label>
        <InfoButton
          name={`${topic.name}, the whole world`}
          question={{ kind: 'facts', iso3: WORLD, keys: topic.keys }}
        />
      </div>
      {paints.size === 0 && <p className={styles.note}>No numbers yet</p>}
      {paints.size > 0 && (
        <>
          <ol className={styles.steps}>
            {mapRamp.map((colour, index) => {
              const from = topic.format(index === 0 ? lowest : breaks[index - 1]!);
              const to = topic.format(index === mapRamp.length - 1 ? highest : breaks[index]!);
              return (
                <li
                  key={colour}
                  style={{ background: colour }}
                  title={`${from} to ${to}`}
                  data-marked={colour === marked || undefined}
                >
                  <span className={styles.spoken}>{`${from} to ${to}`}</span>
                </li>
              );
            })}
          </ol>
          {/* Every edge between two colours is named, so 9% is not read as the 39% at the end. */}
          <ol className={styles.ticks} aria-hidden="true">
            {labels.map((label, index) => (
              <li key={label} style={{ left: `${(index / (labels.length - 1)) * 100}%` }}>
                {label}
              </li>
            ))}
          </ol>
          <p className={styles.fifth}>
            Each colour is a fifth of all countries.
            {spending > 0 && ` ${spending} count what people spend, which looks more equal.`}
          </p>
          <p className={styles.note}>
            <span className={styles.none} /> No data
            {anyEstimated && (
              <>
                <span className={styles.hatch} /> Our estimate
              </>
            )}
          </p>
        </>
      )}
    </section>
  );
}
