import { createElement, type ReactNode } from 'react';
import type { FormulaPart, MathNode } from '../contract';
import { plainFormula } from './plain';
import styles from './Formula.module.css';

interface Props {
  /** The plain formula: read aloud, and shown where there is no MathML. */
  readonly formula: string;
  /** MathML made from data/formulas when the data was built. */
  readonly math?: MathNode;
  /** What each part means, where its name isn't plain. */
  readonly where?: readonly FormulaPart[];
}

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
function draw(node: MathNode, key: number): ReactNode {
  if (typeof node === 'string') {
    return node;
  }
  const [tag, { class: className, style, display, ...rest }, ...children] = node;
  // The outer element is laid out by Formula.module.css: as block maths, MathML would centre it.
  const own =
    tag === 'math' ? {} : { ...(display && { display }), ...(style && { style: styleOf(style) }) };
  return createElement(
    tag,
    { key, ...rest, ...own, ...(className && { className }) },
    ...children.map((child, k) => draw(child, k)),
  );
}

/** A formula as maths, with what its parts mean. Wide ones scroll inside the panel. */
export function Formula({ formula, math, where = [] }: Props) {
  if (!math) {
    return <span className={styles.plain}>{plainFormula(formula)}</span>;
  }
  return (
    <span className={styles.formula}>
      <span className={styles.math} aria-hidden="true">
        {draw(math, 0)}
      </span>
      <span className={styles.spoken}>{plainFormula(formula)}</span>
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
