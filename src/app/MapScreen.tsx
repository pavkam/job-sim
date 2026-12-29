import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMatch, useNavigate } from 'react-router';
import { WORLD, type Country } from '../contract';
import { color, mapNone, mapRamp } from '../design/tokens';
import type { Inset, Look, Target } from '../map/scene';
import { WorldMap } from '../map/WorldMap';
import { windowSize } from './bigScreen';
import { CountryPanel } from './CountryPanel';
import { formatPeople } from './format';
import { colourBy, MAP_TOPICS, readTopic, type MapTopic } from './mapTopics';
import { MapLegend } from './MapLegend';
import { MapQuestion } from './MapQuestion';
import { useCountries } from './simulator';
import { WorldIntro } from './WorldIntro';
import styles from './MapScreen.module.css';

const LOOK: Look = {
  ground: color.deep,
  none: mapNone,
  chosen: color.sun,
  noneLine: mapRamp[0],
  region: 'rgb(67 91 100 / 0.35)',
  hatch: 'rgb(13 59 69 / 0.38)',
};

/** Room for the text at the lower left, so that it never touches South America. */
const WORLD_INSET: Inset = { left: 130, top: 56, right: 0, bottom: 96 };
const NARROW_WORLD_INSET: Inset = { ...WORLD_INSET, left: 178 };
/** From this size on a question stands in the sea below Africa, and the map a little higher for it. */
const ASKS = { width: 1280, height: 700, lift: 0.045 };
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

/** Where a chosen country stands: left of its figures, or in a narrow window above them, beside its name. */
function countryInset(width: number, height: number): Inset {
  if (width > STACKED) {
    return { left: 24, top: 152, right: Math.round(width / 2) + 24, bottom: 48 };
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
  const [isCloser, setIsCloser] = useState(false);
  if (place !== iso3) {
    setPlace(iso3);
    setHasFlown(true);
    setIsCloser(false);
  }
  const [topic, setTopic] = useState<MapTopic>(MAP_TOPICS[0]!);
  const [hovered, setHovered] = useState<Target | null>(null);
  const { width, height } = useWindowSize();

  const places = useMemo(() => countries.filter(country => country.iso3 !== WORLD), [countries]);
  const colouring = useMemo(() => colourBy(topic, places), [topic, places]);
  const isPhone = width <= PHONE;
  const { roomRef, room } = useRoom(isPhone && iso3 === null);
  const asks = width >= ASKS.width && height >= ASKS.height;
  const worldInset = room && isPhone ? room : width < 1200 ? NARROW_WORLD_INSET : WORLD_INSET;
  const inset = useMemo<Inset>(() => {
    if (iso3) {
      return countryInset(width, height);
    }
    const lift = asks ? Math.round(height * ASKS.lift) : 0;
    return { ...worldInset, top: worldInset.top - lift, bottom: worldInset.bottom + lift };
  }, [iso3, width, height, worldInset, asks]);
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
        onCloser={setIsCloser}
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
          <WorldIntro countries={countries} onPick={pick} isPhone={isPhone} isAsked={asks} />
          {asks && <MapQuestion isAway={isCloser} />}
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
