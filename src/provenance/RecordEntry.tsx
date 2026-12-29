import type { FactRecord, SourceRecord } from '../contract';
import { formatValue } from '../app/format';
import { QualityMark } from './QualityMark';
import { isOwn, isSplit, originName, plainFormula, plainText, sourceName } from './plain';
import {
  checkWords,
  day,
  inOurUnit,
  mainCheck,
  QUALITY_WORDS,
  sayValue,
  shortTitle,
  webAddress,
} from './words';
import styles from './RecordEntry.module.css';

interface SourceLinkProps {
  readonly source: SourceRecord;
  /** Names a study by its authors and year. The full title shows under the pointer. */
  readonly short?: boolean;
}

export function SourceLink({ source, short = false }: SourceLinkProps) {
  const address = webAddress(source.url);
  const name = short ? shortTitle(source) : sourceName(source);
  return address ? (
    <a
      href={address}
      target="_blank"
      rel="noreferrer"
      title={name === source.title ? undefined : source.title}
    >
      {name}
    </a>
  ) : (
    <>{name}</>
  );
}

interface Props {
  readonly record: FactRecord;
  /** Said instead of the whole label, where a title above says the rest. */
  readonly name?: string | undefined;
}

/** One record: what it says, how good it is, where it stands and whether a second look agreed. */
export function RecordEntry({ record, name }: Props) {
  const { key, label, value, unit, quality, source, method, year, locator, checks, note } = record;
  const check = mainCheck(checks, record.indicator);
  const say = (amount: number) =>
    unit === 'index'
      ? formatValue(amount, unit)
      : sayValue(amount, unit, key === 'gini' ? 'gini' : undefined);
  return (
    <li className={styles.entry}>
      <p className={styles.top}>
        <span>{name ?? label}</span>
        <strong>
          {(quality === 'estimated' || isSplit(record)) && '≈ '}
          {say(value)}
        </strong>
      </p>
      <p className={styles.line}>
        <QualityMark quality={quality} />
        <span>
          {isSplit(record) ? 'Published for fifths, split by us' : QUALITY_WORDS[quality]}
          {source && (
            <>
              {', '}
              {isOwn(source) ? originName(record) : <SourceLink source={source} />}
            </>
          )}
          {`, ${year}`}
        </span>
      </p>
      <p className={styles.line}>
        <svg className={styles.sign} viewBox="0 0 12 12" aria-hidden="true">
          <path d={check.good ? 'm1.75 6.5 3 3 5.5-7' : 'M6 2v4.75M6 9.75v.1'} />
        </svg>
        <span>{check.text}</span>
      </p>
      <details className={styles.more}>
        <summary>Exact place and checks</summary>
        <dl>
          {source && (
            <>
              <dt>Source in full</dt>
              <dd>
                {isOwn(source) ? 'Worked out by us' : source.publisher}: {plainText(source.title)}
              </dd>
            </>
          )}
          {locator && (
            <>
              <dt>Place in the source</dt>
              <dd>{locator}</dd>
            </>
          )}
          {source && (
            <>
              <dt>Read on</dt>
              <dd>{day(source.accessed)}</dd>
              <dt>Licence</dt>
              <dd>{source.licence}</dd>
            </>
          )}
          {method && (
            <>
              <dt>{quality === 'estimated' ? 'How we estimated it' : 'How we worked it out'}</dt>
              <dd>
                <strong>{method.title}.</strong> {plainText(method.explanation)}
                {method.formula && (
                  <span className={styles.formula}>{plainFormula(method.formula)}</span>
                )}
              </dd>
            </>
          )}
          {[...new Map(checks.map(entry => [JSON.stringify(entry), entry]))].map(([key, entry]) => (
            <div key={key}>
              <dt>Check, {day(entry.checkedOn)}</dt>
              <dd>
                {checkWords(entry).text}
                {entry.secondSource && (
                  <>
                    {': '}
                    <SourceLink source={entry.secondSource} />
                    {entry.secondValue !== undefined &&
                      ` says ${say(inOurUnit(value, entry.secondValue, entry.differencePct))}`}
                  </>
                )}
                {'. '}
                {plainText(entry.note)}
              </dd>
            </div>
          ))}
          {note && (
            <>
              <dt>Note</dt>
              <dd>{plainText(note)}</dd>
            </>
          )}
        </dl>
      </details>
    </li>
  );
}
