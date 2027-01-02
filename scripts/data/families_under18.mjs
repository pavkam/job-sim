// Parents of children under 18 and how many of them work, by Eurostat, in Germany and four Nordic countries. Kept apart from the facts of the
// model, which count children of any age. See docs/research/households.md. Run: node scripts/data/families_under18.mjs, RESUME=1 reads the last download
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';

const PATH = 'data/raw/care/hhindws.json';
const URL = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhindws?lang=en&freq=A&age=Y25-54&unit=THS_PER&wstatus=POP&wstatus=EMP&time=2024&time=2025';
mkdirSync('data/raw/care', { recursive: true });
if (!(process.env.RESUME && existsSync(PATH))) {
  curl(['-sS', '-f', '-L', '-m', '200', '-o', PATH, URL]);
}
const { id, size, dimension, value, status = {} } = JSON.parse(readFileSync(PATH, 'utf8'));
function cell(where) {
  const at = id.reduce((place, name, k) => place * size[k] + (name in where ? dimension[name].category.index[where[name]] : 0), 0);
  if (!Number.isFinite(value[at])) {
    throw new Error('Nothing for ' + Object.values(where).join(' '));
  }
  return { number: value[at], flag: status[at] ?? '' };
}
const rows = ['2024', '2025'].flatMap(time => ['DE', 'DK', 'FI', 'NO', 'SE'].map(geo => {
  const of = (phhcomp, wstatus, sex) => cell({ geo, time, phhcomp, wstatus, sex });
  const group = kind => {
    const [people, women, womenAtWork, men, menAtWork] = [['POP', 'T'], ['POP', 'F'], ['EMP', 'F'], ['POP', 'M'], ['EMP', 'M']].map(one => of(kind, ...one));
    return { people: people.number, women: women.number, womenAtWork: womenAtWork.number, men: men.number, menAtWork: menAtWork.number, flags: [people, women, womenAtWork, men, menAtWork].map(({ flag }) => flag).join('') };
  };
  return { geo, year: Number(time), all: of('TOTAL', 'POP', 'T').number, couples: group('A_CPL_CH'), alone: group('A1_CH') };
}));
writeFileSync('scripts/data/lib/households/under18.json', JSON.stringify({
  source: 'Eurostat lfst_hhindws, people of 25 to 54, thousands, free to reuse with the source named',
  basis: 'children under 18 at home, so these are no stand-in for the groups of the ILO',
  read: '2027-01-02',
  rows,
}, null, 2) + '\n');
