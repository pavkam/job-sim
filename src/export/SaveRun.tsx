import { useEffect, useId, useRef, useState } from 'react';
import { useLocation, useMatch } from 'react-router';
import { MenuIcon } from '../app/MenuIcon';
import { withArticle } from '../app/names';
import { useCountries, useSimulator } from '../app/simulator';
import { rangeFor } from '../stage/runs';
import { WORLD } from '../contract';
import { billLine, answerName, fileName } from './names';
import { billOf, billParts, debtRange } from '../policies/bill';
import { withoutPolicy } from '../provenance/difference';
import { runFor } from '../stage/runs';
import { countsSpending } from '../app/facts';
import { differenceFor } from '../policies/useAnswers';
import type { MetricId, PlaceId, Run, Simulator } from '../contract';
import { linkTo } from '../share/link';
import { useArrival } from '../share/arrival';
import { STAMP } from '../share/stamp';
import { runCsv } from './csv';
import { useCurrentRun, type Beside } from './current';
import { isGuessed, STARTS_FROM } from '../stage/guessed';
import { drawSlide, shockWords, SLIDE, slideFonts } from './slide';
import styles from './export.module.css';

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The ranges take seconds unless the page has them already; the picture waits for them only this long, together. */
const PATIENCE_MS = 8000;

const inTime = <T,>(wanted: Promise<T | undefined> | undefined, late: Promise<undefined>) =>
  wanted ? Promise.race([wanted.catch(() => undefined), late]) : undefined;

/** Places that rest on studies from richer countries, as the stage marks them "likely fewer" in poorer ones. */
async function borrowedPlaces(
  simulator: Simulator,
  run: Run,
  poorer: boolean,
): Promise<readonly PlaceId[]> {
  if (!poorer) {
    return [];
  }
  const ids: readonly PlaceId[] = ['ill', 'crime', 'diedEarly'];
  const found = await Promise.all(
    ids.map(async id => {
      const { effects } = await simulator.explain({
        kind: 'simulated',
        scenario: run.scenario,
        month: run.months,
        figure: { of: 'people', id },
      });
      return effects.some(({ borrowed }) => borrowed) ? [id] : [];
    }),
  );
  return found.flat();
}

/** "Save this run" in the top bar on Watch: every month as a table, or this month as a picture for a slide. */
export function SaveRun({ className = '' }: { readonly className?: string | undefined }) {
  const watch = useMatch('/country/:iso3/watch');
  const abroad = useMatch('/country/:iso3/abroad');
  const run = useCurrentRun(state => state.run);
  const beside = useCurrentRun(state => state.beside);
  return (watch ?? abroad) && run ? (
    <Menu run={run} beside={beside} className={className} abroad={abroad !== null} />
  ) : null;
}

interface MenuProps {
  readonly run: Run;
  readonly beside: Beside | null;
  readonly className: string;
  /** The whole world with the shock in the run's own country. */
  readonly abroad: boolean;
}

function Menu({ run, beside, className, abroad }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const id = useId();
  const { pathname, search } = useLocation();
  const simulator = useSimulator();
  // A country inside the world has none, and that of the whole world is too rough for a picture without words (DESIGN.md).
  const ranged =
    !abroad && run.scenario.where !== WORLD && !new URLSearchParams(search).has('within');
  const { value: countries } = useCountries();
  const where = run.scenario.where;
  const name = countries?.find(country => country.iso3 === where)?.name ?? where;
  const place =
    where === WORLD
      ? 'The whole world'
      : abroad
        ? `The whole world, with the shock in ${withArticle(name)}`
        : name;

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === 'Escape') {
          setOpen(false);
          rootRef.current?.querySelector('button')?.focus();
        }
      } else if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  /** The month on screen when the menu opened, so that the picture shows what was seen, also while it plays on. */
  const seenRef = useRef(0);
  const month = () => seenRef.current;

  const saveTable = () => {
    const csv = runCsv(run, {
      place,
      shock: shockWords(run),
      saved: today(),
      dataVersion: STAMP,
      link: linkTo(pathname, search, month()),
    });
    download(
      new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }),
      fileName(run, 0, 'csv'),
    );
    setOpen(false);
  };

  const savePicture = async () => {
    setBusy(true);
    try {
      await slideFonts();
      const canvas = document.createElement('canvas');
      canvas.width = SLIDE.width;
      canvas.height = SLIDE.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }
      const at = month();
      const country = countries?.find(({ iso3 }) => iso3 === where);
      const level = country?.incomeLevel.toLowerCase() ?? '';
      // Beside another run there is no range, as on the screen.
      const compared = answerName(run) ? null : beside;
      const borrowed = await borrowedPlaces(
        simulator,
        run,
        ranged && level !== '' && !level.startsWith('high'),
      ).catch(() => []);
      const shown = new URLSearchParams(search).has('within') ? pathname.split('/')[2] : undefined;
      const records = await simulator
        .country(abroad ? WORLD : (shown ?? where))
        .catch(() => undefined);
      const guessed = records
        ? (Object.keys(STARTS_FROM) as MetricId[]).filter(id => isGuessed(records, id))
        : [];
      const answer = answerName(run);
      // With an answer: the same run without it, and the bill.
      const other = answer
        ? await runFor(simulator, withoutPolicy(run.scenario)).catch(() => undefined)
        : undefined;
      const late = new Promise<undefined>(resolve =>
        setTimeout(() => resolve(undefined), PATIENCE_MS),
      );
      const [ranges, difference] = await Promise.all([
        inTime(ranged && !compared ? rangeFor(simulator, run.scenario) : undefined, late),
        inTime(other && differenceFor(simulator, run.scenario, other.scenario), late),
      ]);
      const bill = other && {
        ...billOf(run, other),
        debt: billParts(run, other).debt,
      };
      drawSlide(
        ctx,
        run,
        at,
        {
          place,
          shock: shockWords(run),
          saved: today(),
          dataVersion: STAMP,
          ...(answer && { answer }),
          other: compared ? compared.run : other,
          otherName: compared?.name,
          guessed,
          bill: bill && billLine(bill.paid, bill.debt, bill.until, debtRange(difference, other)),
          borrowed,
          bySpending: where !== WORLD && countsSpending(country),
          rangeless: !ranged,
          rangePending: ranged && !compared && !ranges,
        },
        ranges,
      );
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (blob) {
        download(blob, fileName(run, at, 'png'));
      }
    } finally {
      setBusy(false);
      setOpen(false);
    }
  };

  return (
    <span ref={rootRef} className={styles.save}>
      <button
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          seenRef.current = Math.min(run.months, useArrival.getState().month);
          setOpen(!open);
        }}
      >
        <MenuIcon name="save" />
        Save this run
      </button>
      {open && (
        <span id={id} className={styles.menu} role="group" aria-label="Save this run">
          <button type="button" autoFocus onClick={saveTable}>
            <strong>Every month as a table</strong>
            <span>CSV for a spreadsheet, with what it shows and the data version</span>
          </button>
          <button
            type="button"
            aria-disabled={busy}
            aria-busy={busy}
            onClick={busy ? undefined : () => void savePicture()}
          >
            <strong>{busy ? 'Making the picture' : 'This month as a picture'}</strong>
            <span aria-live="polite">
              {busy
                ? 'Up to 10 seconds, to work out how sure the numbers are. Then it downloads.'
                : 'PNG for a slide, 1920 x 1080, with legend and sources'}
            </span>
          </button>
        </span>
      )}
    </span>
  );
}
