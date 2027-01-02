// A second reading of contracts with an end date, the full-time week, mining, empty places in Japan and years in the job.
// node scripts/data/review_jobs_again.mjs [--write] [--verify] [--detail]
// The files lie in data/raw/g13, see docs/research/review_jobs_again.md. Without one its records stay open.
import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { createGunzip, gunzipSync } from 'node:zlib';
import { parseLine } from './lib/csv.mjs';
import { surveysOf } from './lib/hours-bands.mjs';
import * as shares from './lib/jobs-and-industries.mjs';
import * as sums from './lib/jobs-again.mjs';
import { tells } from './lib/per-worker.mjs';
import { japanReports } from './lib/places/japan_reports.mjs';
import { key, review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

const RAW = 'data/raw/g13/';
const WHO = ['dev-2', '2027-01-02'];
const byGroup = 'temporary_share_by_group';
const added = 'sector_value_added';
const working = 'employment_by_sector';
const empty = ['place_empty_months', 'sector_place_empty_months'];
const edition = await review([byGroup, 'full_time_hours', added, 'gdp_share_by_group', 'investment_share_by_group', ...empty, 'job_tenure_years'], ...WHO);
const given = await review([working, 'group_by_sector', 'employment_by_group', 'pay_by_group', 'temporary_share'], ...WHO);
const num = (iso3, indicator, category = '') => Number((edition.known(iso3, indicator, category) ?? given.known(iso3, indicator, category))?.value ?? Number.NaN);
const findings = [];
const summary = {};
const signed = { 2685: 0, 2686: 0, 2687: 0, 2688: 0, 2689: 0 };
const WANTED = { 2685: 291, 2686: 26, 2687: 16, 2688: 3, 2689: 2 };
const percent = (share, count = 4) => Number((100 * share).toPrecision(count)) + '%';
function compare(ticket, fact, second, fits, note, options = {}) {
  if (!fact || second === undefined || !Number.isFinite(second)) {
    findings.push({ id: fact && key(fact), why: 'not in the file, or the file is missing' });
  } else if (!fits(second, Number(fact.value))) {
    findings.push({ id: key(fact), why: 'differs', ours: Number(fact.value), second });
  } else {
    edition.add(fact, second, note, { ...options, rounded: Number(fact.value) });
    signed[ticket]++;
  }
}
const at = count => (second, ours) => sums.places(second, count) === ours;
const have = name => existsSync(RAW + name);
const json = name => (have(name) ? JSON.parse(readFileSync(RAW + name, 'utf8')) : undefined);

const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
const groups = readTable('data/taxonomy/groups.csv').map(g => g.id);
const kinds = readTable('data/taxonomy/sectors.csv').map(s => s.id);

// ---- Tables of the ILO and Eurostat
function ilo(name) {
  if (!have(name)) {
    return [];
  }
  const [head, ...lines] = gunzipSync(readFileSync(RAW + name)).toString('utf8').trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines
    .map(line => Object.fromEntries(parseLine(line).map((cell, i) => [names[i], cell])))
    .filter(r => r.ref_area !== 'WLD' && countries.has(r.ref_area) && (r.sex ?? 'SEX_T') === 'SEX_T' && r.obs_value !== '' && Number(r.obs_value) >= 0);
}
const twice = [];
/** The newest year of each country that has any of the cells, as a map from cell to number. */
function newest(rows, cellOf) {
  const found = new Map();
  for (const r of rows) {
    const cell = cellOf(r);
    const year = Number(r.time);
    if (!cell || year < (found.get(r.ref_area)?.year ?? 0)) {
      continue;
    }
    const held = found.get(r.ref_area);
    const entry = held?.year === year ? held : { year, cells: new Map() };
    if (entry.cells.has(cell) && entry.cells.get(cell) !== Number(r.obs_value)) {
      twice.push([r.ref_area, year, cell].join(' '));
    }
    entry.cells.set(cell, Number(r.obs_value));
    found.set(r.ref_area, entry);
  }
  return found;
}
const GEO = { EL: 'GRC', UK: 'GBR', AT: 'AUT', BA: 'BIH', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', TR: 'TUR' };
/** Each number of a Eurostat file with its codes. */
function eurostat(name) {
  const file = json(name);
  if (!file) {
    return [];
  }
  const codes = file.id.map(d => Object.entries(file.dimension[d].category.index).toSorted((a, b) => a[1] - b[1]).map(([code]) => code));
  return Object.entries(file.value).map(([place, value]) => {
    let left = Number(place);
    const row = { value };
    for (const [i, d] of [...file.id.entries()].toReversed()) {
      row[d] = codes[i][left % file.size[i]];
      left = Math.floor(left / file.size[i]);
    }
    return { ...row, iso3: GEO[row.geo] };
  });
}

// ---- 2685, jobs with an end date by kind of work
{
  const T = 'temporary_jobs/';
  const MAJORS = [...'123456789'];
  const SKILL = { 1: 'L34', 2: 'L34', 3: 'L34', 4: 'L2', 5: 'L2', 6: 'L2', 7: 'L2', 8: 'L2', 9: 'L1' };
  const groupOf = new Map(readTable('data/taxonomy/occupations.csv').flatMap(o => o.isco08.split(';').filter(code => /^\d\d$/.test(code)).map(code => [code, o.group])));
  const detail = newest(ilo(T + 'EMP_TEMP_SEX_OC2_NB_A.csv.gz'), r => /^OC2_ISCO08_(\d\d)$/.exec(r.classif1)?.[1]);
  /** For each of our groups, its workers in each large occupation. */
  const mixOf = cells => {
    const mix = new Map(groups.map(g => [g, new Map()]));
    for (const [code, people] of cells) {
      const into = mix.get(groupOf.get(code));
      if (into && code[0] !== '0') {
        into.set(code[0], (into.get(code[0]) ?? 0) + people);
      }
    }
    return mix;
  };
  const pooled = new Map();
  for (const { cells } of detail.values()) {
    const all = sums.sumOf([...cells.values()]);
    for (const [code, people] of cells) {
      pooled.set(code, (pooled.get(code) ?? 0) + people / all);
    }
  }
  const usualMix = mixOf(pooled);
  const mix = iso3 => (detail.has(iso3) ? mixOf(detail.get(iso3).cells) : usualMix);
  const large = r => /^OCU_(?:ISCO08|SKILL)_(\d|L1|L2|L34)$/.exec(r.classif1)?.[1];
  const workers = newest(ilo(T + 'EMP_TEMP_SEX_OCU_NB_A.csv.gz'), large);
  const employees = newest(ilo(T + 'EES_TEES_SEX_OCU_NB_A.csv.gz'), large);
  /** Of the workers in each group: how many there are, and the part of them with an employer. */
  const hired = (iso3, paid, all) => {
    const part = cell => (all.get(cell) > 0 && paid.has(cell) ? Math.min(1, paid.get(cell) / all.get(cell)) : undefined);
    const fine = MAJORS.some(m => all.get(m) > 0);
    const use = [...all.keys()].filter(cell => part(cell) !== undefined && (MAJORS.includes(cell) || (!fine && cell.startsWith('L'))));
    const everywhere = sums.sumOf(use.map(cell => paid.get(cell))) / sums.sumOf(use.map(cell => all.get(cell)));
    return new Map(
      [...mix(iso3)].map(([g, cells]) => {
        const pairs = [...cells].map(([m, people]) => [part(m) ?? part(SKILL[m]) ?? everywhere, people]);
        const people = sums.sumOf(pairs.map(([, n]) => n));
        return [g, { people, part: people > 0 ? sums.weighted(pairs) : everywhere }];
      }),
    );
  };

  // Europe has occupations: temporary, with an employer, and all
  const europe = new Map();
  const read = name => {
    const found = new Map();
    for (const { iso3, time, isco08, value } of eurostat(T + name)) {
      const id = iso3 + ' ' + time;
      found.set(id, (found.get(id) ?? new Map()).set(isco08.replace('OC', ''), value));
    }
    return found;
  };
  const [some, paid, all] = ['lfsa_etgais.json', 'lfsa_eegais.json', 'lfsa_egais.json'].map(read);
  for (const iso3 of Object.values(GEO)) {
    const id = [...some.keys()].filter(one => one.startsWith(iso3) && [some, paid, all].every(t => t.get(one)?.get('TOTAL') > 0)).toSorted().at(-1);
    if (!id) {
      continue;
    }
    const [t, p, a] = [some, paid, all].map(one => one.get(id));
    const seen = sums.sumOf([...t].filter(([m]) => m !== 'TOTAL').map(([, n]) => n));
    const hidden = MAJORS.filter(m => !t.has(m));
    const among = sums.sumOf(hidden.map(m => p.get(m) ?? 0));
    const ending = m => t.get(m) ?? (among > 0 ? (Math.max(0, t.get('TOTAL') - seen) * (p.get(m) ?? 0)) / among : 0);
    const withEmployer = hired(iso3, p, a);
    const byShare = new Map(
      [...mix(iso3)].map(([g, cells]) => {
        const pairs = [...cells].filter(([m]) => a.get(m) > 0).map(([m, people]) => [ending(m) / a.get(m), people]);
        return [g, pairs.length ? sums.weighted(pairs) : 0];
      }),
    );
    europe.set(iso3, { whole: t.get('TOTAL') / p.get('TOTAL'), ofWorkers: byShare, ofEmployees: new Map(groups.map(g => [g, withEmployer.get(g).part > 0 ? byShare.get(g) / withEmployer.get(g).part : 0])) });
  }

  // Elsewhere there are branches
  const NAMES = { agri: 'AGRICULTURE', mining: 'MINING', mfg_food: 'FOOD', mfg_light: 'TEXTILE WOOD', mfg_process: 'CHEMICAL', mfg_metal: 'METAL', mfg_elec_veh: 'ENGINEERING EQUIPMENT', utilities: 'UTILITIES', construction: 'CONSTRUCTION', wholesale: 'COMMERCE', retail: 'COMMERCE', transport: 'TRANSPORT', logistics: 'TRANSPORT', hotels: 'TOURISM', food_service: 'TOURISM', info_comms: 'MEDIA TELECOM', banking: 'FINANCE', insurance: 'FINANCE', real_estate: 'FINANCE', legal_account: 'FINANCE', prof_other: 'FINANCE', admin_support: 'FINANCE', public_admin: 'PUBLIC', education: 'EDUCATION', health: 'HEALTH', social_care: 'HEALTH', arts_sport: 'X', personal_household: 'X' };
  const contracts = newest(ilo(T + 'EES_TEES_SEX_IND_JBC_NB_A.csv.gz'), r => {
    const kind = /_(PERM|TEMP)$/.exec(r.classif2)?.[1];
    return kind && r.classif1.replace('IND_SECTOR_', '') + ' ' + kind;
  });
  const mines = new Map();
  for (const [iso3, { cells }] of contracts) {
    const ends = names => {
      const [temp, perm] = ['TEMP', 'PERM'].map(kind => sums.sumOf(names.split(' ').map(name => cells.get(name + ' ' + kind) ?? 0)));
      return temp + perm > 0 ? temp / (temp + perm) : undefined;
    };
    const whole = ends('TOTAL');
    const jobs = kind => num(iso3, working, kind);
    if (whole === undefined || !(cells.get('TOTAL PERM') > 0) || !cells.has('TOTAL TEMP') || !kinds.some(kind => jobs(kind) >= 0)) {
      continue;
    }
    const away = groups.map(g => {
      const pairs = kinds.map(kind => [ends(NAMES[kind]) ?? whole, (jobs(kind) || 0) * (num(iso3, 'group_by_sector', kind + '|' + g) || 0)]).filter(([, n]) => n > 0);
      return pairs.length ? sums.logOdds(sums.weighted(pairs)) - sums.logOdds(whole) : 0;
    });
    mines.set(iso3, away);
  }
  const both = [...europe.keys()].filter(iso3 => mines.has(iso3));
  const between = groups.map((g, i) =>
    sums.median(both.filter(c => europe.get(c).ofEmployees.get(g) > 0).map(c => sums.logOdds(europe.get(c).ofEmployees.get(g)) - sums.logOdds(europe.get(c).whole) - mines.get(c)[i])),
  );
  const elsewhere = [...mines.keys()].filter(iso3 => !europe.has(iso3));
  const typical = groups.map((_, i) => sums.median(elsewhere.map(c => mines.get(c)[i])));
  const answers = new Map();
  const answer = iso3 => {
    if (europe.has(iso3)) {
      return groups.map(g => europe.get(iso3).ofWorkers.get(g));
    }
    if (!workers.has(iso3) || !employees.has(iso3)) {
      return undefined;
    }
    const part = hired(iso3, employees.get(iso3).cells, workers.get(iso3).cells);
    const people = groups.map(g => part.get(g).people * part.get(g).part);
    const odds = (mines.get(iso3) ?? typical).map((one, i) => one + between[i]);
    return sums.movedTogether(odds, people, wholeOf(iso3)).map((share, i) => share * part.get(groups[i]).part);
  };
  // The share of all employees, from the file that the record names, not from the rounded record
  const oecd = new Map();
  if (have(T + 'oecd_temporary.csv')) {
    const [head, ...lines] = readFileSync(RAW + T + 'oecd_temporary.csv', 'utf8').trim().split(/\r?\n/).map(parseLine);
    const of = (cells, name) => cells[head.indexOf(name)];
    for (const cells of lines) {
      if (of(cells, 'MEASURE') === 'EMP_TEMP' && of(cells, 'SEX') === '_T' && of(cells, 'AGE') === '_T' && of(cells, 'OBS_VALUE') !== '') {
        const [iso3, year] = [of(cells, 'REF_AREA'), Number(of(cells, 'TIME_PERIOD'))];
        if (year > (oecd.get(iso3)?.year ?? 0)) {
          oecd.set(iso3, { year, share: Number(of(cells, 'OBS_VALUE')) / 100 });
        }
      }
    }
  }
  const only = newest(ilo(T + 'EES_XTMP_SEX_RT_A.csv.gz'), () => 'all');
  function wholeOf(iso3) {
    if (oecd.has(iso3)) {
      return oecd.get(iso3).share;
    }
    const cells = contracts.get(iso3)?.cells;
    return mines.has(iso3) ? cells.get('TOTAL TEMP') / (cells.get('TOTAL TEMP') + cells.get('TOTAL PERM')) : only.get(iso3)?.cells.get('all') / 100;
  }
  const METHOD = {
    m_temporary_by_group: 'from Eurostat’s three tables by occupation',
    m_temporary_by_branch: 'from the ILO’s branches, the mix of occupations in them and what occupations add in ' + both.length + ' European countries',
    m_temporary_fill: 'from the country’s one share of all employees, spread as in the middle of ' + elsewhere.length + ' countries with branches',
  };
  let same = 0;
  const shares = edition.facts.filter(f => f.indicator === byGroup);
  const moved = shares.filter(f => edition.history(f).some(c => c.cells.checked_by === 'lead' && c.cells.check === 'range' && c.cells.checked_on === WHO[1]));
  for (const fact of shares) {
    if (!answers.has(fact.iso3)) {
      answers.set(fact.iso3, answer(fact.iso3));
    }
    const second = answers.get(fact.iso3)?.[groups.indexOf(fact.category)];
    if (moved.includes(fact)) {
      compare(2685, fact, second, at(4), 'We worked out this share again ' + METHOD[fact.method_id] + ', with the jobs by kind of business that stand now. It is an estimate: this says that the sum is right, not that the country has this share', { year: fact.year });
    } else if (second !== undefined && at(4)(second, Number(fact.value))) {
      same++;
    } else {
      findings.push({ id: key(fact), why: 'an unmoved one differs', ours: Number(fact.value), second });
    }
  }
  summary.contracts = { records: shares.length, moved: moved.length, unmovedThatAgree: same, both: both.length, elsewhere: elsewhere.length, twoSurveysInOneYear: [...new Set(twice)].length, example: twice.slice(0, 4) };
}

// ---- 2686, the full-time week of countries without a survey
{
  const silent = [];
  const raw = new Map();
  for (const [iso3, [first]] of surveysOf(ilo('hours_by_occupation/EES_TEES_SEX_HOW_NB_A.csv.gz'))) {
    if (first) {
      raw.set(iso3, first.ratio);
      if (first.unknown > 0.2) {
        silent.push([iso3, first.id, first.unknown]);
      }
    }
  }
  const asked = new Map();
  const weeks = eurostat('hours_by_occupation/lfsa_ewhuis.json').filter(r => r.iso3 && r.isco08 === 'TOTAL' && r.wstatus === 'SAL');
  for (const r of weeks.filter(one => one.worktime === 'FT').toSorted((a, b) => (a.time < b.time ? -1 : 1))) {
    const all = weeks.find(one => one.worktime === 'TOTAL' && one.iso3 === r.iso3 && one.time === r.time);
    if (all) {
      asked.set(r.iso3, r.value / all.value);
    }
  }
  const factors = [...asked].filter(([iso3]) => raw.has(iso3)).map(([iso3, ratio]) => ratio / raw.get(iso3));
  const factor = sums.median(factors);
  const estimates = new Map([...raw].filter(([iso3]) => !asked.has(iso3)).map(([iso3, ratio]) => [iso3, Math.max(1, ratio * factor)]));
  const income = iso3 => countries.get(iso3)?.income_level;
  const lent = edition.facts.filter(f => f.method_id === 'm_full_time_hours_fill');
  // The ILO also has small places that we don't simulate. They have no record here, so they can't be among the peers.
  const own = edition.facts.filter(f => f.method_id === 'm_full_time_hours_by_bands');
  const ours = own.map(f => [f.iso3, estimates.get(f.iso3) ?? Number.NaN]);
  for (const f of own.filter(one => !at(3)(estimates.get(one.iso3) ?? Number.NaN, Number(one.value)))) {
    findings.push({ id: key(f), why: 'a country behind the medians differs', ours: Number(f.value), second: estimates.get(f.iso3) });
  }
  const wider = {};
  for (const fact of lent) {
    const peers = ours.filter(([iso3]) => income(iso3) === income(fact.iso3));
    const used = peers.length >= 4 ? peers : ours;
    const all = [...estimates].filter(([iso3]) => income(iso3) === income(fact.iso3));
    wider[income(fact.iso3)] = { ours: used.length, now: sums.median(used.map(([, ratio]) => ratio)), all: all.length, then: sums.median(all.map(([, ratio]) => ratio)) };
    const says = Number(/middle of (\d+) countries/.exec(fact.locator)?.[1]);
    if (says !== used.length) {
      findings.push({ id: key(fact), why: 'another number of countries', ours: says, second: used.length });
      continue;
    }
    compare(
      2686,
      fact,
      sums.median(used.map(([, ratio]) => ratio)),
      at(3),
      'We took the middle of ' + used.length + ' countries of the same income again, from the ILO’s six bands of hours, unrounded. Each is corrected by ' + sums.places(factor, 4) + ', the middle of ' + factors.length +
        ' countries where Eurostat also asks who works full time. Those are not among the ' + used.length + '. It is a guess for a country without a survey',
      { year: fact.year },
    );
  }
  summary.hours = { silent: silent.filter(([iso3]) => own.some(f => f.iso3 === iso3)), lent: lent.length, records: own.length, estimates: estimates.size, wider, asked: asked.size, factor, countries: factors.length };
}

// ---- 2687, mining against power and water, and what follows in Luxembourg
function unzipped(name) {
  const path = RAW + 'un/' + name + '.csv';
  return existsSync(path) ? readFileSync(path, 'utf8').trim().split(/\r?\n/).map(parseLine) : [];
}
{
  const typical = kind =>
    sums.median(
      edition.facts
        .filter(f => f.indicator === added && f.category === kind && ['eurostat_nama', 'oecd_nasu'].includes(f.source_id) && tells(f) && Number(f.value) > 0)
        .map(f => Number(f.value) / num(f.iso3, working, kind))
        .filter(one => Number.isFinite(one) && one > 0),
    );
  const rentFiles = ['PETR', 'NGAS', 'COAL', 'MINR'].map(name => json('un/wdi_NY.GDP.' + name + '.RT.ZS_from2005.json')?.[1] ?? []);
  const rents = iso3 => {
    const byYear = new Map();
    for (const file of rentFiles) {
      for (const r of file.filter(one => one.countryiso3code === iso3 && one.value !== null)) {
        byYear.set(r.date, [...(byYear.get(r.date) ?? []), r.value / 100]);
      }
    }
    const whole = [...byYear].filter(([, list]) => list.length === 4 && sums.sumOf(list) > 0).toSorted(([a], [b]) => (a < b ? 1 : -1)).slice(0, 3);
    return { mean: sums.sumOf(whole.map(([, list]) => sums.sumOf(list))) / whole.length, years: whole.map(([year]) => year).toReversed() };
  };
  const cells = unzipped('undata_201_USD');
  const gdpCells = unzipped('undata_101_USD');
  const NAME = 'Democratic Republic of the Congo';
  const un = text => Number(cells.find(r => r[0] === NAME && r[1] === '2024' && r[2].includes(text))?.[3]);
  const wholeGdp = Number(gdpCells.find(r => r[0] === NAME && r[1] === '2024' && r[2] === 'Gross Domestic Product (GDP)')?.[3]);
  const factories = un('(ISIC D)');
  const branches = sums.sumOf(['ISIC A-B', 'ISIC C-E', 'ISIC F)', 'ISIC G-H', 'ISIC I)', 'ISIC J-P'].map(un));
  const cut = Math.min(1, un('Total Value Added') / branches, wholeGdp / branches);
  const official = unzipped('table24_2025').filter(r => r[0] === 'Luxembourg' && r[5] === '2025' && r[6] === '1000');
  const lux = code => Number(official.find(r => r[4] === code)?.[10]);
  summary.luxCodes = official.map(r => r[4] + '=' + r[10]).join(' ');
  const LINES = {
    COD: { line: ((un('ISIC C-E') - factories) * cut) / wholeGdp, year: 2024, source: 'un_ama_branches', what: 'the UN’s main aggregates: mining, factories, power and water less factories' },
    LUX: { line: (lux('B+C+D+E') - lux('C')) / lux('B.1*g'), year: 2025, source: 'undata_accounts', what: 'the UN’s table 2.4, series 1000: industry less factories' },
  };
  for (const [iso3, { line, year, source, what }] of Object.entries(LINES)) {
    const ground = rents(iso3);
    const [miners, power] = ['mining', 'utilities'].map(kind => num(iso3, working, kind) * typical(kind));
    const split = sums.minesAndPower(line, ground.mean, miners, power);
    const stored = num(iso3, added, 'mining') + num(iso3, added, 'utilities');
    summary[iso3] = { line, stored, gap: stored / line - 1, cut, ground, miners, power, split };
    for (const kind of ['mining', 'utilities']) {
      compare(
        2687,
        edition.known(iso3, added, kind),
        split[kind],
        (second, ours) => Math.abs(second / ours - 1) < 2e-4,
        'We read ' + what + ', over GDP: ' + percent(line, 7) + ', where our two records add up to ' + percent(stored, 7) + '. The ground last earned something in ' + ground.years.join(', ') + ', ' + percent(ground.mean) + ' of GDP on average, and our miners would usually add ' + percent(miners) + '. Our workers in power and water would usually add ' + percent(power) +
          (split.fit < 1 ? '. Mining takes the larger of its two, and as both don’t fit, each is cut to ' + percent(split.fit) : '. Mining takes the rest') +
          '. The small gap comes from a rounded line. The split is an estimate',
        { year, source },
      );
    }
  }
  const nought = value => (Number.isFinite(value) ? value : 0);
  const people = groups.map(g => nought(num('LUX', 'employment_by_group', g)));
  const inside = kinds.map(k => {
    const row = groups.map(g => nought(num('LUX', 'group_by_sector', k + '|' + g)));
    return row.some(one => one > 0) ? row : people;
  });
  const jobs = shares.fitted(kinds.map(k => nought(num('LUX', working, k))), people, inside, 40);
  const pay = groups.map(g => nought(num('LUX', 'pay_by_group', g)));
  const found = shares.addedBy(jobs, pay, kinds.map(k => nought(num('LUX', added, k))), groups.indexOf('farming'), kinds.indexOf('agri'));
  summary.LUX.groups = Object.fromEntries(groups.map((g, i) => [g, found.shares[i]]));
  for (const indicator of ['gdp_share_by_group', 'investment_share_by_group']) {
    for (const [i, g] of groups.entries()) {
      const fact = edition.known('LUX', indicator, g);
      if (['farming', 'care'].includes(g)) {
        // These two did not move, so their earlier checks still hold.
        if (!at(6)(found.shares[i], Number(fact.value))) {
          findings.push({ id: key(fact), why: 'an unmoved one differs', ours: Number(fact.value), second: found.shares[i] });
        }
        continue;
      }
      compare(
        2687,
        fact,
        found.shares[i],
        at(6),
        'We fitted Luxembourg’s jobs by business and group again and handed what each business adds, with the new mining and power, to its groups by what they earn. The jobs and pay behind it are partly estimates' +
          (indicator === 'investment_share_by_group' ? ', and that investment follows the same shares is assumed' : ''),
      );
    }
  }
}

// ---- 2688, how long a place stays empty in Japan
{
  const { rows, all, recent, care, complete: ready } = japanReports(RAW + 'japan/');
  summary.JPN = { rows, all: sums.monthsEmpty(all), recent: sums.monthsEmpty(recent), careSince2017: ready(care) ? sums.monthsEmpty(care) : undefined };
  compare(2688, edition.known('JPN', 'place_empty_months'), ready(all) ? sums.monthsEmpty(all) : undefined, at(2), 'We read all 18 reports of the ministry again, 2017 to 2025: places open at the end of June in the report on the half-year, people who started in the report on the year. Both count workplaces with five or more regular employees. Each year counts once. 2018 is taken as first published, and the next report put its open places at 1,338.7 instead of 1,357.5 thousand', { year: 2025 });
  for (const kind of ['health', 'social_care']) {
    compare(2688, edition.known('JPN', 'sector_place_empty_months', kind), ready(recent) ? sums.monthsEmpty(recent) : undefined, at(2), 'We read the ten reports of 2021 to 2025 again. Health and care are one line there, so both records are one finding. The reports give the line for 2017 to 2020 too. With those years it would be ' + (ready(care) ? sums.places(sums.monthsEmpty(care), 2) : 'another number of') + ' months', { year: 2025 });
  }
}

// ---- 2689, years in the job
if (have('jan24pub.csv.gz')) {
  const COLUMNS = ['PEIO1COW', 'PTST1TN', 'PWTENWGT', 'HRYEAR4', 'HRMONTH', 'PRTAGE'];
  let where;
  const answers = [];
  const dates = new Set();
  let silent = 0;
  for await (const line of createInterface({ input: createReadStream(RAW + 'jan24pub.csv.gz').pipe(createGunzip()) })) {
    const cells = line.split(',');
    if (!where) {
      where = COLUMNS.map(name => cells.findIndex(one => one.replaceAll(/\W/g, '').toUpperCase() === name));
      continue;
    }
    const [kind, time, weight, year, month, age] = where.map(i => Number(cells[i]));
    dates.add(year + '-' + month);
    // 1 to 5 are the kinds of employer. 6 to 8 work for themselves or in the family.
    if (kind >= 1 && kind <= 5 && weight > 0) {
      if (time < 0) {
        silent++;
      } else {
        answers.push([time / 100, weight, age]);
      }
    }
  }
  const mean = sums.weighted(answers);
  const half = sums.sumOf(answers.map(([, weight]) => weight)) / 2;
  let passed = 0;
  const middle = answers.toSorted((a, b) => a[0] - b[0]).find(([, weight]) => (passed += weight) >= half)[0];
  const top = Math.max(...answers.map(([years]) => years));
  const atTop = sums.sumOf(answers.filter(([years]) => years === top).map(([, weight]) => weight)) / (2 * half);
  summary.USA = { dates: [...dates], people: answers.length, silent, mean, middle, top, atTop, youngest: Math.min(...answers.map(one => one[2])) };
  compare(2689, edition.known('USA', 'job_tenure_years'), mean, at(2), 'We counted the survey of January 2024 again, person by person: ' + answers.length + ' employees of 15 and older, each by the weight made for this question, and ' + silent + ' with a weight but no answer left out. Half have been there for ' + middle + ' years or less. ' + percent(atTop, 2) + ' stand at 31 years, the longest time the file shows, so the true mean is a little higher', { year: 2024 });
}
{
  const tenure = name => {
    const found = new Map();
    if (existsSync(name)) {
      const [head, ...lines] = readFileSync(name, 'utf8').trim().split(/\r?\n/).map(line => line.split(','));
      const [area, who, sex, age, length, time, value] = ['REF_AREA', 'MEASURE', 'SEX', 'AGE', 'TENURE', 'TIME_PERIOD', 'OBS_VALUE'].map(one => head.indexOf(one));
      for (const r of lines.filter(one => one[sex] === '_T' && one[age] === '_T' && Number(one[value]) > 0)) {
        const id = [r[area], r[who], r[time]].join(' ');
        found.set(id, (found.get(id) ?? new Map()).set(r[length], Number(r[value])));
      }
    }
    return found;
  };
  const years = tenure(RAW + 'oecd_tenure.csv');
  const counts = new Map(['oecd_tenure_bands.csv', 'oecd_tenure_japan.csv'].flatMap(name => [...tenure(RAW + name)]));
  const LONG = ['Y_1T2', 'Y_3T4', 'Y_5T9', 'Y_GE10'];
  const SHORT = { M_LT1: 0.04, M_1T5: 0.25, M_6T11: 0.7 };
  const complete = id => ['M_LT12', ...LONG].every(one => counts.get(id)?.get(one) > 0);
  const last = (map, start, fits) => [...map.keys()].filter(id => id.startsWith(start) && fits(id)).toSorted().at(-1);
  const both = [...new Set([...years.keys()].map(id => id.slice(0, 3)))].filter(iso3 => countries.has(iso3)).flatMap(iso3 => {
    const id = last(years, iso3 + ' TENURE_EMP_DEP ', one => complete(one) && ['_T', ...LONG].every(length => years.get(one).get(length) > 0));
    if (!id) {
      return [];
    }
    const [y, n] = [years.get(id), counts.get(id)];
    const under = sums.sumOf(Object.entries(SHORT).map(([length, usual]) => (n.get(length) ?? 0) * (y.get(length) ?? usual))) / n.get('M_LT12');
    return [[under, ...LONG.map(length => y.get(length))]];
  });
  const usual = [0, 1, 2, 3, 4].map(i => sums.median(both.map(one => one[i])));
  const fromBands = iso3 => {
    const id = last(counts, iso3 + (iso3 === 'JPN' ? ' TENURE_EMP ' : ' TENURE_EMP_DEP '), complete);
    return id && sums.weighted(['M_LT12', ...LONG].map((length, i) => [usual[i], counts.get(id).get(length)]));
  };
  const korea = last(years, 'KOR TENURE_EMP_DEP ', id => years.get(id).get('_T') > 0);
  const donors = { AUS: fromBands('AUS'), JPN: fromBands('JPN'), KOR: korea && years.get(korea).get('_T'), NZL: fromBands('NZL') };
  // The ILO's own table of areas, with the World Bank's level of income
  const areas = existsSync(RAW + 'ilo_toc.csv') ? readFileSync(RAW + 'ilo_toc.csv', 'utf8').trim().split(/\r?\n/).map(parseLine) : [[]];
  const column = name => areas[0].indexOf(name);
  const place = new Map(areas.slice(1).map(r => [r[column('ref_area')], [r[column('ilo_region.label')], r[column('wb_income_group.label')]].join(', ')]));
  const measured = edition.facts.filter(f => f.indicator === 'job_tenure_years' && f.method_id !== 'm_fill_median').map(f => f.iso3);
  const like = measured.filter(iso3 => place.get(iso3) === place.get('TWN')).toSorted();
  summary.TWN = { place: place.get('TWN'), like, donors, both: both.length, usual };
  for (const iso3 of like) {
    if (!(iso3 in donors) || !at(edition.known(iso3, 'job_tenure_years').value.split('.')[1].length)(donors[iso3] ?? Number.NaN, num(iso3, 'job_tenure_years'))) {
      findings.push({ id: iso3 + '/job_tenure_years', why: 'a country behind Taiwan’s number differs', ours: num(iso3, 'job_tenure_years'), second: donors[iso3] });
    }
  }
  compare(
    2689,
    edition.known('TWN', 'job_tenure_years'),
    place.has('TWN') && like.join() === 'AUS,JPN,KOR,NZL' && findings.every(f => !f.id?.includes('job_tenure_years')) ? sums.median(like.map(iso3 => num(iso3, 'job_tenure_years'))) : undefined,
    at(2),
    'The ILO’s table of areas puts Taiwan in Asia and the Pacific and hands on the World Bank’s “High income”. Four countries with a number stand in the same place: ' + like.join(', ') + '. We worked those out again from the OECD’s tables, all as recorded, and took the middle of the records. Before rounding it is ' + sums.places(sums.median(like.map(iso3 => donors[iso3] ?? Number.NaN)), 3) + '. For Japan they count everybody at work, not only employees. It is a guess for a place that the OECD doesn’t have',
    { year: 2025 },
  );
}

for (const [ticket, count] of Object.entries(signed)) {
  console.log(ticket, 'checked', count, 'of', WANTED[ticket]);
}
if (process.argv.includes('--detail')) {
  console.log(JSON.stringify(summary, null, 1));
}
for (const f of findings) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
