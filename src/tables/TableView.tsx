import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { isGroup, type FactKey } from '../contract';
import { groupColor } from '../design/tokens';
import { useSheet } from '../provenance/openSheet';
import { QualityMark } from '../provenance/QualityMark';
import { FigureIcon } from '../stage/FigureIcon';
import {
  largest,
  markedNumber,
  rowMark,
  sortRows,
  type Column,
  type Row,
  type Sorting,
} from './cells';
import { behindRegion } from './region';
import { tableNumber } from './text';
import styles from './Tables.module.css';

interface Props {
  readonly caption: string;
  readonly nameOfRows: string;
  readonly columns: readonly Column[];
  readonly rows: readonly Row[];
  readonly first?: number | undefined;
  /** Of a row, for the title of the sheet: "Office and clerical, Portugal". */
  readonly placed: (row: Row) => string;
  /** Makes the names of the members links. */
  readonly linkOf?: (row: Row) => string;
}

/** A table in groups. A click on a header sorts, a click on a row shows where its numbers come from. */
export function TableView(props: Props) {
  const { caption, nameOfRows, columns, rows, first } = props;
  const [sorting, setSorting] = useState<Sorting | undefined>(
    first === undefined ? undefined : { column: first, order: 'down' },
  );
  const sorted = useMemo(() => sortRows(rows, sorting), [rows, sorting]);
  const most = useMemo(() => columns.map((_, index) => largest(rows, index)), [columns, rows]);
  const heads = [{ name: nameOfRows, bar: true }, ...columns];

  /** Largest first, then smallest first, then as the table was. Names begin with A. */
  function sortBy(column: number) {
    const [one, other] = column < 0 ? (['up', 'down'] as const) : (['down', 'up'] as const);
    if (sorting?.column !== column) {
      setSorting({ column, order: one });
    } else if (sorting.order === one) {
      setSorting({ column, order: other });
    } else {
      setSorting(undefined);
    }
  }

  return (
    <table className={styles.table} data-few={columns.length < 4}>
      <caption className={styles.spoken}>{caption}</caption>
      <thead>
        <tr>
          {heads.map(({ name, bar }, index) => {
            const order = sorting?.column === index - 1 ? sorting.order : undefined;
            return (
              <th
                key={name}
                scope="col"
                data-left={bar}
                aria-sort={order && (order === 'down' ? 'descending' : 'ascending')}
              >
                <button type="button" onClick={() => sortBy(index - 1)}>
                  {name}
                  {order && <span aria-hidden="true">{order === 'down' ? ' ↓' : ' ↑'}</span>}
                </button>
              </th>
            );
          })}
          <th scope="col">Source</th>
        </tr>
      </thead>
      {sorted.map(row => (
        <tbody key={row.id}>
          <Line {...props} row={row} most={most} ranked={sorting?.column} head />
          {row.members.map(member => (
            <Line key={member.id} {...props} row={member} most={most} ranked={sorting?.column} />
          ))}
        </tbody>
      ))}
    </table>
  );
}

interface LineProps extends Props {
  readonly row: Row;
  readonly most: readonly number[];
  /** The column that gives the order. Its numbers stand out. */
  readonly ranked: number | undefined;
  readonly head?: boolean;
}

function Line({ row, columns, most, ranked, placed, linkOf, head = false }: LineProps) {
  const open = useSheet();
  const known = row.cells.filter(cell => !!cell);
  const { iso3 } = row;
  const group = head && isGroup(row.id) ? row.id : undefined;
  const keys: FactKey[] = [...new Set(known.flatMap(cell => cell.keys))];

  const quality = rowMark(known.map(cell => cell.quality));

  function show() {
    if (!iso3) {
      open(behindRegion(row, columns));
      return;
    }
    open({
      name: placed(row),
      what: [
        'The numbers of this row.',
        row.note,
        ...columns.filter((_, index) => row.cells[index]).map(({ how }) => how),
      ]
        .filter(Boolean)
        .join(' '),
      question: { kind: 'facts', iso3, keys },
      ...(row.steps && {
        derive: found => ({ ...found, steps: row.steps!.map(text => ({ text })) }),
      }),
      tab: 'origin',
    });
  }

  return (
    <tr
      className={head ? styles.head : undefined}
      data-part={row.part}
      style={{ '--bar': group ? groupColor[group] : undefined } as CSSProperties}
    >
      <th scope="row">
        {group && <FigureIcon group={group} size={24} />}
        {linkOf && !head ? <Link to={linkOf(row)}>{row.name}</Link> : row.name}
      </th>
      {row.cells.map((cell, index) => {
        const { name, unit, bar, say } = columns[index]!;
        return (
          <td
            key={name}
            data-left={bar}
            data-none={cell === undefined}
            data-ranked={index === ranked}
          >
            {bar && cell && cell.value > 0 && !row.bare && (
              <span
                className={styles.bar}
                style={{ width: `${(cell.value / most[index]!) * 7.5}rem` }}
              />
            )}
            {cell
              ? markedNumber(
                  cell.said?.table ?? say?.(cell.value) ?? tableNumber(cell.value, unit),
                  cell.quality,
                )
              : cell === undefined && 'no number'}
          </td>
        );
      })}
      <td className={styles.source}>
        {known.length > 0 && (
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Where this comes from: ${row.name}`}
            onClick={show}
          >
            <QualityMark quality={quality} alone />
          </button>
        )}
      </td>
    </tr>
  );
}
