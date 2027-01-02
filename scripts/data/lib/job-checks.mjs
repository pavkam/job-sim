// Independent readings for the changed entries in the 1 January 2027 register.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine, readTable } from './csv.mjs';
import { middle, total } from './review-edition.mjs';

export const jobs = [
  'sector_self_employed_share',
  'public_sector_share',
  'group_by_sector',
  'employment_by_group',
  'employment_by_sector',
  'pay_by_group',
  'sector_value_added',
  'gdp_share_by_group',
  'investment_share_by_group',
];

function* compressed(path, match) {
  const [first, ...rest] = gunzipSync(readFileSync(path)).toString().trim().split(/\r?\n/);
  const names = parseLine(first);
  for (const line of rest) {
    if (!match.test(line)) {
      continue;
    }
    const cells = parseLine(line);
    yield Object.fromEntries(names.map((name, i) => [name, cells[i]]));
  }
}

export function divided(rows) {
  let known = 0,
    own = 0,
    inferred = 0;
  for (const { TOTAL, X = 0, SLF, EES } of rows) {
    assert(Number.isFinite(TOTAL) && TOTAL >= X);
    if (SLF === undefined || EES === undefined) {
      assert(Number.isFinite(SLF ?? EES), 'Cannot allocate two suppressed cells');
      inferred++;
    }
    const self = SLF ?? Math.max(0, TOTAL - X - EES);
    own += self;
    known += self + (EES ?? Math.max(0, TOTAL - X - self));
  }
  assert(known > 0);
  return { share: own / known, inferred };
}

export function statusReview({ facts, known, add }) {
  const targets = facts.filter(
    f => f.indicator === 'sector_self_employed_share' && f.method_id === 'm_status_by_rest',
  );
  const cells = new Map();
  for (const table of ['EC2', 'ECO']) {
    for (const r of compressed(
      'data/raw/check_kinds/' + table + '.csv.gz',
      /,SEX_T,STE_AGGREGATE_(TOTAL|EES|SLF|X),/,
    )) {
      if (!r.classif2.startsWith(table + '_ISIC4_') || !r.obs_value) {
        continue;
      }
      const k = r.ref_area + '/' + r.time + '/' + r.classif2.slice(10);
      if (!cells.has(k)) {
        cells.set(k, { source: r.source });
      }
      const group = cells.get(k);
      if (group.source !== r.source) {
        continue;
      }
      group[r.classif1.slice(14)] = Number(r.obs_value);
    }
  }
  const selected =
    'ARG/public_admin BLR/health BRA/public_admin EGY/public_admin EST/public_admin IDN/public_admin ISR/insurance JOR/banking MDA/utilities PHL/utilities PHL/public_admin PHL/social_care QAT/personal_household LKA/public_admin UKR/mining'.split(
      ' ',
    );
  const sample = selected.map(k => targets.find(r => r.iso3 + '/' + r.category === k));
  assert(sample.every(Boolean));
  const old = known('FIN', 'sector_self_employed_share', 'public_admin');
  assert.equal(old.method_id, 'm_domestic_status_residual');
  const archived = divided([cells.get('FIN/2025/O')]);
  assert.equal(+archived.share.toPrecision(4), 0.0009473);
  let counts = 0;
  for (const f of sample) {
    const codes = f.locator.match(/ISIC rev\. 4 ([A-Z0-9 ]+),/)[1].split(' ');
    const units = codes.map(code => cells.get(f.iso3 + '/' + f.year + '/' + code));
    assert(units.every(Boolean) && new Set(units.map(r => r.source)).size === 1, f.iso3);
    const { share, inferred } = divided(units);
    assert(inferred > 0, f.iso3 + ' status is now observed');
    counts += inferred;
    add(
      f,
      share,
      'ILOSTAT, ' +
        units[0].source +
        ', ' +
        f.year +
        ', both sexes, ' +
        codes.join(' ') +
        '. Reconstructed ' +
        inferred +
        ' missing status cells from total employment less unknown status and the reported class. Added the division counts before taking the self-employed share. Compared at four significant digits.',
      { rounded: +share.toPrecision(4) },
    );
  }
  console.log(
    'Reconstructed',
    counts,
    'cells for 15 ratios. Earlier Finland survey',
    archived.share,
    'now superseded by domestic employment.',
  );
}

export function publicReview({ facts, add, state }) {
  const shares = facts.filter(f => f.indicator === 'public_sector_share' && f.iso3 !== 'WLD');
  const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
  const national = new Map();
  const id = r => r.REF_AREA + r.TIME_PERIOD;
  for (const file of ['sectors', 'people']) {
    for (const r of readTable('data/raw/state_accounts/' + file + '.csv')) {
      if (
        r.UNIT_MEASURE !== 'PS' ||
        r.TRANSACTION !== 'EMP' ||
        !r.OBS_VALUE ||
        r.UNIT_MULT !== '3'
      ) {
        continue;
      }
      if (file === 'people' && r.ACTIVITY !== '_T') {
        continue;
      }
      if (!national.has(id(r))) {
        national.set(id(r), {});
      }
      const key = file === 'people' ? 'all' : r.SECTOR;
      assert(!Object.hasOwn(national.get(id(r)), key), id(r) + ' ' + key);
      national.get(id(r))[key] = Number(r.OBS_VALUE);
    }
  }
  const survey = [
    ...compressed(
      'data/raw/state_employs/table.csv.gz',
      /^(BTN|MNE),.+,SEX_T,ECO_ISIC4_TOTAL,INS_SECTOR_(PUB|TOTAL),/,
    ),
  ];
  const donors = shares.filter(
    f => f.quality === 'measured' && f.source_id !== 'oecd_people_by_sector',
  );
  let checked = 0;
  for (const f of shares.filter(r => state(r) === 'expired')) {
    if (f.source_id === 'oecd_people_by_sector') {
      const { S1, S13, S11001 = 0, S12001 = 0, all } = national.get(f.iso3 + f.year);
      const value = (S13 + S11001 + S12001) / (S1 ?? all);
      const enterprises = S11001 || S12001 ? ' plus reported public enterprises' : ' alone';
      add(
        f,
        value,
        'OECD national accounts ' +
          f.year +
          ', EMP in thousands of persons. Table 3, S13' +
          enterprises +
          ', divided by ' +
          (S1 ? 'whole economy S1' : 'Table 7 total employment') +
          '. Compared at four decimal places.',
        { rounded: +value.toFixed(4) },
      );
    } else if (f.source_id === 'ilostat_state_employs') {
      const selected = survey.filter(
        r => r.ref_area === f.iso3 && r.time === f.year && f.locator.includes(r.source),
      );
      assert.equal(selected.length, 2, f.iso3);
      const { INS_SECTOR_PUB: p, INS_SECTOR_TOTAL: t } = Object.fromEntries(
        selected.map(r => [r.classif2, Number(r.obs_value)]),
      );
      const value = p / t;
      add(
        f,
        value,
        'ILOSTAT, ' +
          selected[0].source +
          ', ' +
          f.year +
          '. Both sexes across all ISIC 4 sections. Public employment ' +
          p +
          ' divided by ' +
          t +
          ' thousand persons. Compared at four decimal places.',
        { rounded: +value.toFixed(4) },
      );
    } else {
      assert.equal(f.method_id, 'm_fill_cluster_median');
      const here = countries.get(f.iso3);
      const income = donors.filter(r => countries.get(r.iso3).income_level === here.income_level);
      const region = income.filter(r => countries.get(r.iso3).region === here.region);
      const pool = region.length >= 3 ? region : income;
      assert(
        f.locator.includes('median of ' + pool.length + ' countries'),
        f.iso3 + ' ' + pool.length,
      );
      const value = middle(pool.map(r => +r.value));
      add(
        f,
        value,
        'Median of ' +
          pool.length +
          ' measured labour surveys with matching income' +
          (pool === region ? ' and region' : '') +
          '. Excluded the OECD government accounts, which can omit public enterprises. Donor years vary. Compared at six decimal places.',
        { rounded: +value.toFixed(6) },
      );
    }
    checked++;
  }
  assert.equal(checked, 34);
}
const careSectors = ['health', 'education', 'social_care', 'public_admin'];
export function bhutanReview({ known, add }) {
  const surveys = 'data/raw/again-ilostat/EMP_TEMP_SEX_';
  const bt = r =>
    r.ref_area === 'BTN' && r.source === 'BA:625' && r.time === '2024' && r.sex === 'SEX_T';
  const places = new Map(
    readTable('data/taxonomy/sectors.csv').flatMap(s => s.isic4.split(';').map(d => [d, s.id])),
  );
  const jobs = readTable(surveys + 'OC2_NB_A.csv').filter(
    r => bt(r) && /^OC2_ISCO08_\d\d$/.test(r.classif1),
  );
  const available = readTable(surveys + 'OCU_EC2_NB_A.csv', l => l.startsWith('BTN,BA:625,'))
    .filter(
      r =>
        bt(r) &&
        /^OCU_ISCO08_\d$/.test(r.classif1) &&
        /^EC2_ISIC4_[A-U]\d\d$/.test(r.classif2) &&
        +r.obs_value > 0,
    )
    .map(r => ({
      major: r.classif1.slice(-1),
      sector: places.get(r.classif2.slice(-3)),
      count: +r.obs_value,
    }));
  assert(available.length > 0 && available.every(r => r.sector));
  const sum = rows => total(rows.map(r => r.count));
  const care = ['22', '23', '32', '53', '54'];
  const fractions = new Map([['0', 1]]);
  for (const major of ['2', '3', '5']) {
    const occupations = jobs.filter(r => r.classif1.at(-2) === major);
    const fraction =
      total(occupations.filter(r => care.includes(r.classif1.slice(-2))).map(r => +r.obs_value)) /
      total(occupations.map(r => +r.obs_value));
    const all = available.filter(r => r.major === major);
    const share = Math.min(
      1,
      (fraction * sum(all)) / sum(all.filter(r => careSectors.includes(r.sector))),
    );
    fractions.set(major, share);
  }
  for (const id of careSectors) {
    const f = known('BTN', 'group_by_sector', id + '|care');
    assert(f.year === '2024' && f.locator.includes('BA:625'));
    const jobs = available.filter(r => r.sector === id);
    const share = total(jobs.map(r => r.count * (fractions.get(r.major) ?? 0))) / sum(jobs);
    add(
      f,
      share,
      'Bhutan BA:625, 2024. Used two-digit occupations and major groups by ISIC division. Assigned care jobs in groups 2, 3 and 5 to four social industries first, in proportion to places in each. The order is an assumption. Compared at six decimals.',
      { rounded: +share.toFixed(6) },
    );
  }
}

export function allocate(sectors, groups, mix, rounds) {
  const scale = (vector, amount) => {
    const sum = total(vector);
    return vector.map(v => (sum > 0 ? (v * amount) / sum : 0));
  };
  const transpose = matrix => matrix[0].map((_, j) => matrix.map(row => row[j]));
  let rows = mix.map((row, i) => scale(row.some(v => v > 0) ? row : groups, sectors[i]));
  for (let i = 0; i < rounds; i++) {
    const columns = transpose(rows).map((col, j) => scale(col, groups[j]));
    rows = transpose(columns).map((row, k) => scale(row, sectors[k]));
  }
  return rows;
}
export function guamReview({ known, add }) {
  const groups = readTable('data/taxonomy/groups.csv').map(g => g.id);
  const sectors = readTable('data/taxonomy/sectors.csv').map(s => s.id);
  const val = (indicator, k) => Number(known('GUM', indicator, k)?.value ?? 0);
  const jobs = allocate(
    sectors.map(s => val('employment_by_sector', s)),
    groups.map(g => val('employment_by_group', g)),
    sectors.map(s => groups.map(g => val('group_by_sector', s + '|' + g))),
    40,
  );
  const pay = groups.map(g => val('pay_by_group', g));
  const gdp = groups.map(() => 0);
  const size = sectors.map(s => val('sector_value_added', s));
  for (const [i, row] of jobs.entries()) {
    const amounts = row.map((v, j) => v * pay[j]);
    const sum = total(amounts);
    if (sum > 0) {
      amounts.forEach((v, j) => (gdp[j] += (size[i] * v) / sum));
    }
  }
  const shares = gdp.map(v => v / total(gdp));
  const farm = groups.indexOf('farming'),
    limit = val('sector_value_added', 'agri') / total(size);
  if (shares[farm] > limit) {
    const multiplier = (1 - limit) / (1 - shares[farm]);
    shares.forEach((v, j) => (shares[j] = j === farm ? limit : v * multiplier));
  }
  assert(Math.abs(total(shares) - 1) < 1e-10);
  for (const [i, group] of groups.entries()) {
    for (const ind of ['gdp_share_by_group', 'investment_share_by_group']) {
      const f = known('GUM', ind, group);
      if (f === undefined || group === 'executive') {
        continue;
      }
      const modelled = ind === 'investment_share_by_group';
      const share = shares[i];
      add(
        f,
        share,
        'Guam, 40 rounds fitting jobs by industry and group, ending with industries. Divided each industry’s value added by the fitted wage weights and limited farming to agricultural output. ' +
          (modelled
            ? 'The investment distribution is assumed to follow these output shares. '
            : '') +
          'Compared at six decimals.',
        { rounded: +share.toFixed(6) },
      );
    }
  }
}
