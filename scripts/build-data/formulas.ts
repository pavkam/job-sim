/** Formulas as maths: each method's TeX from model/methods.ts, turned into MathML when the data is built. */
import temml from 'temml';
import { INDICATORS } from '../../src/contract/indicators.ts';
import type { MathNode } from '../../src/contract/provenance.ts';

/** A part of a formula and what it means. */
export interface WherePart {
  readonly name: string;
  readonly what: string;
}

/** MathML for the panel, as a tree that React draws: no HTML is parsed when the app runs. Wide formulas break at equals signs. */
export const mathOf = (tex: string, inline = false): MathNode =>
  treeOf(temml.renderToString(tex, { displayMode: !inline, throwOnError: true, wrap: '=' }));

const ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
};
const unescape = (text: string) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (whole, name: string) =>
    name.startsWith('#x')
      ? String.fromCodePoint(parseInt(name.slice(2), 16))
      : name.startsWith('#')
        ? String.fromCodePoint(Number(name.slice(1)))
        : (ENTITIES[name] ?? whole),
  );

/** Reads the well-formed MathML that temml writes: elements, attributes and text, nothing else. */
export function treeOf(xml: string): MathNode {
  const stack: [string, Record<string, string>, ...MathNode[]][] = [['root', {}]];
  const tags = /<(\/?)([a-z]+)((?:\s+[a-z-]+="[^"]*")*)\s*(\/?)>|([^<]+)/gy;
  let read = 0;
  for (const [whole, closing, tag, attributes, selfClosing, text] of xml.matchAll(tags)) {
    read += whole.length;
    const top = stack.at(-1)!;
    if (text !== undefined) {
      top.push(unescape(text));
    } else if (closing) {
      const done = stack.pop()!;
      if (done[0] !== tag) {
        throw new Error(`MathML: </${tag}> closes <${done[0]}>`);
      }
      stack.at(-1)!.push(done);
    } else {
      const attrs = Object.fromEntries(
        [...(attributes ?? '').matchAll(/([a-z-]+)="([^"]*)"/g)].map(([, name, value]) => [
          name!,
          unescape(value!),
        ]),
      );
      const node: [string, Record<string, string>, ...MathNode[]] = [tag!, attrs];
      if (selfClosing) {
        top.push(node);
      } else {
        stack.push(node);
      }
    }
  }
  const root = stack[0]!;
  if (
    read !== xml.length ||
    stack.length !== 1 ||
    root.length !== 3 ||
    typeof root[2] === 'string'
  ) {
    throw new Error('MathML: not one element');
  }
  return root[2]!;
}

const WHAT = new Map<string, string>(INDICATORS.map(({ id, what }) => [id, what]));

/** The text of a formula without its TeX: what a reader sees, in lower case. */
export const wordsOf = (tex: string): string =>
  tex
    .replace(/\\_/g, '_')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase();

/**
 * What each part means: first the parts written beside the formula, then each indicator among the inputs that the formula names,
 * with its own words.
 */
export function whereOf(
  tex: string,
  written: string,
  inputs: readonly string[],
): readonly WherePart[] {
  const own = written
    .split('|')
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => {
      const at = part.indexOf(':');
      // [labour_share] names the quantity for the test, not for readers.
      const what = part
        .slice(at + 1)
        .replace(/\s*\[[^\]]*\]/g, '')
        .trim();
      return { name: part.slice(0, at).trim(), what };
    });
  const words = wordsOf(tex);
  const named = inputs
    .filter(id => WHAT.has(id) && words.includes(id.replaceAll('_', ' ')))
    .map(id => ({ name: id.replaceAll('_', ' '), what: WHAT.get(id)! }));
  return [...own, ...named];
}

const MARKS: Readonly<Record<string, string>> = {
  '\u0303': 'tilde',
  '\u0302': 'hat',
  '\u0304': 'bar',
};

/** One name as the "where" list writes it, as TeX: P_abroad, ρ_b,s, s̃_g,M, N^ins_t, U_t−1. */
function texOfOne(name: string): string {
  const [, base = '', rest = ''] = /^(\p{L}\p{M}?)(.*)$/u.exec(name) ?? [];
  const letter = base[0] ?? '';
  const mark = MARKS[base[1] ?? ''];
  const head = mark ? `\\${mark}{${letter}}` : letter;
  const up = /\^([^_]+)/.exec(rest)?.[1];
  const down = /_([^^]+)/.exec(rest)?.[1];
  const part = (text: string) =>
    /^[A-Za-z]{2,}$/.test(text) ? `\\text{${text}}` : text.replace(/−/g, '-');
  return `${head}${up ? `^{${part(up)}}` : ''}${down ? `_{${part(down)}}` : ''}${/^[^_^]/.test(rest) ? rest : ''}`;
}

/**
 * The name of a part as TeX, where it is a symbol: one letter, perhaps with a mark and an index, or several separated by
 * commas. Words and numbers stay as they are.
 */
export function texOfName(name: string): string | undefined {
  const names = name.split(/,\s+/);
  const isSymbol = (one: string) =>
    /^\p{L}\p{M}?(?:[_^][^\s]+)*$/u.test(one) || /^\p{L}\p{M}?\*?$/u.test(one);
  if (!names.every(isSymbol)) {
    return undefined;
  }
  return names.map(texOfOne).join(',\\; ');
}
