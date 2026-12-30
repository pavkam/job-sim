import styles from './SignSwitch.module.css';

export interface Sign<Id extends string> {
  readonly id: Id;
  /** "%" */
  readonly sign: string;
  /** The same in full, for screen readers and under the pointer. */
  readonly inWords: string;
}

/** % | Number: in what the same thing is shown. One look wherever someone chooses that. */
export function SignSwitch<Id extends string>({
  label,
  signs,
  chosen,
  onChoose,
  disabled,
}: {
  readonly label: string;
  readonly signs: readonly Sign<Id>[];
  readonly chosen: Id;
  readonly onChoose: (id: Id) => void;
  /** Why the others can't be chosen now. */
  readonly disabled?: string | undefined;
}) {
  return (
    <div className={styles.signs} role="group" aria-label={label}>
      {signs.map(({ id, sign, inWords }) => (
        <button
          key={id}
          type="button"
          aria-pressed={chosen === id}
          aria-label={inWords}
          title={disabled ?? inWords}
          disabled={disabled !== undefined && chosen !== id}
          onClick={() => onChoose(id)}
        >
          {sign}
        </button>
      ))}
    </div>
  );
}
