// Domestic headcounts refer to the activities in the pay table. O covers
// government, U covers extraterritorial bodies. A missing U is not zero.
export const domesticUrl =
  'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64_e?format=JSON&unit=THS_PER&nace_r2=O&nace_r2=U&na_item=EMP_DC&na_item=SAL_DC&na_item=SELF_DC&sinceTimePeriod=2019&untilTimePeriod=2025';
export const residualMethod = {
  method_id: 'm_domestic_status_residual',
  title: 'When the accounts leave self-employment blank',
  explanation:
    'The domestic accounts count everyone working in an industry and the employees in that industry. Where they leave self-employment blank, the difference between the two headcounts gives an estimate. It can round to zero even if a few people work for themselves. Both counts cover the same activities and year as pay.',
  formula: 'Self-employed share = (people at work − employees) / people at work',
  inputs: 'eurostat_nama_emp',
};
export const residualMaths = {
  method_id: residualMethod.method_id,
  formula_tex: String.raw`s = \dfrac{N - E}{N}`,
  where:
    's: share of people working for themselves [sector_self_employed_share]|N: people at work in the domestic economy|E: employees in the same industries and year',
};
const ensure = (test, why) => {
  if (!test) {
    throw new Error(why);
  }
};
const nil = value => value === undefined;
const number = n => n.toLocaleString('en-US');
const percent = x => (x * 100).toFixed(2) + '%';
const flagsOf = rows => [...new Set(rows.flatMap(r => r.flags))];
export function activityCount(total, employees, self, flags = []) {
  if (nil(total) || nil(employees)) {
    return undefined;
  }
  ensure(
    [total, employees, self ?? 0].every(v => Number.isSafeInteger(v) && v >= 0),
    'Check persons and units',
  );
  if (!nil(self)) {
    ensure(Math.abs(total - employees - self) <= 10, 'Domestic statuses disagree beyond rounding');
  } else {
    ensure(total >= employees, 'Negative remainder in domestic accounts');
  }
  return { total, employees, self, flags, residual: nil(self) };
}

export function domesticAccounts(table, geo) {
  ensure(table.extension?.id === 'NAMA_10_A64_E', 'Expected the Eurostat employment table');
  const axes = ['freq', 'unit', 'nace_r2', 'na_item', 'geo', 'time'];
  ensure(
    table.id.length === axes.length && axes.every(k => table.id.includes(k)),
    'Review Eurostat dimensions',
  );
  const axis = k => table.dimension[k].category.index;
  ensure(
    table.id.every((k, i) => table.size[i] === Object.keys(axis(k)).length),
    'Review Eurostat dimensions',
  );
  const cell = key => {
    let n = 0;
    for (const [i, k] of table.id.entries()) {
      const pos = axis(k)[key[k]];
      ensure(
        Number.isInteger(pos) && pos >= 0 && pos < table.size[i],
        'Missing ' + k + ' ' + key[k],
      );
      n = n * table.size[i] + pos;
    }
    const value = table.value[n];
    const missing = value === undefined || value === null;
    ensure(missing || Number.isFinite(value), 'Unexpected Eurostat value');
    return { value: missing ? undefined : Math.round(1000 * value), flag: table.status?.[n] };
  };
  const series = new Map();
  for (const place of Object.keys(axis('geo'))) {
    const iso = geo[place];
    if (!iso) {
      continue;
    }
    for (let year = 2019; year <= 2025; year++) {
      const yearData = {};
      for (const activity of ['O', 'U']) {
        const cells = ['EMP_DC', 'SAL_DC', 'SELF_DC'].map(item =>
          cell({
            freq: 'A',
            unit: 'THS_PER',
            nace_r2: activity,
            na_item: item,
            geo: place,
            time: year,
          }),
        );
        const [total, employees, self] = cells.map(c => c.value);
        const flags = [...new Set(cells.map(c => c.flag).filter(Boolean))];
        yearData[activity] = activityCount(total, employees, self, flags);
      }
      series.set(iso + ' ' + year, yearData);
    }
  }
  return series;
}

export function coverageOf(series) {
  const latest = new Map();
  const pairs = [];
  for (const [key, { O }] of series) {
    if (!O?.total) {
      continue;
    }
    const [iso, year] = key.split(' ');
    const row = { iso, year: Number(year), ...O };
    pairs.push(row);
    if (!latest.has(iso) || latest.get(iso).year < year) {
      latest.set(iso, row);
    }
  }
  const places = [...latest.values()];
  return {
    pairs,
    places,
    zero: places.filter(r => r.self === 0).length,
    positive: places.filter(r => r.self > 0).length,
    blank: places.filter(r => r.residual).length,
  };
}

export function matchPay(data, codes) {
  if (!data?.O?.total || !['O', 'O U'].includes(codes.join(' '))) {
    return undefined;
  }
  const rows = codes.map(code => data[code]);
  if (rows.some(nil)) {
    return undefined;
  }
  const sum = key => rows.reduce((n, r) => n + r[key], 0);
  const total = sum('total');
  const employees = sum('employees');
  const residual = rows.some(r => r.residual);
  const self = rows.reduce((n, r) => n + (r.self ?? r.total - r.employees), 0);
  ensure(total > 0 && self <= total, 'Check selected domestic headcounts');
  return { total, employees, self, residual, flags: flagsOf(rows), value: self / total };
}

export function publicStatus(data, pay, previous) {
  if (!data?.O?.total || !pay.exact || !['eurostat_nama_pay', 'oecd_nasu'].includes(pay.source)) {
    return undefined;
  }
  const matched = matchPay(data, pay.codes);
  const scope = pay.codes.includes('U')
    ? 'public administration and international bodies'
    : 'public administration alone';
  const observed = matched ?? matchPay(data, ['O']);
  const { total, employees, self, residual, flags } = observed;
  const words = [
    'The domestic accounts count ' +
      number(total) +
      ' people at work and ' +
      number(employees) +
      ' employees in ' +
      pay.year +
      '.',
  ];
  if (residual) {
    words.push(
      'The self-employed count is blank. The difference gives an estimated ' +
        number(self) +
        ' people at published precision.',
    );
  } else {
    words.push('They report ' + number(self) + ' people working for themselves.');
  }
  if (flags.includes('p')) {
    words.push('These figures are provisional.');
  }
  if (flags.includes('e')) {
    words.push('Eurostat marks these figures as estimates.');
  }
  if (!matched) {
    words.push(
      'These counts cover administration alone. Pay includes international bodies, whose headcounts are missing. We retain the survey share.',
    );
    return {
      keepSurvey: true,
      note: words.join(' '),
      comparison: { source: 'eurostat_nama_emp', value: observed.value, year: pay.year },
    };
  }
  words.unshift('Employment and pay both cover ' + scope + '.');
  words.push(
    'The labour survey gives ' +
      percent(previous.value) +
      ' for ' +
      previous.codes.join(' + ') +
      ' in ' +
      previous.year +
      '. It uses a different way of counting workers.',
  );
  return {
    value: matched.value,
    year: pay.year,
    source: 'eurostat_nama_emp',
    locator:
      'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE ' +
      pay.codes.join(' ') +
      ', ' +
      pay.year,
    quality: residual ? 'estimated' : 'measured',
    method: residual ? residualMethod.method_id : '',
    note: words.join(' '),
    comparison: { source: 'ilostat_status_kind', value: previous.value, year: previous.year },
  };
}

// Verify the single published finding and its population. Do not copy the report table.
export function constructionShare(text) {
  const plain = text.replace(/\s+/g, ' ');
  const table =
    /Table \(20\): Percentage distribution of workers in usual status \(ps\+ss\) by broad status in employment for each industry of work all-India rural\+urban persons (.{1,1400}?)41-43 \(construction\) ([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)/.exec(
      plain,
    );
  ensure(
    table &&
      /NIC-2008/.test(table[1]) &&
      /all self employed/i.test(table[1]) &&
      /casual labour/i.test(table[1]),
    'Check PLFS 2025 table 20 for all persons',
  );
  const [own, helper, self, regular, casual, total] = table.slice(2).map(Number);
  ensure(
    [own, helper, self, regular, casual, total].every(
      v => Number.isFinite(v) && v >= 0 && v <= 100,
    ) &&
      total === 100 &&
      Math.abs(self + regular + casual - total) < 0.01 &&
      Math.abs(own + helper - self) <= 0.11,
    'Check the PLFS status totals',
  );
  ensure(self === 14.1 && regular === 5.8 && casual === 80.1, 'Review the PLFS release');
  return { value: self / 100, complement: Number((1 - (casual + regular) / 100).toFixed(3)) };
}
export function indianStatus(share, previous) {
  ensure(
    previous.year === 2025 &&
      previous.codes.join(' ') === 'F41 F42 F43' &&
      Number(previous.value.toPrecision(4)) === 0.8937,
    'Review the Indian construction survey comparison',
  );
  return {
    value: share.value,
    year: 2025,
    source: 'mospi_plfs_2025',
    locator:
      'PLFS 2025, table 20, all India, rural and urban persons, usual status (ps+ss), NIC 41–43, all self-employed',
    quality: 'measured',
    method: '',
    note: 'India’s labour survey counts casual workers paid by someone else as hired. That leaves 14.1% working for themselves. The ILO status extract gives 89.37% after excluding workers whose status is unknown. The tables cannot tell us how individuals were classified. The OECD pay ratio for 2021 measures a share of value added, in money.',
    comparison: { source: 'ilostat_status_kind', value: previous.value, year: previous.year },
  };
}

// Preserve the narrower calculation for each survey. A residual in O84
// bounds the number working for themselves, even if the full survey's
// employment breakdown counts a group of workers in U99 directly.
export function administrationSurvey(codes, rows) {
  const sectors = new Map();
  for (const code of codes) {
    const cells = rows[code];
    ensure(cells, 'No survey activity ' + code);
    const employees = cells.EES?.people;
    const reported = cells.SLF?.people;
    const total = cells.TOTAL?.people;
    const unknown = cells.X?.people ?? 0;
    ensure(!nil(employees) && (!nil(reported) || !nil(total)), 'Missing status for ' + code);
    const self = reported ?? total - employees - unknown;
    const denominator = self + employees;
    ensure(self >= 0 && denominator > 0, 'Review status counts in ' + code);
    sectors.set(code, {
      self,
      denominator,
      value: self / denominator,
      bound: nil(reported),
      unreliable: cells.SLF?.flag === 'U',
      unknown,
    });
  }
  const admin = sectors.get('O84');
  ensure(admin, 'Missing administration count');
  const foreign = sectors.get('U99');
  const value =
    (admin.self + (foreign?.self ?? 0)) / (admin.denominator + (foreign?.denominator ?? 0));
  const words = [
    'Public administration alone (O84) accounts for ' +
      (admin.bound ? 'at most ' : '') +
      percent(admin.value) +
      ' working for themselves.',
  ];
  if (admin.bound) {
    words.push(
      'The survey leaves the self-employed cell blank' +
        (admin.unreliable ? ' with an unreliable flag (U)' : '') +
        '. At most ' +
        number(admin.self) +
        ' of ' +
        number(admin.denominator) +
        ' people can be outside employee status. Some may have an unknown status.',
    );
  } else if (admin.unreliable) {
    words.push(
      'The survey flags the count of ' + number(admin.self) + ' in O84 as unreliable (U).',
    );
  }
  if (foreign) {
    words.push(
      'Including international bodies (U99) adds ' +
        number(foreign.denominator) +
        ' workers, of whom ' +
        (foreign.bound ? 'at most ' : '') +
        number(foreign.self) +
        ' work for themselves' +
        (foreign.unreliable ? ' (flagged U)' : '') +
        '. This gives ' +
        percent(value) +
        ' for both groups.',
    );
  } else {
    words.push('The survey supplies no usable count for international bodies (U99).');
  }
  const unknown = admin.unknown + (foreign?.unknown ?? 0);
  if (unknown) {
    words.push('The denominator excludes ' + number(unknown) + ' people of unknown status.');
  }
  if (admin.bound || foreign?.bound) {
    words.push('The combined figure assumes the residual is self-employment. It is an estimate.');
  }
  words.push('These totals cannot identify how individual contractors were classified.');
  return { value, admin, foreign, note: words.join(' ') };
}

export function checkOfStatus(iso3, category, change, own) {
  const { source, value, year } = change.comparison;
  const round = n => Number(n.toPrecision(4));
  const ours = round(change.keepSurvey ? own.value : change.value);
  const theirs = round(value);
  const apart = theirs === 0 ? '' : Number((100 * (ours / theirs - 1)).toFixed(2));
  const result =
    Math.abs(ours - theirs) > 0.02 || change.keepSurvey ? 'differs_explained' : 'agrees';
  return {
    iso3,
    category,
    indicator: 'sector_self_employed_share',
    check: 'second_source',
    second_source_id: source,
    second_value: theirs,
    second_year: year,
    difference_pct: apart,
    result,
    checked_by: 'lead',
    checked_on: '2027-01-02',
    seen_value: ours,
    note: change.note,
  };
}
