// Builds data/taxonomy/isco08.csv and isic4.csv from the titles ILOSTAT publishes with its data.
// Reads data/raw/ilo_EMP_2EMP_SEX_OCU_NB_A.csv, ..._ECO_..., EMP_TEMP_SEX_OC2/EC2 (download them first).
import { streamTable, writeTable } from './lib/csv.mjs';

const clean = (s) => s.replace(/^[^:]*: /, '');
async function collect(path, col, keep) {
  const found = new Map();
  await streamTable(path, (r) => {
    const k = r[col];
    if (keep.test(k) && !found.has(k)) {found.set(k, r[col + '.label']);}
  });
  return found;
}

const oc2 = await collect('data/raw/ilo_EMP_TEMP_SEX_OC2_NB_A.csv', 'classif1', /^OC2_ISCO08_\d\d$/);
const ocu = await collect('data/raw/ilo_EMP_2EMP_SEX_OCU_NB_A.csv', 'classif1', /^OCU_ISCO08_(\d+)$/);
const ocuFull = await collect('data/raw/ilo_EAR_EMTA_SEX_OCU_CUR_NB_A.csv', 'classif1', /^OCU_ISCO08_[0-9]$/);
for (const [k, v] of ocuFull) {if (!ocu.has(k)) {ocu.set(k, v);}}
const ec2 = await collect('data/raw/ilo_EMP_TEMP_SEX_EC2_NB_A.csv', 'classif1', /^EC2_ISIC4_[A-U]\d\d$/);
const eco = await collect('data/raw/ilo_EMP_2EMP_SEX_ECO_NB_A.csv', 'classif1', /^ECO_ISIC4_[A-U]$/);

const iscoRows = [];
for (const [k, v] of ocu) {
  const code = k.replace('OCU_ISCO08_', '');
  iscoRows.push({ isco08_code: code, level: code === '96' ? 'merged' : 'major', title: clean(v).replace(/^\d+\. /, ''), ilostat_code: k });
}
for (const [k, v] of oc2) {
  const code = k.replace('OC2_ISCO08_', '');
  iscoRows.push({ isco08_code: code, level: 'submajor', title: clean(v).replace(/^\d+ - /, ''), ilostat_code: k });
}
iscoRows.sort((a, b) => (a.level === 'submajor') - (b.level === 'submajor') || a.isco08_code.localeCompare(b.isco08_code));
writeTable('data/taxonomy/isco08.csv', ['isco08_code', 'level', 'title', 'ilostat_code'], iscoRows);

const isicRows = [];
for (const [k, v] of eco) {
  const code = k.replace('ECO_ISIC4_', '');
  isicRows.push({ isic4_code: code, level: 'section', title: clean(v).replace(/^[A-U]\. /, ''), ilostat_code: k });
}
for (const [k, v] of ec2) {
  const code = k.replace('EC2_ISIC4_', '');
  isicRows.push({ isic4_code: code, level: 'division', title: clean(v).replace(/^\d+ - /, ''), ilostat_code: k });
}
isicRows.sort((a, b) => (a.level === 'division') - (b.level === 'division') || a.isic4_code.localeCompare(b.isic4_code));
writeTable('data/taxonomy/isic4.csv', ['isic4_code', 'level', 'title', 'ilostat_code'], isicRows);
console.log('isco08', iscoRows.length, 'isic4', isicRows.length);
