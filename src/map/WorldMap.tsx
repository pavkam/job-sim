import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { pixelRatio, pointIn } from '../app/bigScreen';
import { MapScene, type Inset, type Look, type Paint, type Target } from './scene';
import { nextCountry, type Direction } from './nextCountry';
import { layersNow } from './layers';
import type { Outline } from './outlines';
import type { Point } from './projection';
import styles from './WorldMap.module.css';

interface Props {
  /** The country to fly to, or null for the whole world. */
  readonly focus: string | null;
  readonly colours: ReadonlyMap<string, Paint>;
  /** Parts of the map that are covered by panels. The map keeps its subject in the free part. */
  readonly inset: Inset;
  readonly look: Look;
  /** On a narrow screen: the world fills the height, runs over the sides and opens on this longitude and latitude. */
  readonly start?: Point | undefined;
  /** Says a country in words for a screen reader: "Portugal, 10.6 million people". */
  readonly describe: (iso3: string) => string;
  readonly onHover: (target: Target | null) => void;
  readonly onPick: (iso3: string) => void;
  /** Someone went closer to the world, or back to all of it. Must stay the same function. */
  readonly onCloser?: ((isCloser: boolean) => void) | undefined;
  /** Milliseconds over which new colours fade in. None when motion is reduced. */
  readonly fade?: number;
  /** Countries with a white outline, such as those in unrest. */
  readonly outlined?: ReadonlySet<string>;
}

const NO_MARKS: ReadonlySet<string> = new Set();

const ARROWS: Readonly<Record<string, Direction>> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
};

/** Pixels before a press becomes a push. A finger is less steady than a mouse, and hits a wider spot. */
const DRAG_FROM = { mouse: 4, touch: 10 };
const HIT = { mouse: 9, touch: 14 };

const by = (event: PointerEvent) => (event.pointerType === 'touch' ? 'touch' : 'mouse');

/** The fingers on the map, and whether they have moved it. */
interface Drag {
  readonly at: Map<number, { readonly x: number; readonly y: number }>;
  moved: boolean;
}

function motionAllowed(): boolean {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function WorldMap({
  focus,
  colours,
  inset,
  look,
  start,
  describe,
  onHover,
  onPick,
  onCloser,
  fade = 0,
  outlined = NO_MARKS,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<MapScene>(null);
  const dragRef = useRef<Drag | null>(null);
  const [outlines, setOutlines] = useState<readonly Outline[]>(
    () => layersNow()?.world.outlines ?? [],
  );
  const [failed, setFailed] = useState(false);
  const [marked, setMarked] = useState<string | null>(null);
  const { left, top, right, bottom } = inset;

  useEffect(() => {
    const element = canvasRef.current!;
    const map = new MapScene(element, look);
    sceneRef.current = map;
    const fit = () => map.resize(element.clientWidth, element.clientHeight, pixelRatio());
    const watcher = new ResizeObserver(fit);
    // Sizes and frames depend on the outlines, so the first real drawing starts here.
    const begin = () => {
      fit();
      watcher.observe(element);
    };
    if (map.outlines.length > 0) {
      begin();
    } else {
      map
        .load()
        .then(found => {
          begin();
          setOutlines(found);
        })
        .catch(() => setFailed(true));
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      void map.loadFine();
      const { x, y } = pointIn(element, event);
      map.zoomBy(Math.exp(-event.deltaY * 0.0022), x, y);
      onCloser?.(map.isCloser());
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      element.removeEventListener('wheel', onWheel);
      watcher.disconnect();
      map.stop();
      sceneRef.current = null;
    };
  }, [look, onCloser]);

  useEffect(
    () => sceneRef.current?.setColours(colours, motionAllowed() ? fade : 0),
    [colours, look, fade],
  );

  useEffect(() => sceneRef.current?.setMarked(outlined), [outlined, look]);

  useEffect(() => {
    sceneRef.current?.show(focus, { left, top, right, bottom }, motionAllowed(), start);
  }, [focus, left, top, right, bottom, look, start]);

  function mark(iso3: string | null, x: number, y: number) {
    sceneRef.current?.setHovered(iso3);
    onHover(iso3 && iso3 !== focus ? { iso3, x, y } : null);
  }

  function move(event: PointerEvent<HTMLCanvasElement>) {
    const { x, y } = pointIn(event.currentTarget, event);
    const drag = dragRef.current;
    const last = drag?.at.get(event.pointerId);
    if (drag && last) {
      const second = [...drag.at].find(([id]) => id !== event.pointerId)?.[1];
      drag.moved ||= Math.hypot(x - last.x, y - last.y) > DRAG_FROM[by(event)];
      if (!drag.moved) {
        return;
      }
      if (second) {
        // Between two fingers the place under their middle stays there.
        const wide = Math.hypot(x - second.x, y - second.y);
        const before = Math.hypot(last.x - second.x, last.y - second.y);
        void sceneRef.current?.loadFine();
        sceneRef.current?.panBy((x - last.x) / 2, (y - last.y) / 2);
        sceneRef.current?.zoomBy(
          wide / Math.max(1, before),
          (x + second.x) / 2,
          (y + second.y) / 2,
        );
        onCloser?.(sceneRef.current?.isCloser() ?? false);
      } else {
        sceneRef.current?.panBy(x - last.x, y - last.y);
      }
      drag.at.set(event.pointerId, { x, y });
      mark(null, x, y);
      return;
    }
    const iso3 = focus ? null : (sceneRef.current?.hit(x, y) ?? null);
    event.currentTarget.style.cursor = iso3 ? 'pointer' : 'default';
    setMarked(null);
    mark(iso3, x, y);
  }

  function lift({ pointerId }: PointerEvent) {
    dragRef.current?.at.delete(pointerId);
    if (dragRef.current?.at.size === 0) {
      dragRef.current = null;
    }
  }

  function release(event: PointerEvent<HTMLCanvasElement>) {
    const { x, y } = pointIn(event.currentTarget, event);
    const drag = dragRef.current;
    lift(event);
    const iso3 = drag && !drag.moved ? sceneRef.current?.hit(x, y, HIT[by(event)]) : null;
    if (iso3 && iso3 !== focus) {
      mark(null, x, y);
      onPick(iso3);
    }
  }

  function press(event: KeyboardEvent<HTMLCanvasElement>) {
    const direction = ARROWS[event.key];
    if (direction) {
      event.preventDefault();
      const next = nextCountry(outlines, marked ?? focus, direction);
      const at = next ? sceneRef.current?.positionOf(next) : null;
      if (next) {
        setMarked(next);
        mark(next, at?.[0] ?? 0, at?.[1] ?? 0);
      }
    } else if ((event.key === 'Enter' || event.key === ' ') && marked) {
      event.preventDefault();
      mark(null, 0, 0);
      setMarked(null);
      onPick(marked);
    }
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className={styles.map}
        data-part="map"
        data-alone={focus !== null}
        // Zoomed in, the world stays in its room and never runs under the text.
        style={
          start && { clipPath: focus ? `inset(${top}px 0 0)` : `inset(${top}px 0 ${bottom}px)` }
        }
        tabIndex={0}
        role="application"
        aria-label="World map. Move between countries with the arrow keys and open one with Enter."
        aria-describedby="map-country"
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const { x, y } = pointIn(event.currentTarget, event);
          dragRef.current ??= { at: new Map(), moved: false };
          dragRef.current.at.set(event.pointerId, { x, y });
          // A second finger zooms. It never opens a country.
          dragRef.current.moved ||= dragRef.current.at.size > 1;
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={lift}
        onPointerLeave={() => mark(null, 0, 0)}
        onBlur={() => {
          setMarked(null);
          mark(null, 0, 0);
        }}
        onKeyDown={press}
      />
      <p id="map-country" className={styles.spoken} aria-live="polite">
        {marked ? describe(marked) : ''}
      </p>
      {failed && (
        <p className={styles.failed} role="alert">
          The map could not be loaded. Check your connection and reload the page.
        </p>
      )}
    </>
  );
}
