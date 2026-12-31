import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import type { Coverage } from './coverage';

const root = join(import.meta.dirname, '../..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const thousands = (count: number) => `${Math.round(count / 1000)},000`;

it('the README says how many numbers there are, how many somebody else checked and how many differ', () => {
  const { others, figures, tables } = JSON.parse(read('public/data/coverage.json')) as Coverage;
  const checked = others.compared + others.roughly;
  const page = read('README.md');
  expect(page).toContain(`About ${thousands(others.all)} numbers from`);
  expect(page).toContain(
    `Of about ${thousands(others.all)} numbers, about ${thousands(checked)} were checked by an agent that hadn't entered them`,
  );
  expect(page).toContain(`The other ${thousands(others.all - checked)}, most of them estimates,`);
  expect(page).toContain(
    `For about ${thousands(figures.open + tables.open)} published numbers another source differs`,
  );
});
