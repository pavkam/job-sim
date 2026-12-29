import styles from './TopBar.module.css';

/** Drawn like the lens and the carets: a box of 20, lines of 1.75 with round ends. */
const LINES = {
  play: 'M6 3.75v12.5L16 10z',
  globe:
    'M17.25 10a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0zM2.75 10h14.5M10 2.75c4.25 4.5 4.25 10 0 14.5-4.25-4.5-4.25-10 0-14.5z',
  question:
    'M17.25 10a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0zM7.75 8a2.25 2.25 0 1 1 3.3 2c-.7.37-1.05.8-1.05 1.5M10 13.9v.05',
  table:
    'M4 3.75h12c.7 0 1.25.55 1.25 1.25v10c0 .7-.55 1.25-1.25 1.25H4c-.7 0-1.25-.55-1.25-1.25V5c0-.7.55-1.25 1.25-1.25zM2.75 8h14.5M8 8v8.25',
  steps:
    'M7 5a2.25 2.25 0 1 1-4.5 0A2.25 2.25 0 0 1 7 5zM17.5 10A2.25 2.25 0 1 1 13 10a2.25 2.25 0 0 1 4.5 0zM7 15a2.25 2.25 0 1 1-4.5 0A2.25 2.25 0 0 1 7 15zM6.9 6l6.2 3M6.9 14l6.2-3',
  link: 'M8.25 11.75a3.25 3.25 0 0 0 4.6 0l3-3a3.25 3.25 0 0 0-4.6-4.6l-1.1 1.1M11.75 8.25a3.25 3.25 0 0 0-4.6 0l-3 3a3.25 3.25 0 0 0 4.6 4.6l1.1-1.1',
  save: 'M10 3v9.25M6.25 8.75 10 12.5l3.75-3.75M3.5 16.5h13',
  map: 'M2.75 5.25l4.75-2 5 2 4.75-2v11.5l-4.75 2-5-2-4.75 2zM7.5 3.25v11.5M12.5 5.25v11.5',
  letters:
    'M2 15.5 6.75 4.5l4.75 11M3.75 11.75h6M18 12.75a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0zM18 10v5.5',
} as const;

/** Before the words of an entry, where the links are a list. In the row of a wide window it isn't shown. */
export function MenuIcon({
  name,
  className = styles.icon,
}: {
  readonly name: keyof typeof LINES;
  readonly className?: string | undefined;
}) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path d={LINES[name]} />
    </svg>
  );
}
