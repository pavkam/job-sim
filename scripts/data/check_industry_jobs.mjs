// Independent check against the archived inputs, before allocating missing
// jobs. Run with verify_employment_split.mjs for the other 70 values.
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { readTable } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';

const db = new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });
const indicator = 'employment_by_sector';
const live = db.prepare('select * from facts where indicator=?').all(indicator);
db.close();
const index = rows => new Map(rows.map(r => [r.iso3 + '/' + r.category, r]));
const current = index(live);
const previous = readTable('data/raw/tiva/ilo_employment_by_sector.csv').filter(
  r => r.indicator === indicator,
);
const archive = index(previous);
const checks = [];
const total = nums => nums.reduce((a, b) => a + b, 0);
const insist = (ok, message) => {
  if (!ok) {
    throw new Error(message);
  }
};
const old = (iso, key) => {
  const value = archive.get(iso + '/' + key)?.value;
  insist(
    value?.trim() && Number(value) >= 0,
    'Missing earlier employment share for ' + iso + ' ' + key,
  );
  return Number(value);
};
function compare(iso3, category, year, source, value, note) {
  const record = current.get(iso3 + '/' + category);
  insist(
    record?.year === year &&
      record.source_id === source &&
      record.unit === 'share' &&
      record.value === value,
    [iso3, category, year, source, record?.value, value].join(' '),
  );
  checks.push({
    iso3,
    category,
    indicator,
    checked_by: 'lead',
    checked_on: '2027-01-02',
    check: 'recalculated',
    result: 'agrees',
    second_source_id: source,
    second_year: year,
    seen_value: record.value,
    second_value: value,
    difference_pct: 0,
    note,
  });
}

const factory = 'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh';
const trade = 'retail wholesale',
  freight = 'logistics transport',
  stay = 'food_service hotels';
function split(iso, source, base, counts) {
  for (const [names, count] of counts) {
    const kinds = names.split(' ');
    const denominator = total(kinds.map(kind => old(iso, kind)));
    insist(count >= 0 && denominator > 0, 'Review ' + iso + ' ' + names);
    for (const kind of kinds) {
      const part = kinds.length === 1 ? 1 : old(iso, kind) / denominator;
      const extra = kind === 'personal_household' && iso === 'SGP' ? base.domestic : 0;
      const value = Number(((count * part + extra) / base.total).toFixed(6));
      const note =
        base.title +
        ' The group contains ' +
        count +
        ' thousand of ' +
        base.total +
        ' thousand people.' +
        (kinds.length > 1
          ? ' The earlier ILO-based share within this group is ' + (100 * part).toFixed(4) + '%.'
          : '') +
        (iso === 'SGP' && names.includes('personal_household')
          ? ' We put ' +
            base.domestic +
            ' thousand domestic workers in household services before dividing the rest.'
          : '');
      compare(iso, kind, 2025, source, value, note);
    }
  }
}
const lu = JSON.parse(readFileSync('data/raw/tiva/eurostat_lu_emp.json', 'utf8'));
const get = code => {
  const selectors = {
    freq: 'A',
    geo: 'LU',
    time: '2025',
    na_item: 'EMP_DC',
    unit: 'THS_PER',
    nace_r2: code,
  };
  const i = lu.id.reduce(
    (n, k, j) => n * lu.size[j] + lu.dimension[k].category.index[selectors[k]],
    0,
  );
  const value = lu.value[i];
  insist(Number.isFinite(value), 'Missing domestic count in ' + code);
  return value;
};
const direct = {
  agri: 'A',
  mining: 'B',
  utilities: 'D E',
  construction: 'F',
  info_comms: 'J',
  banking: 'K64 K66',
  insurance: 'K65',
  real_estate: 'L',
  legal_account: 'M69_M70',
  admin_support: 'N',
  public_admin: 'O',
  education: 'P',
  health: 'Q86',
  social_care: 'Q87_Q88',
  arts_sport: 'R',
  personal_household: 'S T',
};
const lux = Object.entries(direct).map(([k, codes]) => [
  k,
  Number(total(codes.split(' ').map(get)).toFixed(2)),
]);
lux.push(
  ['prof_other', Number((get('M') - get('M69_M70')).toFixed(2))],
  [factory, get('C')],
  [trade, get('G')],
  [freight, get('H')],
  [stay, get('I')],
);
insist(get('TOTAL') === 521.92 && lu.extension.id === 'NAMA_10_A64_E', 'Review Luxembourg vintage');
split(
  'LUX',
  'eurostat_nama_emp',
  { title: 'Eurostat, domestic employment by industry in 2025.', total: get('TOTAL') },
  lux,
);

const sg = JSON.parse(readFileSync('data/raw/singapore/singstat_M182841.json', 'utf8')).Data;
insist(sg.id === 'M182841', 'Check the SingStat table');
const count = name => {
  const value = sg.row
    .find(item => item.rowText.trim() === name)
    ?.columns.find(c => String(c.key) === '2025')?.value;
  insist(
    value !== undefined && value !== '' && Number.isFinite(Number(value)),
    'Missing Singapore industry ' + name,
  );
  return Number(value);
};
const page = readFileSync('data/raw/singapore/mom_employment.html', 'utf8')
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/[\u200b\u00a0]/g, '')
  .replace(/\s+/g, ' ');
const totals =
  /Dec 2025.{1,180}? Overall Total ([\d,.]+) .{1,160}?Total \(excl MDW\) ([\d,.]+)/.exec(page);
insist(totals, 'Check the December 2025 employment comparison');
const domestic = Number(
  (Number(totals[1].replace(',', '')) - Number(totals[2].replace(',', ''))).toFixed(1),
);
const people = Number(
  total(['Manufacturing', 'Construction', 'Services', 'Others'].map(count)).toFixed(1),
);
insist(domestic === 316.9 && people === 4116.9, 'Review the Ministry and SingStat vintages');
const sgKinds = {
  Manufacturing: factory,
  Construction: 'construction',
  Others: 'agri mining utilities',
  'Wholesale And Retail Trade': trade,
  'Transportation And Storage': freight,
  'Accommodation And Food Services': stay,
  'Information And Communications': 'info_comms',
  'Financial And Insurance Services': 'insurance banking',
  'Real Estate Services': 'real_estate',
  'Professional Services': 'prof_other legal_account',
  'Administrative And Support Services': 'admin_support',
  'Community, Social And Personal Services':
    'personal_household public_admin health education social_care arts_sport',
};
split(
  'SGP',
  'singstat_emp_sector',
  { total: people, domestic, title: 'SingStat M182841, December 2025.' },
  Object.entries(sgKinds).map(([name, kinds]) => [
    kinds,
    Number((count(name) - (kinds.includes('personal_household') ? domestic : 0)).toFixed(1)),
  ]),
);

const jp = new Map();
for (const row of readXlsx('data/raw/japan_yearbook/census_9_2.xlsx')) {
  if (row?.[1] === '00000_Japan') {
    jp.set(row[4].split('_')[0], Number(row[6]));
  }
}
const workers = (...codes) =>
  total(
    codes.map(k => {
      insist(jp.get(k) > 0, 'Check Japan code ' + k);
      return jp.get(k);
    }),
  );
for (const [a, b, n, d] of [
  ['wholesale', 'retail', workers('I1') - workers('542'), workers('I', '89')],
  ['insurance', 'banking', workers('671', '672', '673'), workers('J')],
  ['legal_account', 'prof_other', workers('721', '72J', '723', '724'), workers('L')],
]) {
  const section = old('JPN', a) + old('JPN', b);
  for (const [kind, numerator] of [
    [a, n],
    [b, d - n],
  ]) {
    const share = Number(((section * numerator) / d).toFixed(6));
    compare(
      'JPN',
      kind,
      2021,
      'japan_economic_census_2021',
      share,
      'Census table 9-2, national totals. The section accounts for ' +
        Number(section.toFixed(6)) +
        ' of jobs. Its split uses ' +
        numerator +
        ' out of ' +
        d +
        ' workers.',
    );
  }
}

// Freeze the comparison at the surveys used in the original calculation.
// A later allocation of blank employment cells is not a new survey.
const country = readTable('data/taxonomy/countries.csv');
const cod = country.find(c => c.iso3 === 'COD');
const surveyed = new Set(
  previous.filter(r => r.method_id === 'm_sector_split_own').map(r => r.iso3),
);
const peers = country
  .filter(
    r =>
      r.iso3 !== 'COD' &&
      surveyed.has(r.iso3) &&
      r.region === cod.region &&
      r.income_level === cod.income_level,
  )
  .map(r => r.iso3);
insist(peers.length === 14, 'Review the Congolese comparison group');
const survey = pdfText('data/raw/congo/ecvm.pdf').replace(/\s+/g, ' ');
const matched = /RDC ((?:\d+,\d ){11})100,0/.exec(survey.slice(survey.search(/RDC 45,7 6,7 2,8/)));
insist(matched, 'Read ECVM 2024 table 6-3 again');
const values = matched[1]
  .trim()
  .split(' ')
  .map(x => Number(x.replace(',', '.')));
values.splice(0, 2, Number((values[0] + values[1]).toFixed(1)));
insist(Math.abs(total(values) - 100) < 1e-8, 'ECVM totals');
const names = [
  'agri',
  'mining',
  factory + ' utilities',
  'construction',
  trade,
  stay,
  freight + ' info_comms',
  'education health social_care',
  'personal_household',
  'banking insurance real_estate legal_account prof_other admin_support public_admin arts_sport',
];
for (const [i, title] of names.entries()) {
  const kinds = title.split(' ');
  const contributions = peers.map(iso => kinds.map(k => old(iso, k))).filter(row => total(row) > 0);
  const medians = kinds.map((_, j) => {
    const parts = contributions.map(row => row[j] / total(row)).sort((a, b) => a - b);
    return (parts[Math.floor((parts.length - 1) / 2)] + parts[Math.floor(parts.length / 2)]) / 2;
  });
  for (const [j, kind] of kinds.entries()) {
    const ratio = medians[j] / total(medians);
    const answer = Number(((values[i] / 100) * ratio).toPrecision(5));
    compare(
      'COD',
      kind,
      2024,
      'ins_rdc_ecvm_2024',
      answer,
      'ECVM 2024, table 6-3. Branch share ' +
        values[i] +
        '%.' +
        (kinds.length > 1
          ? ' Normalising the within-branch medians from ' +
            contributions.length +
            ' comparable surveys allocates ' +
            (ratio * 100).toFixed(4) +
            '% to this industry.'
          : ' The branch has only this industry.'),
    );
  }
}
const keys = new Set(checks.map(r => r.iso3 + '/' + r.category));
insist(keys.size === 90 && checks.length === 90, 'Expected 28 + 28 + 6 + 28 checks');
console.log('Matched all 90 shares. DR Congo comparison countries', peers.toSorted().join(' '));
if (process.argv.includes('--apply')) {
  const { keepEach } = await import('../world/records.mjs');
  await keepEach([
    {
      by: 'lead',
      mine: r => r.indicator === indicator && keys.has(r.iso3 + '/' + r.category),
      checks,
    },
  ]);
}
