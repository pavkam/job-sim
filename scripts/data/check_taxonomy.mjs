// Checks data/taxonomy: every ISCO-08 2-digit code and every ISIC rev 4 division belongs to exactly one occupation / industry,
// all IDs exist, parents and groups are consistent. Exit code 1 on any problem.
import { readTable } from './lib/csv.mjs';

const t = (n) => readTable(`data/taxonomy/${n}.csv`);
const groups = t('groups'), occ = t('occupations'), ind = t('sectors'), isco = t('isco08'), isic = t('isic4');
const errors = [];
const err = (m) => errors.push(m);
const dup = (arr, key, what) => { const s = new Set(); for (const r of arr) { if (s.has(r[key])) {err(`duplicate ${what} ${r[key]}`);} s.add(r[key]); } return s; };

const gids = dup(groups, 'id', 'group');
if (groups.length > 8) {err(`more than 8 labour groups: ${groups.length}`);}
dup(occ, 'id', 'occupation');
dup(ind, 'id', 'sector');

const sub = new Set(isco.filter((r) => r.level === 'submajor').map((r) => r.isco08_code));
const owner = new Map();
for (const o of occ) {
  if (!gids.has(o.group)) {err(`${o.id}: unknown group ${o.group}`);}
  if (o.level === '3') {
    const p = occ.find((x) => x.id === o.parent);
    if (!p || p.level !== '2') {err(`${o.id}: parent ${o.parent} is not a level-2 occupation`);}
    else if (p.group !== o.group) {err(`${o.id}: group differs from parent`);}
    const parentCodes = p ? p.isco08.split(';') : [];
    for (const c of o.isco08.split(';')) {if (!parentCodes.some((pc) => c.startsWith(pc))) {err(`${o.id}: code ${c} is not inside the parent's codes`);}}
    continue;
  }
  if (o.parent) {err(`${o.id}: level 2 must have no parent`);}
  for (const c of o.isco08.split(';')) {
    if (!sub.has(c)) {err(`${o.id}: ${c} is not an ISCO-08 2-digit code in isco08.csv`);}
    if (owner.has(c)) {err(`ISCO ${c} in both ${owner.get(c)} and ${o.id}`);}
    owner.set(c, o.id);
  }
}
for (const c of sub) {if (!owner.has(c)) {err(`ISCO ${c} has no occupation`);}}
const bigOwn = occ.filter((o) => o.level === '2' && o.big_own === '1').length;

const div = new Set(isic.filter((r) => r.level === 'division').map((r) => r.isic4_code));
const sec = new Set(isic.filter((r) => r.level === 'section').map((r) => r.isic4_code));
const iowner = new Map();
for (const i of ind) {
  for (const c of i.isic4.split(';')) {
    if (!div.has(c)) {err(`${i.id}: ${c} is not an ISIC rev 4 division in isic4.csv`);}
    if (iowner.has(c)) {err(`ISIC ${c} in both ${iowner.get(c)} and ${i.id}`);}
    iowner.set(c, i.id);
  }
  const secs = new Set(i.isic4.split(';').map((c) => c[0]));
  const declared = new Set(i.isic4_sections.split(';'));
  for (const s of secs) {if (!declared.has(s)) {err(`${i.id}: section ${s} missing from isic4_sections`);}}
  for (const s of declared) {if (!sec.has(s)) {err(`${i.id}: unknown section ${s}`);}}
}
for (const c of div) {if (!iowner.has(c)) {err(`ISIC division ${c} has no industry`);}}
const l2 = occ.filter((o) => o.level === '2').length;
console.log(`groups ${groups.length}, occupations ${l2} (+${occ.length - l2} details, ${bigOwn} flagged big), sectors ${ind.length}`);
if (l2 < 36 || l2 > 45) {err(`expected about 40 occupations, found ${l2}`);}
if (ind.length < 20 || ind.length > 30) {err(`expected 20 to 30 industries, found ${ind.length}`);}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('taxonomy ok');
