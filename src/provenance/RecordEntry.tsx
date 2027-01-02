import type { FactRecord, FactStep, StepReference } from '../contract';
import { CheckList } from './CheckList';
import { Formula } from './Formula';
import { checkLines, mainCheck, sayFact, sentence, sentenceCase, sourceGap } from './checks';
import { shortSteps } from './methodParts';
import { MethodText } from './MethodText';
import { isOwn, isSplit, kindWords, originName, plainText } from './plain';
import { CheckSign, Properties, Property } from './Properties';
import { QualityMark } from './QualityMark';
import { rangeWords } from './rangeWords';
import { accessNote } from '../sources/availability';
import { SourceLink } from './SourceLink';
import { day, webAddress, QUALITY_WORDS } from './words';
import styles from './RecordEntry.module.css';

interface Props {
  readonly record: FactRecord;
  /** Said instead of the whole label, where a title above says the rest. */
  readonly name?: string | undefined;
}

/** Some of our own titles say themselves that they are ours. */
const ownTitle = (title: string) =>
  /^our own\b/i.test(title) ? plainText(title) : `Worked out by us: ${plainText(title)}`;

/** A note of a few words stands beside its name, a longer one below it. */
const LONG = 60;

/** One record: what it says, how good it is, where it stands and whether a second look agreed. */
export function RecordEntry({ record, name }: Props) {
  const { label, value, quality, source, method, year, locator, note, error, range } = record;
  const lines = checkLines(record);
  const check = mainCheck(lines);
  const said = sentence(note);
  const kind = kindWords(record);
  const howFar = rangeWords(record);
  const gap = sourceGap(record);
  return (
    <li className={styles.entry}>
      <p className={styles.top}>
        <span>{kind ?? name ?? label}</span>
        {kind === undefined && (
          <strong>
            {(quality === 'estimated' || isSplit(record)) && '≈ '}
            {sayFact(record, value)}
          </strong>
        )}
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
        <CheckSign sign={check.sign} />
        <span>{check.brief}</span>
      </p>
      {howFar && <p className={styles.range}>{howFar}</p>}
      {gap && (
        <p className={styles.range}>
          No published margin of error. Our assumption is to try a change of {gap.span}, the gap
          between the two figures.
        </p>
      )}
      <details className={styles.more}>
        <summary>Exact place and checks</summary>
        <div className={styles.inside}>
          <Properties>
            {source && (
              <Property icon="source" name="Source">
                {isOwn(source) ? ownTitle(source.title) : <SourceLink source={source} />}
              </Property>
            )}
            {source && accessNote(source) && (
              <Property icon="note" name="Source access" long>
                {accessNote(source)}
              </Property>
            )}
            {locator && (
              <Property icon="place" name="Place in it">
                {locator}
              </Property>
            )}
            {!error && !range && (
              <Property icon="note" name="Margin of error" long={!!gap}>
                {gap ? (
                  <>
                    The publisher gives none. <SourceLink source={gap.source} /> reports{' '}
                    {sayFact(record, gap.other)} for {year}. We use the largest gap we can compare
                    for that year to see how much the result could change. Both sources may use the
                    same survey, so the true error could be larger. No confidence level follows from
                    this comparison.
                  </>
                ) : (
                  'Not stated.'
                )}
              </Property>
            )}
            {error && (
              <Property icon="place" name="Place of the range">
                {error.source && (
                  <>
                    <SourceLink source={error.source} />,{' '}
                  </>
                )}
                {error.locator}
              </Property>
            )}
            {range && (
              <Property icon="note" name="Why this range" long={range.why.length > LONG}>
                {sentence(range.why)}
              </Property>
            )}
            <Property icon="year" name="Year">
              {year}
            </Property>
            {source && (
              <>
                <Property icon="read" name={isOwn(source) ? 'Worked out on' : 'Read on'}>
                  {day(source.accessed)}
                </Property>
                <Property icon="licence" name="Licence">
                  {sentenceCase(source.licence)}
                </Property>
              </>
            )}
            {record.working && record.working.length > 0 && (
              <Property icon="method" name="Calculation" long>
                <Steps steps={record.working} />
              </Property>
            )}
            {method && (
              <Property
                icon="method"
                name={quality === 'estimated' ? 'How we estimated it' : 'How we worked it out'}
                long
              >
                <strong>{method.title}.</strong> {shortSteps(method.explanation).join(' ')}
                <details>
                  <summary>The method in full</summary>
                  <MethodText text={method.explanation} />
                  {method.formula && (
                    <Formula
                      formula={method.formula}
                      math={method.formulaMath}
                      where={method.where}
                    />
                  )}
                </details>
              </Property>
            )}
            {said && (
              <Property icon="note" name="Note" long={said.length > LONG}>
                {said}
              </Property>
            )}
          </Properties>
          {lines.length > 0 && <CheckList lines={lines} />}
        </div>
      </details>
    </li>
  );
}

function Reference({ source }: { readonly source: StepReference }) {
  const address = webAddress(source.url);
  return (
    <>
      {address ? (
        <a href={address} target="_blank" rel="noreferrer">
          {source.title}
        </a>
      ) : (
        source.title
      )}
      , {source.at}, read on {day(source.read)}
    </>
  );
}

const KINDS = {
  statistic: 'Published figure',
  assumption: 'Our assumption',
  definition: 'Definition',
  calculated: 'Calculation',
};

function Steps({ steps }: { readonly steps: readonly FactStep[] }) {
  return (
    <ol className={styles.working}>
      {steps.map(step => (
        <li key={step.number}>
          <strong>
            {step.name} · {step.value}
          </strong>
          <div>
            {KINDS[step.kind]}. Standard error {step.error}.
          </div>
          {step.countries && <div>Countries in the calculation. {step.countries.join(', ')}.</div>}
          {step.source && (
            <div>
              <Reference source={step.source} />
            </div>
          )}
          {step.errorSource && (
            <div>
              Source of the error estimate. <Reference source={step.errorSource} />
            </div>
          )}
          {step.formula && (
            <Formula formula={step.formula} {...(step.math && { math: step.math.formula })} />
          )}
          {step.numbers && (
            <Formula formula={step.numbers} {...(step.math && { math: step.math.numbers })} />
          )}
        </li>
      ))}
    </ol>
  );
}
