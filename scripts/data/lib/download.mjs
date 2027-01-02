// The one door for every download. It reads the robots.txt of a site first, refuses what is closed to programs, waits between two
// requests to the same site, follows a redirect only where it is open too, and says whether we have read the publisher's terms.
// In a script: curl([...]) takes the arguments of curl, fetchOpen(url) works like fetch.
// By hand: node scripts/data/lib/download.mjs --rules URL   shows the rules and the verdict, and downloads nothing
//          node scripts/data/lib/download.mjs URL FILE      downloads
// It stops at 100 MB, also where the site names no size, and leaves no part behind. A larger file needs its limit in MB, which the lead
// allows: --max 400 URL FILE by hand, curl(['--max', '400', ...]) or fetchOpen(url, { max: 400 }) in a script.
import { execFileSync } from 'node:child_process';
import {
  closeSync,
  openSync,
  readSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  statfsSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pause } from './robots.mjs';
import { dataRejection, priorHold, policyDecision, publicPath, report } from './access.mjs';

export const UA = 'Mozilla/5.0 (compatible; research-data-reader/1.0)';
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const STORE = join(ROOT, 'data/raw/robots/');
const DAY = 24 * 3600 * 1000;
const HOPS = 10;
/** Megabytes that a download may have unless it names more. */
export const MAX = 100;
/** Gigabytes that stay free on a disk. */
const FREE = 10;
const MB = 1e6;

const LOG = join(ROOT, 'data/raw/access');
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** Keep the date of the policy read, including when a second process uses the cache. */
const seen = new Map();
export function rulesOf(url) {
  const { origin, host, protocol } = new URL(url);
  if (priorHold(url)) {
    return { status: 0, text: '' };
  }
  const path = join(
    STORE,
    host.replace(':', '_') + (protocol === 'http:' ? '-http' : '') + '.json',
  );
  const prev = seen.get(origin);
  if (prev && Date.now() - Date.parse(prev.read) < DAY) {
    return prev;
  }
  if (existsSync(path)) {
    const mtime = statSync(path).mtimeMs;
    if (Date.now() - mtime < DAY) {
      const cached = JSON.parse(readFileSync(path, 'utf8'));
      const rules = { ...cached, read: cached.read ?? new Date(mtime).toISOString() };
      if (Date.now() - Date.parse(rules.read) < DAY) {
        seen.set(origin, rules);
        return rules;
      }
    }
  }
  mkdirSync(STORE, { recursive: true });
  const dir = mkdtempSync(join(tmpdir(), 'robots-'));
  const read = new Date().toISOString();
  try {
    // A redirect to a sign-in page or a different site is not a rules file.
    const response = execFileSync(
      'curl',
      [
        '-q',
        '-gsS',
        '-m',
        '60',
        '--max-filesize',
        '2000000',
        '-A',
        UA,
        '-o',
        join(dir, 'r'),
        '-w',
        '%{http_code}\n%{content_type}',
        origin + '/robots.txt',
      ],
      { encoding: 'utf8' },
    );
    const [code, type] = response.split('\n');
    const rules = { status: Number(code), text: readFileSync(join(dir, 'r'), 'utf8'), type, read };
    if (rules.status >= 200 && rules.status < 500) {
      const part = path + '.' + process.pid;
      writeFileSync(part, JSON.stringify(rules));
      renameSync(part, path);
      seen.set(origin, rules);
    }
    return rules;
  } catch {
    return { status: 0, text: '', read };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** The address that a kept copy was made from, or null when this isn't an address of a copy. */
export function originalOf(url) {
  const { host, pathname, search } = new URL(url);
  const nested = (pathname + search).replace(/https?%3A%2F%2F[^&]*/gi, s => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  });
  const kept =
    /(^|\.)archive\.org$/.test(host) &&
    /^\/web\/(?:[^/]+\/)?((?:https?:\/|[\w-]+\.)[^]*)$/.exec(nested);
  const inside = kept?.[1] ?? /^\/.*?(https?:\/[^]*)$/.exec(nested)?.[1];
  if (!inside) {
    return null;
  }
  const address = /^https?:\//.test(inside)
    ? inside.replace(/^(https?:)\/+/, '$1//')
    : 'https://' + inside;
  return URL.canParse(address) ? address : null;
}

/** Why an address is closed to programs, or null when it is open. */
export function verdict(url, rules) {
  return policyDecision(url, rules).reason ?? null;
}

/** The licences that model/sources.ts names for a site, read as text: a download needn't wait for all of model/. None means that nobody has read its terms yet. */
let licences = null;
export function termsOf(host) {
  if (!licences) {
    licences = new Map();
    const register = readFileSync(join(ROOT, 'model/sources.ts'), 'utf8');
    for (const [, own] of register.matchAll(/= source\(\{([\s\S]*?)\n\}\);/g)) {
      const [url, licence] = ['url', 'licence'].map(
        name => own.match(new RegExp('^ {2}' + name + ':\\s*([\'"])(.*)\\1,', 'm'))?.[2],
      );
      if (URL.canParse(url) && licence) {
        const at = new URL(url).host;
        licences.set(at, (licences.get(at) ?? new Set()).add(licence));
      }
    }
  }
  return [...(licences.get(host) ?? [])];
}

const told = new Set();
/** Throws when an address is closed. Else says once for each site what we know of its terms. */
function check(url, onDecision, depth = 0) {
  if (depth > HOPS) {
    throw new Error('Too many nested copies');
  }
  const { host } = new URL(url);
  const original = originalOf(url);
  const hold = priorHold(url);
  if (hold) {
    report(LOG, url, { stage: 'policy', state: hold.state, status: 0 }, onDecision);
    throw new Error('Closed to programs: ' + hold.reason);
  }
  if (original) {
    check(original, onDecision, depth + 1);
  }
  const rules = rulesOf(url);
  const result = policyDecision(url, rules);
  report(
    LOG,
    url,
    { stage: 'policy', state: result.state, status: rules.status, policyDate: rules.read },
    onDecision,
  );
  if (result.reason) {
    throw new Error(
      'Closed to programs: ' +
        publicPath(url) +
        '\n  ' +
        host +
        ': ' +
        result.reason +
        '\n  Wait for a permitted release. Do not use a copy.',
    );
  }
  if (!told.has(host)) {
    told.add(host);
    const terms = termsOf(host);
    console.error(
      host +
        ': ' +
        (terms.length
          ? 'terms on record, ' + terms[0].slice(0, 100)
          : 'NO TERMS ON RECORD. Read the page of terms before you take a table.'),
    );
  }
}

/** Takes the next free moment of a site, also among scripts that run side by side, and says how long to wait for it. */
function turn(url) {
  const path = join(STORE, new URL(url).host.replace(':', '_') + '.next');
  const free = existsSync(path) ? Number(readFileSync(path, 'utf8')) : 0;
  const now = Date.now();
  const mine = Math.max(now, free);
  mkdirSync(STORE, { recursive: true });
  writeFileSync(path, String(mine + 1000 * Math.max(1, pause(rulesOf(url).text))));
  return mine - now;
}

const tooLarge = max =>
  'Larger than ' +
  max +
  ' MB, so it was stopped and nothing is kept. Look for a smaller part of it, or ask the lead for a larger limit: --max';

/** Why nothing of this size may be written to a disk with so many bytes free, or null when it may. */
export function noRoom(free, max) {
  const left = (free - max * MB) / 1e9;
  return left < FREE
    ? 'Only ' +
        left.toFixed(1) +
        ' GB would be left on this disk, and ' +
        FREE +
        ' GB stay free. Make room first.'
    : null;
}
function checkRoom(folder, max) {
  const { bavail, bsize } = statfsSync(folder);
  const why = noRoom(bavail * bsize, max);
  if (why) {
    throw new Error(why);
  }
}

/** Whether this curl stops at a limit where the site names no size: from 8.4 on. */
export function stops(version) {
  const [, major, minor] = /^curl (\d+)\.(\d+)/.exec(version) ?? [];
  return Number(major) > 8 || (Number(major) === 8 && Number(minor) >= 4);
}
let fits = false;
function checkCurl() {
  fits ||= stops(execFileSync('curl', ['--version'], { encoding: 'utf8' }));
  if (!fits) {
    throw new Error(
      'This curl is older than 8.4 and would not stop at the limit. Download on a computer with a newer one.',
    );
  }
}

/** Where the arguments of curl name the file to write, or 0 when they name none. */
function placeOf(args) {
  const at = args.findIndex(a => a === '-o' || a === '--output') + 1;
  return args[at] === '/dev/null' ? 0 : at;
}

const REDIRECT = new Set([301, 302, 303, 307, 308]);
const PEEK = 16384;

function prefix(file) {
  const fd = openSync(file, 'r');
  try {
    const sample = Buffer.alloc(PEEK);
    return sample.toString('utf8', 0, readSync(fd, sample, 0, PEEK, 0));
  } finally {
    closeSync(fd);
  }
}

function inspect(url, status, type, text, file, onDecision) {
  const why = dataRejection(status, text, type, url, file);
  report(LOG, url, { stage: 'data', state: why ? 'rejected' : 'response', status }, onDecision);
  if (why) {
    throw new Error(publicPath(url) + ': ' + why);
  }
}

/** Even a direct load must pass the same checks as curl. */
export function load(url, args, max = MAX, options = {}) {
  return curl([...args, '--max', String(max), url], options);
}

/** Check the final response before replacing a good file. Redirect bodies are never kept. */
function transfer(url, args, head, max, { onDecision, ...options }) {
  const at = placeOf(args);
  const file = at ? args[at] : null;
  const part = file + '.' + process.pid + '.part';
  checkCurl();
  try {
    let out;
    try {
      out = execFileSync(
        'curl',
        [
          '-q',
          '-g',
          ...args.map((a, i) => (file && i === at ? part : a)),
          '--max-filesize',
          String(max * MB),
          '-D',
          head,
          url,
        ],
        options,
      );
    } catch (error) {
      report(
        LOG,
        url,
        {
          stage: 'data',
          state: 'failed',
          status: existsSync(head) ? responseHead(head).status : 0,
        },
        onDecision,
      );
      throw error.status === 63 ? new Error(tooLarge(max) + '\n  ' + publicPath(url)) : error;
    }
    const { status, to, type } = responseHead(head);
    if (REDIRECT.has(status) && to) {
      return { to, status };
    }
    const text = file ? prefix(part) : String(out?.slice(0, PEEK) ?? '');
    inspect(url, status, type, text, file, onDecision);
    if (file) {
      renameSync(part, file);
    }
    return { out };
  } finally {
    if (file) {
      rmSync(part, { force: true });
    }
  }
}

function responseHead(path) {
  const head = readFileSync(path, 'utf8')
    .trim()
    .split(/\r?\n\r?\n/)
    .pop();
  return {
    status: Number(/^HTTP\S* (\d{3})/.exec(head)?.[1] ?? 0),
    to: /^location:[ \t]*(\S+)/im.exec(head)?.[1],
    type: /^content-type:[ \t]*([^\r\n]+)/im.exec(head)?.[1] ?? '',
  };
}

/** The same answer, whose body stops at the limit. */
export function limited(answer, max = MAX) {
  if (Number(answer.headers.get('content-length')) > max * MB) {
    answer.body?.cancel();
    throw new Error(tooLarge(max));
  }
  if (!answer.body) {
    return answer;
  }
  let size = 0;
  const count = new TransformStream({
    transform(piece, to) {
      size += piece.byteLength;
      if (size > max * MB) {
        throw new Error(tooLarge(max));
      }
      to.enqueue(piece);
    },
  });
  return new Response(answer.body.pipeThrough(count), answer);
}

/** Options of curl that are followed by a value. */
const VALUED =
  /^(-[AeHmoXd]|--(max-time|retry|retry-delay|connect-timeout|data|data-binary|header|output|user-agent|referer|request))$/;

/** Splits the arguments of curl into the address, whether to follow redirects, how many megabytes it may have, and all others. */
export function split(args) {
  const rest = [];
  const urls = [];
  let follow = false;
  let max = MAX;
  for (let i = 0; i < args.length; i++) {
    const a = String(args[i]);
    if (a === '--max') {
      max = Number(args[++i]);
    } else if (VALUED.test(a)) {
      if (i + 1 >= args.length) {
        throw new Error(a + ' needs a value');
      }
      if (['--output', '-o'].includes(a) && (rest.includes('-o') || rest.includes('--output'))) {
        throw new Error('One output file at a time');
      }
      rest.push(a, String(args[++i]));
    } else if (a === '--location') {
      follow = true;
    } else if (/^-[gsSfLq]+$/.test(a)) {
      follow ||= a.includes('L');
      const left = a.replaceAll('L', '');
      if (left !== '-') {
        rest.push(left);
      }
    } else if (/^--(?:fail|compressed|silent|show-error|globoff)$/.test(a)) {
      rest.push(a);
    } else if (a.startsWith('-')) {
      throw new Error('Unsupported request option ' + a);
    } else {
      urls.push(a);
    }
  }
  if (urls.length !== 1) {
    throw new Error('One address at a time, not ' + urls.length);
  }
  if (!(max > 0) || !Number.isFinite(max)) {
    throw new Error('--max needs a number of megabytes');
  }
  return { url: urls[0], follow, max, rest };
}

function redirect(url, to, status, onDecision) {
  const target = new URL(to, url).href;
  report(
    LOG,
    url,
    { stage: 'data', state: 'redirect', status, to: publicPath(target) },
    onDecision,
  );
  return target;
}

/** Runs curl for one approved address, handling every redirect here. */
export function curl(args, options = {}) {
  const { follow, max, rest, ...first } = split(args);
  let { url } = first;
  const at = placeOf(rest);
  if (at) {
    checkRoom(dirname(rest[at]), max);
  }
  const dir = mkdtempSync(join(tmpdir(), 'door-'));
  try {
    for (let hop = 0; hop < HOPS; hop++) {
      check(url, options.onDecision);
      sleep(turn(url));
      const agent = rest.includes('-A') ? [] : ['-A', UA];
      const { out, to, status } = transfer(
        url,
        [...rest, ...agent],
        join(dir, 'head'),
        max,
        options,
      );
      if (!to) {
        return out;
      }
      if (!follow) {
        throw new Error('Redirect without --location at ' + publicPath(url));
      }
      url = redirect(url, to, status, options.onDecision);
    }
  } finally {
    rmSync(dir, { recursive: true });
  }
  throw new Error('More than ' + HOPS + ' redirects: ' + publicPath(url));
}

/** Read a bounded prefix, then replay each byte exactly once without buffering a large release. */
async function inspected(answer, url, onDecision) {
  const reader = answer.body?.getReader();
  const chunks = [];
  let size = 0;
  try {
    if (reader && answer.status === 200) {
      while (size < PEEK) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        chunks.push(value);
        size += value.byteLength;
      }
    }
    const sample = Buffer.concat(chunks, Math.min(PEEK, size)).toString('utf8');
    inspect(url, answer.status, answer.headers.get('content-type') ?? '', sample, null, onDecision);
  } catch (error) {
    await reader?.cancel().catch(() => {});
    throw error;
  }
  if (!reader) {
    return answer;
  }
  return new Response(
    new ReadableStream({
      async pull(controller) {
        if (chunks.length) {
          return controller.enqueue(chunks.shift());
        }
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
        } else {
          controller.enqueue(value);
        }
      },
      cancel: reason => reader.cancel(reason),
    }),
    answer,
  );
}

/** Like fetch, through the same door. */
export async function fetchOpen(address, { max = MAX, onDecision, ...init } = {}) {
  if (!(max > 0) || !Number.isFinite(max)) {
    throw new Error('Expected a positive size limit');
  }
  let url = String(address);
  for (let hop = 0; hop < HOPS; hop++) {
    check(url, onDecision);
    await new Promise(done => setTimeout(done, turn(url)));
    const answer = await fetch(url, {
      ...init,
      headers: { 'User-Agent': UA, ...init.headers },
      redirect: 'manual',
    }).catch(error => {
      report(LOG, url, { stage: 'data', state: 'failed', status: 0 }, onDecision);
      throw error;
    });
    const to = answer.headers.get('location');
    if (!REDIRECT.has(answer.status) || !to) {
      return inspected(limited(answer, max), url, onDecision);
    }
    await answer.body?.cancel();
    url = redirect(url, to, answer.status, onDecision);
  }
  throw new Error('More than ' + HOPS + ' redirects: ' + publicPath(url));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const words = process.argv.slice(2);
  const larger = words[0] === '--max' ? words.splice(0, 2) : [];
  const [a, b] = words;
  if (a === '--rules' && b) {
    for (const url of [b, originalOf(b)].filter(Boolean)) {
      const rules = rulesOf(url);
      console.log(rules.text.slice(0, 20000));
      console.log(
        '---\n' +
          new URL(url).host +
          ': robots.txt answers ' +
          rules.status +
          '. Verdict: ' +
          (verdict(url, rules) ?? policyDecision(url, rules).state) +
          '\nTerms on record: ' +
          (termsOf(new URL(url).host).join(' | ') || 'none, read them first'),
      );
    }
  } else if (a && b) {
    try {
      curl([...larger, '-sS', '-L', '--fail', '-m', '300', '-o', b, a]);
      console.log(statSync(b).size + ' bytes in ' + b);
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  } else {
    console.log(
      'node scripts/data/lib/download.mjs --rules URL\nnode scripts/data/lib/download.mjs [--max MB] URL FILE',
    );
  }
}
