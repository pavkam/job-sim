import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { windowSize } from '../app/bigScreen';
import { withArticle } from '../app/names';
import { useCountries, useSimulator } from '../app/simulator';
import { WORLD, type Run, type WorldRun } from '../contract';
import { SignSwitch } from '../design/SignSwitch';
import { color, mapRamp } from '../design/tokens';
import type { Target } from '../map/scene';
import { WorldMap } from '../map/WorldMap';
import { OneCountry } from '../policies/OneCountry';
import { InfoButton } from '../provenance/InfoButton';
import { Caption } from '../stage/Caption';
import type { StageClock } from '../stage/clock';
import { NotAForecast } from '../stage/NotAForecast';
import { useEntry } from '../stage/useClock';
import { isWhole, NOT_YET } from '../stage/whole';
import { dateWords } from '../stage/words';
import {
  ABROAD_FACT,
  inForm,
  mostAt,
  paintsAt,
  stepsAhead,
  stepsFor,
  unrestAt,
  WORLD_FACTS,
} from './facts';
import { useShockFrom } from './context';
import type { Form, WorldFact } from './facts';
import { useClockDriver } from './useClockDriver';
import { INSET, LOOK, PHONE_INSET } from './look';
import { useLowWindow, usePhone, useTablet } from './usePhone';
import styles from './world.module.css';
import { stepLabels } from './legend';
import { tiedListWords, tiedWords, useTied } from './tied';
import { abroadWords, askAbroad, behindGone, useWhyGone, type WhyGone } from './whyGone';
import { behindList, behindScale, leftOutWords } from './listSheet';

interface Props {
  readonly world: WorldRun;
  readonly run: Run;
  readonly clock: StageClock;
  /** Map | People. It stands in here, so that on a phone it scrolls away with the map. */
  readonly children: ReactNode;
}

/** The widest label: a long sentence under a long name. */
const LABEL_ROOM = 320;

const NEW_SCALE_MS = 600;

const capital = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

/** The world run as a map whose colours change with the months. A click on a country opens its card. */
export function WorldStage({ world, run, clock, children }: Props) {
  const navigate = useNavigate();
  const simulator = useSimulator();
  useClockDriver(clock);
  const entry = useEntry(clock);
  const { value: countries } = useCountries();
  // With a shock in one country, the map shows what it does to the others, and that country stands outside the scale.
  const shock = useShockFrom();
  const facts = shock ? [ABROAD_FACT, ...WORLD_FACTS] : WORLD_FACTS;
  const [chosen, setChosen] = useState<WorldFact>(facts[0]!);
  // Kept when a topic without a number is looked at in between. List, map and legend all follow it.
  const [chosenForm, setChosenForm] = useState<Form>('share');
  // Their scales come from the highest value of the whole run, so the others wait until it is known.
  const isReady = isWhole(run);
  const topic = isReady ? chosen : facts[0]!;
  const form = isReady ? chosenForm : 'share';
  const fact = inForm(topic, form);
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Target | null>(null);
  // The first colours fade in over 400 ms after the wait, each later month over 200 ms (DESIGN.md).
  const [fade, setFade] = useState(400);
  // Once all months are there, the colours change to their final scale, a little slower than from month to month.
  const [wasReady, setWasReady] = useState(isReady);
  useEffect(() => {
    if (wasReady !== isReady) {
      const timer = setTimeout(() => setWasReady(isReady), NEW_SCALE_MS + 100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [wasReady, isReady]);
  useEffect(() => {
    const timer = setTimeout(() => setFade(200), 500);
    return () => clearTimeout(timer);
  }, []);
  const phone = usePhone();
  const tablet = useTablet();
  const low = useLowWindow();
  const unrest = useMemo(() => unrestAt(world, entry), [world, entry]);
  const steps = useMemo(
    () => (!isReady && fact.quarters ? stepsAhead(world) : stepsFor(world, fact, shock)),
    [world, fact, shock, isReady],
  );
  const paints = useMemo(() => {
    const all = paintsAt(world, fact, steps, entry);
    if (shock) {
      all.set(shock, { colour: color.sun, estimated: false });
    }
    return all;
  }, [world, fact, steps, entry, shock]);
  // On a tablet it stands in the band below, and with a shock in one country the sentence under the list says it.
  const saysEnding = !shock && entry >= clock.months && (phone || !tablet);
  // In a low window the list gives up lines, so that the sentences below it aren't cut. In a high one the menu of countries
  // stands there too, and the ending takes the room of one line.
  const shown = phone ? 5 : low ? (shock ? 3 : 4) : saysEnding ? 4 : 5;
  const most = mostAt(world, fact, entry, shown, shock);
  const { month, year } = dateWords(run, entry);
  const isLoss = topic === facts[0];
  // The whole run is asked for it, and only for what stands there.
  const tied = useTied(
    world,
    isReady && isLoss ? (picked ? [picked] : most.map(({ iso3 }) => iso3)) : [],
    entry,
  );
  const nameOf = (iso3: string) => countries?.find(country => country.iso3 === iso3)?.name ?? iso3;
  const indexOf = (iso3: string) => world.countries.indexOf(iso3);
  /** Whether the shocked country has lost jobs by this month. */
  const reached = (iso3: string) => (WORLD_FACTS[0]!.value(world, indexOf(iso3), entry) ?? 0) > 0;
  const valueWords = (iso3: string, shown: WorldFact = fact) => {
    const value = shown.value(world, indexOf(iso3), entry);
    return value === undefined ? 'no number' : shown.format(value);
  };
  const noteOn = (iso3: string) => fact.note?.(world, indexOf(iso3), entry);
  // With a shock in one country the sentence beside the map says it for all others: it comes from there.
  const asksWhy = topic.id === 'shareGone' && !shock;
  const pointedAt = hovered && indexOf(hovered.iso3) >= 0 ? hovered.iso3 : undefined;
  const whyPointed = useWhyGone(world, asksWhy ? pointedAt : undefined);
  const whyPicked = useWhyGone(world, asksWhy ? (picked ?? undefined) : undefined);
  const abroadOn = (why: WhyGone | undefined) => why && abroadWords(why, entry, form);
  const linePointed = whyPointed ? abroadOn(whyPointed) : asksWhy && '\u00a0';
  const inList = (iso3: string, shown: WorldFact) =>
    valueWords(iso3, shown.inList ? { ...shown, format: shown.inList } : shown);

  return (
    <div className={styles.world}>
      <div className={styles.mapBox}>
        <WorldMap
          focus={null}
          colours={paints}
          fade={wasReady === isReady ? fade : NEW_SCALE_MS}
          outlined={unrest}
          inset={phone ? PHONE_INSET : INSET}
          look={LOOK}
          describe={iso3 =>
            indexOf(iso3) < 0
              ? `${nameOf(iso3)}: not in the run`
              : [`${nameOf(iso3)}, ${fact.name}: ${valueWords(iso3)}`, noteOn(iso3)]
                  .filter(Boolean)
                  .join('. ')
          }
          onHover={setHovered}
          onPick={iso3 => {
            if (indexOf(iso3) >= 0) {
              clock.pause();
              setPicked(iso3);
            }
          }}
        />
      </div>
      <div className={styles.side} data-tight={low}>
        <div className={styles.when}>
          <h2 className={styles.date}>
            {month} <b>{year}</b>
          </h2>
          <NotAForecast run={run} clock={clock} />
          {saysEnding && (
            <div className={styles.ending}>
              <Caption run={run} clock={clock} />
            </div>
          )}
        </div>
        {!picked && (
          <section aria-label={fact.listName}>
            <div className={styles.listHead}>
              <h3 className={styles.listName}>
                {fact.listName}{' '}
                {most.length > 0 && (
                  <InfoButton
                    beside
                    name={`${fact.listName}, ${month} ${year}`}
                    question={{ kind: 'facts', iso3: WORLD, keys: [] }}
                    known={() =>
                      behindList({
                        world,
                        topic,
                        form,
                        countries: most.map(({ iso3 }) => iso3),
                        entry,
                        when: `${month} ${year}`,
                        nameOf,
                      })
                    }
                  />
                )}
              </h3>
              {topic.number && (
                <FormSwitch topic={topic} form={form} onForm={setChosenForm} disabled={!isReady} />
              )}
            </div>
            <ol className={styles.most}>
              {most.map(({ iso3 }) => (
                <li key={iso3}>
                  <button
                    type="button"
                    onClick={() => {
                      clock.pause();
                      setPicked(iso3);
                    }}
                  >
                    <span>{nameOf(iso3)}</span>
                    {/* Each form keeps its column, so that nothing jumps when the other one ranks. */}
                    {topic.number && (
                      <span data-ranked={form === 'number'}>{inList(iso3, topic.number)}</span>
                    )}
                    <span data-ranked={fact === topic}>{inList(iso3, topic)}</span>
                  </button>
                </li>
              ))}
              {most.length === 0 && !shock && (
                <li className={styles.soft}>Nothing has moved yet.</li>
              )}
            </ol>
            {/* A low window has room for one of the two, and the top of the page names the country already. */}
            {shock && !(low && tied.length > 0) && (
              <p className={styles.because}>
                {most.length > 0
                  ? `The jobs disappear only in ${withArticle(nameOf(shock))}. It buys less from the others, so they sell less.`
                  : reached(shock)
                    ? `${capital(withArticle(nameOf(shock)))} buys too little from the others for them to feel it.`
                    : 'Nothing has reached the others yet.'}
              </p>
            )}
            {tied.length > 0 && (
              <p className={styles.tied}>
                {tiedListWords(
                  tied.map(({ iso3, held }) => ({ name: withArticle(nameOf(iso3)), held })),
                  most.length,
                )}
              </p>
            )}
            <p className={styles.soft} hidden={most.length === 0}>
              {leftOutWords(nameOf)}
            </p>
          </section>
        )}
        {/* On a tablet and a phone it stands in the band below. */}
        {!picked && !tablet && !low && <OneCountry clock={clock} />}
        {picked && (
          <section className={styles.card} aria-label={nameOf(picked)}>
            <header>
              <h3>{nameOf(picked)}</h3>
              <button
                type="button"
                className={styles.close}
                aria-label={`Close ${nameOf(picked)}`}
                onClick={() => setPicked(null)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 3.5 9 9m0-9-9 9" />
                </svg>
              </button>
            </header>
            <p className={styles.cardFact}>
              {fact.name}: <strong>{valueWords(picked)}</strong>
              {topic.number && ', '}
              {/* The last number and its (i) stay on one line. */}
              <span className={styles.together}>
                {topic.number && valueWords(picked, fact === topic ? topic.number : topic)}
                {asksWhy && (
                  <>
                    {' '}
                    <InfoButton
                      beside
                      name={`Jobs gone in ${nameOf(picked)}, ${month} ${year}`}
                      question={askAbroad(picked)}
                      derive={() =>
                        behindGone(simulator, world, {
                          iso3: picked,
                          month: entry,
                          when: `${month} ${year}`,
                          name: withArticle(nameOf(picked)),
                        })
                      }
                    />
                  </>
                )}
              </span>
            </p>
            {noteOn(picked) && <p className={styles.cardNote}>{noteOn(picked)}.</p>}
            {abroadOn(whyPicked) && <p className={styles.cardNote}>{abroadOn(whyPicked)}.</p>}
            {tied[0]?.iso3 === picked && (
              <p className={styles.cardNote}>{tiedWords(tied[0].held)}</p>
            )}
            <dl>
              {facts
                .filter(other => other.id !== topic.id)
                .slice(0, 3)
                .map(other => (
                  <div key={other.id}>
                    <dt>{inForm(other, form).name}</dt>
                    <dd>{valueWords(picked, inForm(other, form))}</dd>
                  </div>
                ))}
            </dl>
            <button
              type="button"
              className={styles.watch}
              onClick={() =>
                void navigate(
                  picked === shock || !shock
                    ? `/country/${picked}/watch?month=${entry}`
                    : `/country/${picked}/watch?within=${shock}&month=${entry}`,
                )
              }
            >
              Watch this country
            </button>
          </section>
        )}
      </div>
      <section className={styles.legend} aria-label="Colours of the map">
        <div className={styles.topicRow}>
          <label className={styles.topic}>
            <span className={styles.spoken}>Colour the map by</span>
            <select
              value={topic.id}
              disabled={!isReady}
              title={isReady ? undefined : NOT_YET}
              onChange={event => {
                const next = facts.find(({ id }) => id === event.target.value);
                if (next) {
                  setChosen(next);
                }
              }}
            >
              {facts.map(one => (
                <option key={one.id} value={one.id}>
                  {inForm(one, form).name}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
            </svg>
          </label>
          <InfoButton
            beside
            name={`Colours of the map: ${fact.name}, ${month} ${year}`}
            question={{ kind: 'facts', iso3: WORLD, keys: [] }}
            known={() => behindScale({ fact, steps, when: `${month} ${year}`, nameOf })}
          />
        </div>
        <ol className={styles.steps}>
          {mapRamp.map((colour, index) => {
            const from = fact.format(index === 0 ? steps.lowest : steps.breaks[index - 1]!);
            const to = fact.format(
              index === mapRamp.length - 1 ? steps.highest : steps.breaks[index]!,
            );
            const words =
              steps.isOpen && index === mapRamp.length - 1
                ? `${from} and more`
                : `${from} to ${to}`;
            return (
              <li key={colour} style={{ background: colour }} title={words}>
                <span className={styles.spoken}>{words}</span>
              </li>
            );
          })}
        </ol>
        <ol className={styles.ticks} aria-hidden="true">
          {stepLabels(fact.onScale ?? fact.format, steps).map((label, index, all) => {
            const at = `${(index / (all.length - 1)) * 100}%`;
            return (
              <li key={at} style={{ left: at }}>
                {label}
              </li>
            );
          })}
        </ol>
        {fact.counted && <p className={styles.soft}>{fact.counted}</p>}
        <p className={`${styles.soft} ${styles.keys}`}>
          {shock && (
            <span>
              <span className={styles.shockKey} /> Where the jobs disappear
            </span>
          )}
          <span>
            <span className={styles.none} /> No figures
          </span>
          <span>
            <span className={styles.unsure} /> Sources disagree
          </span>
          <span>
            <span className={styles.unrestKey} /> Unrest, one example of when it could happen
          </span>
        </p>
      </section>
      {!picked && !tablet && low && (
        <div className={styles.besideSwitch}>
          <OneCountry clock={clock} short />
        </div>
      )}
      {hovered && indexOf(hovered.iso3) >= 0 && (
        <div
          className={styles.label}
          aria-hidden="true"
          // Near the right edge it opens to the left, or New Zealand's would leave the screen.
          data-left={hovered.x > windowSize().width - LABEL_ROOM}
          style={{ left: hovered.x, top: hovered.y + 12 }}
        >
          <strong>{nameOf(hovered.iso3)}</strong>
          <span>{valueWords(hovered.iso3)}</span>
          {noteOn(hovered.iso3) && <span>{noteOn(hovered.iso3)}</span>}
          {/* Its line is kept free until it is known, so that the hint doesn't grow under the mouse. */}
          {linePointed && <span>{linePointed}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

interface FormProps {
  readonly topic: WorldFact;
  readonly form: Form;
  readonly onForm: (form: Form) => void;
  readonly disabled: boolean;
}

/** % | Number, in the head of the list: what is ranked and what colours the map. */
function FormSwitch({ topic, form, onForm, disabled }: FormProps) {
  return (
    <SignSwitch
      label="Rank and colour by"
      signs={(['share', 'number'] as const).map(id => {
        const { sign, inWords } = inForm(topic, id);
        return { id, sign: sign ?? '', inWords: inWords ?? '' };
      })}
      chosen={form}
      onChoose={onForm}
      disabled={disabled ? NOT_YET : undefined}
    />
  );
}

interface SwitchProps {
  readonly mode: 'map' | 'people';
  readonly onMode: (mode: 'map' | 'people') => void;
  /** The people need the whole run, to know how many places there have to be. */
  readonly disabled?: boolean;
  /** Where it stands when the people fill the stage. Bottom left on the map. */
  readonly at?: { readonly left: number; readonly top: number };
}

/** Map | People, at the lower left of a world run. */
export function MapPeopleSwitch({ mode, onMode, disabled = false, at }: SwitchProps) {
  return (
    <div
      className={styles.switch}
      role="radiogroup"
      aria-label="Show the world as"
      style={at ? { left: at.left, right: 'auto', top: at.top, bottom: 'auto' } : undefined}
    >
      {(['map', 'people'] as const).map(id => (
        <label key={id} title={disabled && mode !== id ? NOT_YET : undefined}>
          <input
            type="radio"
            name="world-view"
            checked={mode === id}
            disabled={disabled && mode !== id}
            onChange={() => onMode(id)}
          />
          <span>{id === 'map' ? 'Map' : 'People'}</span>
        </label>
      ))}
    </div>
  );
}
