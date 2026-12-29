/**
 * The documentation links to files of the code, and names a function in the text of a link. A file that moves, or a function that
 * is renamed, fails here, so that the pages are mended in the same change.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '../..');
/** The pages written as documentation. Other files in docs/ have owners of their own. */
const PAGES = ['docs/README.md', 'docs/model', 'docs/engine', 'docs/app', 'docs/decisions'];

function pagesIn(path: string): string[] {
  const full = join(ROOT, path);
  if (!existsSync(full)) {
    return [];
  }
  if (!statSync(full).isDirectory()) {
    return [path];
  }
  return readdirSync(full, { recursive: true, encoding: 'utf8' })
    .filter(name => name.endsWith('.md'))
    .map(name => join(path, name));
}

interface Link {
  readonly page: string;
  readonly text: string;
  readonly target: string;
}

const links: Link[] = PAGES.flatMap(pagesIn).flatMap(page => {
  const text = readFileSync(join(ROOT, page), 'utf8').replace(/```[\s\S]*?```/g, '');
  return [...text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map(([, label, target]) => ({
    page,
    text: label!,
    target: target!,
  }));
});
const local = links.filter(({ target }) => !/^[a-z]+:/.test(target) && !target.startsWith('#'));

describe('the documentation', () => {
  it('has pages with links', () => {
    expect(local.length).toBeGreaterThan(10);
  });

  it('links only to files that exist', () => {
    const missing = local
      .map(({ page, target }) => ({ page, path: join(ROOT, dirname(page), target.split('#')[0]!) }))
      .filter(({ path }) => !existsSync(path))
      .map(({ page, path }) => `${page} -> ${relative(ROOT, path)}`);
    expect(missing).toEqual([]);
  });

  it('names only functions and types that are in the linked file', () => {
    const gone = local
      .filter(({ text, target }) => /^`[A-Za-z_$][\w$]*`$/.test(text) && /\.(ts|tsx|mjs)$/.test(target))
      .filter(({ page, text, target }) => {
        const path = join(ROOT, dirname(page), target);
        const name = text.slice(1, -1);
        return !existsSync(path) || !new RegExp(`\\b${name.replace('$', '\\$')}\\b`).test(readFileSync(path, 'utf8'));
      })
      .map(({ page, text, target }) => `${page}: ${text} in ${target}`);
    expect(gone).toEqual([]);
  });
});
