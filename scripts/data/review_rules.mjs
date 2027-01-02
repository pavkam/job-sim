// A second reading of records on leaving work early, pensions, time in the job, notice, short-time work, rents and leases.
// node scripts/data/review_rules.mjs [--write] [--verify] [--detail]
// The tables and laws lie in data/raw/g8, see docs/research/review_rules.md for where each comes from. Without one its records stay open.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { key, review } from './lib/review-edition.mjs';
import { parseLine } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import * as rules from './lib/rules-review.mjs';
import { FILES, RULES, UNTESTED } from './lib/short-time-rules.mjs';

const RAW = 'data/raw/g8/';
const SHORT = { months: 'short_time_months', pay: 'short_time_pay', cost: 'short_time_company_pay', dues: 'short_time_company_contributions', reach: 'short_time_reach' };
const TICKETS = {
  2343: ['early_exit_retire_share', 'early_exit_retire_years', 'early_exit_disabled_share', 'early_exit_disabled_years', 'pension_age', 'pension_replacement'],
  2344: ['displaced_per_year', 'job_tenure_years', 'notice_months', 'severance_months', 'work_open_by_law'],
  2346: Object.values(SHORT),
  2357: ['rent_running_rule', 'rent_level_months', 'rent_rise_cap_3y', 'rent_contract_months', 'rent_regular_rises', 'tenants_moved_share'],
  2358: ['business_lease_left', 'business_lease_years', 'place_empty_months', 'sector_place_empty_months', 'office_vacancy'],
};
/** Records of the same indicators that other tasks hold. */
const ELSEWHERE = f =>
  (f.source_id === 'ours_fill' && f.indicator !== SHORT.months) ||
  (f.indicator === 'office_vacancy' && !['TWN', 'WLD'].includes(f.iso3));
const edition = await review(Object.values(TICKETS).flat(), 'dev-2', '2027-01-02');
const rates = await review(['benefit_replacement', 'company_contribution_rate', 'worker_contribution_rate', 'gdp'], 'dev-2', '2027-01-02');
const open = edition.facts.filter(f => !ELSEWHERE(f) && edition.state(f) !== 'current');
const findings = [];
const diagnostics = {};
const has = (...names) => names.every(name => existsSync(RAW + name));
const json = name => JSON.parse(readFileSync(RAW + name, 'utf8'));
const table = content => {
  const text = content.charCodeAt(0) === 65279 ? content.slice(1) : content;
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.map(line => Object.fromEntries(parseLine(line).map((v, i) => [names[i], v])));
};
const csv = name => table(readFileSync(RAW + name, 'utf8'));
const run = (program, ...rest) => execFileSync(program, rest, { encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] });
const LETTERS = { '&auml;': 'ä', '&ouml;': 'ö', '&uuml;': 'ü', '&szlig;': 'ß', '&nbsp;': ' ', '&amp;': '&' };
const plain = text =>
  text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:[aou]uml|szlig|nbsp|amp);/g, letter => LETTERS[letter])
    .replace(/&#(\d{2,4});/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ');
/** The words of a page or a PDF on one line. */
const words = (name, encoding = 'utf-8') =>
  name.endsWith('.pdf') ? plain(run('pdftotext', RAW + name, '-')) : plain(new TextDecoder(encoding).decode(readFileSync(RAW + name)));
/** Without spaces, so that a line break in a PDF doesn't hide a passage. */
const tight = text => text.replace(/\s+/g, '').replace(/[’‘]/g, "'");
const leave = (fact, why) => findings.push({ id: key(fact), why });
/** Puts a check on a record when the second value is the same after rounding. A difference is listed and nothing is written. */
function compare(fact, second, rounded, note, options = {}) {
  if (second === undefined || !Number.isFinite(second)) {
    leave(fact, 'not in the table, or kept back there');
  } else if (!options.result && Math.abs(rounded - Number(fact.value)) > 1e-12) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second: rounded });
  } else {
    edition.add(fact, second, note, { rounded, ...options });
  }
}
const of = (...names) => open.filter(f => names.includes(f.indicator));
const reread = { check: 'source_reread' };
/** A record that rests on words: every passage has to stand in the text. */
function quoted(fact, name, passages, second, note, options) {
  const [file, encoding] = [name].flat();
  const text = has(file) ? tight(words(file, encoding)) : '';
  const missing = passages.find(q => !text.includes(tight(q)));
  if (missing) {
    leave(fact, 'not found in ' + file + ': ' + missing);
  } else {
    compare(fact, second, rules.digits(second, 4), note, options);
  }
}

// ---- 2343, leaving work early and pensions
const income = has('wb_countries.json') ? new Map(json('wb_countries.json')[1].map(c => [c.id, c.incomeLevel.id])) : new Map();
const pension = new Map();
if (has('dps.csv')) {
  const both = Map.groupBy(
    csv('dps.csv').filter(r => r.MEASURE === 'CRPLF22' && r.TIME_PERIOD === '2024' && ['M', 'F'].includes(r.SEX)),
    r => r.REF_AREA,
  );
  for (const [iso3, rows] of both) {
    if (new Set(rows.map(r => r.SEX)).size === 2 && rows.length === 2) {
      pension.set(iso3, rules.mean(rows.map(r => Number(r.OBS_VALUE))));
    }
  }
  const members = [...pension].filter(([iso3]) => income.has(iso3));
  const donors = iso3 => {
    const alike = members.filter(([other]) => income.get(other) === income.get(iso3)).map(([, age]) => age);
    return alike.length >= 3 ? alike : members.map(([, age]) => age);
  };
  diagnostics.pensionCountries = members.length;
  for (const fact of edition.facts.filter(f => ['pension_age', 'early_exit_retire_years'].includes(f.indicator) && !pension.has(f.iso3))) {
    pension.set(fact.iso3 + ' filled', rules.median(donors(fact.iso3)));
  }
  for (const fact of of('pension_age')) {
    const own = fact.quality === 'modelled';
    const second = pension.get(own ? fact.iso3 : fact.iso3 + ' filled');
    compare(
      fact,
      second,
      second && rules.fixed(second, 2),
      own
        ? 'We took the mean of men and women again. It is the age at which someone who began at 22 gets a full pension today, not the age at which people do stop'
        : 'We worked out the median of the countries at the same income level again, or of all where there are fewer than three. It tests the sum. Nobody has told us the age in this country',
      own ? reread : {},
    );
  }
}
if (has('prr.csv')) {
  const kept = new Map(csv('prr.csv').filter(r => r.MEASURE === 'GPRR100' && r.SEX === 'M' && r.OPTIONALITY === 'M' && r.TIME_PERIOD === '2024').map(r => [r.REF_AREA, Number(r.OBS_VALUE) / 100]));
  for (const fact of of('pension_replacement')) {
    const second = kept.get(fact.iso3);
    compare(fact, second, second && rules.fixed(second, 4), 'We read the table again: a man on average pay with a full career, before tax, in the pensions that everybody must join. Women and people who leave early often get less', reread);
  }
}
if (has('ilo_age.csv.gz') && pension.size) {
  const surveys = new Map();
  for (const r of table(gunzipSync(readFileSync(RAW + 'ilo_age.csv.gz')).toString())) {
    const band = /^AGE_5YRBANDS_Y(.+)$/.exec(r.classif1)?.[1];
    if (r.sex === 'SEX_T' && rules.FIVE_YEARS.includes(band) && r.obs_value !== '') {
      const id = [r.ref_area, r.source, r.time].join('|');
      surveys.set(id, { ...surveys.get(id), [band]: Number(r.obs_value) });
    }
  }
  const whole = new Map([...surveys].filter(([, by]) => rules.FIVE_YEARS.every(b => by[b] !== undefined)).map(([id, by]) => [id, rules.FIVE_YEARS.map(b => by[b])]));
  // Retirement and disability by age at the job loss in the United States, as in model/effects/earlyExit.ts, rounded to four places.
  const US = { retire: [0.0005, 0.0085, 0.0645, 0.219, 0.4013], disabled: [0.0124, 0.0329, 0.0313, 0.0309, 0.015] };
  const HALF = 0.00005;
  const people = new Map();
  const older = [];
  let widest = 0;
  for (const fact of edition.facts.filter(f => f.indicator.startsWith('early_exit_') && f.iso3 !== 'WLD' && f.source_id === 'cps_dws_2026')) {
    const [, source, year] = /survey ([A-Z]{2}:\d+), (\d{4})/.exec(fact.locator) ?? [];
    const row = whole.get([fact.iso3, source, year].join('|'));
    if (row) {
      people.set(fact.iso3, row.reduce((a, b) => a + b, 0));
    }
    if (!open.includes(fact)) {
      continue;
    }
    if (fact.indicator === 'early_exit_retire_share' && [...whole.keys()].some(id => id.startsWith(fact.iso3 + '|') && Number(id.slice(-4)) > Number(year))) {
      older.push(fact.iso3);
    }
    const ages = row && rules.agesOf(row);
    const [, , route, what] = fact.indicator.split('_');
    const shares = US[route];
    const age = pension.get(fact.iso3) ?? pension.get(fact.iso3 + ' filled');
    const named = /pension age ([\d.]+)/.exec(fact.locator)?.[1];
    if (!ages) {
      leave(fact, 'the survey and year named have no full set of ages');
      continue;
    }
    if (what === 'years' && !(Math.abs(age - Number(named)) <= 0.0501)) {
      leave(fact, 'the pension age named is ' + named + ', and we find ' + age);
      continue;
    }
    const result = list => (what === 'share' ? rules.leaving(ages, list) : rules.yearsToPension(ages, list, age));
    const second = result(shares);
    const [low, high] = rules.withRounded(shares, HALF, result);
    const step = 0.5 * 10 ** -(what === 'share' ? 4 : 2) + 1e-9;
    const ours = Number(fact.value);
    if (!(ours >= low - step && ours <= high + step)) {
      findings.push({ id: key(fact), why: 'outside what rounding allows', ours, second, low, high });
      continue;
    }
    widest = Math.max(widest, Math.abs(second / ours - 1));
    compare(
      fact,
      second,
      ours,
      what === 'share'
        ? 'We weighted the American shares by age, as we print them, with people at work by age in the survey named. They are printed with four digits, and the record lies within what that rounding allows. It tests the weighting. Nobody has counted it in this country, and we couldn’t count the American shares again'
        : 'We worked out the years from each age group to the pension age again, with the American shares as we print them. The record lies within what their rounding allows. It counts people who left for good, not those out of work for a time. Nobody has counted it in this country',
    );
  }
  diagnostics.earlyExit = { countries: people.size, newerSurveys: older, widest };
  for (const fact of of('early_exit_retire_years', 'early_exit_disabled_years').filter(f => f.iso3 === 'WLD')) {
    const mine = edition.facts.filter(f => f.indicator === fact.indicator && people.has(f.iso3));
    const second = mine.reduce((a, f) => a + Number(f.value) * people.get(f.iso3), 0) / mine.reduce((a, f) => a + people.get(f.iso3), 0);
    diagnostics['world ' + fact.indicator] = { countries: mine.length, second };
    compare(fact, second, rules.fixed(second, 2), 'We took the mean of the ' + mine.length + ' countries again, each weighted by its people at work. It is a mean of estimates');
  }
}

// ---- 2344, time in the job, notice, severance and work that anybody may do
const LEVEL = { 'High income': 'HIC', 'Upper-middle income': 'UMC', 'Lower-middle income': 'LMC', 'Low income': 'LIC' };
const regions = new Map(
  readdirSync('model/countries')
    .map(name => readFileSync('model/countries/' + name, 'utf8'))
    .flatMap(text => {
      const [iso3, region] = [/code: '(\w{3})'/, /region: '([^']+)'/].map(at => at.exec(text)?.[1]);
      return iso3 && region ? [[iso3, region]] : [];
    }),
);
/** Whether a country is of the group that a filled record names: levels of income, and a region before them. */
function alike(iso3, group) {
  const names = group.split(/, | or /);
  const levels = names.filter(name => LEVEL[name]).map(name => LEVEL[name]);
  const places = names.filter(name => !LEVEL[name] && name !== 'all countries');
  return (!levels.length || levels.includes(income.get(iso3))) && places.every(place => regions.get(iso3) === place);
}
if (has('ten_ave.csv', 'ten_dis.csv', 'ten_jpn.csv')) {
  const gather = (names, fits) => {
    const found = new Map();
    for (const r of names.flatMap(csv)) {
      if (r.SEX === '_T' && r.AGE === '_T' && r.OBS_VALUE !== '' && fits(Number(r.OBS_VALUE))) {
        const id = [r.REF_AREA, r.MEASURE, r.TIME_PERIOD].join('|');
        found.set(id, { ...found.get(id), [r.TENURE]: Number(r.OBS_VALUE) });
      }
    }
    return found;
  };
  const average = gather(['ten_ave.csv'], v => v > 0);
  const counted = gather(['ten_dis.csv', 'ten_jpn.csv'], () => true);
  const employees = 'TENURE_EMP_DEP';
  const last = (map, iso3, who, fits) =>
    [...map].filter(([id, by]) => id.startsWith(iso3 + '|' + who + '|') && fits(by, id)).toSorted(([a], [b]) => (a < b ? -1 : 1)).at(-1);
  const full = by => rules.STEPS.every(s => by?.[s] > 0);
  const both = [...new Set([...average.keys()].map(id => id.slice(0, 3)))].flatMap(iso3 => {
    const found = last(average, iso3, employees, (by, id) => by._T > 0 && rules.STEPS.slice(1).every(s => by[s] > 0) && full(counted.get(id)));
    if (!found) {
      return [];
    }
    const [years, people] = [found[1], counted.get(found[0])];
    // Under a year the average is put together from three shorter spans. The middle of a span stands in where it isn't published.
    const spans = [['M_LT1', 0.04], ['M_1T5', 0.25], ['M_6T11', 0.7]];
    const under = spans.reduce((a, [s, middle]) => a + (people[s] ?? 0) * (years[s] ?? middle), 0) / people.M_LT12;
    return [{ ...years, M_LT12: under }];
  });
  const usual = Object.fromEntries(rules.STEPS.map(s => [s, rules.median(both.map(y => y[s]))]));
  diagnostics.tenure = { countriesWithBoth: both.length, usual };
  for (const fact of of('job_tenure_years')) {
    if (fact.source_id === 'oecd_tenure_bands') {
      const found = last(counted, fact.iso3, fact.iso3 === 'JPN' ? 'TENURE_EMP' : employees, full);
      const second = found && rules.yearsFromSteps(found[1], usual);
      compare(fact, second, second && rules.fixed(second, 2), 'We multiplied the part of the people in each length of time by the middle value of the ' + both.length + ' countries that publish both. It is time in the job so far, among people who have one, and not how long a job lasts');
    } else if (fact.quality === 'measured' && fact.source_id === 'oecd_job_tenure') {
      const found = last(average, fact.iso3, employees, by => by._T > 0);
      const second = found?.[0].endsWith(fact.year) ? found[1]._T : undefined;
      compare(fact, second, second && rules.fixed(second, 3), 'We read the table again: employees of all ages, men and women, the newest year with a number. It is time in the job so far, among people who have one', reread);
    } else if (fact.quality === 'estimated') {
      const [, count, group, list] = /^Median of (\d+) countries \(([^)]+)\)\. (.+)$/.exec(fact.locator);
      const donors = list.split(', ');
      const fits = donors.length === Number(count) && [fact.iso3, ...donors].every(iso3 => alike(iso3, group));
      const second = fits ? rules.median(donors.map(iso3 => Number(edition.known(iso3, 'job_tenure_years', '')?.value))) : undefined;
      compare(fact, second, second && rules.fixed(second, 2), 'We worked out the median of the countries named again and looked up that they are at the same income level, where the record says so. It tests the sum. Nobody has counted it in this country');
    } else {
      leave(fact, 'the survey file is in fixed columns, and the archive has no list of which column is which');
    }
  }
}
if (has('ew_panel.xlsx')) {
  const [, , names, ...rows] = readXlsx(RAW + 'ew_panel.xlsx', 'xl/worksheets/sheet2.xml');
  const column = (what, years) => names.findIndex(n => n.startsWith(what) && n.includes('with ' + years + ' year'));
  const allowed = names.findIndex(n => n.startsWith('Dismissal due to redundancy allowed by law?'));
  const WORDS = { notice_months: 'Notice period for redundancy dismissal', severance_months: 'Severance pay for redundancy dismissal' };
  const last = rows.filter(r => r[2] === '2020' && r[allowed] === 'Yes' && income.has(r[1]));
  for (const fact of of('notice_months', 'severance_months')) {
    const [, count, level] = /^Highest of (\d+) countries: (.+)$/.exec(fact.locator);
    const at = column(WORDS[fact.indicator], fact.category.slice(1));
    const weeks = last.filter(r => alike(r[1], level) && r[at] !== '').map(r => Number(r[at])).filter(Number.isFinite);
    const second = weeks.length ? Math.max(...weeks) / (52 / 12) : undefined;
    diagnostics[fact.indicator + ', ' + level] = { named: Number(count), found: weeks.length };
    compare(fact, second, second && rules.fixed(second, 3), 'We took the highest of ' + weeks.length + ' countries at the same income level in the World Bank’s own table of 2020, where the law lets a company lay off one worker. It is what a law grants after that many years, turned from weeks of pay into months. That the highest stands for a country which allows no such layoff is a guess');
  }
}
const OPEN_WORK = {
  'JPN/health_carers': ['jpn_care.pdf', '無資格でも介護施設で働くことはできます', 'The text says that people without a qualification may work in a care home. A short course follows within a year'],
  'KEN/child_carers': ['ken_care.pdf', 'is not regulated by requirements such as mandatory registration, licensing', 'The policy paper says that private care of small children isn’t regulated. It describes what is, and sets no right'],
  'MEX/health_carers': ['mex_care.pdf', 'preferentemente una vez al año', 'The norm asks homes to train their staff, and lists no diploma that a carer must hold. That none is needed is our reading of its silence'],
  'GBR/child_carers': ['gbr_early.pdf', 'can only work as an unqualified member of staff in an early years setting', 'The rules name unqualified staff as allowed. How many of them there may be is limited by the staff with a diploma. England only'],
  'GBR/health_carers': ['gbr_care.html', 'suitably qualified, competent, skilled and experienced', 'The rule asks an employer for suitably qualified and competent staff and names no diploma. That anybody may begin is our reading, not its words. England only'],
};
for (const fact of of('work_open_by_law')) {
  const [name, passage, note] = OPEN_WORK[fact.iso3 + '/' + fact.category];
  quoted(fact, name, [passage], 1, note, reread);
}
for (const fact of of('displaced_per_year')) {
  leave(fact, 'needs the surveys of January 2020, 2022 and 2026, and the archive has only that of 2024');
}

// ---- 2346, shorter hours
if (has('short_time')) {
  const pages = new Map();
  const page = name => {
    if (!pages.has(name)) {
      const [file, encoding] = FILES[name];
      pages.set(name, file.endsWith('.json') ? json('short_time/' + file) : words('short_time/' + file, encoding));
    }
    return pages.get(name);
  };
  /** Everything that the tables of the European Union say on one country. */
  const union = name => {
    const sheets = page('missoc');
    const column = cell => cell.replace(/\d/g, '');
    const mine = column(sheets.Worksheet[2].find(([, country]) => country === name)[0]);
    return Object.values(sheets).flat(2).filter(([cell]) => column(cell) === mine).map(([, text]) => text).join(' ');
  };
  const NAMES = { AUT: 'Austria', BEL: 'Belgium', BGR: 'Bulgaria', HRV: 'Croatia', CYP: 'Cyprus', CHE: 'Switzerland', DEU: 'Germany', DNK: 'Denmark', ESP: 'Spain', EST: 'Estonia', FIN: 'Finland', FRA: 'France', GRC: 'Greece', HUN: 'Hungary', IRL: 'Ireland', ISL: 'Iceland', ITA: 'Italy', LIE: 'Liechtenstein', LTU: 'Lithuania', LUX: 'Luxembourg', LVA: 'Latvia', MLT: 'Malta', NLD: 'The Netherlands', POL: 'Poland', PRT: 'Portugal', ROU: 'Romania' };
  const rate = (iso3, id, category) => Number(rates.known(iso3, id, category)?.value);
  for (const fact of of(...Object.values(SHORT))) {
    const why = UNTESTED[fact.iso3 + '/' + fact.indicator];
    const line = RULES[fact.iso3]?.find(([what]) => SHORT[what] === fact.indicator);
    if (fact.source_id === 'ours_fill' || why || !line) {
      leave(fact, why ?? (line ? 'not read' : 'a nought where no law was read, and nothing to compare it with'));
      continue;
    }
    const [, value, where, note, result] = line;
    const text = where.text === 'missoc' ? union(NAMES[fact.iso3]) : page(where.text);
    if (!tight(text).includes(tight(where.words))) {
      leave(fact, 'the passage isn’t in the text: ' + where.words);
      continue;
    }
    const second = value({
      benefit: rate(fact.iso3, 'benefit_replacement', ''),
      company: rate(fact.iso3 === 'LIE' ? 'CHE' : fact.iso3, 'company_contribution_rate', 's1'),
      worker: rate(fact.iso3, 'worker_contribution_rate', 's1'),
    });
    compare(fact, second, rules.digits(second, 4), note, { ...(fact.quality === 'measured' ? reread : {}), ...(result ? { result } : {}) });
  }
}

// ---- 2357, rents
if (has('ph61.xlsx')) {
  const NAMES = { AUS: 'Australia', AUT: 'Austria', BEL: 'Belgium', BGR: 'Bulgaria', BRA: 'Brazil', CAN: 'Canada', CHE: 'Switzerland', CHL: 'Chile', COL: 'Colombia', CRI: 'Costa Rica', CYP: 'Cyprus', CZE: 'Czechia', DEU: 'Germany', DNK: 'Denmark', ESP: 'Spain', EST: 'Estonia', FIN: 'Finland', FRA: 'France', GBR: 'United Kingdom (England)', GRC: 'Greece', HRV: 'Croatia', HUN: 'Hungary', IRL: 'Ireland', ISL: 'Iceland', ISR: 'Israel', ITA: 'Italy', JPN: 'Japan', KOR: 'Korea', LTU: 'Lithuania', LUX: 'Luxembourg', LVA: 'Latvia', MEX: 'Mexico', MLT: 'Malta', NLD: 'Netherlands', NOR: 'Norway', NZL: 'New Zealand', PER: 'Peru', POL: 'Poland', PRT: 'Portugal', ROU: 'Romania', SVK: 'Slovak Republic', SVN: 'Slovenia', SWE: 'Sweden', TUR: 'Türkiye', USA: 'United States' };
  const clean = cell => cell.replace(/\s+/g, ' ').trim();
  const [control, leases] = ['sheet1', 'sheet2'].map(s => new Map(readXlsx(RAW + 'ph61.xlsx', 'xl/worksheets/' + s + '.xml').map(row => [clean(row[0]), row.map(clean)])));
  for (const fact of of('rent_regular_rises')) {
    const said = control.get(NAMES[fact.iso3])?.[4];
    const second = { 'Yes.': 1, 'No.': 0 }[said];
    compare(fact, second, second, 'The cell says “' + said + '” under regular rent increases, for private landlords in 2023. It says whether rents may rise at regular times, and not by how much or how many do', reread);
  }
  const SHORTER = { ITA: '. Free contracts run four years and four more, so the record takes the shorter kind', BEL: '. Shorter leases exist too', POL: '. The record takes the shorter end' };
  for (const fact of of('rent_contract_months')) {
    const said = leases.get(NAMES[fact.iso3])?.[2] ?? '';
    const second = rules.leaseMonths(said);
    compare(fact, second, second, 'The OECD writes “' + said + '” as the typical shortest length. We took the first length named, for private landlords' + (SHORTER[fact.iso3] ?? ''), reread);
  }
  for (const fact of of('rent_running_rule').filter(f => f.source_id === 'oecd_ph61')) {
    const row = control.get(NAMES[fact.iso3]);
    const lease = leases.get(NAMES[fact.iso3])?.[2];
    const rule = rules.rentRule(row[5], lease);
    const passage = /"([^"]+)"/.exec(fact.note)?.[1];
    const there = rule === 'contract_end' ? lease : passage && row[5].includes(passage);
    compare(
      fact,
      there && rule === fact.category ? 1 : undefined,
      1,
      rule === 'contract_end'
        ? 'We sorted the words of the OECD again. It names no rule for tenants who stay, and a typical lease of ' + lease + '. That the rent then stands until the lease ends is our reading' + (row[4] === 'Yes.' ? '. The same table answers yes to regular rent increases, which speaks against it' : '')
        : 'We sorted the words of the OECD on the rent of a tenant again, and they stand in the row of this country. That all leases follow this one rule is a guess, since the table gives no shares',
    );
  }
}
for (const fact of of('rent_running_rule').filter(f => f.source_id === 'ecb_rents_2019')) {
  quoted(fact, 'ecb2019.html', ['In France and Italy, rent increases cannot usually exceed, respectively, a rent reference index'], 1, 'The European Central Bank names an index as the limit for the rent of a tenant who stays. That every landlord goes up to it is a guess');
}
const GERMANY = { local_level: 0.92, prices: 0.026, steps: 0.03, other: 1 - 0.92 - 0.026 - 0.03 };
for (const fact of of('rent_running_rule').filter(f => f.source_id === 'iw_index_leases_2025')) {
  const note = fact.category === 'other' ? 'What is left when the three kinds named are taken off' : 'We read the share of the tenants asked in 2024 again. They are leases that run now, not only new ones';
  quoted(fact, 'iw2025.pdf', ['92,0', '2,6', '3,0'], GERMANY[fact.category], note, reread);
}
for (const fact of of('rent_level_months')) {
  quoted(fact, ['bgb558.html', 'windows-1252'], ['in den letzten sechs Jahren'], 72, 'Section 558, paragraph 2 of the civil code: rents agreed or changed in the last six years make up the usual local rent', reread);
}
for (const fact of of('rent_rise_cap_3y')) {
  quoted(fact, ['bgb558.html', 'windows-1252'], ['innerhalb von drei Jahren', 'nicht um mehr als 20 vom Hundert'], 0.2, 'Section 558, paragraph 3 of the civil code: no more than a fifth within three years, for a tenant who stays. 15% where a state has named the area as short of homes. New leases fall under other rules', reread);
}
const statReader = file => {
  const { id, size, dimension, value } = json(file);
  return codes => {
    let at = 0;
    for (const [i, name] of id.entries()) {
      const { index } = dimension[name].category;
      const spot = codes[name] === undefined && size[i] === 1 ? 0 : index[codes[name]];
      if (spot === undefined) {
        return undefined;
      }
      at = at * size[i] + spot;
    }
    return value[at] ?? undefined;
  };
};
if (has('hcmp05.json')) {
  const cell = statReader('hcmp05.json');
  for (const fact of of('tenants_moved_share').filter(f => f.source_id === 'eurostat_ilc_hcmp05')) {
    const [, geo] = /^ilc_hcmp05, (\w\w), 2012/.exec(fact.locator);
    const inFive = cell({ tenure: 'RENT_MKT', deg_urb: 'TOTAL', geo, time: '2012' });
    const second = inFive === undefined ? undefined : rules.movedInYear(inFive / 100);
    compare(fact, second, second && rules.digits(second, 4), 'We turned the ' + inFive + '% who had moved in within five years into a yearly share, as if the same part moved each year. Someone who moved twice counts once, so the true share is likely higher. The survey is of 2012, for tenants at market rents');
  }
}
for (const fact of of('tenants_moved_share').filter(f => f.source_id === 'us_census_mobility')) {
  const found = has('cps_a4.xlsx') && readXlsx(RAW + 'cps_a4.xlsx').some(r => r.includes('16337') && r.includes('101024'));
  const second = found ? 16337 / 101024 : undefined;
  compare(fact, second, second && rules.digits(second, 4), 'People in rented homes who lived in another home a year before, over all people in rented homes. It counts people, not leases', reread);
}

// ---- 2358, leases, open places and offices
if (has('33100817.zip')) {
  const rows = table(run('unzip', '-p', RAW + '33100817.zip', '33100817.csv'));
  const LENGTH = { business_lease_years: 'Average length of lease, in years', business_lease_left: 'Average length remaining on lease, in years' };
  const KIND = 'Business characteristics';
  const SPAN = 'Total length of lease at time of signing and length remaining on lease';
  for (const fact of of('business_lease_years', 'business_lease_left').filter(f => f.source_id === 'statcan_leases')) {
    const code = /NAICS ([\d-]+)/.exec(fact.locator)?.[1];
    const named = code ? '[' + code + ']' : '(NAICS), all industries';
    const mine = rows.filter(r => r.GEO === 'Canada' && r[SPAN] === LENGTH[fact.indicator] && r[KIND].endsWith(named));
    const second = mine.length === 1 && mine[0].VALUE !== '' ? Number(mine[0].VALUE) : undefined;
    const what = fact.indicator === 'business_lease_left' ? 'We read the years still to run, and not those signed for' : 'We read the years signed for, and not those still to run';
    compare(fact, second, second, what + (fact.iso3 === 'CAN' ? '. Businesses in Canada that rent, in 2024' : '. That Canada stands for other countries is a guess that this can’t test'), reread);
  }
}
const LAWS = {
  arg_civil_code: [['arg.html', 'windows-1252'], ['para los restantes destinos será de tres (3) años'], () => 3, 'The code sets three years where a contract names no time. A tenant may leave sooner at a price, so this is no time that binds'],
  fra_lease_page: ['fra.html', ['9 ans'], () => 3, 'A lease is signed for nine years and the tenant may leave every three. The record takes the three'],
  ita_lease_law: ['ita.html', ['sei anni', 'nove anni'], f => (f.category === 'hotels' ? 9 : 6), 'Article 27 of the law of 1978: six years, and nine for hotels. Theatres are bound for nine too, while the record of arts and sport has six for all of them'],
  nld_lease_page: ['nld.html', ['5 jaar'], () => 5, 'The first span of a lease for shops, cafés and hotels is five years. Offices and factories aren’t under this rule'],
};
for (const fact of of('business_lease_years').filter(f => LAWS[f.source_id])) {
  const [name, passages, years, note] = LAWS[fact.source_id];
  quoted(fact, name, passages, years(fact), note, reread);
}
if (has('jvs.json', 'starts.json')) {
  const [places, starts] = ['jvs.json', 'starts.json'].map(statReader);
  const quarters = Object.keys(json('jvs.json').dimension.time.category.index);
  const TWO = { AUT: 'AT', BEL: 'BE', BGR: 'BG', CHE: 'CH', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', ESP: 'ES', EST: 'EE', FIN: 'FI', FRA: 'FR', GBR: 'UK', GRC: 'EL', HRV: 'HR', HUN: 'HU', IRL: 'IE', ISL: 'IS', ITA: 'IT', LTU: 'LT', LUX: 'LU', LVA: 'LV', MKD: 'MK', MLT: 'MT', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SVK: 'SK', SVN: 'SI', SWE: 'SE', TUR: 'TR' };
  for (const fact of of('place_empty_months').filter(f => f.source_id === 'eurostat_open_places')) {
    const geo = TWO[fact.iso3];
    const [, branch] = /NACE (\S+?),/.exec(fact.locator);
    const count = Number(/mean of (\d+) quarters/.exec(fact.locator)[1]);
    const sizes = ['TOTAL', 'GE10'].map(sizeclas =>
      rules.emptyMonths(
        quarters.map(time => ({ year: time.slice(0, 4), open: places({ nace_r2_1: branch, sizeclas, geo, time }), started: 1000 * starts({ geo, time }), span: 3 })),
      ),
    );
    // Some countries ask only workplaces of ten and more, and the record then says so.
    const mine = sizes[0].count ? sizes[0] : sizes[1];
    compare(fact, mine.months, mine.count === count ? rules.digits(mine.months, 3) : NaN, 'We divided the open places of each quarter by the people who start in a month and took the mean of ' + mine.count + ' quarters. Places are counted on a day or as a mean and starts over three months, so it is a stock over a flow, and not a time that anybody measured');
  }
}
if (has('ca_vac_ind.zip', 'ca_ten_ind.zip')) {
  const asked = of('place_empty_months', 'sector_place_empty_months').filter(f => f.source_id === 'statcan_open_places');
  const ids = [...new Set(asked.flatMap(f => f.locator.match(/v\d{5,}/g)))];
  const series = new Map();
  for (const [name, member] of [['ca_vac_ind.zip', '14100372.csv'], ['ca_ten_ind.zip', '14100054.csv']]) {
    const lines = ids.length ? run('sh', '-c', 'unzip -p "$0" "$1" | LC_ALL=C grep -a -E "REF_DATE|$2"', RAW + name, member, ids.join('|')) : 'VALUE';
    for (const r of table(lines).filter(r => r.VALUE !== '')) {
      series.set(r.VECTOR + '|' + r.REF_DATE, Number(r.VALUE));
    }
  }
  const months = [...new Set([...series.keys()].map(id => id.split('|')[1]))].filter(m => m >= '2015').toSorted();
  for (const fact of asked) {
    const [top, bottom] = fact.locator.split(' over a third of ').map(part => part.match(/v\d{5,}/g));
    const add = (list, month) => list.reduce((a, v) => a + (series.get(v + '|' + month) ?? NaN), 0);
    const mine = rules.emptyMonths(months.map(month => ({ year: month.slice(0, 4), open: add(top, month), started: 1000 * add(bottom, month), span: 3 })));
    const count = Number(/mean of (\d+) months/.exec(fact.locator)[1]);
    compare(fact, mine.months, mine.count === count ? rules.digits(mine.months, 3) : NaN, 'We divided the open places of each month by a third of the people who had been in their job for one to three months, and took the mean of ' + mine.count + ' months. People who started and left at once are missing, so places may fill faster');
  }
}
for (const fact of of('place_empty_months', 'sector_place_empty_months').filter(f => f.source_id === 'nber_16265')) {
  const days = fact.category === '' ? 20 : 35.4;
  const second = days / 26;
  compare(fact, has('nber.pdf') && words('nber.pdf').includes(days.toFixed(1)) ? second : undefined, rules.digits(second, 3), 'Table 3 of the paper: ' + days + ' working days on average from 2001 to 2006, over 26 in a month. It is worked out with a model of hiring by day, and it is old');
}
for (const fact of of('sector_place_empty_months').filter(f => f.source_id === 'skills_for_care_2026')) {
  const empty = [7.1, 6.8, 10.4, 9.7, 8.2, 7, 6.2];
  const started = [37.5, 35.1, 32.1, 33.6, 31.4, 28.2, 26.4];
  const second = rules.mean(empty.map((e, i) => rules.emptyOverFilled(e / 100) / (started[i] / 100 / 12)));
  const there = has('sfc.pdf') && [...empty, ...started].every(n => words('sfc.pdf').includes(n.toFixed(1) + '%'));
  compare(fact, there ? second : undefined, rules.digits(second, 3), 'We read the seven years in charts 3 and 6 again and divided places empty for each filled one by the people who start in a month. Vacancies are those of the whole sector, starts only those of independent employers');
}
for (const fact of of('place_empty_months', 'sector_place_empty_months').filter(f => f.source_id === 'mhlw_employment_trends')) {
  leave(fact, 'changed on another branch, so it is checked there');
}
for (const fact of of('office_vacancy')) {
  const parts = edition.facts.filter(f => f.indicator === 'office_vacancy' && f.iso3 !== 'WLD');
  if (fact.iso3 === 'TWN') {
    const second = rules.median(/median of (.+)$/.exec(fact.locator)[1].split(', ').map(iso3 => Number(parts.find(f => f.iso3 === iso3).value)));
    compare(fact, second, second, 'We took the middle of the four neighbours named again. It is floor space that stands empty, over all office space. Nobody has counted it in this country');
  } else {
    const sized = parts.filter(f => rates.known(f.iso3, 'gdp'));
    const size = f => Number(rates.known(f.iso3, 'gdp').value);
    const second = sized.reduce((a, f) => a + Number(f.value) * size(f), 0) / sized.reduce((a, f) => a + size(f), 0);
    diagnostics.offices = { countries: sized.length, second };
    compare(fact, second, rules.fixed(second, 4), 'We took the mean of ' + sized.length + ' countries again, each weighted by its GDP. Only three of them are published, and the others are our estimates');
  }
}

const count = list => Object.fromEntries([...Map.groupBy(list, x => x)].map(([name, all]) => [name, all.length]).toSorted());
const reviewed = new Set(edition.checks.map(key));
for (const [ticket, names] of Object.entries(TICKETS)) {
  const mine = open.filter(f => names.includes(f.indicator));
  const left = mine.filter(f => !reviewed.has(key(f)));
  console.log(ticket, 'open', mine.length, 'checked', mine.length - left.length);
  console.log('  left', JSON.stringify(count(left.map(f => f.indicator + ' ' + f.source_id + (f.quality === 'estimated' ? ' (estimated)' : '')))));
}
console.log(JSON.stringify(diagnostics));
console.log('Left, by reason', JSON.stringify(count(findings.map(f => f.why)), null, 1));
for (const f of process.argv.includes('--detail') ? findings : findings.filter(f => f.ours !== undefined)) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
