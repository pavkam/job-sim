import type { ReactNode } from 'react';
import type { Sign } from './checks';
import styles from './Properties.module.css';

/** The same family as the icons of the menu: a box of 20, lines of 1.75 with round ends. */
const LINES = {
  source:
    'M10 5.25C8 3.9 5.5 3.5 2.75 3.75v11.5c2.75-.25 5.25.15 7.25 1.5 2-1.35 4.5-1.75 7.25-1.5V3.75C14.5 3.5 12 3.9 10 5.25zM10 5.25v11.5',
  place:
    'M15.75 8.25c0 4-5.75 9-5.75 9s-5.75-5-5.75-9a5.75 5.75 0 0 1 11.5 0zM12 8.25a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  year: 'M4.25 4.5h11.5c.6 0 1 .4 1 1v10.25c0 .6-.4 1-1 1H4.25c-.6 0-1-.4-1-1V5.5c0-.6.4-1 1-1zM3.25 8.5h13.5M6.75 2.75V6M13.25 2.75V6',
  read: 'M2 10s3-5.25 8-5.25S18 10 18 10s-3 5.25-8 5.25S2 10 2 10zM12.25 10a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0z',
  licence:
    'M12 2.75H5.5c-.7 0-1.25.55-1.25 1.25v12c0 .7.55 1.25 1.25 1.25h9c.7 0 1.25-.55 1.25-1.25V6.5zM12 2.75V6.5h3.75M7 10.25h6M7 13.5h6',
  method:
    'M7 5a2.25 2.25 0 1 1-4.5 0A2.25 2.25 0 0 1 7 5zM17.5 10A2.25 2.25 0 1 1 13 10a2.25 2.25 0 0 1 4.5 0zM7 15a2.25 2.25 0 1 1-4.5 0A2.25 2.25 0 0 1 7 15zM6.9 6l6.2 3M6.9 14l6.2-3',
  note: 'M4 3.75h12c.7 0 1.25.55 1.25 1.25v8c0 .7-.55 1.25-1.25 1.25H9.5l-4 3v-3H4c-.7 0-1.25-.55-1.25-1.25V5c0-.7.55-1.25 1.25-1.25z',
} as const;

const SIGNS: Readonly<Record<Sign, string>> = {
  agrees: 'm4 10.75 4 4 8-9.5',
  explained: 'M4.5 7.5h11M4.5 12.5h11M12.75 3.75l-5.5 12.5',
  open: 'M7 7.25a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M10 15.5v.1',
  none: 'M5.5 10h9',
};

/** A tick, not equal, a question mark, a dash. The words beside it say the same. */
export function CheckSign({ sign }: { readonly sign: Sign }) {
  return (
    <svg className={styles.icon} data-sign={sign} viewBox="0 0 20 20" aria-hidden="true">
      <path d={SIGNS[sign]} />
    </svg>
  );
}

interface PropertyProps {
  readonly icon: keyof typeof LINES;
  readonly name: string;
  /** Whole sentences stand under the name and use the full width. */
  readonly long?: boolean;
  readonly children: ReactNode;
}

/** One line of a list of properties: icon, name, value. */
export function Property({ icon, name, long = false, children }: PropertyProps) {
  return (
    <div className={styles.property} data-long={long}>
      <dt>
        <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
          <path d={LINES[icon]} />
        </svg>
        {name}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

export const Properties = ({ children }: { readonly children: ReactNode }) => (
  <dl className={styles.properties}>{children}</dl>
);
