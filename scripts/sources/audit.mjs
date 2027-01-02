// Run after npm run data. This never goes to the network or opens a raw release.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { publicPath } from '../data/lib/access.mjs';
import { series, serviceOf } from './series.ts';
import review from './access-2027-01-01.json' with { type: 'json' };

const web = raw => {
  if (!URL.canParse(raw)) {
    return;
  }
  const u = new URL(raw);
  if (
    !/^https?:$/.test(u.protocol) ||
    /^(localhost|127\.0\.0\.1|example\.(org|com|net))$/.test(u.hostname)
  ) {
    return;
  }
  u.hash = '';
  return u.href;
};

/** A partial string is only a prefix, never proof that the full request was allowed. */
export function addresses(sources, files) {
  const links = new Map();
  function note(raw, id, script, prefix = false) {
    const url = web(raw);
    if (!url) {
      return;
    }
    if (!links.has(url)) {
      links.set(url, { ids: new Set(), scripts: new Set(), prefix: false });
    }
    const link = links.get(url);
    if (id) {
      link.ids.add(id);
    }
    if (script) {
      link.scripts.add(script);
    }
    link.prefix ||= prefix;
  }
  for (const { source_id, url } of sources) {
    note(url, source_id);
  }
  for (const [file, text] of files) {
    for (const found of text.matchAll(/https?:\/\/[^\s'"`<>\\$]+/g)) {
      const tail = text.slice(found.index + found[0].length);
      note(found[0].replace(/[),.;:]+$/, ''), null, file, /^(?:\$\{|['"`]\s*\+)/.test(tail));
    }
  }
  return links;
}

export function recordsBySource(db) {
  const counts = new Map();
  const add = (id, field, n) => {
    if (!id) {
      return;
    }
    if (!counts.has(id)) {
      counts.set(id, {
        facts: 0,
        episodes: 0,
        checks: 0,
        episode_checks: 0,
        errors: 0,
        effects: [],
        ties: [],
      });
    }
    const c = counts.get(id);
    if (Array.isArray(c[field])) {
      c[field].push(n);
    } else {
      c[field] += n;
    }
  };
  for (const table of ['facts', 'episodes', 'checks', 'episode_checks', 'errors']) {
    const col = table.endsWith('checks') ? 'second_source_id' : 'source_id';
    for (const row of db
      .prepare('select ' + col + ' as id,count(*) as n from ' + table + ' group by ' + col)
      .all()) {
      add(row.id, table, row.n);
    }
  }
  for (const table of ['effects', 'ties']) {
    for (const { rowid, source_ids, effect_id } of db
      .prepare('select rowid,effect_id,source_ids from ' + table)
      .all()) {
      for (const id of new Set((source_ids ?? '').split(/[|;]/).map(x => x.trim()))) {
        add(id, table, { rowid, effect_id });
      }
    }
  }
  return ids => {
    const distinct = [...new Set(ids)];
    const rows = distinct.map(id => counts.get(id)).filter(Boolean);
    const sum = key => rows.reduce((n, r) => n + r[key], 0);
    const unique = (table, col) => new Set(rows.flatMap(r => r[table].map(o => o[col]))).size;
    return {
      sources: distinct.length,
      facts: sum('facts'),
      episodes: sum('episodes'),
      checks: sum('checks'),
      episodeChecks: sum('episode_checks'),
      errors: sum('errors'),
      effects: unique('effects', 'rowid'),
      effectIds: unique('effects', 'effect_id'),
      ties: unique('ties', 'rowid'),
    };
  };
}

// A source can name the explanatory page at one site and use a release from another.
const supplies = [
  ['dataverse.nl', '/api/access/datafile/554105', 'pwt_110'],
  ['dataverse.nl', '/api/access/datafile/354098', 'pwt_1001'],
  ['dataverse.nl', '/api/access/datafile/199099', 'wiod_2016'],
  [
    'bulks-faostat.fao.org',
    '/production/Investment_CapitalStock_E_All_Data_(Normalized).zip',
    'fao_farm_capital',
  ],
  [
    'bulks-faostat.fao.org',
    '/production/Employment_Indicators_Agriculture_E_All_Data_(Normalized).zip',
    'fao_farm_capital',
  ],
  [
    'bulks-faostat.fao.org',
    '/production/Rural_Livelihoods_Indicators_E_All_Data_(Normalized).zip',
    'fao_rulis',
  ],
  ['data.ssb.no', '/api/pxwebapi/v2/tables/08101/data', 'ssb_loans'],
  ['data.ssb.no', '/api/pxwebapi/v2/tables/10746/data', 'ssb_loan_rates'],
  ['data.ssb.no', '/api/pxwebapi/v2/tables/08115/data', 'ssb_loans_by_fixation'],
  [
    'www.ecfr.gov',
    '/api/renderer/v1/content/enhanced/current/title-8?part=214&section=214.1',
    'ecfr_214_1',
  ],
  ['www.insee.fr', '/fr/statistiques/fichier/9034119/FD_csv_EEC_2025.zip'],
  ['www.insee.fr', '/fr/statistiques/fichier/9034119/Varmod_EEC_2025.csv'],
];

export function actualRoutes(events, links, impact) {
  const known = new Map();
  for (const [url, { ids }] of links) {
    if (ids.size) {
      const key = publicPath(url);
      known.set(key, new Set([...(known.get(key) ?? []), ...ids]));
    }
  }
  const sourcesByPath = new Map();
  // Match exact paths first. A shared site alone is insufficient to identify a series.
  return events.map(({ at, script, url, stage, state, status, to, policyDate, sourceId }) => {
    const path = publicPath(url);
    const ids = new Set([
      ...(sourceId ? [sourceId] : (known.get(path) ?? [])),
      ...(sourcesByPath.get(script + ' ' + path) ?? []),
    ]);
    if (stage === 'data') {
      sourcesByPath.delete(script + ' ' + path);
    }
    for (const [host, part, id] of supplies) {
      if (id && new URL(path).hostname === host && new URL(path).pathname === part.split('?')[0]) {
        ids.add(id);
      }
    }
    for (const [id, { codes, loaders }] of series) {
      if (
        loaders.includes(script) &&
        codes.some(
          c =>
            new URL(path).searchParams.get('id') === c ||
            new URL(path).pathname.split('/').includes(c),
        )
      ) {
        ids.add(id);
      }
    }
    const next = to && publicPath(to);
    if (next) {
      sourcesByPath.set(script + ' ' + next, ids);
    }
    return {
      at,
      script,
      url: path,
      stage,
      state,
      status,
      to: next,
      policyDate,
      ids: [...ids],
      usage: impact(ids),
    };
  });
}

export function audit(db, files, events = []) {
  const sources = db.prepare("select * from sources where url like 'http%'").all();
  const links = addresses(sources, files);
  const impact = recordsBySource(db);
  const flagged = new Map(
    Object.entries(review).flatMap(([site, { policy, paths, group }]) =>
      paths.map(path => [path, { site, policy, group }]),
    ),
  );
  const idsIn = group =>
    [...links].flatMap(([path, v]) =>
      flagged.has(path) && (!group || flagged.get(path).group === group) ? [...v.ids] : [],
    );
  const paths = [...links].map(([path, v]) => ({
    url: publicPath(path),
    prefix: v.prefix,
    sourceIds: [...v.ids],
    scripts: [...v.scripts],
    usage: impact(v.ids),
    review: flagged.has(path) ? { date: '2027-01-01', ...flagged.get(path) } : undefined,
  }));
  const addressesInReview = [...flagged.keys()].filter(path => links.has(path)).length;
  return {
    baseline: { date: '2027-01-01', paths: 1611, sites: 548, held: 209 },
    current: {
      paths: links.size,
      sites: new Set([...links.keys()].map(s => new URL(s).hostname)).size,
      sourceEntries: sources.length,
      files: files.length,
      addressesInReview,
      held: impact(idsIn()),
      fund: impact(idsIn('Fund')),
      services: impact(idsIn('Service')),
      labour: impact(idsIn('Labour')),
    },
    retiredReviewPaths: [...flagged.keys()].filter(path => !links.has(path)).map(publicPath),
    supplied: supplies.map(([site, part, id]) => ({
      site,
      part,
      id,
      usage: impact(id ? [id] : []),
    })),
    services: sources
      .filter(s => series.has(s.source_id))
      .map(s => ({
        id: s.source_id,
        definition: publicPath(s.url),
        editionRead: s.accessed,
        licence: s.licence,
        ...serviceOf(s.source_id),
        loaders: series.get(s.source_id).loaders,
        usage: impact([s.source_id]),
      })),
    requests: actualRoutes(events, links, impact),
    paths,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const db = new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });
  try {
    const files = execFileSync('git', ['ls-files', '-z', 'scripts'], { encoding: 'utf8' })
      .split('\0')
      .filter(f => /\.(?:mjs|js|ts|sh)$/.test(f) && !/(?:\.test\.ts|\.d\.ts|\/fixtures\/)/.test(f));
    const log = 'data/raw/access/routes.jsonl';
    const events = existsSync(log)
      ? readFileSync(log, 'utf8')
          .trim()
          .split('\n')
          .filter(Boolean)
          .map(line => JSON.parse(line))
      : [];
    const out = audit(
      db,
      files.map(file => [file, readFileSync(file, 'utf8')]),
      events,
    );
    console.log(JSON.stringify(process.argv.includes('--summary') ? out.current : out, null, 2));
  } finally {
    db.close();
  }
}
