import { spawn } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { fetchOpen, limited, load, MAX, noRoom, originalOf, split, stops, verdict } from './download.mjs';
import { closedBy, fits, pause } from './robots.mjs';

/** The rules that the door was built for: a site that opens single files below a closed folder, and one that closes its PDFs. */
const PORTAL = 'User-agent: Twitterbot\nDisallow:\n\nUser-agent: *\nDisallow: /login\nDisallow: /api/\n\nUser-agent: Googlebot\nAllow: /';
const FACULTY = 'User-agent: *\nAllow: /core/*.css$\nDisallow: /system/\nDisallow: /sites/default/files/*.pdf\nDisallow: /*.pdf$';

test('a closed folder is closed, and what others may do is not for us', () => {
  expect(closedBy(PORTAL, '/api/explore/v2.1/catalog')).toBe('Disallow: /api/');
  expect(closedBy(PORTAL, '/explore/assets')).toBeNull();
});

test('a rule with a star closes a file deep below', () => {
  expect(closedBy(FACULTY, '/sites/default/files/filevault/event_papers/paper.pdf')).toBe('Disallow: /sites/default/files/*.pdf');
  expect(closedBy(FACULTY, '/people')).toBeNull();
});

test('the longest rule decides, and at the same length the one that allows', () => {
  const text = 'User-agent: *\nDisallow: /national/\nAllow: /national/xls/\nDisallow: /same\nAllow: /same';
  expect(closedBy(text, '/national/Release/a.xlsx')).toBe('Disallow: /national/');
  expect(closedBy(text, '/national/xls/a.xlsx')).toBeNull();
  expect(closedBy(text, '/same')).toBeNull();
});

test('star and end mark', () => {
  expect(fits('/*.pdf$', '/a/b.pdf')).toBe(true);
  expect(fits('/*.pdf$', '/a/b.pdf?x=1')).toBe(false);
  expect(fits('/a*b*c', '/a-c-b')).toBe(false);
  expect(fits('/a*b*c', '/a-b-c-d')).toBe(true);
  expect(fits('/only$', '/only')).toBe(true);
  expect(fits('/only$', '/only/this')).toBe(false);
  expect(fits('/%7Ename', '/~name/x')).toBe(true);
  expect(fits('/*aa$', '/a')).toBe(false);
});

test('several names over one set of rules, comments, an empty rule, Windows line ends', () => {
  const text = 'User-agent: a # first\r\nUser-agent: *\r\nDisallow: /x # not here\r\nDisallow:\r\nCrawl-delay: 10\r\n';
  expect(closedBy(text, '/x/1')).toBe('Disallow: /x');
  expect(closedBy(text, '/y')).toBeNull();
  expect(pause(text)).toBe(10);
});

test('a site that turns away assistants turns us away', () => {
  expect(closedBy('User-agent: *\nAllow: /\n\nUser-agent: Claude-User\nDisallow: /', '/data.csv')).toBe('Disallow: / (for claude-user)');
});

test('without rules a site is open, with rules that we cannot read it is closed', () => {
  const url = 'https://example.org/data.csv';
  expect(verdict(url, { status: 404, text: '' })).toBeNull();
  expect(verdict(url, { status: 200, text: '<!doctype html><html></html>' })).toBeNull();
  for (const status of [0, 202, 401, 403, 503]) {
    expect(verdict(url, { status, text: '' }), String(status)).toMatch(/not known/);
  }
  expect(verdict('https://lovdata.no/a', { status: 404, text: '' })).toMatch(/turns programs away/);
  expect(verdict('file:///etc/hosts', { status: 404, text: '' })).toBe('only web addresses');
});

test('a copy that an archive kept is judged by the site it was made from', () => {
  const page = 'https://www.example.org/a/b.xlsx?x=1';
  for (const stamp of ['2025id_/', '20261224000000/', '2025*/', '']) {
    expect(originalOf('https://web.archive.org/web/' + stamp + page), stamp).toBe(page);
  }
  expect(originalOf('https://web.archive.org/web/2025/www.example.org/a')).toBe('https://www.example.org/a');
  expect(originalOf('https://web.archive.org/web/2025/https:/www.example.org/a')).toBe('https://www.example.org/a');
  expect(originalOf('https://reader.example.com/https://www.example.org/a')).toBe('https://www.example.org/a');
  expect(originalOf('https://archive.org/download/some-item/file.csv')).toBeNull();
  expect(originalOf('https://www.example.org/web/2025/file.csv')).toBeNull();
});

test('no script names a copy in the Internet Archive', () => {
  const files = readdirSync('scripts', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(m?js|ts|py|sh)$/.test(f) && !/lib\/download\.(mjs|test\.ts)$/.test(f));
  expect(files.filter((f) => readFileSync('scripts/' + f, 'utf8').includes('web.archive.org'))).toEqual([]);
});

test('the arguments of curl: an address in a header is not the one to read, and -L is ours', () => {
  expect(split(['-sSL', '-e', 'https://a.org/page', '-H', 'Accept: x', '-o', 'f', 'https://a.org/file'])).toEqual({
    url: 'https://a.org/file',
    follow: true,
    max: MAX,
    rest: ['-sS', '-e', 'https://a.org/page', '-H', 'Accept: x', '-o', 'f'],
  });
  expect(split(['-s', '-m', '9', 'https://a.org']).follow).toBe(false);
  expect(() => split(['https://a.org', 'https://b.org'])).toThrow(/One address/);
});

/** A site of its own process, since curl holds this one up: /sized says how large it is, /unsized doesn't. Both have 2 MB. It has no rules. */
const SITE = `require('node:http').createServer((ask, answer) => {
  if (ask.url === '/robots.txt') return answer.writeHead(404).end();
  if (ask.url === '/sized') answer.setHeader('content-length', 2e6);
  for (let k = 0; k < 20; k++) answer.write(Buffer.alloc(1e5));
  answer.end();
}).listen(0, '127.0.0.1', function () { console.log(this.address().port); });`;

test('a file over the limit is stopped, with a size named or not, and the one from before stays', async () => {
  const site = spawn(process.execPath, ['-e', SITE]);
  const folder = mkdtempSync(join(tmpdir(), 'door-test-'));
  try {
    const port = await new Promise((done) => site.stdout.once('data', (said) => done(String(said).trim())));
    const file = join(folder, 'table.csv');
    for (const path of ['/sized', '/unsized']) {
      const url = 'http://127.0.0.1:' + String(port) + path;
      writeFileSync(file, 'from before');
      expect(() => load(url, ['-sS', '-o', file], 1), path).toThrow('Larger than 1 MB');
      expect(readdirSync(folder)).toEqual(['table.csv']);
      expect(readFileSync(file, 'utf8')).toBe('from before');
      expect(() => load(url, ['-sS'], 1), path).toThrow('Larger than 1 MB');
      await expect(fetchOpen(url, { max: 1 }).then((answer) => answer.arrayBuffer()), path).rejects.toThrow('Larger than 1 MB');
      expect((await (await fetchOpen(url, { max: 3 })).arrayBuffer()).byteLength).toBe(2e6);
      load(url, ['-sS', '-o', file], 3);
      expect(readFileSync(file)).toHaveLength(2e6);
      expect(readdirSync(folder)).toEqual(['table.csv']);
    }
  } finally {
    site.kill();
    readdirSync('data/raw/robots').filter((f) => f.startsWith('127.0.0.1_')).forEach((f) => rmSync(join('data/raw/robots', f)));
    rmSync(folder, { recursive: true });
  }
});

test('an old curl, which runs over the limit where no size is named, is not used', () => {
  expect(['curl 8.4.0 (x)', 'curl 8.23.0 (x)', 'curl 9.0.1 (x)'].map(stops)).toEqual([true, true, true]);
  expect(['curl 7.88.1 (x)', 'curl 8.3.0 (x)', ''].map(stops)).toEqual([false, false, false]);
});

test('fetchOpen stops at the same limit', async () => {
  const large = () => new Response(new Uint8Array(2e6));
  await expect(limited(large(), 1).arrayBuffer()).rejects.toThrow('Larger than 1 MB');
  expect((await limited(large(), 3).arrayBuffer()).byteLength).toBe(2e6);
  expect(() => limited(new Response('x', { headers: { 'content-length': '2000000' } }), 1)).toThrow('Larger than 1 MB');
  expect(limited(new Response(null, { status: 204 })).status).toBe(204);
});

test('10 GB stay free, and a larger limit has to be a number', () => {
  expect(noRoom(10.2e9, 100)).toBeNull();
  expect(noRoom(10.05e9, 100)).toMatch(/would be left/);
  expect(split(['--max', '400', '-s', 'https://a.org'])).toEqual({ url: 'https://a.org', follow: false, max: 400, rest: ['-s'] });
  expect(() => split(['--max', 'https://a.org/x', 'https://a.org'])).toThrow(/number/);
});

test('no script downloads by itself', () => {
  const files = readdirSync('scripts', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(m?js|ts|py|sh)$/.test(f) && !/lib\/download\.(mjs|test\.ts)$/.test(f));
  expect(files.length).toBeGreaterThan(100);
  const own = files.filter((f) => /['"`(]curl['"` ](?!\()|(?<![.\w])fetch\(\s*['"`\w]|\b(wget|urllib|XMLHttpRequest)\b|https?\.(get|request)\(/.test(readFileSync('scripts/' + f, 'utf8')));
  expect(own, 'use curl or fetchOpen of scripts/data/lib/download.mjs').toEqual([]);
});
