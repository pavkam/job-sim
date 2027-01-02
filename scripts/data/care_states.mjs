// Jobs and the pay of newcomers in care by US state, 2003 to 2013, for lib/care/states.ts. Nothing goes into the model.
// See docs/research/care_states.md. Run: node scripts/data/care_states.mjs. It reads 24 files of up to 70 MB, one at a time, keeps the
// rows it needs in data/raw/care/qwi and deletes each. Rows after 2013 are dropped unread and kept for a test.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { curl } from './lib/download.mjs';
import { jobsIn, outsideCare, payIn, ROWS, statesFor } from './lib/care/states.ts';

const RAW = 'data/raw/care/qwi/';
const FROM = 'https://lehd.ces.census.gov/data/qwi/latest_release/';
const STATES = 'al az ca co fl ga il in la md mi mn mo nc nj ny oh pa sc tn tx va wa wi'.split(' ');
const KEEP = [
  'Emp',
  'HirN',
  'HirNS',
  'EarnHirNS',
  'Sep',
  'EarnS',
  'sEmp',
  'sHirN',
  'sHirNS',
  'sEarnHirNS',
  'sSep',
  'sEarnS',
];
const [FIRST, LAST] = [2003, 2013];
mkdirSync(RAW, { recursive: true });
for (const state of STATES) {
  const path = RAW + state + '.csv';
  if (existsSync(path)) {
    continue;
  }
  const packed = RAW + state + '.csv.gz';
  curl([
    '-sS',
    '-f',
    '-L',
    '-m',
    '900',
    '-o',
    packed,
    FROM + state + '/qwi_' + state + '_sa_f_gs_n4_op_u.csv.gz',
  ]);
  const kept = [['geography', 'industry', 'year', 'quarter', ...KEEP].join()];
  let at;
  for await (const line of createInterface({ input: spawn('gunzip', ['-c', packed]).stdout })) {
    const cells = line.split(',');
    if (!at) {
      at = Object.fromEntries(cells.map((name, k) => [name, k]));
      continue;
    }
    const of = name => cells[at[name]];
    const year = Number(of('year'));
    // One state, private employers, both sexes and all ages together, not adjusted for the season.
    if (
      of('geo_level') === 'S' &&
      of('seasonadj') === 'U' &&
      of('ownercode') === 'A05' &&
      of('sex') === '0' &&
      of('agegrp') === 'A00' &&
      year >= FIRST &&
      year <= LAST
    ) {
      kept.push([of('geography'), of('industry'), year, of('quarter'), ...KEEP.map(of)].join());
    }
  }
  writeFileSync(path + '.part', kept.join('\n') + '\n');
  renameSync(path + '.part', path);
  rmSync(packed);
}
const quarters = STATES.flatMap(state => {
  const [head, ...lines] = readFileSync(RAW + state + '.csv', 'utf8')
    .trim()
    .split('\n')
    .map(line => line.split(','));
  const number = (cells, name) =>
    cells[head.indexOf(name)] === '' ? undefined : Number(cells[head.indexOf(name)]);
  return lines.map(cells => ({
    state: cells[0],
    industry: cells[1],
    year: Number(cells[2]),
    quarter: Number(cells[3]),
    jobs: number(cells, 'Emp'),
    came: number(cells, 'HirN'),
    stayed: number(cells, 'HirNS'),
    earned: number(cells, 'EarnHirNS'),
  }));
});
const all = [...new Set(quarters.map(({ state }) => state))];
const years = [2003, 2007, 2011];
const rows = Object.fromEntries(
  [...Object.keys(ROWS), 'outside care'].map(row => {
    const states = statesFor(all, row);
    const jobs = years.map(year =>
      Math.round(
        row === 'outside care'
          ? outsideCare(quarters, year, states)
          : jobsIn(quarters, ROWS[row], year, states),
      ),
    );
    const pay =
      row === 'outside care'
        ? undefined
        : Object.fromEntries(
            ['stayed', 'came'].map(weight => [
              weight,
              [2007, 2011].map(year =>
                Number(payIn(quarters, ROWS[row], year, all, weight).toFixed(1)),
              ),
            ]),
          );
    return [row, { states: states.length, jobs, ...(pay && { pay }) }];
  }),
);
/** Jobs in home health by state, to see in how many it kept growing and in how many it slowed. */
const homeHealth = statesFor(all, 'home health').map(state =>
  years.map(year => jobsIn(quarters, ROWS['home health'], year, [state])),
);
const old = quarters.filter(
  ({ industry, year }) =>
    [2007, 2009, 2011, 2013].includes(year) && /^(62|44|45|722|00)/.test(industry),
);
const withheld = quarters.filter(
  ({ state, industry, year, jobs }) =>
    state === '27' && industry === '6222' && year === 2011 && jobs === undefined,
).length;
writeFileSync(
  'scripts/data/lib/care/states.json',
  JSON.stringify(
    {
      source:
        'U.S. Census Bureau, Quarterly Workforce Indicators, sex by age, state, NAICS 4 digits, private employers, not adjusted for the season',
      read: '2027-01-02',
      years,
      rows,
      homeHealth,
      withheld,
      sameRows: old.length,
    },
    null,
    2,
  ) + '\n',
);
console.log(rows, homeHealth.length, old.length, withheld);
