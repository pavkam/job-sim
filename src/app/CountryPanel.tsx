import { useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  WORLD,
  type Country,
  type Explanation,
  type Fact,
  type FactKey,
  type IndicatorId,
} from '../contract';
import { HundredPeople } from '../charts/HundredPeople';
import { Different } from '../different/Different';
import { FactValue } from '../provenance/FactValue';
import { InfoButton } from '../provenance/InfoButton';
import { formatMoney, formatPeople, formatPercent } from './format';
import {
  answer,
  GAP_KEYS,
  gapOf,
  hundredByGroup,
  QUESTIONS,
  type MoneyColumns,
  type QuestionId,
} from './hundredPeople';
import { withArticle } from './names';
import { useMedia } from './useMedia';
import { useCountry } from './simulator';
import { gapName, gapWhat, gapWorkedOut } from './worldGap';
import styles from './CountryPanel.module.css';

interface ShownFact {
  readonly name: string;
  /** Another name and a first line for the (i), where the place asks for it. */
  readonly named?: (country: Country) => {
    readonly name: string;
    readonly what?: string | undefined;
  };
  /** What the (i) adds, for a number that is worked out from several records. */
  readonly derive?: (country: Country, explanation: Explanation) => Explanation;
  /** Records for the (i). */
  readonly keys: readonly FactKey[];
  readonly read: (country: Country) => Fact | undefined;
  readonly format: (value: number) => string;
}

const single = (name: string, id: IndicatorId, format: ShownFact['format']): ShownFact => ({
  name,
  keys: [id],
  read: country => country.facts[id],
  format,
});

const FACTS: readonly ShownFact[] = [
  single('Economy (GDP)', 'gdp', value => formatMoney(value)),
  single('People', 'population', value => formatPeople(value)),
  single('Out of work', 'unemployment_rate', value => formatPercent(value)),
  {
    name: 'Income, highest to lowest 20%',
    named: country => ({ name: gapName(country), what: gapWhat(country) }),
    keys: GAP_KEYS,
    derive: gapWorkedOut,
    read: gapOf,
    format: value => `${value.toFixed(value < 9.95 ? 1 : 0).replace('.0', '')} times`,
  },
];

/** Too long for the size that fits most names beside a map. */
const isLong = (name: string) =>
  name.length > 20 || name.split(/[ -]/).some(word => word.length > 9);

/** From this height on there is room under the map for what makes the country different. Otherwise it follows the figures. */
export const HIGH = 780;
const BESIDE = `(min-width: 1025px) and (min-height: ${HIGH}px)`;

interface PanelProps {
  readonly iso3: string;
  /** The map flies here, so the name and the figures come when it arrives. Otherwise they are simply there. */
  readonly flies: boolean;
}

export function CountryPanel({ iso3, flies }: PanelProps) {
  const { value: country, failed } = useCountry(iso3);
  const name = iso3 === WORLD ? 'The whole world' : (country?.name ?? '');
  const isBeside = useMedia(BESIDE);
  const different = country && iso3 !== WORLD && <Different country={country} />;
  return (
    <div className={styles.country} data-flies={flies}>
      <h1 className={styles.name} data-part="name" data-long={isLong(name)}>
        {name}
      </h1>
      {isBeside && different && <div className={styles.different}>{different}</div>}
      <section className={styles.panel} data-part="panel" aria-label="Summary">
        {country && (
          <Summary country={country}>
            {!isBeside && different && <div className={styles.follows}>{different}</div>}
          </Summary>
        )}
        {failed && (
          <p role="alert">
            We have no figures for this place. <Link to="/">Back to the map</Link>
          </p>
        )}
      </section>
    </div>
  );
}

/** What the tab would show, and why it doesn't: never an empty tab. */
function missingWords(question: QuestionId, name: string): string {
  const place = withArticle(name);
  switch (question) {
    case 'work':
      return `We found no count of the kinds of work people do in ${place}.`;
    case 'pay':
      return `We found no published figures on how income is shared in ${place}.`;
    case 'tax':
      return `Nobody publishes who pays the tax in ${place}, and we found no fair way to estimate it.`;
    case 'wealth':
      return `Nobody publishes how wealth is shared in ${place}, and we found no fair way to estimate it.`;
  }
}

interface HeadsProps {
  readonly columns: MoneyColumns;
  readonly iso3: string;
  readonly place: string;
}

function Heads({ columns, iso3, place }: HeadsProps) {
  return (
    <div className={styles.heads} data-columns={columns.heads.length}>
      {/* Over the two money columns, with a line as wide as they are. It also says what ≈ before the people means. */}
      <div className={styles.over}>
        ≈ Our{' '}
        <span>
          estimate
          <InfoButton
            name={`GDP and spending by kind of work, ${place}`}
            what="How much of GDP each kind of work makes, and how much of all household spending the households of each kind of work spend. On the page they are rounded to whole percents, so a column can come to a little more or less than 100%."
            question={{ kind: 'facts', iso3: iso3, keys: columns.keys }}
          />
        </span>
      </div>
      {columns.heads.map(head => (
        <span key={head} className={styles.head}>
          {head}
        </span>
      ))}
    </div>
  );
}

interface SummaryProps {
  readonly country: Country;
  readonly children: ReactNode;
}

function Summary({ country, children }: SummaryProps) {
  const [question, setQuestion] = useState<QuestionId>('work');
  const groups = useMemo(() => hundredByGroup(country), [country]);
  const found = useMemo(() => answer(country, groups, question), [country, groups, question]);

  const asked = QUESTIONS.find(({ id }) => id === question)!;
  const place = country.iso3 === WORLD ? 'the whole world' : country.name;

  function press(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step) {
      const now = QUESTIONS.findIndex(({ id }) => id === question);
      const next = QUESTIONS[(now + step + QUESTIONS.length) % QUESTIONS.length]!;
      setQuestion(next.id);
      event.currentTarget.querySelector<HTMLElement>(`#question-${next.id}`)?.focus();
    }
  }

  return (
    <>
      <h2>
        {found?.title ?? 'If its people were 100'}
        {found && (
          <InfoButton
            name={`${asked.title}, ${place}`}
            what={`${asked.what} On the page the numbers are rounded so that they make 100, so one can differ by 1 from its record.`}
            question={{ kind: 'facts', iso3: country.iso3, keys: found.keys }}
          />
        )}
      </h2>
      <div className={styles.tabs} role="tablist" aria-label="Questions" onKeyDown={press}>
        {QUESTIONS.map(({ id, name }) => (
          <button
            key={id}
            id={`question-${id}`}
            type="button"
            role="tab"
            aria-selected={id === question}
            aria-controls="answer"
            tabIndex={id === question ? 0 : -1}
            onClick={event => {
              setQuestion(id);
              // On a phone the names run over the side.
              event.currentTarget.scrollIntoView({
                block: 'nearest',
                inline: 'center',
                behavior: 'smooth',
              });
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        id="answer"
        className={styles.answer}
        role="tabpanel"
        aria-labelledby={`question-${question}`}
      >
        {found ? (
          <>
            {groups ? (
              <HundredPeople
                groups={groups}
                rows={found.rows}
                coins={found.coins}
                heads={
                  found.columns && (
                    <Heads columns={found.columns} iso3={country.iso3} place={place} />
                  )
                }
              />
            ) : (
              // Without the kinds of work there are no figures to colour, so the rows stand as a list.
              <dl className={styles.plainRows}>
                {found.rows.map(({ id, name, value }) => (
                  <div key={id}>
                    <dt>{name}</dt>
                    <dd>
                      {typeof value === 'string' ? value : value.map(({ text }) => text).join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {found.caption && (
              <p className={styles.note}>
                {groups ? found.caption : found.caption.replace('Each coin is 1% of', 'Shares of')}
              </p>
            )}
          </>
        ) : (
          <p className={styles.note}>{missingWords(question, place)}</p>
        )}
      </div>
      <dl className={styles.facts}>
        {FACTS.map(({ name: plain, named, keys, read, derive, format }) => {
          const { name, what } = named?.(country) ?? { name: plain };
          return (
            <div key={plain}>
              <dt>
                {name}
                <InfoButton
                  name={`${name}, ${place}`}
                  {...(what && { what })}
                  {...(derive && { derive: found => derive(country, found) })}
                  question={{ kind: 'facts', iso3: country.iso3, keys }}
                />
              </dt>
              <dd>
                <FactValue fact={read(country)} format={format} />
              </dd>
            </div>
          );
        })}
      </dl>
      {children}
      {country.cannotRun ? (
        <p className={styles.note}>
          Nothing can be simulated here: that needs a count of the people who work in{' '}
          {withArticle(place)}, and none is published.
        </p>
      ) : (
        <div className={styles.foot}>
          <Link to={`/country/${country.iso3}/scenario`} className={styles.go}>
            What if AI works here?
          </Link>
        </div>
      )}
    </>
  );
}
