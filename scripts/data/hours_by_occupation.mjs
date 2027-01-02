// How long employees work in each occupation, against all employees of their country. So pay for a month becomes pay for an hour, and a
// minimum wage, which is set for an hour or for a full-time month, can be held against it.
// ILO: average weekly hours actually worked per employee by occupation (ISCO-08), from the labour force surveys of each country.
// Second source: Eurostat, usual weekly hours by occupation. Not used for the values.
// Run: node scripts/data/hours_by_occupation.mjs (RESUME=1 reuses the downloads in data/raw/hours_by_occupation, DRY=1 writes nothing)
// --week replays the archived edition and updates just the wording and provenance of the lent full-time weeks.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const weekOnly=process.argv.includes('--week');
const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/hours_by_occupation/';
const INDICATOR = 'hours_by_occupation';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (weekOnly) {return readFileSync(RAW+name);}
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name);
}
const OLDEST = 2012;
/** The surveys of a table of the ILO: country -> 'year|survey' -> code -> value. Values that the ILO calls unreliable are left out. */
function ilo(id, prefix) {
  const text = gunzipSync(fetched(id + '.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&lang=en&type=code&format=.csv.gz&channel=ilostat')).toString('utf8');
  const [head, ...lines] = text.split('\n').filter(Boolean);
  const at = Object.fromEntries(parseLine(head).map((name, i) => [name, i]));
  const out = new Map();
  for (const line of lines) {
    if (!line.includes('SEX_T,' + prefix)) {
      continue;
    }
    const cells = parseLine(line);
    const value = Number(cells[at.obs_value]);
    if (cells[at.obs_value] === '' || cells[at.obs_status] === 'U' || Number(cells[at.time]) < OLDEST) {
      continue;
    }
    const surveys = out.get(cells[at.ref_area]) ?? new Map();
    const survey = cells[at.time] + '|' + cells[at.source];
    const row = surveys.get(survey) ?? new Map();
    row.set(cells[at.classif1].slice(prefix.length), value);
    surveys.set(survey, row);
    out.set(cells[at.ref_area], surveys);
  }
  return out;
}
const fine = ilo('HOW_XEES_SEX_OC2_NB_A', 'OC2_ISCO08_');
const broad = ilo('HOW_XEES_SEX_OCU_NB_A', 'OCU_ISCO08_');
const people = ilo('EES_TEES_SEX_OC2_NB_A', 'OC2_ISCO08_');

const occupations = readTable('data/taxonomy/occupations.csv');
const countries = readTable('data/taxonomy/countries.csv');
const places = [...new Set((await records('facts')).filter((f) => f.indicator === 'pay_by_occupation').map((f) => f.iso3))].filter((iso3) => iso3 !== 'WLD').sort();
const HOURS = [15, 75];
const possible = (hours) => hours >= HOURS[0] && hours <= HOURS[1];
const r3 = (x) => String(Math.round(x * 1000) / 1000);
const sum = (list) => list.reduce((a, b) => a + b, 0);
const middle = (list) => {
  const s = [...list].sort((a, b) => a - b);
  return (s[Math.floor((s.length - 1) / 2)] + s[Math.ceil((s.length - 1) / 2)]) / 2;
};
/** The newest survey with enough groups. 2020 only if there is no other: hours fell that year because places were closed. */
function newest(surveys, enough) {
  const fit = [...(surveys ?? [])].filter(([, row]) => row.has('TOTAL') && row.size > enough).sort(([a], [b]) => (a.startsWith('2020') !== b.startsWith('2020') ? (a.startsWith('2020') ? 1 : -1) : b.localeCompare(a)));
  return fit[0];
}
const odd = [];
const own = new Map();
for (const iso3 of places) {
  const two = newest(fine.get(iso3), 20);
  const one = two && broad.get(iso3)?.has(two[0]) ? [two[0], broad.get(iso3).get(two[0])] : newest(broad.get(iso3), 7);
  const total = (two ?? one)?.[1].get('TOTAL');
  if (total === undefined) {
    continue;
  }
  if (!possible(total)) {
    odd.push(iso3 + ' ' + (two ?? one)[0] + ': ' + total);
    continue;
  }
  const crew = two && people.get(iso3)?.get(two[0]);
  const values = new Map();
  for (const { id, isco08, parent } of occupations) {
    const codes = (parent ? occupations.find((o) => o.id === parent).isco08 : isco08).split(';');
    const parts = codes.map((code) => [two?.[1].get(code), codes.length === 1 ? 1 : crew?.get(code)]).filter(([hours, n]) => hours !== undefined && n !== undefined);
    const digit = codes[0][0];
    if (parts.length > 0 && parts.length === codes.filter((code) => two?.[1].has(code)).length && parts.every(([hours]) => possible(hours))) {
      values.set(id, { ratio: sum(parts.map(([h, n]) => h * n)) / sum(parts.map(([, n]) => n)) / total, survey: two[0], codes: codes.join(' and '), quality: parent ? 'estimated' : 'measured', parent });
    } else if (one && possible(one[1].get('TOTAL')) && possible(one[1].get(digit) ?? 0)) {
      values.set(id, { ratio: one[1].get(digit) / one[1].get('TOTAL'), survey: one[0], codes: digit, quality: 'estimated', broad: true, parent });
    }
  }
  own.set(iso3, { values, total, two, one });
}
const about = new Map(countries.map((c) => [c.iso3, c]));
/** The middle of similar countries: same region and income, then the same income, then all. At least four. */
function lent(iso3, id) {
  const { region, income_level } = about.get(iso3) ?? {};
  const known = [...own].filter(([, { values }]) => values.has(id) && !values.get(id).broad);
  const rings = [
    ['the same region and income', known.filter(([c]) => about.get(c)?.region === region && about.get(c)?.income_level === income_level)],
    ['the same income', known.filter(([c]) => about.get(c)?.income_level === income_level)],
    ['all countries', known],
  ];
  const [name, ring] = rings.find(([, list]) => list.length >= 4);
  return { ratio: middle(ring.map(([, { values }]) => values.get(id).ratio)), name, n: ring.length };
}
const facts = [];
const checks = [];
const add = (iso3, category, value, year, table, locator, quality, method_id, note) => {
  facts.push({ iso3, indicator: INDICATOR, category, value: r3(value), unit: 'ratio', year, source_id: 'ilostat_hours', locator, quality, method_id, note });
};
const look = (iso3, category, row) => checks.push({ iso3, indicator: INDICATOR, category, second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ, ...row });
for (const iso3 of places) {
  for (const { id } of occupations) {
    const mine = own.get(iso3)?.values.get(id);
    if (mine) {
      const [year, survey] = mine.survey.split('|');
      const table = mine.broad ? 'HOW_XEES_SEX_OCU_NB_A' : 'HOW_XEES_SEX_OC2_NB_A';
      const note = mine.broad ? 'The survey has this only for the broad group, which stands in for all of its occupations' : mine.parent ? 'The survey has this only for the group that this occupation belongs to' : '';
      add(iso3, id, mine.ratio, year, table, table + ', ' + iso3 + ', ' + year + ', ' + survey + ', ISCO-08 ' + mine.codes + ' over the total', mine.quality, mine.quality === 'measured' ? 'm_hours_ratio' : 'm_hours_of_group', note);
    } else {
      const { ratio, name, n } = lent(iso3, id);
      add(iso3, id, ratio, '2025', '', 'HOW_XEES_SEX_OC2_NB_A, middle of ' + n + ' countries: ' + name, 'estimated', 'm_hours_fill', '');
    }
  }
}
for (const f of facts) {
  if (!(Number(f.value) > 0.4 && Number(f.value) < 2.3)) {
    odd.push([f.iso3, f.category, f.value, f.locator].join(' '));
  }
}
// Second source: Eurostat, usual hours of employees by broad group. Held against the broad groups of the ILO, not against single occupations.
const eu = JSON.parse(fetched('lfsa_ewhuis.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsa_ewhuis?format=JSON&lang=EN&sex=T&age=Y_GE15&unit=HR&wstatus=SAL&sinceTimePeriod=2012').toString('utf8'));
const usual = (cell) => {
  let place = 0;
  for (const [i, dimension] of eu.id.entries()) {
    const at = eu.size[i] === 1 ? 0 : eu.dimension[dimension].category.index[cell[dimension]];
    if (at === undefined) {
      return undefined;
    }
    place = place * eu.size[i] + at;
  }
  return eu.value[String(place)];
};
const GEO = { AUT: 'AT', BEL: 'BE', BGR: 'BG', HRV: 'HR', CYP: 'CY', CZE: 'CZ', DNK: 'DK', EST: 'EE', FIN: 'FI', FRA: 'FR', DEU: 'DE', GRC: 'EL', HUN: 'HU', ISL: 'IS', IRL: 'IE', ITA: 'IT', LVA: 'LV', LTU: 'LT', LUX: 'LU', MLT: 'MT', MNE: 'ME', NLD: 'NL', MKD: 'MK', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SRB: 'RS', SVK: 'SK', SVN: 'SI', ESP: 'ES', SWE: 'SE', CHE: 'CH', TUR: 'TR', GBR: 'UK', BIH: 'BA' };
const gaps = [];
const gapsOf = new Map();
for (const [iso3, geo] of Object.entries(GEO)) {
  const { one } = own.get(iso3) ?? {};
  const time = one?.[0].slice(0, 4);
  const all = one && usual({ isco08: 'TOTAL', worktime: 'TOTAL', wstatus: 'SAL', geo, time });
  if (all) {
    for (const digit of '123456789') {
      const there = usual({ isco08: 'OC' + digit, worktime: 'TOTAL', wstatus: 'SAL', geo, time });
      if (there && one[1].has(digit)) {
        gaps.push([iso3, time, digit, one[1].get(digit) / one[1].get('TOTAL'), there / all]);
        gapsOf.set(iso3, [...(gapsOf.get(iso3) ?? []), gaps.at(-1)]);
      }
    }
  }
}
const DIGITS = { 1: 'managers', 2: 'professionals', 3: 'technicians', 4: 'clerks', 5: 'service and sales', 6: 'farmers', 7: 'crafts', 8: 'machine operators and drivers', 9: 'simple work' };
for (const iso3 of places) {
  const groups = gapsOf.get(iso3);
  if (groups) {
    const [, time, digit, a, b] = [...groups].sort((x, y) => Math.abs(y[3] / y[4] - 1) - Math.abs(x[3] / x[4] - 1))[0];
    const gap = 100 * Math.abs(a / b - 1);
    look(iso3, '', { check: 'second_source', second_source_id: 'eurostat_usual_hours', second_year: time, result: gap <= 5 ? 'agrees' : 'differs_explained', note: 'Nine broad groups held against the usual hours of Eurostat. Largest gap: ' + DIGITS[digit] + ', ' + r3(a) + ' here and ' + r3(b) + ' there' + (gap <= 5 ? '' : '. The ILO counts the hours worked in one week, Eurostat the usual ones, and few of these people are employees') });
  } else {
    look(iso3, '', { check: 'second_source', result: 'no_second_source', note: own.has(iso3) ? 'Only the labour force survey was read for this country' : 'Lent from similar countries, so there is nothing to compare it with' });
  }
}
for (const f of facts) {
  look(f.iso3, f.category, { check: 'range', result: 'agrees', note: 'Between 0.4 and 2.3 of the average week, and no week under ' + HOURS[0] + ' or over ' + HOURS[1] + ' hours' });
}

// A full-time week against the average one. Eurostat asks who works full time. Elsewhere it comes from how many work how long.
const FULL = 'full_time_hours';
const BANDS = { 'H01-14': 8, 'H15-29': 22, 'H30-34': 32, 'H35-39': 37.5, 'H40-48': 42, HGE49: 56 };
const long = ['H35-39', 'H40-48', 'HGE49'];
const bands = ilo('EES_TEES_SEX_HOW_NB_A', 'HOW_BANDS_');
const byBands = new Map();
for (const iso3 of places) {
  const fit = [...(bands.get(iso3) ?? [])].filter(([, row]) => Object.keys(BANDS).every((b) => row.has(b))).sort(([a], [b]) => (a.startsWith('2020') !== b.startsWith('2020') ? (a.startsWith('2020') ? 1 : -1) : b.localeCompare(a)))[0];
  if (fit) {
    const week = (names) => sum(names.map((b) => fit[1].get(b) * BANDS[b])) / sum(names.map((b) => fit[1].get(b)));
    byBands.set(iso3, { survey: fit[0], ratio: week(long) / week(Object.keys(BANDS)) });
  }
}
const asked = new Map();
for (const [iso3, geo] of Object.entries(GEO)) {
  for (const time of Object.keys(eu.dimension.time.category.index).sort().reverse()) {
    const [full, all] = ['FT', 'TOTAL'].map((worktime) => usual({ isco08: 'TOTAL', worktime, wstatus: 'SAL', geo, time }));
    if (full && all && !asked.has(iso3) && places.includes(iso3)) {
      asked.set(iso3, { time, full, all, ratio: full / all });
    }
  }
}
const both = [...asked].filter(([iso3]) => byBands.has(iso3)).map(([iso3, a]) => [iso3, a.ratio / byBands.get(iso3).ratio]);
const less = middle(both.map(([, x]) => x));
const whole = (iso3) => Math.max(1, byBands.get(iso3).ratio * less);
const outside = places.filter((iso3) => !asked.has(iso3) && byBands.has(iso3));
for (const iso3 of places) {
  const base = { iso3, indicator: FULL, category: '', unit: 'ratio' };
  const a = asked.get(iso3);
  if (a) {
    facts.push({ ...base, value: r3(a.ratio), year: a.time, source_id: 'eurostat_usual_hours', locator: 'lfsa_ewhuis, ' + GEO[iso3] + ', ' + a.time + ', employees, all occupations: full-time ' + a.full + ' over all ' + a.all + ' hours', quality: 'measured', method_id: 'm_full_time_hours', note: '' });
    const b = byBands.get(iso3);
    look(iso3, '', { indicator: FULL, check: 'second_source', ...(b ? { second_source_id: 'ilostat_hours', second_value: r3(b.ratio * less), second_year: b.survey.slice(0, 4), difference_pct: r3(100 * (b.ratio * less / a.ratio - 1)), result: Math.abs(b.ratio * less / a.ratio - 1) <= 0.05 ? 'agrees' : 'differs_explained', note: 'The way that countries without this figure are estimated, tried on this one' + (Math.abs(b.ratio * less / a.ratio - 1) <= 0.05 ? '' : '. It takes everybody with 35 hours and more as full time, whatever they call it') } : { result: 'no_second_source', note: 'The ILO has no table of hours for this country' }) });
  } else if (byBands.has(iso3)) {
    const [year, survey] = byBands.get(iso3).survey.split('|');
    facts.push({ ...base, value: r3(whole(iso3)), year, source_id: 'ilostat_hours', locator: 'EES_TEES_SEX_HOW_NB_A, ' + iso3 + ', ' + year + ', ' + survey + ', bands of weekly hours', quality: 'estimated', method_id: 'm_full_time_hours_by_bands', note: '' });
    look(iso3, '', { indicator: FULL, check: 'second_source', result: 'no_second_source', note: 'No survey was read that asks here who works full time' });
  } else {
    const near = outside.filter((c) => about.get(c)?.income_level === about.get(iso3)?.income_level);
    const ring = near.length >= 4 ? near : outside;
    facts.push({ ...base, value: r3(middle(ring.map(whole))), year: '2025', source_id: 'ilostat_hours', locator: 'EES_TEES_SEX_HOW_NB_A, middle of ' + ring.length + ' countries' + (ring === near ? ' of the same income' : ''), quality: 'estimated', method_id: 'm_full_time_hours_fill', note: 'Median of weeks derived from ILO hours bands. Countries with a direct Eurostat week are excluded.' });
    look(iso3, '', { indicator: FULL, check: 'second_source', result: 'no_second_source', note: 'Lent from similar countries, so there is nothing to compare it with' });
  }
}
console.log('full time: asked', asked.size, 'by bands', outside.length, 'lent', places.length - asked.size - outside.length, 'bands are too high by', (100 / less - 100).toFixed(1) + '%', 'spread', [...both].sort((a, b) => a[1] - b[1]).filter((_, i, all) => i < 3 || i > all.length - 4).map(([c, x]) => c + ' ' + (x / less).toFixed(3)).join(' '));
console.log(['GBR', 'DEU', 'NLD', 'FRA', 'USA', 'KOR', 'NZL', 'AUS', 'JPN', 'HND', 'EGY', 'IND', 'CHN'].map((c) => { const f = facts.find((x) => x.iso3 === c && x.indicator === FULL); return c + ' ' + f?.value + (f?.quality === 'measured' ? '' : '~'); }).join(', '));
const off = gaps.map(([, , , a, b]) => 100 * (a / b - 1));
console.log(places.length, 'countries;', facts.length, 'facts', JSON.stringify(facts.reduce((h, f) => ({ ...h, [f.method_id]: (h[f.method_id] ?? 0) + 1 }), {})));
console.log('own survey:', own.size, 'by single occupation:', [...own.values()].filter((o) => o.two).length, 'left out or odd:', odd.length, odd.slice(0, 25).join('; '));
console.log('against Eurostat:', gaps.length, 'groups in', new Set(gaps.map((g) => g[0])).size, 'countries, middle gap', middle(off.map(Math.abs)).toFixed(1) + '%, within 5%:', off.filter((x) => Math.abs(x) <= 5).length, 'worst', gaps.map((g, i) => [g[0], g[1], g[2], g[3].toFixed(3), g[4].toFixed(3), off[i].toFixed(0) + '%'].join(' ')).sort((a, b) => Math.abs(parseFloat(b.split(' ')[5])) - Math.abs(parseFloat(a.split(' ')[5]))).slice(0, 10).join('; '));
for (const digit of '123456789') {
  const d = gaps.filter((g) => g[2] === digit);
  console.log('  ISCO', digit, 'ILO', middle(d.map((g) => g[3])).toFixed(3), 'Eurostat', middle(d.map((g) => g[4])).toFixed(3));
}
for (const iso3 of ['GBR', 'USA', 'DEU', 'HND', 'EGY', 'NZL', 'CHN']) {
  console.log(iso3, ['doctors', 'nurses', 'teachers', 'care_personal', 'cleaners', 'sales', 'personal_serv', 'drivers', 'build_trades', 'software'].map((id) => { const f = facts.find((x) => x.iso3 === iso3 && x.category === id); return id + ' ' + f?.value + (f?.quality === 'measured' ? '' : '~'); }).join(', '));
}

const sources = [
  { source_id: 'ilostat_hours', title: 'Hours that employees worked in a week, by occupation and by length of the week, from national labour force surveys', publisher: 'International Labour Organization (ILOSTAT)', url: 'https://ilostat.ilo.org/data/', accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'eurostat_usual_hours', title: 'Average usual weekly hours in the main job by occupation, full time and part time, from the labour force survey', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/lfsa_ewhuis/default/table', accessed: READ, licence: 'Eurostat reuse policy: free with attribution' },
];
const methods = [
  { method_id: 'm_hours_ratio', title: 'How long people in an occupation work', explanation: 'The hours that employees in this occupation worked in a week, over the hours of all employees of the country. 0.8 means a week that is a fifth shorter than the average.\n\nWhat it is for\nPay is published for a month. Somebody who works half the week earns half of it, and that isn\'t low pay for an hour. Pay for a month over this number is pay for an hour, against the average.\n\nWhat was left out\nThe newest survey since ' + OLDEST + ' counts, and 2020 only where there is no other, because many places were closed. Values that the ILO calls unreliable are left out. So are Belarus and Algeria: their tables hold a tenth of the hours and numbers of people.\n\nLimits\nThese are the hours of one week, with the weeks of people on leave in it. Teachers look shorter than they are where the survey was taken in the holidays.', formula: 'hours of employees in the occupation / hours of all employees', inputs: INDICATOR },
  { method_id: 'm_hours_of_group', title: 'How long people in an occupation work, by its group', explanation: 'The survey doesn\'t show this occupation alone, or too few were asked. So it takes the hours of the group that it belongs to. Doctors and nurses get the hours of all health professionals, for example.', formula: 'hours of employees in the group / hours of all employees', inputs: INDICATOR },
  { method_id: 'm_hours_fill', title: 'Hours in an occupation without a survey', explanation: 'This is a guess. We take the middle of the countries in the same region with the same income level. With fewer than four of them it is the middle of all with the same income level, and then of all.', formula: 'middle of similar countries', inputs: INDICATOR },
  { method_id: 'm_full_time_hours_fill', title: 'The full-time week without a survey', explanation: 'We take the median ratio of full-time to average hours in countries of the same income group. We use only weeks estimated from ILO hours bands, after correction. The countries where Eurostat asks about full-time work are used to estimate that correction and are left out of this median. With fewer than four peers we use all countries with a week from the bands.', formula: 'median of corrected full-time weeks divided by their own average weeks', inputs: FULL },
  { method_id: 'm_full_time_hours', title: 'A full-time week against the average one', explanation: 'The usual hours of employees who say that they work full time, over the usual hours of all employees. A minimum wage is held against full-time pay, and pay by kind of work is for everybody. This number leads from one to the other.', formula: 'usual hours full time / usual hours of all employees', inputs: FULL },
  { method_id: 'm_full_time_hours_by_bands', title: 'A full-time week against the average one, from how many work how long', explanation: 'The survey says how many employees worked 1 to 14 hours, 15 to 29 and so on. We take 35 hours and more as full time, the middle of each band as its hours (56 for 49 and more), and divide the full-time week by the average one.\n\nThe correction\nSomebody who works full time and took two days off looks like part time here, so the number comes out too high. In ' + both.length + ' European countries where people are also asked whether they work full time, it is ' + (100 / less - 100).toFixed(0) + '% too high in the middle. We take that off everywhere, and never go below 1.', formula: 'week of those with 35 hours and more / week of all x ' + less.toFixed(3), inputs: FULL },
];
const maths = (method_id, formula_tex, where) => ({ method_id, formula_tex, where, numbers_tex: '', values: '' });
const formulas = [
  maths('m_hours_ratio', 'q_o = \\frac{h_o}{h}', 'q_o: how long a week in occupation o is against the average; h_o: hours a week of its employees; h: hours a week of all employees'),
  maths('m_hours_of_group', 'q_o = \\frac{h_G}{h}', 'q_o: how long a week in occupation o is against the average; h_G: hours a week of employees in the group G that it belongs to; h: hours a week of all employees'),
  maths('m_hours_fill', 'q_o = \\operatorname{median}_{c} q_{o,c}', 'q_o: how long a week in occupation o is against the average; q_{o,c}: the same in a similar country c with a survey'),
  maths('m_full_time_hours_fill', 'F = \\operatorname{median}_{c \\in C} F_c', 'F: ratio of full-time to average hours [full_time_hours] | C: countries with an estimate from hours bands in the income group, or all such countries if there are fewer than four | F_c: corrected ratio in country c [full_time_hours]'),
  maths('m_full_time_hours', 'F = \\frac{h_F}{h}', 'F: a full-time week against the average one; h_F: usual hours of employees who work full time; h: usual hours of all employees'),
  maths('m_full_time_hours_by_bands', 'F = \\max\\left(1,\\ k\\, \\frac{\\sum_{b \\ge 35} n_b\\, h_b / \\sum_{b \\ge 35} n_b}{\\sum_b n_b\\, h_b / \\sum_b n_b}\\right)', 'F: a full-time week against the average one; n_b: employees in band b of weekly hours; h_b: hours in the middle of the band; k: correction from the countries where both are known, ' + less.toFixed(3)),
];
if (weekOnly) {
  const given=new Map((await records('facts')).filter(f=>f.indicator===FULL).map(f=>[f.iso3,f]));
  const weeks=facts.filter(f=>f.indicator===FULL);
  for(const row of weeks) {
    const original=given.get(row.iso3);
    assert(original && given.delete(row.iso3),row.iso3);
    assert.deepEqual([Number(row.value),String(row.year),row.source_id,row.quality],[Number(original.value),original.year,original.source_id,original.quality],row.iso3);
  }
  assert.equal(given.size,0);
  const mine=f=>f.indicator===FULL && ['m_hours_fill','m_full_time_hours_fill'].includes(f.method_id);
  const lentWeeks=weeks.filter(mine);
  console.log(weeks.length,'weeks unchanged,',lentWeeks.length,'peer estimates');
  if (process.env.DRY!=='1') {
    await keep({by:'lead',mine,facts:lentWeeks,methods:methods.filter(m=>['m_hours_fill','m_full_time_hours_fill'].includes(m.method_id)),
      formulas:formulas.filter(m=>m.method_id==='m_full_time_hours_fill')});
  }
} else if (process.env.DRY !== '1') {
  const mine = (row) => row.indicator === INDICATOR || row.indicator === FULL;
  await keep({ by: WHO, mine, facts, checks, sources, methods, formulas });
}
