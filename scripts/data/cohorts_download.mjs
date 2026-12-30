// Downloads the public files behind docs/research/cohorts.md into data/raw/cohorts/ (not in Git).
// Census CPS Displaced Worker Supplements (January 2002, 2004, 2010, 2020, 2022, 2024, 2026) with their
// technical documentation, and the Federal Reserve's SCF 2022 summary extract. For other countries: ILOSTAT
// unemployment and employment by occupation, Insee's Enquête emploi 2025 detail file (France) and INEGI's ENOE of
// the first quarter of 2025 (Mexico, extended questionnaire) with its file description and classifications.
// Unzip fra/FD_csv_EEC_2025.zip and mex/enoe_2025_trim1_csv.zip where they lie. Files are data, never run.
// Usage: node scripts/data/cohorts_download.mjs [name ...]
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fetchOpen } from './lib/download.mjs';

const ua = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const cps = 'https://www2.census.gov/programs-surveys/cps';
export const files = {
  'jan26pub.csv': `${cps}/datasets/2026/supp/jan26pub.csv`,
  'jan24pub.csv': `${cps}/datasets/2024/supp/jan24pub.csv`,
  'jan22pub.csv': `${cps}/datasets/2022/supp/jan22pub.csv`,
  'jan20pub.csv': `${cps}/datasets/2020/supp/jan20pub.csv`,
  'jan10pub.dat.gz': `${cps}/datasets/2010/supp/jan10pub.dat.gz`,
  // Census lists only the basic monthly file for January 2002 and 2004; the supplement records are NBER's copies.
  'cpsjan04.zip': 'https://data.nber.org/cps/cpsjan04.zip',
  'cpsjan02.zip': 'https://data.nber.org/cps/cpsjan02.zip',
  'cpsjan26.pdf': `${cps}/techdocs/cpsjan26.pdf`,
  'cpsjan24.pdf': `${cps}/techdocs/cpsjan24.pdf`,
  'cpsjan22.pdf': `${cps}/techdocs/cpsjan22.pdf`,
  'cpsjan20.pdf': `${cps}/techdocs/cpsjan20.pdf`,
  'cpsjan10.pdf': `${cps}/techdocs/cpsjan10.pdf`,
  'cpsjan04.pdf': `${cps}/techdocs/cpsjan04.pdf`,
  'cpsjan02.pdf': `${cps}/techdocs/cpsjan02.pdf`,
  'scf_bulletin.macro.txt': 'https://www.federalreserve.gov/econres/files/bulletin.macro.txt',
  'scfp2022excel.zip': 'https://www.federalreserve.gov/econres/files/scfp2022excel.zip',
  'ilo/UNE_PUNE_SEX_OCU_NB_A.csv.gz': 'https://rplumber.ilo.org/data/indicator/?id=UNE_PUNE_SEX_OCU_NB_A&lang=en&type=code&format=.csv.gz&channel=ilostat',
  'ilo/EMP_TEMP_SEX_OCU_NB_A.csv.gz': 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_OCU_NB_A&lang=en&type=code&format=.csv.gz&channel=ilostat',
  'fra/FD_csv_EEC_2025.zip': 'https://www.insee.fr/fr/statistiques/fichier/9034119/FD_csv_EEC_2025.zip',
  'fra/Varmod_EEC_2025.csv': 'https://www.insee.fr/fr/statistiques/fichier/9034119/Varmod_EEC_2025.csv',
  'mex/enoe_2025_trim1_csv.zip': 'https://www.inegi.org.mx/contenidos/programas/enoe/15ymas/microdatos/enoe_2025_trim1_csv.zip',
  'mex/enoe_fd.pdf': 'https://www.inegi.org.mx/contenidos/programas/enoe/15ymas/doc/enoe_325_fd_c_bas_amp.pdf',
  'mex/clasif_enoe_123.pdf': 'https://inegi.org.mx/contenidos/programas/enoe/15ymas/doc/clasificaciones_enoe_123.pdf',
};

const dir = 'data/raw/cohorts';
await mkdir(dir, { recursive: true });
const wanted = process.argv.slice(2);
for (const [name, url] of Object.entries(files)) {
  if (wanted.length && !wanted.includes(name)) {continue;}
  const path = join(dir, name);
  if (await stat(path).then((s) => s.size > 0, () => false)) {continue;}
  await mkdir(dirname(path), { recursive: true });
  const res = await fetchOpen(url, { headers: { 'User-Agent': ua } });
  if (!res.ok) { console.error(name, res.status); continue; }
  await writeFile(path, Buffer.from(await res.arrayBuffer()));
  console.log(name, (await stat(path)).size);
}
