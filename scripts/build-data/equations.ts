/** The model's rules as maths, read from docs/model/equations.md so that the page and the panel have one source. */
import { mathOf } from './formulas.ts';
import type { MathNode } from '../../src/contract/provenance.ts';

export interface Symbol {
  readonly name: string;
  readonly what: string;
  readonly math: MathNode;
}

export interface Equation {
  /** As on the page: C4, W1. */
  readonly label: string;
  /** The bold words after the label: "Unemployment is out of work over the workforce". */
  readonly title: string;
  readonly tex: string;
  readonly math: MathNode;
  /** The equation in plain characters, for a screen reader. */
  readonly spoken: string;
  /** The symbols of the page's table that the equation uses. */
  readonly where: readonly Symbol[];
}

const LABEL = /^\*\*([A-Z]+\d+)\.?\s*([^*]*)\*\*/;

/**
 * Each labelled rule with its first piece of maths: the block that follows it, or else the inline formula in its own paragraph.
 * Rules said only in words have none and are left out.
 */
export function equationsOf(page: string): readonly Equation[] {
  const symbols = [
    ...symbolsOf(page),
    ...IN_WORDS.map(symbol => ({ ...symbol, math: mathOf(symbol.name, true) })),
  ];
  const paragraphs = page.split(/\n\s*\n/);
  const found: Equation[] = [];
  for (let k = 0; k < paragraphs.length; k++) {
    const head = LABEL.exec(paragraphs[k]!.trim());
    if (!head) {
      continue;
    }
    const [, label, words] = head;
    const own = paragraphs[k]!.slice(head[0].length);
    const next = paragraphs[k + 1]?.trim() ?? '';
    const block = next.startsWith('$$') ? next.replace(/^\$\$|\$\$$/g, '').trim() : undefined;
    // Relations only: a lone symbol such as $Z$ in the words isn't the rule.
    const relations = [...own.matchAll(/\$([^$]+)\$/g)]
      .map(([, inline]) => inline!.trim())
      .filter(inline => /=|\\le|\\ge|\\in\b|<|>/.test(inline));
    const parts = [...relations, ...(block === undefined ? [] : [block])];
    if (parts.length === 0) {
      continue;
    }
    const tex = parts.map(part => part.replace(/[.,]\s*$/, '')).join(', \\qquad ');
    found.push({
      label: label!,
      title: words!.trim().replace(/[.:]$/, ''),
      tex,
      math: mathOf(tex),
      spoken: spokenOf(tex),
      where: symbols.filter(symbol => uses(tex, symbol.name)),
    });
  }
  return found;
}

/**
 * Symbols that the page explains in the words of a rule rather than in its table: C9 says that every series $Z$ is its start
 * plus the parts that pushed it.
 */
const IN_WORDS: readonly { readonly name: string; readonly what: string }[] = [
  { name: 'Z_m', what: 'this number in month m' },
  { name: 'Z^0', what: 'the same number before the shock' },
  {
    name: String.raw`\Delta Z_{c,m}`,
    what: 'what cause c added or took away, as in the list of steps',
  },
];

/** The rows of the table under "## Symbols": the symbol (before any = or \\in) and its meaning. */
export function symbolsOf(page: string): readonly Symbol[] {
  const table = /## Symbols\n([\s\S]*?)\n## /.exec(page)?.[1] ?? '';
  return table
    .split('\n')
    .map(line => line.split('|').map(cell => cell.trim()))
    .filter(cells => cells.length >= 4 && cells[1]!.startsWith('$'))
    .flatMap(([, symbol, meaning]) => {
      const names = [...symbol!.matchAll(/\$([^$]+)\$/g)].map(([, inside]) =>
        inside!.split(/=|\\in\b/)[0]!.trim(),
      );
      const said = spokenOf(meaning!.replace(/`/g, ''), true);
      // "$C_m$, $I_m$ | household spending, investment": one meaning each, where they can be told apart.
      const parts = said.split(/;\s|,\s(?![^(]*\))/);
      const whats = parts.length === names.length ? parts : names.map(() => said);
      return names.map((name, k) => ({ name, what: whats[k]!, math: mathOf(name, true) }));
    });
}

/** Whether the TeX uses the symbol's letter or command, outside words. */
function uses(tex: string, name: string): boolean {
  const head = /^(\\[a-zA-Z]+|[A-Za-z])/.exec(name)?.[1];
  const bare = tex.replace(/\\(text|operatorname|mathbb|mathrm)\{[^}]*\}/g, ' ');
  if (/[_^\\]/.test(name) && bare.replace(/\s/g, '').includes(name.replace(/\s/g, ''))) {
    return true;
  }
  if (head === undefined) {
    return false;
  }
  const escaped = head.replace(/\\/g, '\\\\');
  // A symbol written with an index, as R_m, is only that symbol where the TeX gives it one: R(\varepsilon) is another.
  const after = name.length > head.length ? '(?=[_^])' : '(?![a-zA-Z])';
  return new RegExp(`(?<![\\\\a-zA-Z])${escaped}${after}`).test(bare);
}

const GREEK: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  lambda: 'λ',
  varepsilon: 'ε',
  pi: 'π',
  Pi: 'Π',
  Delta: 'Δ',
};

const SPOKEN: readonly (readonly [RegExp, string | ((...parts: string[]) => string)])[] = [
  [/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1) / ($2)'],
  [/\\tfrac(\d)(\d)/g, '$1/$2'],
  [/\\text\{([^}]*)\}/g, '$1'],
  [/\\operatorname\{([^}]*)\}/g, '$1'],
  [/\\mathbb\{N\}/g, 'whole numbers'],
  [/\\sum_\{([^}]*)\}/g, 'sum over $1 of '],
  [/\\sum_(\\?[a-zA-Z])/g, 'sum over $1 of '],
  [/\\lim_\{([^}]*)\}/g, 'limit as $1 of '],
  [/\\([{}])/g, (_, brace) => (brace === '{' ? '(' : ')')],
  [/\\q?quad(?![a-zA-Z])/g, ';'],
  [/\\(le|leq)(?![a-zA-Z])/g, '≤'],
  [/\\(ge|geq)(?![a-zA-Z])/g, '≥'],
  [/\\in(?![a-zA-Z])/g, 'in'],
  [/\\to(?![a-zA-Z])/g, '→'],
  [/\\times(?![a-zA-Z])/g, '×'],
  [/\\dots(?![a-zA-Z])/g, '…'],
  [/\\big\|_\{([^}]*)\}/g, ' from $1'],
  [/\\([a-zA-Z]+)/g, (whole, name) => GREEK[name] ?? (/^[a-zA-Z]+$/.test(name) ? '' : whole)],
  [/\\[,;!]/g, ' '],
  [/[{}]/g, ''],
  [/\s*,?\s*;\s*/g, '; '],
];

/** TeX as plain characters: fractions as a / b, sums in words. In a sentence, only what stands between $ signs. */
export function spokenOf(tex: string, inSentence = false): string {
  const one = (part: string) =>
    SPOKEN.reduce(
      (text, [pattern, by]) =>
        typeof by === 'string' ? text.replace(pattern, by) : text.replace(pattern, by),
      part,
    )
      .replace(/\s+/g, ' ')
      .trim();
  return inSentence ? tex.replace(/\$([^$]+)\$/g, (_, part: string) => one(part)) : one(tex);
}
