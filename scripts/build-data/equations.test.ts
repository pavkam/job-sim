import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { equationsOf, spokenOf } from './equations.ts';

const root = join(import.meta.dirname, '../..');
const page = readFileSync(join(root, 'docs/model/equations.md'), 'utf8');
const explain = readFileSync(join(root, 'src/engine/explain.ts'), 'utf8');

describe('the model as equations', () => {
  const equations = equationsOf(page);
  const labels = new Set(equations.map(({ label }) => label));

  it('reads every rule of docs/model/equations.md that has maths, and each converts', () => {
    expect(equations.length).toBeGreaterThan(15);
    for (const { label, title, spoken } of equations) {
      expect(title, label).not.toBe('');
      expect(spoken, label).not.toMatch(/\\/);
    }
  });

  it('a rule with a letter in its label stands beside the one without, and never in its place', () => {
    const page = '**X1. The first** $A_m = B_m$.\n\n**X1b. The second** $A_m = C_m$.';
    expect(equationsOf(page).map(({ label, title }) => [label, title])).toEqual([
      ['X1', 'The first'],
      ['X1b', 'The second'],
    ]);
  });

  it('has every rule that the panel of a run names', () => {
    const named = [...explain.matchAll(/label: '([A-Z]+\d+[a-z]?)'/g)].map(([, label]) => label!);
    expect(named).toContain('W8b');
    expect(named.filter(label => !labels.has(label))).toEqual([]);
  });

  it('reads TeX aloud in plain characters', () => {
    expect(spokenOf(String.raw`u_m = \frac{U_m}{E_m + U_m}`)).toBe('u_m = (U_m) / (E_m + U_m)');
    expect(spokenOf(String.raw`E_m = \sum_g P_{g,m}`)).toBe('E_m = sum over g of P_g,m');
    expect(spokenOf(String.raw`i_m = \max(\bar\imath,\ i_0)`)).toBe(
      'i_m = the largest of (i-bar, i_0)',
    );
    expect(spokenOf(String.raw`\frac{\ln \frac{x}{\mu_i}}{\sigma}`)).toBe('(ln (x) / (μ_i)) / (σ)');
    // Another number than the bare letter: Y / Y would be 1.
    expect(spokenOf(String.raw`Y/\bar Y - 1, \hat{p}_m`)).toBe('Y/Y-bar - 1, p-hat_m');
  });
});
