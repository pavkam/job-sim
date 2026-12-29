import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import type { Country } from '../contract';
import styles from './CountrySearch.module.css';
import { findCountries } from './findCountries';

interface Props {
  readonly countries: readonly Country[];
  readonly onPick: (iso3: string) => void;
  /** Above the field when that stands at the bottom, or, on a phone, over the whole screen with every country in it. */
  readonly opens: 'up' | 'down' | 'screen';
  readonly autoFocus?: boolean;
}

export function CountrySearch({ countries, onPick, opens, autoFocus = false }: Props) {
  const id = useId();
  const [typed, setTyped] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const found = useMemo(
    () =>
      typed.trim() === '' && opens === 'screen'
        ? countries.toSorted((a, b) => a.name.localeCompare(b.name, 'en'))
        : findCountries(countries, typed),
    [countries, typed, opens],
  );
  const shown = open && (typed.trim() !== '' || opens === 'screen');
  /** With nothing typed yet, Enter must not open the first country of all. */
  const chosen = typed.trim() === '' ? undefined : found[active];

  function pick(country: Country | undefined) {
    if (country) {
      setTyped('');
      setOpen(false);
      onPick(country.iso3);
    }
  }

  function press(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((active + step + found.length) % Math.max(1, found.length));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      pick(chosen);
    } else if (event.key === 'Escape' && shown) {
      event.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div className={styles.search} data-opens={opens} data-open={shown}>
      <svg className={styles.lens} viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="5.75" />
        <path d="m13 13 4.5 4.5" />
      </svg>
      <input
        className={styles.field}
        type="text"
        role="combobox"
        aria-label="Find a country"
        aria-expanded={shown}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={shown && chosen ? `${id}-${chosen.iso3}` : undefined}
        placeholder="Find a country"
        autoComplete="off"
        spellCheck={false}
        autoFocus={autoFocus}
        value={typed}
        onChange={event => {
          setTyped(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={press}
      />
      {opens === 'screen' && shown && (
        // The field loses the focus, and with it the list closes.
        <button type="button" className={styles.cancel}>
          Cancel
        </button>
      )}
      <ul
        id={`${id}-list`}
        className={styles.list}
        role="listbox"
        aria-label="Countries"
        hidden={!shown}
      >
        {found.map((country, index) => (
          <li
            key={country.iso3}
            id={`${id}-${country.iso3}`}
            role="option"
            aria-selected={country === chosen}
            className={styles.entry}
            // The press must not take the focus from the field, or the list closes before the click.
            onPointerDown={event => event.preventDefault()}
            onPointerMove={() => setActive(index)}
            onClick={() => pick(country)}
          >
            {country.name}
          </li>
        ))}
        {found.length === 0 && (
          <li className={styles.nothing}>No country found. Check the spelling.</li>
        )}
      </ul>
    </div>
  );
}
