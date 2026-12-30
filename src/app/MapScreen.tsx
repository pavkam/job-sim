import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useMatch, useNavigate } from 'react-router';
import { WORLD, type Country } from '../contract';
import { color, mapNone, mapRamp } from '../design/tokens';
import type { Inset, Look, Target } from '../map/scene';
import { WorldMap } from '../map/WorldMap';
import { windowSize } from './bigScreen';
import { CountryPanel, HIGH } from './CountryPanel';
import { CountrySearch } from './CountrySearch';
import { formatPeople } from './format';
import { colourBy, MAP_TOPICS, readTopic, type MapTopic } from './mapTopics';
import { MapLegend } from './MapLegend';
import { MenuIcon } from './MenuIcon';
import { NAME } from './name';
import { useCountries } from './simulator';
import styles from './MapScreen.module.css';

const LOOK: Look = {
  ground: color.deep,
  none: mapNone,
  chosen: color.sun,
  noneLine: mapRamp[0],
  region: 'rgb(67 91 100 / 0.35)',
  hatch: 'rgb(13 59 69 / 0.38)',
};

/** Nothing stands over the map but the bar above and, in the sea below, the search and the legend. */
const WORLD_INSET: Inset = { left: 24, top: 56, right: 24, bottom: 88 };
const NONE: readonly Country[] = [];
/** As in the style sheets. */
const PHONE = 640;
const STACKED = 1024;
/** Longitude and latitude in the middle of a phone: Europe and Africa. */
const PHONE_START = [14, 10] as const;

function useWindowSize() {
  const [size, setSize] = useState(windowSize);
  useEffect(() => {
    const update = () => setSize(windowSize());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return size;
}

/** Below this height the ground above the figures is lower, or the last kind of work hides behind the button. As in the styles. */
const LOW = 800;
/** The figures beside a country are never wider. As in CountryPanel.module.css. */
const PANEL = 960;
/** What makes the country different stands under it, as in CountryPanel.tsx. */
const DIFFERENT = 280;

/** Where a chosen country stands: left of its figures, or in a narrow window above them, beside its name. */
function countryInset(width: number, height: number): Inset {
  if (width > STACKED) {
    return {
      left: 24,
      top: 152,
      right: Math.round(Math.min(width / 2, PANEL)) + 24,
      bottom: height >= HIGH ? DIFFERENT : 48,
    };
  }
  const ground = width <= PHONE ? 192 : height <= LOW ? 208 : 240;
  return { left: Math.round(width * 0.52), top: 60, right: 16, bottom: height - ground + 12 };
}

/** On a phone the map has the room that the text and the legend leave between them. */
function useRoom(isPhone: boolean) {
  const roomRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<Inset | null>(null);
  useEffect(() => {
    const element = roomRef.current;
    const screen = element?.offsetParent;
    if (!isPhone || !element || !screen) {
      return undefined;
    }
    const watcher = new ResizeObserver(() => {
      const top = element.offsetTop;
      const bottom = screen.clientHeight - top - element.offsetHeight;
      setRoom({ left: 0, top, right: 0, bottom });
    });
    watcher.observe(element);
    watcher.observe(screen);
    return () => watcher.disconnect();
  }, [isPhone]);
  return { roomRef, room };
}

/** The world map, and one country on the same map with its summary beside it. */
export function MapScreen() {
  const navigate = useNavigate();
  const iso3 = useMatch('/country/:iso3')?.params.iso3 ?? null;
  const { value: countries = NONE } = useCountries();
  /** The first place is there with the screen. To every later one the map flies. */
  const [place, setPlace] = useState(iso3);
  const [hasFlown, setHasFlown] = useState(false);
  if (place !== iso3) {
    setPlace(iso3);
    setHasFlown(true);
  }
  const [topic, setTopic] = useState<MapTopic>(MAP_TOPICS[0]!);
  const [hovered, setHovered] = useState<Target | null>(null);
  const { width, height } = useWindowSize();

  const places = useMemo(() => countries.filter(country => country.iso3 !== WORLD), [countries]);
  const colouring = useMemo(() => colourBy(topic, places), [topic, places]);
  const isPhone = width <= PHONE;
  const { roomRef, room } = useRoom(isPhone && iso3 === null);
  const worldInset = isPhone ? (room ?? WORLD_INSET) : WORLD_INSET;
  const inset = useMemo<Inset>(
    () => (iso3 ? countryInset(width, height) : worldInset),
    [iso3, width, height, worldInset],
  );
  const find = (code: string) => places.find(country => country.iso3 === code);
  const pick = useCallback((next: string) => void navigate(`/country/${next}`), [navigate]);
  const under = hovered && find(hovered.iso3);

  function lines(country: Country): string[] {
    const people = country.facts.population;
    const reading = readTopic(topic, country);
    return [
      people ? `${formatPeople(people.value)} people` : 'People: no number yet',
      reading
        ? `${reading.estimated ? '≈ ' : ''}${topic.phrase(topic.format(reading.value))}${reading.spending ? '. Counted by what people spend, which looks more equal than what they earn' : ''}`
        : `${topic.name}: no number yet`,
    ];
  }

  return (
    <main className={styles.screen}>
      <WorldMap
        focus={iso3 === WORLD ? null : iso3}
        colours={colouring.paints}
        inset={inset}
        look={LOOK}
        start={isPhone ? PHONE_START : undefined}
        describe={code => {
          const country = find(code);
          return country
            ? [country.name, ...lines(country)].join(', ')
            : 'No figures for this place';
        }}
        onHover={setHovered}
        onPick={code => {
          if (find(code)) {
            pick(code);
          }
        }}
      />
      {iso3 ? (
        <CountryPanel key={iso3} iso3={iso3} flies={hasFlown} />
      ) : (
        <div className={styles.world} data-part="words">
          <h1 className={styles.spoken}>{NAME}. Choose a country</h1>
          <div className={styles.find} data-map-clear>
            <CountrySearch countries={countries} onPick={pick} opens={isPhone ? 'screen' : 'up'} />
            <Link
              to={`/country/${WORLD}`}
              className={styles.whole}
              aria-label="The whole world at once"
              title="The whole world at once"
            >
              <MenuIcon name="globe" className="" />
            </Link>
          </div>
          <div ref={roomRef} className={styles.room} />
          <MapLegend
            topic={topic}
            colouring={colouring}
            onTopic={setTopic}
            marked={hovered ? colouring.paints.get(hovered.iso3)?.colour : undefined}
          />
        </div>
      )}
      {hovered && under && (
        <div
          className={styles.label}
          aria-hidden="true"
          data-side={hovered.x > width - 320 ? 'left' : 'right'}
          style={{ left: hovered.x, top: hovered.y }}
        >
          <strong>{under.name}</strong>
          {lines(under).map(line => (
            <span key={line}>{line}</span>
          ))}
        </div>
      )}
    </main>
  );
}
