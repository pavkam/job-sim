// What a site's robots.txt allows (RFC 9309). Pure: text in, verdict out. The door that uses it is download.mjs.

/** We answer to the rules for everybody, and to those for an assistant that reads for a person, which some of us are. */
export const NAMES = ['*', 'claude-user'];

/** Groups of a robots.txt: the programs they are for, their rules, and the pause they ask for in seconds. */
export function parse(text) {
  const groups = [];
  let group = null;
  let naming = false;
  for (const raw of text.split(/\r?\n|\r/)) {
    const line = raw.replace(/#.*/, '').trim();
    const at = line.indexOf(':');
    if (at < 1) {
      continue;
    }
    const key = line.slice(0, at).trim().toLowerCase();
    const value = line.slice(at + 1).trim();
    if (key === 'user-agent') {
      if (!naming) {
        group = { agents: [], rules: [], delay: 0 };
        groups.push(group);
      }
      group.agents.push(value.toLowerCase());
      naming = true;
      continue;
    }
    if (group && (key === 'allow' || key === 'disallow')) {
      naming = false;
      if (value) {
        group.rules.push({ allow: key === 'allow', path: value });
      }
    } else if (group && key === 'crawl-delay') {
      naming = false;
      group.delay = Math.max(0, Number(value) || 0);
    }
  }
  return groups;
}

/** The same letter can be written plainly or as %41. */
const plain = (path) =>
  path
    .replace(/[^\x21-\x7e]+/g, (s) => encodeURIComponent(s))
    .replace(/%[0-9a-f]{2}/gi, (s) => {
      const c = String.fromCharCode(parseInt(s.slice(1), 16));
      return /[\w.~-]/.test(c) ? c : s.toUpperCase();
    });

/** Does a rule fit a path? "*" stands for anything, "$" at the end for the end of the path. */
export function fits(rule, path) {
  const ends = rule.endsWith('$');
  const parts = plain(ends ? rule.slice(0, -1) : rule).split('*');
  const text = plain(path);
  if (!text.startsWith(parts[0])) {
    return false;
  }
  if (parts.length === 1) {
    return !ends || text === parts[0];
  }
  let at = parts[0].length;
  const last = parts.pop();
  for (const part of parts.slice(1)) {
    const found = text.indexOf(part, at);
    if (found < 0) {
      return false;
    }
    at = found + part.length;
  }
  return ends ? text.length - last.length >= at && text.endsWith(last) : text.indexOf(last, at) >= 0;
}

/** The rule that closes a path, or null. The longest rule that fits decides, and at the same length the one that allows. */
export function closedBy(text, path, names = NAMES) {
  const groups = parse(text);
  for (const name of names) {
    const rules = groups.filter((g) => g.agents.includes(name)).flatMap((g) => g.rules);
    let best = null;
    for (const rule of rules) {
      const longer = rule.path.length - (best?.path.length ?? 0);
      if (fits(rule.path, path) && (longer > 0 || (longer === 0 && rule.allow))) {
        best = rule;
      }
    }
    if (best && !best.allow) {
      return 'Disallow: ' + best.path + (name === '*' ? '' : ' (for ' + name + ')');
    }
  }
  return null;
}

/** Seconds that a site asks to wait between two requests. */
export const pause = (text, names = NAMES) =>
  Math.max(0, ...parse(text).filter((g) => g.agents.some((a) => names.includes(a))).map((g) => g.delay));
