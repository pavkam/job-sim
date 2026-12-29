import type { CSSProperties } from 'react';
import type { Opened } from './layout';

/** The columns that the head and every row of an opened group share (stage.module.css): the arrow, the name, the number, the rest. */
export const gridOf = ({ columns: { arrow, name, number, gap } }: Opened): CSSProperties => ({
  gridTemplateColumns: `${name}px ${number}px minmax(0, 1fr)`,
  columnGap: gap,
  paddingLeft: arrow,
});
