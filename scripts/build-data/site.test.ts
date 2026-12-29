import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { siteOf } from './site.ts';

const root = new URL('../../', import.meta.url);

test('the address ends with one slash, and nothing given stays nothing', () => {
  expect(siteOf('https://example.org/job-shock')).toBe('https://example.org/job-shock/');
  expect(siteOf('https://example.org//')).toBe('https://example.org/');
  expect(siteOf(undefined)).toBe('');
  expect(() => siteOf('ftp://example.org')).toThrow('https://');
});

test('every icon and picture that the page names is there', () => {
  const page = readFileSync(new URL('index.html', root), 'utf8');
  const manifest = JSON.parse(readFileSync(new URL('public/site.webmanifest', root), 'utf8')) as {
    readonly icons: readonly { readonly src: string }[];
  };
  const named = [
    ...[...page.matchAll(/(?:href|content)="(?:\.\/|%SITE%)([^"]+)"/g)].map(([, name]) => name!),
    ...manifest.icons.map(({ src }) => src),
  ];
  expect(named).toHaveLength(8);
  expect(named.filter(name => !existsSync(new URL(`public/${name}`, root)))).toEqual([]);
});
