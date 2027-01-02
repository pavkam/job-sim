// Match the old and new public QWI extracts by state, industry and quarter. The comparison stops in 2013.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROWS } from './lib/care/states.ts';

const regions = 'al az ca co fl ga il in la md mi mn mo nc nj ny oh pa sc tn tx va wa wi'.split(
  ' ',
);
const periods = ['2007', '2009', '2011', '2013'];
const matched = ['Emp', 'HirN', 'Sep', 'EarnS', 'EarnHirNS'];
function read(state, folder) {
  const [header, ...lines] = readFileSync('data/raw/' + folder + '/' + state + '.csv', 'utf8')
    .trim()
    .split(/\r?\n/);
  const names = header.split(',');
  const ids = new Map();
  for (const name of ['industry', 'year', 'quarter', ...matched]) {
    assert(names.includes(name), name);
  }
  for (const line of lines) {
    const row = line.split(',');
    const get = code => row[names.indexOf(code)];
    const industry = get('industry');
    const year = get('year');
    if (!periods.includes(year) || !/^(62|44|45|722|00)/.test(industry)) {
      continue;
    }
    const quarter = get('quarter');
    const key = [state, industry, year, quarter].join('/');
    assert(!ids.has(key), key);
    ids.set(key, {
      industry,
      year,
      quarter,
      ...Object.fromEntries([...matched, 'HirNS'].map(name => [name, get(name)])),
    });
  }
  return ids;
}
let count = 0;
const panel = new Map();
for (const state of regions) {
  const previous = read(state, 'care_pay');
  const current = read(state, 'care/qwi');
  assert.equal(current.size, previous.size, state);
  for (const [id, now] of current) {
    const old = previous.get(id);
    assert(old, id);
    for (const field of matched) {
      assert.equal(now[field], old[field], id + '/' + field);
    }
    count++;
  }
  panel.set(state, [...current.values()]);
}
assert.equal(count, 17664);
console.log('Rows with five matching observations (including suppressed cells)', count);
const total = a => a.reduce((x, y) => x + y, 0);
const dot = (a, b) => total(a.map((x, i) => x * b[i]));
const centre = a => a.map(x => x - total(a) / a.length);

function annual(state, year) {
  const rows = panel.get(state).filter(p => p.year === year);
  const care = Object.entries(ROWS)
    .filter(([k]) => k !== 'restaurants')
    .flatMap(([, v]) => v);
  const of = industries => rows.filter(r => industries.includes(r.industry));
  const jobs = list => (list.some(r => r.Emp === '') ? NaN : total(list.map(r => +r.Emp)) / 4);
  const pay = list => {
    const present = list.filter(r => r.HirNS !== '' && r.EarnHirNS !== '');
    return total(present.map(r => +r.HirNS * +r.EarnHirNS)) / total(present.map(r => +r.HirNS));
  };
  const group = list => ({ jobs: jobs(list), pay: pay(list) });
  return {
    outside: jobs(of(['00'])) - jobs(of(care)),
    home: group(of(ROWS['home health'])),
    child: group(of(ROWS['child care'])),
    retail: group(rows.filter(r => /^4[45]/.test(r.industry))),
    restaurants: group(of(['7225'])),
  };
}
const change = (before, after) => Math.log(after) - Math.log(before);
function regression(start, end, industry, measure) {
  const x = [],
    y = [];
  for (const state of regions) {
    const first = annual(state, start),
      last = annual(state, end);
    const jobs = change(first.outside, last.outside);
    const outcome = change(first[industry][measure], last[industry][measure]);
    if (Number.isFinite(jobs) && Number.isFinite(outcome)) {
      x.push(jobs);
      y.push(outcome);
    }
  }
  // With an intercept and one slope, the two samples have 21 or 22 residual degrees of freedom.
  const centredX = centre(x),
    centredY = centre(y);
  const xx = dot(centredX, centredX);
  const slope = dot(centredX, centredY) / xx;
  const errors = centredY.map((v, i) => v - centredX[i] * slope);
  const df = x.length - 2;
  const critical = { 21: 2.079613845, 22: 2.073873068 }[df];
  assert(critical, 'Unexpected number of states ' + x.length);
  const radius = critical * Math.sqrt(dot(errors, errors) / df / xx);
  return [x.length, ...[slope, slope - radius, slope + radius].map(v => Number(v.toFixed(2)))];
}
const earlier = {
  home: { pay: [23, 1.03, 0.02, 2.03], jobs: [23, 0.03, -1.4, 1.45] },
  child: { pay: [23, 0.53, 0.13, 0.93], jobs: [23, 1.4, 0.61, 2.18] },
  retail: { pay: [23, 0.42, -0.01, 0.86] },
  restaurants: { pay: [23, 0.43, 0.1, 0.76] },
};
for (const [start, end] of [
  ['2007', '2011'],
  ['2009', '2013'],
]) {
  for (const industry of ['home', 'child', 'retail', 'restaurants']) {
    for (const measure of ['pay', 'jobs']) {
      const values = regression(start, end, industry, measure);
      if (start === '2007' && earlier[industry][measure]) {
        assert.deepEqual(values, earlier[industry][measure]);
      }
      if (start === '2009' && ['home', 'child'].includes(industry) && measure === 'pay') {
        assert(values[2] < 0 && values[3] > 0);
      }
      console.log(start, end, industry, measure, values);
    }
  }
}
