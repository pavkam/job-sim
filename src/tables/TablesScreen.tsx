import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { WORLD, type Country, type FactRecord, type Iso3, type Taxonomy } from '../contract';
import { placeOf } from '../app/bigScreen';
import { CountrySearch } from '../app/CountrySearch';
import { matches } from '../app/findCountries';
import { ReligionNote } from '../app/ReligionNote';
import { taxonomyOf, useCountries, useCountry, useLoaded, useSimulator } from '../app/simulator';
import { QualityMark } from '../provenance/QualityMark';
import { QUALITY_WORDS } from '../provenance/words';
import { trim, type Row } from './cells';
import { tableCsv, type Records } from './csv';
import { TableView } from './TableView';
import { FIRST_COUNTRY } from './first';
import { COUNTRIES_TABLE, countryRows, emptyWords, RELIGION, TABLES } from './tables';
import { articleOf } from './text';
import styles from './Tables.module.css';

const ENTRIES = [...TABLES, COUNTRIES_TABLE];
const SECTIONS = ['People', 'Economy', 'World'] as const;
const NONE: readonly Country[] = [];

export function TablesScreen() {
  const { table = TABLES[0]!.id, iso3 = FIRST_COUNTRY } = useParams();
  const simulator = useSimulator();
  const taxonomy = useLoaded(useMemo(() => taxonomyOf(simulator), [simulator]));
  const { value: countries = NONE, failed: noList } = useCountries();
  const { value: country, failed } = useCountry(iso3);
  const definition = TABLES.find(({ id }) => id === table);
  const screenRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLElement>(null);

  // On a phone the page scrolls: another table starts at its top, with its name in sight in the list.
  useEffect(() => {
    screenRef.current?.scrollTo(0, 0);
  }, [table, iso3]);
  useEffect(() => {
    const list = listRef.current;
    const chosen = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && chosen) {
      const [box, room] = [placeOf(chosen), placeOf(list)];
      list.scrollBy(box.left - room.left - (room.width - box.width) / 2, 0);
    }
  }, [table]);

  return (
    <main ref={screenRef} className={styles.screen}>
      <nav ref={listRef} className={styles.list} aria-label="Tables">
        {SECTIONS.map(section => (
          <section key={section}>
            <h2>{section}</h2>
            {ENTRIES.filter(entry => entry.section === section).map(({ id, name }) => (
              <Link
                key={id}
                to={`/tables/${id}/${iso3}`}
                aria-current={id === table ? 'page' : undefined}
              >
                {name}
              </Link>
            ))}
          </section>
        ))}
      </nav>
      {(failed ?? noList ?? taxonomy.failed) && (
        <p role="alert" className={styles.page}>
          The numbers for this table could not be loaded. Try again, or pick another country.
        </p>
      )}
      {table === COUNTRIES_TABLE.id
        ? countries.length > 0 && <Countries countries={countries} />
        : definition &&
          country &&
          taxonomy.value && (
            <OfCountry
              key={`${table} ${iso3}`}
              definition={definition}
              country={country}
              countries={countries}
              taxonomy={taxonomy.value}
            />
          )}
    </main>
  );
}

interface OfCountryProps {
  readonly definition: (typeof TABLES)[number];
  readonly country: Country;
  readonly countries: readonly Country[];
  readonly taxonomy: Taxonomy;
}

function OfCountry({ definition, country, countries, taxonomy }: OfCountryProps) {
  const navigate = useNavigate();
  const { id, title, explain, members } = definition;
  const [before, after] = title;
  const name = country.iso3 === WORLD ? 'whole world' : country.name;
  const { columns, rows, missing, away, groupsOnly, without } = useMemo(
    () => trim(definition.columns, definition.rows(country, taxonomy)),
    [definition, country, taxonomy],
  );
  const nameOf = () => country.name;
  const note = id === RELIGION && (
    <p className={styles.note}>
      <ReligionNote />
    </p>
  );
  // A column that was left out takes its place in the order with it.
  const first =
    definition.first === undefined
      ? undefined
      : columns.indexOf(definition.columns[definition.first]!);

  return (
    <div className={styles.page}>
      <header>
        <div>
          <h1>
            {before}
            {articleOf(name)}
            <CountryButton
              name={name}
              countries={countries}
              onPick={iso3 => void navigate(`/tables/${id}/${iso3}`)}
            />
            {after}
          </h1>
          <p>
            {[
              explain,
              ...columns.map(({ note }) => note),
              ...away,
              groupsOnly.length > 0 && `Known only for whole groups: ${groupsOnly.join(', ')}.`,
              columns.length > 0 && missing.length > 0 && `No numbers yet: ${missing.join(', ')}.`,
              columns.length > 0 &&
                without > 0 &&
                `${without} ${without === 1 ? `${members[0]} has` : `${members[1]} have`} no number here.`,
            ]
              .filter(Boolean)
              .join(' ')}
          </p>
        </div>
        {columns.length > 0 && (
          <Download
            fileName={`${id}-${country.iso3}`}
            make={records => tableCsv(columns, rows, nameOf, records)}
            rows={rows}
          />
        )}
      </header>
      {columns.length > 0 ? (
        <div className={styles.scroll} tabIndex={-1}>
          <TableView
            caption={`${before}${articleOf(name)}${name}${after}`}
            nameOfRows={definition.head}
            columns={columns}
            rows={rows}
            first={first === -1 ? undefined : first}
            placed={row => `${row.name}, ${country.name}`}
          />
          {note}
        </div>
      ) : (
        <p className={styles.empty}>
          {(definition.empty ?? emptyWords)(`${articleOf(name)}${name}`)}
        </p>
      )}
      {columns.length === 0 && note}
      <Marks />
    </div>
  );
}

function Countries({ countries }: { readonly countries: readonly Country[] }) {
  const [typed, setTyped] = useState('');
  const { columns, title, head, explain, id, first } = COUNTRIES_TABLE;
  const all = useMemo(
    () => countryRows(countries.filter(({ iso3 }) => iso3 !== WORLD)),
    [countries],
  );
  const rows = useMemo(
    () =>
      typed.trim() === ''
        ? all
        : all
            .map(row => ({
              ...row,
              members: row.members.filter(({ name }) => matches(name, typed)),
            }))
            .filter(({ members }) => members.length > 0),
    [all, typed],
  );
  const placeOf = (iso3: Iso3) => countries.find(country => country.iso3 === iso3)?.name ?? iso3;

  return (
    <div className={styles.page}>
      <header>
        <div>
          <h1>{title[0]}</h1>
          <p>{explain}</p>
        </div>
        <input
          type="search"
          className={styles.find}
          placeholder="Find a country"
          aria-label="Find a country"
          value={typed}
          onChange={event => setTyped(event.target.value)}
        />
        <Download
          fileName={id}
          make={records => tableCsv(columns, rows, placeOf, records)}
          rows={rows}
        />
      </header>
      <div className={styles.scroll} tabIndex={-1}>
        <TableView
          caption={title[0]}
          nameOfRows={head}
          columns={columns}
          rows={rows}
          first={first}
          placed={row => row.name}
          linkOf={row => `/country/${row.id}`}
        />
        {rows.length === 0 && <p className={styles.empty}>No country has this name.</p>}
      </div>
      <Marks />
    </div>
  );
}

function Marks() {
  return (
    <footer className={styles.marks}>
      {(['measured', 'modelled', 'estimated'] as const).map(quality => (
        <span key={quality}>
          <QualityMark quality={quality} />
          {QUALITY_WORDS[quality]}
        </span>
      ))}
      <span>
        ≈ marks our own estimates where they stand; the mark at the end is for the other numbers of
        the row. Click a row to see where its numbers come from.
      </span>
    </footer>
  );
}

interface CountryButtonProps {
  readonly name: string;
  readonly countries: readonly Country[];
  readonly onPick: (iso3: Iso3) => void;
}

/** The country in the title, which opens the search. */
function CountryButton({ name, countries, onPick }: CountryButtonProps) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = (event: Event) => {
      const key = event instanceof KeyboardEvent;
      if (key ? event.key === 'Escape' : !boxRef.current?.contains(event.target as Node)) {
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

  return (
    <span ref={boxRef} className={styles.country}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${name}. Choose another country`}
        onClick={() => setOpen(!open)}
      >
        {name}
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>
      {open && (
        <span className={styles.search}>
          <CountrySearch countries={countries} opens="down" autoFocus onPick={onPick} />
        </span>
      )}
    </span>
  );
}

interface DownloadProps {
  readonly fileName: string;
  readonly rows: readonly Row[];
  readonly make: (records: Records) => string;
}

/** Every number with its source, year and quality. The records are only loaded for this. */
function Download({ fileName, rows, make }: DownloadProps) {
  const simulator = useSimulator();
  const [state, setState] = useState<'ready' | 'busy' | 'failed'>('ready');

  async function save() {
    setState('busy');
    try {
      const wanted = new Map<Iso3, Set<string>>();
      for (const row of rows.flatMap(one => [one, ...one.members])) {
        if (row.iso3) {
          const keys = wanted.get(row.iso3) ?? new Set();
          row.cells.forEach(cell => cell?.keys.forEach(key => keys.add(key)));
          wanted.set(row.iso3, keys);
        }
      }
      const records = await Promise.all(
        [...wanted].map(async ([iso3, keys]) => {
          const { facts } = await simulator.explain({ kind: 'facts', iso3, keys: [...keys] });
          return [iso3, new Map(facts.map((fact: FactRecord) => [fact.key, fact]))] as const;
        }),
      );
      const link = document.createElement('a');
      // The mark at the start tells spreadsheets that the text is UTF-8.
      const url = URL.createObjectURL(
        new Blob(['\ufeff', make(new Map(records))], { type: 'text/csv;charset=utf-8' }),
      );
      link.href = url;
      link.download = `${fileName}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      setState('ready');
    } catch {
      setState('failed');
    }
  }

  return (
    <button
      type="button"
      className={styles.download}
      disabled={state === 'busy'}
      onClick={() => void save()}
    >
      {
        { ready: 'Download as CSV', busy: 'Getting the sources', failed: 'Failed. Try again' }[
          state
        ]
      }
    </button>
  );
}
