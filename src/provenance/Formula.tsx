import { createElement, type ReactNode } from 'react';
import type { ExplanationStep, FormulaPart, MathNode } from '../contract';
import { formatPercent, formatValue } from '../app/format';
import { plainFormula } from './plain';
import styles from './Formula.module.css';

interface Props {
  /** The plain formula: read aloud, and shown where there is no MathML. */
  readonly formula: string;
  /** MathML made from model/methods.ts when the data was built. */
  readonly math?: MathNode;
  /** What each part means, where its name isn't plain. */
  readonly where?: readonly FormulaPart[];
  /** The formula again with the numbers of the country in. */
  readonly numbers?: ExplanationStep['numbers'];
}

type Values = NonNullable<ExplanationStep['numbers']>['values'];

/** A number in a formula: shares as percent, ratios as a plain number, everything else as everywhere. */
const sayNumber = ({ value, unit }: Values[string]) =>
  unit === 'ratio'
    ? value.toFixed(2)
    : unit === 'share' || unit === 'share_of_gdp'
      ? formatPercent(value)
      : formatValue(value, unit);

/** "display:block math; color: red" as React wants it. */
const styleOf = (text: string) =>
  Object.fromEntries(
    text
      .split(';')
      .map(rule => rule.split(':').map(part => part.trim()))
      .filter((pair): pair is [string, string] => pair.length === 2 && pair[0] !== '')
      .map(([name, value]) => [
        name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase()),
        value,
      ]),
  );

/** Draws the tree element by element. React gives the elements below <math> the MathML namespace. */
function draw(node: MathNode, key: number, values: Values = {}): ReactNode {
  if (typeof node === 'string') {
    return node;
  }
  const [tag, { class: className, style, display, ...rest }, ...children] = node;
  // ⟨X⟩ in a line with numbers stands for the value of X.
  const slot =
    tag === 'mtext' && typeof children[0] === 'string' ? /^⟨(.+)⟩$/.exec(children[0]) : null;
  const filled = slot && values[slot[1]!];
  if (filled) {
    return createElement('mn', { key }, sayNumber(filled));
  }
  // The outer element is laid out by Formula.module.css: as block maths, MathML would centre it.
  const own =
    tag === 'math' ? {} : { ...(display && { display }), ...(style && { style: styleOf(style) }) };
  return createElement(
    tag,
    { key, ...rest, ...own, ...(className && { className }) },
    ...children.map((child, k) => draw(child, k, values)),
  );
}

/** A formula as maths, with what its parts mean. Wide ones scroll inside the panel. */
export function Formula({ formula, math, where = [], numbers }: Props) {
  if (!math) {
    return <span className={styles.plain}>{plainFormula(formula)}</span>;
  }
  return (
    <span className={styles.formula}>
      {numbers?.of && <span className={styles.of}>For {numbers.of}:</span>}
      {/* With numbers, the formula and its numbers stand in one block, equals sign under equals sign. */}
      <span className={styles.math} aria-hidden="true">
        {numbers ? draw(numbers.math, 0, numbers.values) : draw(math, 0)}
      </span>
      <span className={styles.spoken}>{plainFormula(formula)}</span>
      {numbers && (
        <span className={styles.numbers}>
          <span className={styles.spoken}>
            {`With the numbers: ${Object.entries(numbers.values)
              .map(([symbol, value]) => `${symbol} is ${sayNumber(value)}`)
              .join(', ')}.`}
          </span>
        </span>
      )}
      {where.length > 0 && (
        <span className={styles.where}>
          <span className={styles.whereTitle}>where</span>
          {where.map(({ name, what, math: shown }) => (
            <span key={name} className={styles.part}>
              {shown ? (
                <>
                  <span aria-hidden="true">{draw(shown, 0)}</span>
                  <span className={styles.spoken}>{name}</span>
                </>
              ) : (
                <i>{name}</i>
              )}
              : {what}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
