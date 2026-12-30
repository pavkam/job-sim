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

const LABEL = /^\*\*([A-Z]+\d+[a-z]?)\.?\s*([^*]*)\*\*/;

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
    // The rule itself: the block of maths, or else the first relation. What follows it are bounds that the proofs check.
    // Two equations that the page writes side by side stand under each other, so that they fit a phone.
    const parts = (block === undefined ? relations.slice(0, 1) : [block]).flatMap(part =>
      part.split(/,?\s*\\qquad\s*/),
    );
    if (parts.length === 0) {
      continue;
    }
    const all = parts.map(part => part.replace(/[.,]\s*$/, '').trim()).filter(Boolean);
    // The rule moves something; bounds that the proofs check (≤, ≥) stay on the page.
    const moving = all.filter(part => !/\\(le|ge|leq|geq)\b|[<>]/.test(part));
    const lines = moving.length > 0 ? moving : all;
    const tex =
      lines.length === 1 ? lines[0]! : `\\begin{gathered} ${lines.join(' \\\\ ')} \\end{gathered}`;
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
  { name: String.raw`\Delta Z_{c,m}`, what: 'what cause c added or took away' },
  // W1: pay follows the unemployment of those who look for a group's jobs.
  { name: 'W^*_h', what: 'pay for jobs of kind h, against pay at the start' },
  { name: 'u_h', what: 'the share out of work among those who look for jobs of kind h' },
  { name: 'u^0_h', what: 'the same share before the shock' },
  { name: String.raw`\beta`, what: 'how strongly pay answers' },
  // W8: tax by the steps of the law. W8b: income tax with an elasticity where nobody has read the law.
  { name: String.raw`T^{\text{pay}}_m`, what: 'taxes on pay in month m' },
  { name: 'n_{g,m}', what: 'people of group g at work' },
  { name: 'y_{g,m}', what: 'what work brings each of them in a year' },
  { name: String.raw`\tau_g`, what: 'the tax that one of them pays' },
  { name: 'c_T', what: 'what is collected of each dollar that the law asks' },
  { name: 'F_T', what: 'pay of a full-time employee, in which the law’s steps are measured' },
  { name: 'q_k', what: 'the rate of step k' },
  { name: 'f_k', what: 'from which pay on step k holds, against that of a full-time employee' },
  { name: String.raw`\lambda_T`, what: 'pay as a part of what work costs a company' },
  { name: 'y^0_g', what: 'what work brought each of them before the shock' },
  { name: 's_I', what: 'income tax as a part of all pay before the shock' },
  { name: 's_S', what: 'social contributions as a part of all pay before the shock' },
  { name: 'w_{g,m}', what: 'pay per person of group g, against the start' },
  { name: String.raw`\eta_T`, what: 'how strongly income tax answers pay' },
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
  const squeezed = name.replace(/\s/g, '');
  if (
    /[_^\\]/.test(name) &&
    (bare.replace(/\s/g, '').includes(squeezed) || tex.replace(/\s/g, '').includes(squeezed))
  ) {
    return true;
  }
  if (head === undefined) {
    return false;
  }
  const escaped = head.replace(/\\/g, '\\\\');
  // A symbol with an index, as R_m, is only that symbol where the TeX writes it so: R(\varepsilon) and R^0 are others.
  if (name.length > head.length) {
    return false;
  }
  const after = '(?![a-zA-Z])';
  return new RegExp(`(?<![\\\\a-zA-Z])${escaped}${after}`).test(bare);
}

const GREEK: Readonly<Record<string, string>> = {
  alpha: 'α',
  beta: 'β',
  eta: 'η',
  lambda: 'λ',
  varepsilon: 'ε',
  pi: 'π',
  Pi: 'Π',
  Delta: 'Δ',
  gamma: 'γ',
  Gamma: 'Γ',
  delta: 'δ',
  epsilon: 'ε',
  zeta: 'ζ',
  theta: 'θ',
  Theta: 'Θ',
  vartheta: 'θ',
  iota: 'ι',
  imath: 'i',
  ell: 'l',
  kappa: 'κ',
  Lambda: 'Λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  rho: 'ρ',
  sigma: 'σ',
  Sigma: 'Σ',
  tau: 'τ',
  phi: 'φ',
  Phi: 'Φ',
  varphi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  Psi: 'Ψ',
  omega: 'ω',
  Omega: 'Ω',
};

/** Functions and signs that change what a formula says. What stands neither here nor among the marks fails a test. */
const SAID: Readonly<Record<string, string>> = {
  max: 'the largest of ',
  min: 'the smallest of ',
  exp: 'exp',
  ln: 'ln',
  log: 'log',
  cdot: '·',
  approx: '≈',
  ne: '≠',
  neq: '≠',
  pm: '±',
  infty: '∞',
  partial: '∂',
  prod: 'product of ',
  sum: 'sum of ',
  mid: '|',
  notin: 'not in',
  Rightarrow: '⇒',
  iff: '⇔',
  implies: '⇒',
};

/** Marks for the eye alone: the size of brackets and the kind of letter. */
const MARKS = new Set(
  'left right big Big bigl bigr Bigl Bigr mathrm mathbf mathcal mathit displaystyle limits underbrace'.split(
    ' ',
  ),
);

/** A fraction whose parts may hold braces of their own, two deep. */
const PART = String.raw`\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}`;
const FRACTION = new RegExp(String.raw`\\[dt]?frac${PART}${PART}`, 'g');

const SPOKEN: readonly (readonly [RegExp, string | ((...parts: string[]) => string)])[] = [
  [/\\(begin|end)\{(gathered|aligned)\}/g, ' '],
  [/\\[Bb]ig(?![a-zA-Z])/g, ''],
  [/\\\\/g, ';'],
  [/&/g, ''],
  [new RegExp(String.raw`\\sqrt${PART}`, 'g'), 'square root of ($1)'],
  // From the outside in, three deep.
  [FRACTION, '($1) / ($2)'],
  [FRACTION, '($1) / ($2)'],
  [FRACTION, '($1) / ($2)'],
  [/\\tfrac(\d)(\d)/g, '$1/$2'],
  [/\\text\{([^}]*)\}/g, '$1'],
  [/\\operatorname\{([^}]*)\}/g, '$1'],
  [/\\mathbb\{N\}/g, 'whole numbers'],
  [/\\sum_\{([^}]*)\}/g, 'sum over $1 of '],
  [/\\sum_(\\?[a-zA-Z])/g, 'sum over $1 of '],
  [/\\lim_\{([^}]*)\}/g, 'limit as $1 of '],
  [/\\([{}])/g, (_, brace) => (brace === '{' ? '(' : ')')],
  // Y-bar is another number than Y: without the bar Y / Y would be 1.
  [/\\(bar|hat|tilde)\s*\{([^{}]*)\}/g, '$2-$1'],
  [/\\(bar|hat|tilde)\s*(\\[a-zA-Z]+|[a-zA-Z])/g, '$2-$1'],
  [/\\q?quad(?![a-zA-Z])/g, ';'],
  [/\\(le|leq)(?![a-zA-Z])/g, '≤'],
  [/\\(ge|geq)(?![a-zA-Z])/g, '≥'],
  [/\\in(?![a-zA-Z])/g, 'in'],
  [/\\to(?![a-zA-Z])/g, '→'],
  [/\\times(?![a-zA-Z])/g, '×'],
  [/\\dots(?![a-zA-Z])/g, '…'],
  [/\\big\|_\{([^}]*)\}/g, ' from $1'],
  [/\\([a-zA-Z]+)/g, (whole, name) => GREEK[name] ?? SAID[name] ?? (MARKS.has(name) ? '' : whole)],
  [/\\[,;!: ]/g, ' '],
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
