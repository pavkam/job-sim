import { useState } from 'react';
import { formatValue } from '../app/format';
import { partName, type RecordKind } from './groups';
import { isSplit } from './plain';
import { RecordEntry } from './RecordEntry';
import styles from './RecordEntry.module.css';

interface Props {
  readonly kind: RecordKind;
  /** Its numbers are there at once. */
  readonly opened: boolean;
}

/** Parts of a total, which the two tenths of a fifth share. Everything else that comes in fifths is a rate, the same for both. */
const AMOUNTS: ReadonlySet<string> = new Set(['tax_share_by_band', 'consumption_share_by_band']);

/** Many numbers of one kind: a title, and behind it every number with its own source and checks. */
export function RecordKindEntry({ kind, opened }: Props) {
  const [open, setOpen] = useState(opened);
  const { name, line, records } = kind;
  return (
    <li className={styles.entry}>
      <details open={open} onToggle={event => setOpen(event.currentTarget.open)}>
        <summary className={styles.kind}>
          <span>{name}</span>
          <small>{line}</small>
        </summary>
        {open && records.some(isSplit) && (
          <p className={styles.split}>
            The source counts in fifths of the people.{' '}
            {records.some(({ indicator }) => AMOUNTS.has(indicator))
              ? 'We divide each fifth between its two tenths by their income, as if both paid or spent the same part of it.'
              : 'So the two tenths of a fifth always show the same. In truth they differ.'}
          </p>
        )}
        {open && (
          <ul className={styles.parts}>
            {records.map(record => (
              <Part key={`${record.iso3} ${record.key} ${record.year}`} {...{ kind, record }} />
            ))}
          </ul>
        )}
      </details>
    </li>
  );
}

function Part({
  kind,
  record,
}: Pick<Props, 'kind'> & { readonly record: RecordKind['records'][number] }) {
  const [open, setOpen] = useState(false);
  const name = partName(kind, record);
  if (open) {
    return <RecordEntry record={record} name={name} />;
  }
  const { value, unit, quality } = record;
  return (
    <li>
      <button
        type="button"
        className={styles.part}
        aria-expanded={false}
        onClick={() => setOpen(true)}
      >
        <span>{name}</span>
        <strong>
          {(quality === 'estimated' || isSplit(record)) && '≈ '}
          {formatValue(value, unit)}
        </strong>
      </button>
    </li>
  );
}
