// The one door for every download. It reads the robots.txt of a site first, refuses what is closed to programs, waits between two
// requests to the same site, follows a redirect only where it is open too, and says whether we have read the publisher's terms.
// In a script: curl([...]) takes the arguments of curl, fetchOpen(url) works like fetch.
// By hand: node scripts/data/lib/download.mjs --rules URL   shows the rules and the verdict, and downloads nothing
//          node scripts/data/lib/download.mjs URL FILE      downloads
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { closedBy, pause } from './robots.mjs';

export const UA = 'Mozilla/5.0 (compatible; research-data-reader/1.0)';
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const STORE = join(ROOT, 'data/raw/robots/');
const DAY = 24 * 3600 * 1000;
const HOPS = 10;

/** Sites that turned programs away when we came, whatever their robots.txt says. Not to be read through a copy elsewhere either. */
const REFUSE = new Set(['www.oecd.org', 'lovdata.no', 'www.coe.int', 'oui.doleta.gov', 'laws-lois.justice.gc.ca', 'www.canada.ca', 'www.cbpp.org']);

const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** The robots.txt of a site and the status it came with, read once a day. */
const seen = new Map();
export function rulesOf(url) {
  const { origin, host } = new URL(url);
  if (!seen.has(origin)) {
    const path = join(STORE, host.replace(':', '_') + '.json');
    if (!existsSync(path) || Date.now() - statSync(path).mtimeMs > DAY) {
      mkdirSync(STORE, { recursive: true });
      const dir = mkdtempSync(join(tmpdir(), 'robots-'));
      let status = 0;
      try {
        status = Number(execFileSync('curl', ['-sS', '-L', '--max-redirs', '5', '-m', '60', '-A', UA, '-o', join(dir, 'r'), '-w', '%{http_code}', origin + '/robots.txt']));
      } catch {
        // No answer: closed for now.
      }
      const text = existsSync(join(dir, 'r')) ? readFileSync(join(dir, 'r'), 'utf8') : '';
      rmSync(dir, { recursive: true });
      // A broken or a silent site is asked again next time.
      if (status < 200 || status >= 500) {
        return { status, text };
      }
      writeFileSync(path, JSON.stringify({ status, text }));
    }
    seen.set(origin, JSON.parse(readFileSync(path, 'utf8')));
  }
  return seen.get(origin);
}

/** The address that a kept copy was made from, or null when this isn't an address of a copy. */
export function originalOf(url) {
  const { host, pathname, search } = new URL(url);
  const kept = /(^|\.)archive\.org$/.test(host) && /^\/web\/(?:[^/]+\/)?((?:https?:\/|[\w-]+\.)[^]*)$/.exec(pathname + search);
  const inside = kept?.[1] ?? /^\/.*?(https?:\/[^]*)$/.exec(pathname + search)?.[1];
  if (!inside) {
    return null;
  }
  const address = /^https?:\//.test(inside) ? inside.replace(/^(https?:)\/+/, '$1//') : 'https://' + inside;
  return URL.canParse(address) ? address : null;
}

/** Why an address is closed to programs, or null when it is open. */
export function verdict(url, { status, text }) {
  const { protocol, host, pathname, search } = new URL(url);
  if (protocol !== 'https:' && protocol !== 'http:') {
    return 'only web addresses';
  }
  if (REFUSE.has(host)) {
    return 'this site turns programs away';
  }
  if (status === 200) {
    return closedBy(text, pathname + search);
  }
  // No such file means no rules. Everything else means that we don't know them.
  return status === 404 || status === 410 ? null : 'its robots.txt answers ' + (status || 'nothing') + ', so its rules are not known';
}

/** The licences that model/sources.ts names for a site, read as text: a download needn't wait for all of model/. None means that nobody has read its terms yet. */
let licences = null;
export function termsOf(host) {
  if (!licences) {
    licences = new Map();
    const register = readFileSync(join(ROOT, 'model/sources.ts'), 'utf8');
    for (const [, own] of register.matchAll(/= source\(\{([\s\S]*?)\n\}\);/g)) {
      const [url, licence] = ['url', 'licence'].map((name) => own.match(new RegExp('^ {2}' + name + ':\\s*([\'"])(.*)\\1,', 'm'))?.[2]);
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
function check(url) {
  const { host } = new URL(url);
  // A copy elsewhere is open only where the site that it was made from is open too.
  const original = originalOf(url);
  if (original) {
    check(original);
  }
  const why = verdict(url, rulesOf(url));
  if (why) {
    console.error(host + ': REFUSED, ' + why);
    throw new Error('Closed to programs: ' + url + '\n  ' + host + ': ' + why + '\n  Look for another source, or ask a person to fetch it. Do not go round it.');
  }
  if (!told.has(host)) {
    told.add(host);
    const terms = termsOf(host);
    console.error(host + ': ' + (terms.length ? 'terms on record, ' + terms[0].slice(0, 100) : 'NO TERMS ON RECORD. Read the page of terms before you take a table.'));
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

/** Options of curl that are followed by a value. */
const VALUED = /^(-[AeHmoXdwbcuK]|--(max-time|retry|retry-delay|connect-timeout|data|data-binary|header|output|user-agent|referer|request|max-filesize))$/;

/** Splits the arguments of curl into the address, whether to follow redirects, and all others. */
export function split(args) {
  const rest = [];
  const urls = [];
  let follow = false;
  for (let i = 0; i < args.length; i++) {
    const a = String(args[i]);
    if (VALUED.test(a)) {
      rest.push(a, String(args[++i]));
    } else if (a === '--location') {
      follow = true;
    } else if (/^-[a-zA-Z]+$/.test(a)) {
      follow ||= a.includes('L');
      const left = a.replaceAll('L', '');
      if (left !== '-') {
        rest.push(left);
      }
    } else if (a.startsWith('-')) {
      rest.push(a);
    } else {
      urls.push(a);
    }
  }
  if (urls.length !== 1) {
    throw new Error('One address at a time, not ' + urls.length);
  }
  return { url: urls[0], follow, rest };
}

const next = (from, to) => new URL(to, from).href;

/** Runs curl with these arguments once the address is known to be open. Gives back what curl prints. */
export function curl(args, options = {}) {
  const { follow, rest, ...first } = split(args);
  let { url } = first;
  const dir = mkdtempSync(join(tmpdir(), 'door-'));
  try {
    for (let hop = 0; hop < HOPS; hop++) {
      check(url);
      sleep(turn(url));
      const head = join(dir, 'head');
      const agent = rest.includes('-A') ? [] : ['-A', UA];
      const out = execFileSync('curl', [...rest, ...agent, '-D', head, url], options);
      // The last answer counts: curl may have tried again.
      const answer = readFileSync(head, 'utf8').trim().split(/\r?\n\r?\n/).pop();
      const to = /^HTTP\S* 30[12378]/.test(answer) && /^location:\s*(\S+)/im.exec(answer)?.[1];
      if (!follow || !to) {
        return out;
      }
      url = next(url, to);
    }
  } finally {
    rmSync(dir, { recursive: true });
  }
  throw new Error('More than ' + HOPS + ' redirects: ' + url);
}

/** Like fetch, through the same door. */
export async function fetchOpen(address, init = {}) {
  let url = String(address);
  for (let hop = 0; hop < HOPS; hop++) {
    check(url);
    await new Promise((done) => setTimeout(done, turn(url)));
    const answer = await fetch(url, { ...init, headers: { 'User-Agent': UA, ...init.headers }, redirect: 'manual' });
    const to = answer.headers.get('location');
    if (answer.status < 300 || answer.status > 399 || !to) {
      return answer;
    }
    url = next(url, to);
  }
  throw new Error('More than ' + HOPS + ' redirects: ' + url);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [a, b] = process.argv.slice(2);
  if (a === '--rules' && b) {
    for (const url of [b, originalOf(b)].filter(Boolean)) {
      const rules = rulesOf(url);
      console.log(rules.text.slice(0, 20000));
      console.log('---\n' + new URL(url).host + ': robots.txt answers ' + rules.status + '. Verdict: ' + (verdict(url, rules) ?? 'open') + '\nTerms on record: ' + (termsOf(new URL(url).host).join(' | ') || 'none, read them first'));
    }
  } else if (a && b) {
    try {
      curl(['-sS', '-L', '--fail', '-m', '300', '-o', b, a]);
      console.log(statSync(b).size + ' bytes in ' + b);
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  } else {
    console.log('node scripts/data/lib/download.mjs --rules URL\nnode scripts/data/lib/download.mjs URL FILE');
  }
}
