// Downloads ILOSTAT bulk indicator files into data/raw/ (not in Git). Parses nothing, executes nothing.
// Usage: node scripts/data/labour_download.mjs [INDICATOR_ID ...]
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { fetchOpen } from './lib/download.mjs';

export const INDICATORS = [
  'EMP_2EMP_SEX_OCU_NB_A', // employment by occupation, ILO modelled estimates, all countries
  'EMP_2EMP_SEX_ECO_NB_A', // employment by economic activity, ILO modelled estimates
  'EMP_2EMP_SEX_AGE_NB_A', // employment total, modelled
  'EAP_2EAP_SEX_AGE_NB_A', // labour force, modelled
  'EAP_2WAP_SEX_AGE_RT_A', // participation rate, modelled
  'UNE_TUNE_SEX_AGE_NB_A', // unemployment, national surveys
  'UNE_DEAP_SEX_AGE_RT_A', // unemployment rate, national surveys
  'POP_XWAP_SEX_AGE_NB_A', // working-age population
  'EMP_TEMP_SEX_OC2_NB_A', // employment by ISCO-08 2 digits, national surveys
  'EMP_TEMP_SEX_EC2_NB_A', // employment by ISIC rev 4 2 digits, national surveys
  'EAR_EMTA_SEX_OCU_CUR_NB_A', // average monthly earnings by occupation and currency
  'EAR_EMTA_SEX_ECO_CUR_NB_A', // average monthly earnings by industry and currency
  'EMP_TEMP_SEX_AGE_NB_A', // employment total, national surveys (second source for the modelled total)
  'EMP_TEMP_SEX_AGE_GAI_NB_A', // employment by generative AI exposure
];

const ua = 'Mozilla/5.0 (X11; Linux x86_64) research-script';
export async function download(id, dir = 'data/raw') {
  mkdirSync(dir, { recursive: true });
  const url = `https://rplumber.ilo.org/data/indicator/?id=${id}&lang=en&type=both&format=.csv&channel=ilostat`;
  const res = await fetchOpen(url, { headers: { 'User-Agent': ua } });
  if (!res.ok) {throw new Error(`${id}: HTTP ${res.status}`);}
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(`${dir}/ilo_${id}.csv`, buf);
  return statSync(`${dir}/ilo_${id}.csv`).size;
}

export async function downloadAreas(dir = 'data/raw') {
  mkdirSync(dir, { recursive: true });
  const res = await fetchOpen('https://rplumber.ilo.org/metadata/toc/ref_area/?lang=en&format=.csv', { headers: { 'User-Agent': ua } });
  if (!res.ok) {throw new Error(`ref_area: HTTP ${res.status}`);}
  writeFileSync(`${dir}/ilo_ref_area_toc.csv`, Buffer.from(await res.arrayBuffer()));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv.length <= 2) {await downloadAreas();}
  const ids = process.argv.length > 2 ? process.argv.slice(2) : INDICATORS;
  for (const id of ids) {console.log(id, await download(id));}
}
