// Compare the month-by-month SIPP weights with the stored household limits.
// Use all members to count earners before limiting to workers with named occupations.
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { DEGREE, DIPLOMA, SHOPS, SIMPLE } from './households/occupation-bands.mjs';
import { normal, quantile } from './survey-money.mjs';
import { total } from './review-edition.mjs';
import { table } from './households/sole_tables.mjs';

const horizons = [1, 3, 6, 12, 24];
const fact = m =>
  m ? 'no_choice_after_' + m + (m === 1 ? '_month' : '_months') : 'nobody_else_earns';
const round = n => +n.toPrecision(3);
const levels = ['level1', 'level2', 'level3', 'level4'];
const skills = new Map();
for (const [level, bands] of [
  [4, DEGREE],
  [3, DIPLOMA],
  [1, SIMPLE],
  [2, SHOPS],
]) {
  for (const [lo, hi = lo] of bands) {
    for (let k = lo; k <= hi; k++) {
      skills.set(k, level);
    }
  }
}
export function band(occupation) {
  return occupation > 0 ? (skills.get(occupation) ?? 2) : 0;
}
export function graduated(share, values) {
  assert(share > 0 && share <= 1);
  let lower = 0;
  for (const p of values) {
    assert(p >= lower && p <= share, 'Inconsistent cumulative risk');
    lower = p;
  }
}
function record(r, iso, level, share, risks, note, other = note) {
  graduated(share, risks);
  r.add(r.known(iso, fact(0), level), round(share), note);
  risks.forEach((v, i) => r.add(r.known(iso, fact(horizons[i]), level), round(v), other));
}

async function sippWave(wave, counts) {
  const zip = 'data/raw/no_choice/pu' + wave + '_csv.zip';
  const columns =
    'SSUID ERESIDENCEID MONTHCODE TPEARN RMESR TAGE RHPOV WPFINWGT THVAL_BANK TJB1_OCC'.split(' ');
  const header = execFileSync('sh', ['-c', 'unzip -p "$1" | head -1', 'sh', zip], {
    encoding: 'utf8',
  })
    .trim()
    .split('|');
  const ids = columns.map(c => header.indexOf(c) + 1);
  assert(ids.every(n => n > 0));
  const child = spawn(
    'bash',
    ['-eo', 'pipefail', '-c', 'unzip -p "$1" | cut -d"|" -f "$2"', 'sh', zip, ids.join(',')],
    { stdio: ['ignore', 'pipe', 'inherit'] },
  );
  const end = once(child, 'close');
  const homes = new Map();
  let ix;
  for await (const line of createInterface({ input: child.stdout })) {
    const row = line.split('|');
    if (!ix) {
      ix = columns.map(c => row.indexOf(c));
      assert(ix.every(n => n >= 0));
      continue;
    }
    const [sample, house, month, pay, work, age, need, weight, money, job] = ix.map(i => row[i]);
    if (!(Number(month) > 0 && Number(pay) > 0)) {
      continue;
    }
    const id = [sample, house, month].join('/');
    const single = !homes.has(id);
    homes.set(id, null);
    if (!(
      Number(work) >= 1 &&
      Number(work) <= 5 &&
      Number(age) >= 18 &&
      Number(age) < 65 &&
      Number(need) > 0 &&
      Number(weight) > 0
    )) {
      continue;
    }
    const jobClass = band(+job);
    const length = Number(money) / Number(need);
    for (const level of jobClass ? [0, jobClass] : [0]) {
      const group = counts[level];
      group.all += +weight;
      if (length < 1) {
        group.one += +weight;
      }
      if (length < 3) {
        group.three += +weight;
      }
    }
    if (single) {
      homes.set(id, { w: +weight, length, jobClass });
    }
  }
  assert.equal((await end)[0], 0);
  for (const single of homes.values()) {
    if (!single) {
      continue;
    }
    const { w, length, jobClass } = single;
    for (const level of jobClass ? [0, jobClass] : [0]) {
      const group = counts[level];
      group.solo += w;
      for (const m of horizons) {
        if (length < m) {
          group[m] += w;
        }
      }
    }
  }
}

function german() {
  const local = 'data/raw/no_choice_de/';
  const people = table(local + 'people.json'),
    homes = table(local + 'homes.json');
  const employed = phhcomp => people({ geo: 'DE', time: '2025', phhcomp }).value;
  const mixed = phhcomp =>
    homes({ geo: 'DE', time: '2025', phhcomp, hhwkstat: 'GE1_WRK_A1_NWRK' }).value;
  const all = phhcomp => homes({ geo: 'DE', time: '2025', phhcomp, hhwkstat: 'WRK' }).value;
  assert(Math.abs((mixed('A_CPL') / 2 + all('A_CPL')) / employed('A_CPL') - 1) < 0.005);
  const larger = Math.max(0, (2 * mixed('A_OTH')) / 3 - (employed('A_OTH') - all('A_OTH')));
  const alone = (larger + employed('A1') + mixed('A_CPL') / 2) / employed('TOTAL');
  const series = readTable(local + 'oecd_wealth.csv').filter(
    p => p.MEASURE === 'SH_LFA_B' && p.UNIT_MEASURE === 'PT_POP' && p.OBS_VALUE,
  );
  const gap = threshold => {
    const z = (iso, year) =>
      quantile(
        +series.find(p => p.REF_AREA === iso && p.TIME_PERIOD === year && p.THRESHOLD === threshold)
          .OBS_VALUE / 100,
      );
    return z('DEU', '2021') - z('USA', '2022');
  };
  return { alone, step: [gap('PL_25'), gap('PL_50')] };
}

function findex(iso) {
  const answers = ['a', 'b', 'c', 'd'].map(letter => {
    const rows = JSON.parse(
      readFileSync('data/raw/no_choice_br/fin24b' + letter + '.12.json', 'utf8'),
    )[1];
    const { value } = rows.find(p => p.countryiso3code === iso && p.date === '2024');
    assert(value > 0 && value <= 100);
    return value / 100;
  });
  const [weeks, month, , more] = answers;
  return [(weeks + month / 2) / total(answers), 1 - more / total(answers)];
}

export async function workforceReview(r) {
  const counts = Array.from({ length: 5 }, () => ({
    solo: 0,
    all: 0,
    one: 0,
    three: 0,
    1: 0,
    3: 0,
    6: 0,
    12: 0,
    24: 0,
  }));
  for (const wave of [2023, 2024]) {
    await sippWave(wave, counts);
  }
  const us = counts[0];
  const anchor = p => Math.round((1000 * p) / us.all) / 1000;
  const alone = anchor(us.solo);
  const short = [anchor(us.one), anchor(us.three)];
  assert.deepEqual([alone, ...short], [0.319, 0.219, 0.364]);
  const de = german();
  const sole = (iso, level) => +r.known(iso, fact(0), level).value;
  const notPaired = iso => 1 - Number(r.known(iso, 'other_earner_share').value);
  const correction =
    (1 / notPaired('USA') + sole('DEU', 'level1') / sole('USA', 'level1') / notPaired('DEU')) / 2;
  for (const [k, level] of levels.entries()) {
    const n = counts[k + 1];
    record(
      r,
      'USA',
      level,
      n.solo / n.all,
      horizons.map(m => n[m] / n.all),
      'SIPP 2023 and 2024. Pooled person-month weights, positive earners aged 18–64 in work with named jobs. Every member earning counts.',
      'SIPP 2023 and 2024. Sole earners below the stated months of household need in bank balances over all eligible workers in this job group.',
    );
    const there = sole('USA', level);
    const z = m => quantile(+r.known('USA', fact(m), level).value / there);
    const here = (de.alone * there) / alone;
    record(
      r,
      'DEU',
      level,
      here,
      horizons.map(m => here * normal(z(m) + de.step[Number(m > 3)])),
      'Eurostat 2025. All working adults as denominator. Mixed couples contribute one worker each, larger homes estimated separately.',
      'OECD DEU 2021 and USA 2022. Matched PL_25 through three months and PL_50 thereafter. Applied the normal score difference conditional on the sole earner.',
    );
    for (const iso of ['BRA', 'IND']) {
      const share = notPaired(iso) * there * correction;
      const answers = findex(iso);
      record(
        r,
        iso,
        level,
        share,
        answers.map((p, i) => share * normal(z(horizons[i]) + quantile(p) - quantile(short[i]))),
        'Rebuilt the ILO adjustment for a second earner with the two observed controls and US job mix.',
        'Findex 2024 labour force responses, all four answers normalised. Half the one-month group enters at one month. The third month includes everyone reporting two months or less. US conditional adjustment.',
      );
    }
  }
}
