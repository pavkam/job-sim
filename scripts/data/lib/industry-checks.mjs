// Recalculate an old industry edition without feeding later changes to jobs or prices back into it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { parseLine } from './csv.mjs';
import { average, total } from './review-edition.mjs';
import bases from '../../sources/industry-bases.json' with { type: 'json' };

const { mfg, law, weights } = bases;
const five = x => Number(x.toPrecision(5));
const read = file => JSON.parse(readFileSync('data/raw/' + file, 'utf8'));
export function apportion(amount, parts) {
  assert(amount >= 0 && parts.every(x => Number.isFinite(x) && x >= 0) && total(parts) > 0);
  const perUnit = amount / total(parts);
  return parts.map(part => part * perUnit);
}
const relative = (kinds, jobs) => kinds.map((k, i) => weights[k] * jobs[i]);

// Each entry gives the year and the rows with food, then those with all other manufacturing.
const accounts = {
  MDG: [2024, [6908.42], [1212.54, 622.87, 152.69, 800.74, 92.64, 655.85]],
  RWA: [2024, [383, 486], [1618 - 383 - 486]],
  CMR: [2024, [2189.9], [1972.5]],
  MLI: [2024, [165.4, 132.8, 113.1, 155.5], [83.4, 19.7, 114.5, 18.3]],
  BFA: [2022, [924], [1506 - 924]],
  SEN: [
    2024,
    [1149.2, 84.7, 31.4],
    [303.4, 54.9, 55.7, 342.8, 29.2, 254.4, 129.4, 20.8, 22.2, 135.8],
  ],
};

export function manufacturing({ submit, known }) {
  const series = read('food_factories/NV.MNF.FBTO.ZS.UN.json')[1];
  let worst = 0,
    local = 0,
    count = 0;
  for (const [iso, { initial, recorded, checks, revisedJobs }] of Object.entries(bases.factories)) {
    let ratio, year, edition;
    if (iso in accounts) {
      const [vintage, food, others] = accounts[iso];
      year = vintage;
      ratio = total(food) / total([...food, ...others]);
      edition = year + ' national accounts';
      local++;
    } else {
      const data = series
        .filter(r => r.countryiso3code === iso && Number.isFinite(r.value) && +r.date >= 2010)
        .sort((a, b) => +b.date - +a.date)
        .slice(0, 3);
      ratio = average(data.map(r => +r.value)) / 100;
      year = data[0].date;
      edition =
        'UNIDO, mean of ' +
        data
          .map(r => r.date)
          .reverse()
          .join(', ');
    }
    const amount = total(initial);
    assert(ratio > 0 && ratio < 1);
    let others = apportion(amount * (1 - ratio), initial.slice(1));
    if (revisedJobs) {
      others = apportion(total(others.map(five)), relative(mfg.slice(1), revisedJobs));
    }
    const result = [amount * ratio, ...others];
    assert.deepEqual(result.map(five), recorded, iso);
    worst = Math.max(worst, Math.abs(total(recorded) - amount));
    for (let i = 0; i < checks; i++) {
      const note =
        edition +
        '. Food, drink and tobacco take ' +
        (100 * ratio).toFixed(2) +
        '% of the previous factory total (' +
        amount.toPrecision(7) +
        ' of GDP). ' +
        (revisedJobs
          ? 'Divide the rounded remainder using revised employment times relative value added per worker.'
          : 'Preserve the relative shares of the other four industries.') +
        ' All five shares reconcile to the previous total within rounding.';
      submit(
        iso,
        mfg[i],
        result[i],
        note,
        { source: known(iso, 'sector_value_added', mfg[0]).source_id, year },
        recorded[i],
      );
      count++;
    }
  }
  assert.equal(count, 337);
  assert.equal(local, 6);
  assert(worst < 0.000005);
  console.log(
    'Manufacturing',
    count,
    'targets across',
    Object.keys(bases.factories).length,
    'accounts. Largest change in total',
    worst,
  );
}

const geo = {
  ALB: 'AL',
  AUT: 'AT',
  BEL: 'BE',
  HRV: 'HR',
  CYP: 'CY',
  CZE: 'CZ',
  DNK: 'DK',
  EST: 'EE',
  FIN: 'FI',
  FRA: 'FR',
  DEU: 'DE',
  GRC: 'EL',
  HUN: 'HU',
  ISL: 'IS',
  ITA: 'IT',
  LVA: 'LV',
  NLD: 'NL',
  MKD: 'MK',
  NOR: 'NO',
  POL: 'PL',
  PRT: 'PT',
  ROU: 'RO',
  SRB: 'RS',
  SVK: 'SK',
  SVN: 'SI',
  ESP: 'ES',
  SWE: 'SE',
};
function paired() {
  const sbs = read('law_firms/sbs.json');
  const pairs = {};
  const rows = gunzipSync(readFileSync('data/raw/law_firms/ec2.csv.gz')).toString().split(/\r?\n/);
  for (const line of rows) {
    if (!/^(GEO|TUR|GBR),/.test(line)) {
      continue;
    }
    const [iso, survey, , sex, activity, time, amount] = parseLine(line);
    if (sex !== 'SEX_T' || !/^EC2_ISIC4_M(69|70)$/.test(activity) || !(+amount > 0)) {
      continue;
    }
    const id = [time, survey].join('|');
    ((pairs[iso] ??= {})[id] ??= {})[activity.slice(-3)] = +amount;
  }
  return iso => {
    if (iso in geo) {
      for (const time of Object.keys(sbs.dimension.time.category.index).sort().reverse()) {
        const pair = ['M69', 'M70'].map(nace => {
          const position = { freq: 'A', geo: geo[iso], indic_sbs: 'AV_MEUR', time, nace_r2: nace };
          const index = sbs.id.reduce(
            (acc, d, i) => acc * sbs.size[i] + sbs.dimension[d].category.index[position[d]],
            0,
          );
          return sbs.value[index];
        });
        if (pair.every(v => v > 0)) {
          return {
            pair,
            year: time,
            source: 'eurostat_sbs_activity',
            description: 'Eurostat business statistics, value added in millions of euros, ' + time,
          };
        }
      }
      throw new Error('No common business statistics year for ' + iso);
    }
    const edition = Object.keys(pairs[iso])
      .filter(k => pairs[iso][k].M69 && pairs[iso][k].M70)
      .sort()
      .at(-1);
    const { M69, M70 } = pairs[iso][edition];
    const [year, survey] = edition.split('|');
    return {
      pair: [M69, M70],
      year,
      source: 'ilo_emp_ec2',
      description: 'ILO employment in thousands, ' + survey + ', ' + year,
    };
  };
}
export function lawFirms({ submit }) {
  const observed = paired();
  let count = 0;
  for (const [iso, { initial, jobs, accounts: agency }] of Object.entries(bases.firms)) {
    const { pair, year, source, description } = observed(iso);
    const six = agency === 'oecd_nasu';
    assert(six || agency === 'eurostat_nama');
    const shared = five(100 * initial[0] * (1 + jobs[1] / jobs[0] / (six ? 6 : 1))) / 100;
    const value = (shared * pair[0]) / total(pair);
    const rest = total(initial) - five(value);
    const note =
      description +
      '. M69 ' +
      pair[0] +
      ' and M70 ' +
      pair[1] +
      '. Recover their original combined share of GDP (' +
      shared +
      ') using ' +
      (six ? 'one sixth of' : 'all') +
      ' the other professionals’ jobs. Divide only that share and leave unrelated services in the residual.';
    for (const [i, result] of [value, rest].entries()) {
      submit(iso, law[i], result, note, { source, year });
    }
    count += 2;
  }
  assert.equal(count, 60);
  console.log(
    'Professional services',
    count,
    'in',
    Object.keys(geo).length,
    'business surveys and three ILO surveys',
  );
}

const names = {
  RUS: 'Russian Federation',
  SAU: 'Saudi Arabia',
  ETH: 'Ethiopia',
  KWT: 'Kuwait',
  VUT: 'Vanuatu',
  YEM: 'Yemen',
  BRB: 'Barbados',
  LBR: 'Liberia',
};
function amounts() {
  const lines = file =>
    execFileSync('unzip', ['-p', 'data/raw/' + file], {
      encoding: 'utf8',
      maxBuffer: 24 * 1024 * 1024,
    })
      .trim()
      .split(/\r?\n/)
      .slice(1);
  const byName = {};
  for (const n of [101, 201]) {
    for (const line of lines('economy_ama/undata_' + n + '_USD.zip')) {
      if (!line.includes('","2024","')) {
        continue;
      }
      const [place, , name, x] = parseLine(line);
      (byName[place] ??= {})[name] = +x;
    }
  }
  for (const line of lines('undata/table24_2024.zip')) {
    const row = parseLine(line);
    if (
      row[5] !== '2024' ||
      !((row[0] === 'Barbados' && row[6] === '1100') || (row[0] === 'Liberia' && row[6] === '1000'))
    ) {
      continue;
    }
    if (['H', 'I', 'B.1*g'].includes(row[4])) {
      byName[row[0]][row[4]] = +row[10];
    }
  }
  return iso => {
    const a = byName[names[iso]];
    if (iso === 'BRB' || iso === 'LBR') {
      return a[iso === 'BRB' ? 'I' : 'H'] / a['B.1*g'];
    }
    const gdp = a['Gross Domestic Product (GDP)'];
    const branches = total(
      Object.entries(a)
        .filter(([k]) => k.includes('(ISIC ') && k !== 'Manufacturing (ISIC D)')
        .map(([, x]) => x),
    );
    const denominator = Math.max(gdp, branches, (branches * gdp) / a['Total Value Added']);
    assert(denominator > 0);
    if (iso === 'RUS' || iso === 'SAU') {
      return (
        (a['Mining, Manufacturing, Utilities (ISIC C-E)'] - a['Manufacturing (ISIC D)']) /
        denominator
      );
    }
    return a['Wholesale, retail trade, restaurants and hotels (ISIC G-H)'] / denominator;
  };
}
function resourceRents() {
  const data = ['PETR', 'NGAS', 'MINR', 'COAL'].map(
    code => read('economy_ama/wdi_NY.GDP.' + code + '.RT.ZS_from2005.json')[1],
  );
  return iso =>
    average(
      [2019, 2020, 2021].map(y =>
        total(
          data.map(series => {
            const r = series.find(row => row.countryiso3code === iso && +row.date === y);
            assert(r && Number.isFinite(r.value));
            return r.value / 100;
          }),
        ),
      ),
    );
}
function rescale({ initial, kinds, jobs }) {
  const original = law.map(k => initial[kinds.indexOf(k)]);
  const relativeToOthers = original[0] / original[1];
  const factors = law.map(k => bases.services[k]);
  const old = factors.map(pair => pair[0]);
  const size = old[0].total / old[1].total;
  const staff = law.map((k, i) => jobs[kinds.indexOf(k)] * old[i].ratio);
  const metric = Math.abs(relativeToOthers / size - 1) < 0.002 ? 'total' : 'ratio';
  if (metric === 'ratio') {
    assert(Math.abs((relativeToOthers * staff[1]) / staff[0] - 1) < 0.002);
  }
  return kinds.map((k, i) => {
    if (!law.includes(k)) {
      return initial[i];
    }
    const [before, after] = bases.services[k];
    return (initial[i] * after[metric]) / before[metric];
  });
}
export function otherIndustries({ submit }) {
  const amount = amounts(),
    rents = resourceRents();
  const counts = { workforce: 0, services: 0, trade: 0, rents: 0 };
  for (const group of bases.groups) {
    const { iso3: iso, initial, kinds, jobs, targets, archived } = group;
    let notes, weightsNow;
    const sum = initial ? total(initial) : amount(iso);
    if (iso === 'LUX' || iso === 'COD') {
      weightsNow = relative(kinds, jobs);
      counts.workforce += targets.length;
      notes =
        'Revised employment times relative value added per worker in the original group. Professional weights include the 27 business surveys and exclude the three employment splits.';
    } else if (initial) {
      weightsNow = rescale(group);
      counts.services += targets.length;
      notes =
        'Change the weights for law and other professions in proportion to the changes in the two medians. Leave the other weights as they were and divide the same total again.';
    } else if (kinds.includes('mining')) {
      weightsNow = kinds.map((k, i) => (k === 'mining' ? rents(iso) : weights[k] * jobs[i]));
      assert(total(weightsNow) > sum);
      counts.rents += targets.length;
      notes =
        'Scale the 2019–21 mean of four World Bank resource rents and the earlier utility weight (' +
        weights.utilities.toFixed(6) +
        ' times employment) down to the 2024 UN total for C–E less D.';
    } else {
      weightsNow = relative(kinds, jobs);
      counts.trade += targets.length;
      notes =
        'Read the 2024 ' +
        (iso === 'BRB'
          ? 'UN Table 2.4, series 1100, section I'
          : iso === 'LBR'
            ? 'UN Table 2.4, series 1000, section H'
            : 'UN trade, hotels and restaurants total') +
        ' over GDP. ' +
        (iso === 'KWT'
          ? 'The sum of branches exceeds GDP. Scale them all to GDP before dividing the trade total. '
          : '') +
        'Use the earlier employment and relative output per worker weights.';
    }
    const split = apportion(sum, weightsNow);
    for (const k of targets) {
      submit(
        iso,
        k,
        split[kinds.indexOf(k)],
        notes + ' Group share of GDP ' + sum.toPrecision(7) + '.',
        {},
        archived[targets.indexOf(k)],
      );
    }
  }
  assert.deepEqual(counts, { workforce: 35, services: 6, trade: 6, rents: 4 });
  console.log('Other industries', counts);
}
