// Jobs, sales and financing of care in Europe side by side, for lib/care/europe.ts. Nothing goes into the model, as none of these numbers is
// the part of social care that the state buys. See docs/research/care_providers.md.
// Run: node scripts/data/care_europe.mjs, RESUME=1 reads the last downloads
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/care/';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const TABLES = {
  sbs: 'sbs_ovw_act?lang=en&freq=A&time=2023&time=2024&indic_sbs=EMP_NR&indic_sbs=NETTUR_MEUR&nace_r2=Q87&nace_r2=Q88&nace_r2=Q881&nace_r2=Q8891&nace_r2=Q8899',
  lfs: 'lfsa_egan22d?lang=en&freq=A&time=2023&time=2024&time=2025&unit=THS_PER&age=Y15-74&sex=T&nace_r2=Q87&nace_r2=Q88',
  hchf: 'hlth_sha11_hchf?lang=en&freq=A&time=2023&time=2024&unit=MIO_EUR&icha11_hc=HC3&icha11_hc=HCR1&icha11_hc=HC34',
  hphf: 'hlth_sha11_hphf?lang=en&freq=A&time=2023&time=2024&unit=MIO_EUR&icha11_hp=HP2',
};
mkdirSync(RAW, { recursive: true });
function rowsOf(name) {
  const path = RAW + name + '.json';
  if (!(process.env.RESUME && existsSync(path))) {
    curl(['-sS', '-f', '-L', '-m', '200', '-o', path, API + TABLES[name]]);
  }
  const { id, size, dimension, value, status = {} } = JSON.parse(readFileSync(path, 'utf8'));
  const codes = id.map(one => Object.entries(dimension[one].category.index).sort(([, a], [, b]) => a - b).map(([code]) => code));
  return Object.entries(value).map(([place, number]) => {
    const row = { number, flag: status[place] ?? '' };
    let left = Number(place);
    for (let at = id.length - 1; at >= 0; at--) {
      row[id[at]] = codes[at][left % size[at]];
      left = Math.floor(left / size[at]);
    }
    return row;
  });
}
const places = {};
const at = ({ time, geo }) => ((places[time] ??= {})[geo] ??= { flags: '', money: {} });
const real = ({ geo }) => !/^(EU|EA)/.test(geo);
const INDUSTRIES = { Q87: 'homes', Q88: 'help', Q8891: 'children' };
for (const row of rowsOf('sbs').filter(real)) {
  if (INDUSTRIES[row.nace_r2]) {
    (at(row)[INDUSTRIES[row.nace_r2]] ??= {})[row.indic_sbs === 'EMP_NR' ? 'jobs' : 'sales'] = row.number;
  }
}
for (const row of rowsOf('lfs').filter(one => real(one) && places[one.time])) {
  const place = at(row);
  (place[INDUSTRIES[row.nace_r2]] ??= {}).atWork = Math.round(row.number * 1000);
  place.flags += row.flag;
}
const SCHEMES = { TOT_HF: 'all', HF1: 'byLaw', HF11: 'state', HF12_13: 'schemes' };
for (const row of [...rowsOf('hchf'), ...rowsOf('hphf')].filter(one => real(one) && SCHEMES[one.icha11_hf])) {
  const money = (at(row).money[row.icha11_hc ?? row.icha11_hp] ??= { flags: '' });
  money[SCHEMES[row.icha11_hf]] = row.number;
  if (['TOT_HF', 'HF1'].includes(row.icha11_hf)) {
    money.flags += row.flag;
  }
}
for (const { money } of Object.values(places).flatMap(one => Object.values(one))) {
  for (const [use, one] of Object.entries(money)) {
    // No pair, no part.
    if (!(one.all > 0) || one.byLaw === undefined) {
      delete money[use];
    }
  }
}
const YEAR = '2024';
const list = Object.entries(places[YEAR]).sort(([a], [b]) => a.localeCompare(b));
writeFileSync(
  'scripts/data/lib/care/europe.json',
  '{\n  "source": "Eurostat sbs_ovw_act, lfsa_egan22d, hlth_sha11_hchf and hlth_sha11_hphf, free to reuse with the source named",\n  "read": "2027-01-02",\n  "year": ' + YEAR + ',\n  "places": {\n' +
    list.map(([geo, place]) => '    ' + JSON.stringify(geo) + ': ' + JSON.stringify(place)).join(',\n') + '\n  }\n}\n',
);
console.log(list.length + ' places');
