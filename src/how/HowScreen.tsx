import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { WORLD, type EffectRecord, type SourceRecord } from '../contract';
import { comparisonOf, effectRecordsOf, useLoaded, useSimulator } from '../app/simulator';
import { ReligionNote } from '../app/ReligionNote';
import { InfoButton } from '../provenance/InfoButton';
import { SourceLink } from '../provenance/SourceLink';
import { CONFIDENCE_WORDS, shortTitle } from '../provenance/words';
import { Crises } from './Crises';
import { behindCoverage, behindFitting, behindReal, verdictsOf, type Verdict } from './compared';
import { COVERAGE, sayCoverage } from './coverage';
import { behindEffect, groupEffects, placesOf, type SaidEffect } from './effects';
import { LIMITS, LINKS, SENTENCES } from './model';
import { Picture } from './Picture';
import styles from './How.module.css';

/** It opens on the loop: people spend less, companies sell less, more people go. */
const FIRST = 2;
const NONE: readonly EffectRecord[] = [];

/** The sheets of this page bring what they say, so the simulator isn't asked for records. */
const NOTHING_ASKED = { kind: 'facts', iso3: WORLD, keys: [] } as const;

const linkOf = (id: string) => LINKS.find(link => link.id === id)!;

export function HowScreen() {
  const simulator = useSimulator();
  const loading = useMemo(() => effectRecordsOf(simulator), [simulator]);
  const { value: effects = NONE, failed } = useLoaded(loading);
  const comparing = useMemo(() => comparisonOf(simulator), [simulator]);
  const { value: crises, failed: notCompared } = useLoaded(comparing);
  const verdicts = useMemo(() => verdictsOf(crises ?? []), [crises]);
  const fitting = verdicts.filter(({ fits }) => fits).length;
  const also = verdicts.filter(({ fits, fitsSecond }) => fits && fitsSecond).length;
  const set = verdicts.filter(({ fits, fitted }) => fits && fitted).length;
  const said = useMemo(() => groupEffects(effects), [effects]);
  const [chosen, setChosen] = useState({ sentence: FIRST, link: SENTENCES[FIRST]!.main });
  const [pointed, setPointed] = useState<number>();
  const { state } = useLocation() as { readonly state: { readonly to?: string } | null };
  const crisesRef = useRef<HTMLElement>(null);
  const isLoaded = effects.length > 0;
  useEffect(() => {
    // Again once the effects are there, because they push the crises down.
    if (state?.to === 'crises') {
      crisesRef.current?.scrollIntoView({ block: 'start' });
    }
  }, [state, isLoaded]);
  const sentence = SENTENCES[pointed ?? chosen.sentence];
  // A link that belongs to no part of the sentence stands alone.
  const lit =
    pointed !== undefined || sentence?.links.includes(chosen.link)
      ? sentence!.links
      : [chosen.link];

  const effectsOf = (link: string) =>
    linkOf(link)
      .effects.map(id => said.get(id))
      .filter(effect => effect !== undefined);
  const isSolid = (link: string) => effectsOf(link).every(({ ours }) => !ours);

  function choose(index: number) {
    setChosen({ sentence: index, link: SENTENCES[index]!.main });
  }

  function press(event: KeyboardEvent<HTMLOListElement>) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (step) {
      event.preventDefault();
      const next = (chosen.sentence + step + SENTENCES.length) % SENTENCES.length;
      choose(next);
      event.currentTarget.querySelectorAll('button')[next]?.focus();
    }
  }

  function chooseLink(link: string) {
    const own = SENTENCES[chosen.sentence]!.links.includes(link)
      ? chosen.sentence
      : SENTENCES.findIndex(({ links }) => links.includes(link));
    setChosen({ sentence: own, link });
  }

  const inPicture = new Set(LINKS.flatMap(link => link.effects));
  // In the order of the picture, so that neighbours in the table belong together.
  const inside = [...inPicture].map(id => said.get(id)).filter(effect => effect !== undefined);
  const others = [...said.values()].filter(({ id }) => !inPicture.has(id));

  return (
    <main className={styles.screen}>
      <section className={styles.walk}>
        <div>
          <h1>How one lost job moves everything else</h1>
          <p className={styles.soft}>
            A model for learning, not a forecast. It compares a country with itself without the
            shock.
          </p>
          <ol
            className={styles.sentences}
            onKeyDown={press}
            onPointerLeave={() => setPointed(undefined)}
          >
            {SENTENCES.map(({ text }, index) => (
              <li key={text}>
                <button
                  type="button"
                  aria-pressed={index === chosen.sentence}
                  tabIndex={index === chosen.sentence ? 0 : -1}
                  onPointerEnter={() => setPointed(index)}
                  onClick={() => choose(index)}
                >
                  <b>{index + 1}</b>
                  {text}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Picture lit={lit} chosen={chosen.link} isSolid={isSolid} onChoose={chooseLink} />
          <p className={styles.legend}>
            <span>
              <i data-solid="true" /> found by research, or plain counting
            </span>
            <span>
              <i data-solid="false" /> at least partly our own judgement so far
            </span>
          </p>
          <div className={styles.behind} aria-live="polite">
            <h2>{linkOf(chosen.link).says}</h2>
            {failed && <p role="alert">The effects could not be loaded. Try again.</p>}
            <ul>
              {effectsOf(chosen.link).map(effect => (
                <li key={effect.id}>
                  <strong>
                    {effect.sentence}
                    <EffectInfo effect={effect} isUsed />
                  </strong>
                  <Certainty effect={effect} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section ref={crisesRef} className={styles.crises}>
        <h2>Does it match what really happened?</h2>
        <p className={styles.lead}>
          Partly. We gave the model the job losses of {crises ? `${crises.length} ` : ''}real crises
          and compared the rest.
          {crises && (
            <>
              {` ${fitting} of ${verdicts.length} numbers fit.${set > 0 ? ` For ${set} of them we had set the model so that they do.` : ''} By every second source we have, ${also} of the ${fitting} still fit.`}
              <InfoButton
                question={NOTHING_ASKED}
                name="What fits"
                known={() => behindFitting(fitting, verdicts.length, also, set)}
              />
            </>
          )}
        </p>
        {crises && (
          <div className={styles.verdict}>
            <Verdicts title="What fits" verdicts={verdicts.filter(({ fits }) => fits)} />
            <Verdicts title="What doesn’t" verdicts={verdicts.filter(({ fits }) => !fits)} />
          </div>
        )}
        <p className={styles.crash}>
          <strong>It doesn’t show a crash like 2008.</strong> There banks and sales fell first and
          took the jobs with them. Here companies let people go because they need fewer.
        </p>
        <p className={styles.crash}>
          <strong>It doesn’t test the central bank.</strong> With the jobs of each crisis given and
          only two to six years, its rate hardly moves what people buy, so these numbers are the
          same with it and without it. Its rule was checked on what the central bank of Brazil did
          during the crisis there instead.
        </p>
        {crises ? (
          <Crises crises={crises} />
        ) : (
          <p className={styles.soft} role="status">
            {notCompared
              ? 'The comparison could not be calculated.'
              : 'Working out the crises, month by month'}
          </p>
        )}
      </section>

      <section className={styles.text}>
        <h2>What is held still</h2>
        <p>
          Without a shock nothing moves: no growth, no inflation, no ageing, no new policy. So every
          movement on screen comes from your scenario. The numbers are not what will happen. They
          show how strongly one thing pulls on another.
        </p>
      </section>

      {COVERAGE && (
        <section className={styles.text}>
          <h2>
            How well the numbers are checked
            <InfoButton
              question={NOTHING_ASKED}
              name="How well the numbers are checked"
              known={behindCoverage}
            />
          </h2>
          {sayCoverage(COVERAGE).map(text => (
            <p key={text}>{text}</p>
          ))}
        </section>
      )}

      <section>
        <h2>What it can’t say</h2>
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">What the model makes simple</th>
                <th scope="col">What is lost</th>
              </tr>
            </thead>
            <tbody>
              {LIMITS.map(({ simple, lost }) => (
                <tr key={simple}>
                  <th scope="row">{simple}</th>
                  <td>{lost}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Religious life is left out.</th>
                <td>
                  <ReligionNote />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Every effect</h2>
        <p className={styles.soft}>
          {[...said.values()].filter(({ ours }) => !ours).length} come from research,{' '}
          {[...said.values()].filter(({ ours }) => ours).length} are our own judgement until a study
          replaces them. All of them can be wrong within their range.
        </p>
        <EffectTable name="In the simulation" effects={inside} isUsed />
        <EffectTable name="Only to compare with, never added" effects={others} />
      </section>

      <Sources />
    </main>
  );
}

function EffectInfo({ effect, isUsed }: { readonly effect: SaidEffect; readonly isUsed: boolean }) {
  return (
    <InfoButton
      question={NOTHING_ASKED}
      name={effect.sentence}
      known={() => behindEffect(effect, isUsed)}
    />
  );
}

/** Nine tables of one office read as nine times the same name. The (i) has every one of them. */
const namedOnce = (sources: readonly SourceRecord[]) =>
  sources.filter(
    (source, index) => sources.findIndex(one => shortTitle(one) === shortTitle(source)) === index,
  );

/** "Studies found 21% to 30%, in the United States. Fairly sure. Gruber (1994)" */
function Certainty({ effect: { range, ours, effect } }: { readonly effect: SaidEffect }) {
  return (
    <span className={styles.certainty}>
      {ours
        ? `Our own judgement${range ? `, somewhere from ${range}` : ''}. No study gives it yet.`
        : `${range ? `Studies found ${range}, in ` : 'Measured in '}${placesOf(effect)}. ${CONFIDENCE_WORDS[effect.confidence]}.`}
      {!ours &&
        effect.sources.map(source => (
          <span key={source.id}>
            {' '}
            <SourceLink source={source} short />
          </span>
        ))}
    </span>
  );
}

function EffectTable({
  name,
  effects,
  isUsed = false,
}: {
  readonly name: string;
  readonly effects: readonly SaidEffect[];
  readonly isUsed?: boolean;
}) {
  if (effects.length === 0) {
    return null;
  }
  return (
    <div className={styles.scroll}>
      <table className={`${styles.table} ${styles.effects}`}>
        <thead>
          <tr>
            <th scope="col">{name}</th>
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
                  <EffectInfo effect={said} isUsed={isUsed} />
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

/** The wrong directions and the largest misses come first. The table has them all. */
const AT_FIRST = 6;

/** By rule: the real value lies between the two ends of the model, or it doesn’t. */
function Verdicts({
  title,
  verdicts,
}: {
  readonly title: string;
  readonly verdicts: readonly Verdict[];
}) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {verdicts
          .slice(0, AT_FIRST)
          .map(({ id, text, fitted, isOpposite, other, crisis, figure }) => (
            <li key={id}>
              {text}
              {isOpposite && ' The wrong direction.'}
              {fitted && '*'}
              {other && ` ${other}`}
              <InfoButton
                question={NOTHING_ASKED}
                name={`${figure.name}, ${crisis.name}`}
                known={() => behindReal(crisis, figure)}
              />
            </li>
          ))}
        {verdicts.length > AT_FIRST && (
          <li>And {verdicts.length - AT_FIRST} more, all in the table below.</li>
        )}
      </ul>
    </div>
  );
}

/** Everything we stand on has a page of its own. */
function Sources() {
  return (
    <section className={styles.text}>
      <h2>Where all of it comes from</h2>
      <p>
        <Link to="/sources">All sources and their licences</Link>: the publishers of the numbers,
        every study, and what we made ourselves.
      </p>
    </section>
  );
}
