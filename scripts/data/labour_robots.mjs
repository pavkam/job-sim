/**
 * Robot exposure by our occupations: the share of working time in tasks that robots shown today can do,
 * from Anthropic's "What work can robots do?" task ratings (O*NET 29.3), carried to ISCO-08 through the
 * European Commission's ESCO-O*NET crosswalk and the ISCO group of each ESCO occupation.
 * Writes data/facts/labour_robots.csv and data/checks/labour_robots.csv.
 * Run: node scripts/data/labour_robots.mjs  (RESUME=1 reuses data/raw/robots/)
 */
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/robots';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const HF = 'https://huggingface.co/datasets/Anthropic/EconomicIndex/resolve/main/robot_exposure/';
const CROSSWALK = 'https://esco.ec.europa.eu/system/files/2023-08/ONET_%28Occupations%29_0_updated.csv';
const ESCO = 'https://ec.europa.eu/esco/api/resource/occupation?language=en&uri=';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);

async function download(name, url) {
  const file = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(file))) {
    const res = await fetchOpen(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) {
      throw new Error(url + ': ' + res.status);
    }
    await writeFile(file, await res.text());
  }
  return readFile(file, 'utf8');
}

/** CSV with quoted fields that may hold commas and line breaks. */
function csv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') {
        i++;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += c;
    }
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const mean = (list) => list.reduce((s, v) => s + v, 0) / list.length;

await mkdir(RAW, { recursive: true });
const tasks = csv(await download('robot_exposure_tasks.csv', HF + 'robot_exposure_tasks.csv'));
const occupations = csv(await download('robot_exposure_occupations.csv', HF + 'robot_exposure_occupations.csv'));
const head = tasks[0];
const col = (name) => head.indexOf(name);
const [CODE, SHARE, TIER] = [col('onetsoc_code'), col('time_share'), col('exposure_tier')];
if (CODE < 0 || SHARE < 0 || TIER < 0) {
  throw new Error('robot_exposure_tasks.csv: a column is missing');
}

// Per O*NET occupation: share of time in tasks robots can do in some setting (E1-E3), and outside purpose-built cells (E2-E3)
const reach = new Map();
for (const r of tasks.slice(1)) {
  if (r.length < head.length) {
    continue;
  }
  const o = reach.get(r[CODE]) ?? { any: 0, open: 0, time: 0, tiers: 0 };
  const share = Number(r[SHARE]);
  o.time += share;
  o.tiers += share * ({ E1: 1, E2: 2, E3: 3 }[r[TIER]] ?? 0);
  if (['E1', 'E2', 'E3'].includes(r[TIER])) {
    o.any += share;
  }
  if (['E2', 'E3'].includes(r[TIER])) {
    o.open += share;
  }
  reach.set(r[CODE], o);
}
// Their index (0-3) must equal the tiers weighted by time: a check that the task file was read right
const index = new Map(occupations.slice(1).filter((r) => r.length >= 3).map((r) => [r[0], Number(r[2])]));
let checked = 0;
for (const [code, value] of index) {
  const o = reach.get(code);
  if (o && Math.abs(o.tiers - value) > 0.02) {
    throw new Error(code + ': tiers by time give ' + o.tiers + ', the published index ' + value);
  }
  if (o && Math.abs(o.time - 1) > 0.05) {
    throw new Error(code + ': time shares add up to ' + o.time);
  }
  checked++;
}

// O*NET to ESCO, ESCO to ISCO-08 4-digit
const walk = csv(await download('onet_esco.csv', CROSSWALK));
const start = walk.findIndex((r) => r[0] === 'O*NET Id');
const pairs = walk.slice(start + 1).filter((r) => /^\d\d-\d{4}\.\d\d$/.test(r[0]) && r[3]);
const uris = [...new Set(pairs.map((r) => r[3]))];
const iscoFile = RAW + '/esco_isco.json';
const iscoOf = process.env.RESUME && existsSync(iscoFile) ? JSON.parse(await readFile(iscoFile, 'utf8')) : {};
const todo = uris.filter((u) => !iscoOf[u]);
/** The ISCO-08 group of an ESCO occupation, through its broader occupations where it has no group of its own. */
async function iscoGroup(uri, depth = 0) {
  if (uri.includes('/isco/')) {
    return uri.split('/isco/C')[1];
  }
  const res = await fetchOpen(ESCO + encodeURIComponent(uri), { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) }).catch(() => null);
  if (!res?.ok) {
    return undefined;
  }
  const json = await res.json();
  const group = json._links?.broaderIscoGroup?.[0]?.code;
  if (group) {
    return group;
  }
  const broader = json._links?.broaderOccupation?.[0]?.uri;
  return broader && depth < 5 ? iscoGroup(broader, depth + 1) : null;
}
for (let i = 0; i < todo.length; i += 8) {
  await Promise.all(
    todo.slice(i, i + 8).map(async (uri) => {
      const group = await iscoGroup(uri);
      if (group !== undefined) {
        iscoOf[uri] = group;
      }
    }),
  );
}
await writeFile(iscoFile, JSON.stringify(iscoOf));
const byIsco = new Map();
for (const [onet, , , uri] of pairs) {
  const isco = iscoOf[uri];
  const o = reach.get(onet);
  if (!isco || !o) {
    continue;
  }
  const set = byIsco.get(isco) ?? new Map();
  set.set(onet, o);
  byIsco.set(isco, set);
}

// Our occupations: the mean over the ISCO-08 4-digit groups under their code, each the mean of its O*NET occupations
const ours = csv(await readFile('data/taxonomy/occupations.csv', 'utf8'));
const oh = ours[0];
const facts = [];
const checks = [];
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
for (const r of ours.slice(1)) {
  if (r.length < oh.length) {
    continue;
  }
  const id = r[oh.indexOf('id')];
  const codes = r[oh.indexOf('isco08')].split(';');
  const groups = [...byIsco.entries()].filter(([isco]) => codes.some((c) => isco.startsWith(c)));
  if (!groups.length) {
    checks.push([ '', id, 'none']);
    continue;
  }
  const any = mean(groups.map(([, set]) => mean([...set.values()].map((o) => o.any))));
  const open = mean(groups.map(([, set]) => mean([...set.values()].map((o) => o.open))));
  const onets = new Set(groups.flatMap(([, set]) => [...set.keys()]));
  const value = Math.round(any * 1000) / 1000;
  facts.push(['WLD', 'robot_exposure', id, value, 'index', 2026, 'anthropic_robot_exposure', q('robot_exposure_tasks.csv, share of working time in tasks of tier E1 to E3, mean over ' + groups.length + ' ISCO-08 4-digit groups under ISCO ' + codes.join(', ') + ' (' + onets.size + ' O*NET occupations, ESCO-O*NET crosswalk)'), 'modelled', 'm_robot_exposure_isco', q('Robots shown today can do this share of the working time, at least in a setting built for them. In settings built for people or taken as found (tiers E2 and E3): ' + Math.round(open * 1000) / 10 + '%. US task lists.')].join(','));
  checks.push([id, value, groups.length]);
}
// An occupation without a US match takes the mean of the measured occupations of its group at the same level
for (const miss of checks.filter((c) => !c[0])) {
  const r = ours.find((x) => x[oh.indexOf('id')] === miss[1]);
  const group = r[oh.indexOf('group')];
  const level = r[oh.indexOf('level')];
  const peers = ours.filter((x) => x[oh.indexOf('group')] === group && x[oh.indexOf('level')] === level && checks.some((c) => c[0] === x[oh.indexOf('id')]));
  const values = peers.map((x) => checks.find((c) => c[0] === x[oh.indexOf('id')])[1]);
  const value = Math.round(mean(values) * 1000) / 1000;
  facts.push(['WLD', 'robot_exposure', miss[1], value, 'index', 2026, 'anthropic_robot_exposure', q('mean of ' + peers.map((x) => x[oh.indexOf('id')]).join(', ') + ' (group ' + group + ')'), 'estimated', 'm_robot_exposure_group', q('No US occupation matches this work, so it takes the mean of the measured occupations of its group.')].join(','));
  miss[0] = miss[1];
  miss[1] = value;
}
const ranged = checks.filter((c) => c[0]);
await writeFile('data/facts/labour_robots.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
await writeFile(
  'data/checks/labour_robots.csv',
  'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' +
    ranged.map(([id, value]) => ['WLD', 'robot_exposure', id, 'range', '', '', '', value >= 0 && value <= 1 ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1; for each O*NET occupation the tiers weighted by time give the published index within 0.02, and the time shares add up to 1 within 5%, read for ' + checked + ' occupations')].join(',')).join('\n') +
    '\n' +
    ranged.map(([id]) => ['WLD', 'robot_exposure', id, 'second_source', '', '', '', 'no_second_source', ME, today, q('No other robot exposure by occupation was found under terms that let us pass it on. Sartor, Seamans and Thompson (2026) publish no data; their text agrees on the order: construction, farming, transport and production most exposed')].join(',')).join('\n') +
    '\n',
);
console.log(facts.length + ' occupations, ' + facts.filter((f) => f.includes(',estimated,')).length + ' estimated; ' + uris.length + ' ESCO occupations, ' + uris.filter((u) => !iscoOf[u]).length + ' without an ISCO group');
for (const f of facts) {
  const c = f.split(',');
  console.log(c[2] + ' ' + c[3]);
}
await save();
