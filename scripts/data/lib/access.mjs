// An open path is only a network decision. It does not confer any rights to the data.
import { appendFileSync, mkdirSync } from 'node:fs';
import { basename } from 'node:path';
import { closedBy } from './robots.mjs';

const REFUSE = new Set([
  'www.oecd.org',
  'lovdata.no',
  'www.coe.int',
  'oui.doleta.gov',
  'laws-lois.justice.gc.ca',
  'www.canada.ca',
  'www.cbpp.org',
]);

// No grant covering automatic bulk transfer and reuse of a later edition is on record.
// Do not pass an option or environment variable to lift this hold. Review the release first.
export function priorHold(url) {
  const { protocol, hostname, username, password } = new URL(url);
  const domain = hostname.replace(/\.$/, '');
  if (!['https:', 'http:'].includes(protocol)) {
    return { state: 'refused', reason: 'only web addresses' };
  }
  if (username || password) {
    return { state: 'refused', reason: 'no credentials in a request' };
  }
  if (/(^|\.)rbi\.org\.in$/.test(domain)) {
    return {state:'rights', reason:'Reserve Bank of India, publication reference only. Use the saved edition.'};
  }
  if (REFUSE.has(domain)) {
    return { state: 'refused', reason: 'this site turns programs away' };
  }
  if (/(^|\.)imf\.org$/.test(domain)) {
    return {
      state: 'rights',
      reason:
        'IMF update unavailable until explicit authority for automated bulk transfer and reuse of this release is documented',
    };
  }
  if (
    /(^|\.)bls\.gov$/.test(domain) ||
    domain === 'dataverse.nl' ||
    domain === 'bulks-faostat.fao.org' ||
    (domain === 'apps.bea.gov' &&
      /^\/(?:international\/xls|national\/release\/txt)\//i.test(new URL(url).pathname))
  ) {
    return {
      state: 'refused',
      reason: 'this release requires a verified local file, not a network request',
    };
  }
  return null;
}

function html(text, type) {
  return (
    /(?:text\/html|application\/xhtml\+xml)/i.test(type) ||
    /<\s*(?:!doctype\s+html|html\b|head\b|body\b|title\b|script\b|form\b|meta\b|iframe\b|div\b)/i.test(
      text,
    )
  );
}

function challenge(text) {
  return /(?:attention required|access (?:denied|blocked)|request (?:rejected|blocked)|checking your browser|verify (?:that )?you (?:are|['’]re) (?:a )?human|enable javascript and cookies|captcha required|<title>\s*just a moment|cf-chl-|challenge-platform|unusual traffic from your)/i.test(
    text,
  );
}

export function policyDecision(url, { status, text, type = '' }) {
  const hold = priorHold(url);
  if (hold) {
    return hold;
  }
  if (status === 404 || status === 410) {
    return { state: 'absent' };
  }
  if (status !== 200) {
    return {
      state: 'unknown',
      reason: 'its robots.txt answers ' + (status || 'nothing') + ', so its rules are not known',
    };
  }
  const clean = text
    .replace(/#[^\r\n]*/g, '')
    .split(/\r\n?|\n/)
    .map(line => line.trim())
    .join('\n')
    .trim();
  if (html(clean, type) || challenge(clean)) {
    return { state: 'unknown', reason: 'HTML or a challenge in place of robots.txt' };
  }
  // A malformed rule such as "Disallow /" must not pass as an empty group.
  let group = false;
  for (const line of clean.split('\n')) {
    if (/^user-agent\b/i.test(line)) {
      if (!/^user-agent[ \t]*:[ \t]*[\w*.-]+$/i.test(line)) {
        return { state: 'unknown', reason: 'no readable policy for this user-agent' };
      }
      group = true;
    } else if (
      /^(?:allow|disallow)\b/i.test(line) &&
      (!group || !/^(?:allow|disallow)[ \t]*:[ \t]*(?:[/*].*)?$/i.test(line))
    ) {
      return { state: 'unknown', reason: 'no readable policy for this path' };
    }
  }
  const hasAgent = /^user-agent[ \t]*:[ \t]*[\w*.-]+$/im.test(clean);
  if (
    !hasAgent &&
    (!/^sitemap\s*:\s*https?:\/\/\S+$/im.test(clean) || /^(?:allow|disallow)\s*:/im.test(clean))
  ) {
    return { state: 'unknown', reason: 'no readable policy in robots.txt' };
  }
  const { pathname, search } = new URL(url);
  const reason = closedBy(clean, pathname + search);
  return reason ? { state: 'refused', reason } : { state: 'allowed' };
}

export function dataRejection(status, text, type, url, file) {
  if (status !== 200) {
    return 'data request returned HTTP ' + status;
  }
  if (challenge(text)) {
    return 'the site returned a challenge instead of a release';
  }
  const address = new URL(url);
  const expectsData =
    /\.(?:csv|tsv|gz|zip|pdf|xls[xb]?|json|xml|parquet|dta|txt)(?:$|\.)/i.test(
      file || address.pathname,
    ) || /csv|json|xml|xlsx/i.test(address.searchParams.get('format') ?? '');
  return expectsData && html(text, type) ? 'the site returned HTML instead of data' : null;
}

// Keep public series selectors. Drop user information, fragments, signatures and all unfamiliar query values.
export function publicPath(address) {
  const u = new URL(address);
  const query = new URLSearchParams();
  for (const [k, v] of u.searchParams) {
    if (
      /^(?:id|indicator|series|date|format|lang|type|source|timefrom|timeto|time|ref_area|startPeriod|endPeriod|year|country|page|per_page|channel|sex|detail|mrnev|DATABASE_ID|section|part|locations|view|startTime|endTime|outputFormat|valueCodes\[\w+\]|dimensionAtObservation)$/i.test(
        k,
      ) &&
      /^[A-Z0-9._:+,;*-]{1,120}$/i.test(v)
    ) {
      query.append(k, v);
    }
  }
  // A copy may have encoded an entire address (including credentials or selectors) into its path.
  const path = u.pathname.replace(/(https?(?::|%3a)(?:\/|%2f)+).*$/i, '[embedded-address]');
  return u.origin + path + (query.size ? '?' + query.toString() : '');
}

/** Opt in to a local, append-only log. Never store headers, response bodies, or local file paths. */
export function report(folder, url, event, onDecision) {
  if (!onDecision && process.env.SOURCE_AUDIT !== '1') {
    return;
  }
  const entry = {
    at: new Date().toISOString(),
    script: basename(process.argv[1] ?? ''),
    url: publicPath(url),
    ...(/^[a-z][a-z0-9_]{1,90}$/.test(process.env.SOURCE_ID ?? '') && {
      sourceId: process.env.SOURCE_ID,
    }),
    ...event,
  };
  onDecision?.(entry);
  if (process.env.SOURCE_AUDIT === '1') {
    mkdirSync(folder, { recursive: true });
    appendFileSync(folder + '/routes.jsonl', JSON.stringify(entry) + '\n', { mode: 0o600 });
  }
}
