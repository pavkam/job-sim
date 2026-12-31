/**
 * Calculates our labour estimates again, from the words of data/methods/labour.csv and the facts they start from.
 * Written before reading the scripts that made them. Prints what differs; `--write` writes data/checks/again_model_labour.csv.
 */
import { join } from 'node:path';
import {
  agrees, countries, facts, known, groups, median, occupations, root, sectors, similar, sum, table, valueOf,
} from './facts.mjs';
import { byBoth, byBusiness, byOccupation, occupationOf, sectorOf, surveyOf } from './surveys.mjs';
import { readFileSync, readdirSync, writeFileSync, save } from '../lib/tables.mjs';

export const results = [];
const compare = (method, fact, mine, rounding) => results.push({ method, fact, mine, rounding });
const of = method => facts.filter(fact => fact.method_id === method);
const byCountry = list => Map.groupBy(list, ({ iso3 }) => iso3);

// ---- From the surveys themselves ----
const perOccupation = byOccupation();
const perBusiness = byBusiness();
const perBoth = byBoth();
const occupied = occupations.filter(o => o.parent === '' && o.id !== 'armed');
const majorOf = code => (code[0] === '6' || code[0] === '9' ? '96' : code[0]);

/** Survey of the records of each country, and the latest one that covers 95% for countries that only lend their shares. */
function surveysFor(method, all, covered) {
  const chosen = new Map();
  for (const fact of facts) {
    const key = surveyOf(fact);
    if (method.includes(fact.method_id) && key && all.has(key)) {chosen.set(fact.iso3, key);}
  }
  for (const key of [...all.keys()].sort((a, b) => b.split('|')[2] - a.split('|')[2])) {
    const iso3 = key.split('|')[0];
    if (countries.has(iso3) && !chosen.has(iso3) && covered(all.get(key)) >= 0.95) {chosen.set(iso3, key);}
  }
  return chosen;
}
const part = (all, digits, total) => sum([...all].filter(([code]) => digits.test(code)).map(([, n]) => n)) / all.get(total);

// Kinds of business inside the ISIC sections.
const sectionsOf = sector => sector.isic4_sections.split(';');
const insideSection = section => sectors.filter(s => sectionsOf(s).includes(section));
const businessSplit = new Map();
for (const [iso3, key] of surveysFor(['m_sector_split_own', 'm_sector_split_cluster'], perBusiness, all => part(all, /^[A-U]\d\d$/, 'TOTAL'))) {
  const people = new Map();
  for (const [code, n] of perBusiness.get(key)) {
    const sector = sectorOf.get(code);
    if (sector) {people.set(`${code[0]}|${sector.id}`, (people.get(`${code[0]}|${sector.id}`) ?? 0) + n);}
  }
  const shares = new Map();
  for (const section of 'ABCDEFGHIJKLMNOPQRSTU') {
    const own = insideSection(section).map(s => people.get(`${section}|${s.id}`) ?? 0);
    if (sum(own) > 0) {insideSection(section).forEach((s, i) => shares.set(`${section}|${s.id}`, own[i] / sum(own)));}
  }
  // DR Congo's survey of 2012 has no road transport and three million people in warehouses: it lends no shares there.
  for (const code of iso3 === 'COD' ? ['H|transport', 'H|logistics'] : []) {
    shares.delete(code);
  }
  businessSplit.set(iso3, shares);
}
for (const method of ['m_sector_split_own', 'm_sector_split_cluster']) {
  for (const [iso3, list] of byCountry(of(method))) {
    // The note names the sections that were split like similar countries.
    const borrowed = new Set([...list[0].note.matchAll(/section ([A-Z]):/g)].map(found => found[1]));
    const share = (section, sector) => {
      if (insideSection(section).length === 1) {return 1;}
      if (!borrowed.has(section)) {return businessSplit.get(iso3)?.get(`${section}|${sector.id}`) ?? 0;}
      const like = similar(iso3, [...businessSplit.keys()].filter(c => insideSection(section).some(s => businessSplit.get(c).has(`${section}|${s.id}`))));
      const middle = s => median(like.map(c => businessSplit.get(c).get(`${section}|${s.id}`) ?? 0));
      return middle(sector) / sum(insideSection(section).map(middle));
    };
    for (const fact of list) {
      const sector = sectors.find(s => s.id === fact.category);
      const people = sum(sectionsOf(sector).map(section => (valueOf('employment_by_isic_section', iso3, section) ?? 0) * share(section, sector)));
      compare(method, fact, people / valueOf('employment', iso3), 3e-6);
    }
  }
}

// Occupations inside the groups.
const groupSplit = new Map();
for (const [iso3, key] of surveysFor(['m_occupation_split_own'], perOccupation, () => 0)) {
  const people = new Map();
  for (const [code, n] of perOccupation.get(key)) {
    const id = occupationOf.get(code)?.id;
    if (id) {people.set(id, (people.get(id) ?? 0) + n);}
  }
  const all = group => sum(occupied.filter(o => o.group === group).map(o => people.get(o.id) ?? 0));
  groupSplit.set(iso3, new Map(occupied.map(o => [o.id, (people.get(o.id) ?? 0) / all(o.group)])));
}
for (const method of ['m_occupation_split_own', 'm_occupation_split_cluster']) {
  for (const [iso3, list] of byCountry(of(method))) {
    const like = method === 'm_occupation_split_own' ? [iso3] : similar(iso3, [...groupSplit.keys()]);
    const middle = o => median(like.map(c => groupSplit.get(c).get(o.id)));
    for (const fact of list) {
      const own = occupied.find(o => o.id === fact.category);
      const scale = sum(occupied.filter(o => o.group === own.group).map(middle));
      compare(method, fact, (valueOf('employment_by_group', iso3, own.group) * middle(own)) / scale, 3e-6);
    }
  }
}

// The eight groups. For each ISCO major group, how its people divide over our groups; 6 and 9 are one in the ILO's model.
const majorSplit = new Map();
const splitOfMajors = (all, major) => {
  const split = new Map();
  for (const [code, n] of all) {
    const o = occupationOf.get(code);
    if (!o || o.id === 'armed') {continue;}
    const at = major(code);
    if (!split.has(at)) {split.set(at, new Map());}
    split.get(at).set(o.group, (split.get(at).get(o.group) ?? 0) + n);
  }
  for (const own of split.values()) {
    const all = sum([...own.values()]);
    for (const [group, n] of own) {own.set(group, all > 0 ? n / all : 0);}
  }
  return split;
};
const groupSurvey = surveysFor(['m_group_split_own'], perOccupation, () => 0);
for (const [iso3, key] of groupSurvey) {majorSplit.set(iso3, splitOfMajors(perOccupation.get(key), majorOf));}
const splitLikeSimilar = (iso3, major) => {
  const like = similar(iso3, [...majorSplit.keys()].filter(c => majorSplit.get(c).has(major)));
  const middle = groups.map(g => median(like.map(c => majorSplit.get(c).get(major).get(g) ?? 0)));
  return new Map(groups.map((g, i) => [g, middle[i] / sum(middle)]));
};
/** The share of farm workers in the survey of a country, for its share of agriculture (ISIC section A) in the ILO model. */
const farmRatio = new Map([...groupSurvey].map(([iso3, key]) => {
  const at = (all, codes) => sum([...(all ?? [])].filter(([code]) => codes.test(code)).map(([, n]) => n));
  const model = valueOf('employment_by_isic_section', iso3, 'A') / valueOf('employment', iso3);
  return [iso3, at(perOccupation.get(key), /^(6[123]|92)$/) / perOccupation.get(key).get('TOTAL') / model];
}).filter(([, ratio]) => ratio > 0 && Number.isFinite(ratio)));
/** ISCO 6 and 9 of a country without a survey: farming from the size of agriculture, the rest like similar countries. */
function farmsAndElementary(iso3) {
  const people = valueOf('employment_by_isco', iso3, '96') ?? 0;
  const ratio = median(similar(iso3, [...farmRatio.keys()]).map(c => farmRatio.get(c)));
  const farming = Math.min(people, ratio * (valueOf('employment_by_isic_section', iso3, 'A') ?? 0));
  const having = [...majorSplit.keys()].filter(c => majorSplit.get(c).has('96'));
  const services = median(similar(iso3, having).map(c => {
    const split = majorSplit.get(c).get('96');
    return (split.get('services') ?? 0) / ((split.get('services') ?? 0) + (split.get('trades') ?? 0));
  }));
  return new Map([['farming', farming], ['services', (people - farming) * services], ['trades', (people - farming) * (1 - services)]]);
}
const headcounts = iso3 =>
  new Map(['1', '2', '3', '4', '5', '7', '8', '96'].map(major => {
    if (major === '96' && !majorSplit.get(iso3)?.has('96')) {return [major, farmsAndElementary(iso3)];}
    const split = majorSplit.get(iso3)?.get(major) ?? splitLikeSimilar(iso3, major);
    const people = valueOf('employment_by_isco', iso3, major) ?? 0;
    return [major, new Map([...split].map(([g, share]) => [g, share * people]))];
  }));
for (const method of ['m_group_split_own', 'm_group_split_cluster']) {
  for (const [iso3, list] of byCountry(of(method))) {
    const counts = [...headcounts(iso3).values()];
    const all = sum(counts.flatMap(own => [...own.values()]));
    for (const fact of list) {compare(method, fact, sum(counts.map(own => own.get(fact.category) ?? 0)) / all, 3e-6);}
  }
}

// Pay of the groups, from pay by ISCO major group.
{
  const earnings = new Map();
  for (const line of readFileSync(join(root, 'data/raw/again-ilostat/EAR_EMTA_SEX_OCU_CUR_NB_A.csv'), 'utf8').split('\n')) {
    const [iso3, source, , , occupation, currency, year, value] = line.split(',');
    if (currency !== 'CUR_TYPE_LCU' || !occupation.startsWith('OCU_ISCO08_') || value === '') {continue;}
    const key = `${iso3}|${source}|${year}`;
    if (!earnings.has(key)) {earnings.set(key, new Map());}
    earnings.get(key).set(occupation.slice('OCU_ISCO08_'.length), Number(value));
  }
  for (const [iso3, list] of byCountry(of('m_pay_by_group'))) {
    const found = /survey ([^,]+), (\d{4})/.exec(list[0].locator);
    const paid = earnings.get(`${iso3}|${found?.[1]}|${found?.[2]}`);
    const rows = [...headcounts(iso3)].flatMap(([major, own]) => [...own].map(([group, people]) => {
      const pay = major !== '96' ? paid?.get(major) : group === 'farming' ? (paid?.get('6') ?? paid?.get('9')) : paid?.get('9');
      return { group, people, pay };
    })).filter(({ pay }) => pay !== undefined);
    const mean = these => sum(these.map(r => r.people * r.pay)) / sum(these.map(r => r.people));
    for (const fact of list) {compare('m_pay_by_group', fact, mean(rows.filter(r => r.group === fact.category)) / mean(rows), 3e-6);}
  }
}

// Which groups work in each kind of business. A group is first placed where its work is done.
const FIRST = {
  farming: ['agri'],
  care: ['health', 'social_care', 'education', 'public_admin'],
  trades: ['construction', 'transport', 'logistics', 'utilities'],
  factory: ['mining', 'mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  services: ['retail', 'wholesale', 'hotels', 'food_service', 'personal_household', 'admin_support', 'arts_sport'],
};
function placed(iso3, all) {
  const cells = new Map();
  for (const [code, n] of all) {
    const [major, division] = code.split('|');
    const sector = sectorOf.get(division)?.id;
    if (!sector || !/^\d$/.test(major)) {continue;}
    if (!cells.has(major)) {cells.set(major, new Map());}
    cells.get(major).set(sector, (cells.get(major).get(sector) ?? 0) + n);
  }
  const people = new Map();
  const add = (sector, group, n) => people.set(`${sector}|${group}`, (people.get(`${sector}|${group}`) ?? 0) + n);
  const key = groupSurvey.get(iso3);
  const own = key && splitOfMajors(perOccupation.get(key), code => code[0]);
  for (const [major, row] of cells) {
    const split = major === '0' ? new Map([['care', 1]]) : (own?.get(major) ?? digitLikeSimilar(iso3, major));
    const free = new Map(row);
    const left = new Map();
    for (const [group, share] of split) {
      const need = share * sum([...row.values()]);
      const places = (FIRST[group] ?? []).filter(s => free.get(s) > 0);
      const room = sum(places.map(s => free.get(s)));
      const take = Math.min(need, room);
      for (const s of take > 0 ? places : []) {
        const n = (take * free.get(s)) / room;
        add(s, group, n);
        free.set(s, free.get(s) - n);
      }
      left.set(group, need - take);
    }
    const rest = sum([...left.values()]);
    if (rest > 0) {for (const [s, room] of free) {for (const [group, n] of left) {add(s, group, (room * n) / rest);}}}
  }
  const all_ = new Map();
  for (const [code, n] of people) {all_.set(code.split('|')[0], (all_.get(code.split('|')[0]) ?? 0) + n);}
  return new Map([...people].map(([code, n]) => [code, n / all_.get(code.split('|')[0])]));
}
const byDigit = new Map([...groupSurvey].map(([iso3, key]) => [iso3, splitOfMajors(perOccupation.get(key), code => code[0])]));
function digitLikeSimilar(iso3, major) {
  const like = similar(iso3, [...byDigit.keys()].filter(c => byDigit.get(c).has(major)));
  const middle = groups.map(g => median(like.map(c => byDigit.get(c).get(major).get(g) ?? 0)));
  return new Map(groups.map((g, i) => [g, middle[i] / sum(middle)]));
}
{
  const tables = new Map();
  for (const [iso3, list] of byCountry(of('m_group_by_sector'))) {
    const table = placed(iso3, perBoth.get(surveyOf(list[0])));
    for (const code of iso3 === 'COD' ? table.keys() : []) {
      if (/^(transport|logistics)/.test(code)) {
        table.delete(code);
      }
    }
    tables.set(iso3, table);
    for (const fact of list) {compare('m_group_by_sector', fact, tables.get(iso3).get(fact.category) ?? 0, 2e-5);}
  }
  for (const [iso3, list] of byCountry(of('m_group_by_sector_cluster'))) {
    for (const [sector, ours] of Map.groupBy(list, f => f.category.split('|')[0])) {
      const like = similar(iso3, [...tables.keys()].filter(c => groups.some(g => tables.get(c).has(`${sector}|${g}`))));
      const middle = new Map(groups.map(g => [g, median(like.map(c => tables.get(c).get(`${sector}|${g}`) ?? 0))]));
      for (const fact of ours) {compare('m_group_by_sector_cluster', fact, middle.get(fact.category.split('|')[1]) / sum([...middle.values()]), 2e-5);}
    }
  }
}

// Pay of an occupation: the group's pay, spread as in the United States.
{
  const broad = occupations.filter(o => o.parent === '');
  const groupOf = new Map(occupations.map(o => [o.id, o.group]));
  for (const [iso3, list] of byCountry(of('m_pay_by_occupation_us_spread'))) {
    for (const fact of list) {
      const group = groupOf.get(fact.category);
      const inside = broad.filter(o => o.group === group && valueOf('pay_by_occupation', 'USA', o.id) !== undefined);
      const jobs = inside.map(o => valueOf('employment_by_occupation', iso3, o.id) ?? 0);
      const mean = sum(inside.map((o, i) => jobs[i] * valueOf('pay_by_occupation', 'USA', o.id))) / sum(jobs);
      compare('m_pay_by_occupation_us_spread', fact,
        (valueOf('pay_by_group', iso3, group) * valueOf('pay_by_occupation', 'USA', fact.category)) / mean, 2e-4);
    }
  }
}

/** A figure of the ten income bands, read at a pay level (1 is the average), straight between two bands. */
function atLevel(iso3, level, figure, scale = Math.log) {
  const bands = Array.from({ length: 10 }, (_, i) => `d${i + 1}`)
    .map(band => ({ at: scale(10 * valueOf('income_share_by_band', iso3, band)), value: figure(band) }));
  const x = scale(level);
  if (x <= bands[0].at) {return bands[0].value;}
  const above = bands.findIndex(({ at }) => at >= x);
  if (above === -1) {return bands[9].value;}
  const [low, high] = [bands[above - 1], bands[above]];
  return low.value + ((x - low.at) / (high.at - low.at)) * (high.value - low.value);
}

// Where the income of each group comes from.
{
  for (const [iso3, list] of byCountry(of('m_income_source_by_group'))) {
    // The sources that the bands of this country show: the United States have none for own business.
    const kinds = [...new Set([...known.get('income_source_by_band').get(iso3).keys()].map(category => category.split('|')[1]))];
    for (const [group, ours] of Map.groupBy(list, f => f.category.split('|')[0])) {
      const level = valueOf('pay_by_group', iso3, group);
      const read = new Map(kinds.map(kind => [kind, atLevel(iso3, level, band => valueOf('income_source_by_band', iso3, `${band}|${kind}`))]));
      const all = sum([...read.values()]);
      for (const fact of ours) {compare('m_income_source_by_group', fact, read.get(fact.category.split('|')[1]) / all, 1.5e-5);}
    }
  }
}

// Pay of doctors and nurses where the OECD has none: their usual relation to all health professionals.
{
  const measured = of('m_health_pay_oecd');
  for (const fact of of('m_health_pay_relation')) {
    const relations = new Map(measured.filter(f => f.category === fact.category && f.iso3 !== 'USA')
      .map(f => [f.iso3, f.value / valueOf('pay_by_occupation', f.iso3, 'health_pro')]));
    const level = [...relations.keys()].filter(c => countries.get(c)?.income_level === countries.get(fact.iso3)?.income_level);
    const among = level.length >= 3 ? level : [...relations.keys()];
    compare('m_health_pay_relation', fact, median(among.map(c => relations.get(c))) * valueOf('pay_by_occupation', fact.iso3, 'health_pro'), 2e-4);
  }
}

// Nurses, from the World Bank's count of nurses and midwives. The factor is the one of the United States.
{
  const read = id => new Map(JSON.parse(readFileSync(join(root, `data/raw/again-worldbank/${id}.json`), 'utf8'))[1]
    .filter(({ value }) => value !== null).map(row => [`${row.countryiso3code}|${row.date}`, row.value]));
  const [density, people, doctors] = ['SH.MED.NUMW.P3', 'SP.POP.TOTL', 'SH.MED.PHYS.ZS'].map(read);
  const count = (table, iso3) => {
    const year = Array.from({ length: 14 }, (_, i) => 2025 - i).find(y => table.has(`${iso3}|${y}`));
    return (table.get(`${iso3}|${year}`) * people.get(`${iso3}|${year}`)) / 1000;
  };
  const us = (valueOf('employment_by_occupation', 'USA', 'nurses') * valueOf('employment', 'USA')) / count(density, 'USA');
  for (const fact of of('m_detail_published_nurses')) {
    const workers = valueOf('employment', fact.iso3);
    const nurses = (us * count(density, fact.iso3)) / workers;
    // Together never more than 90% of the health professionals; both are lowered in the same proportion.
    const most = 0.9 * valueOf('employment_by_occupation', fact.iso3, 'health_pro');
    const together = nurses + (count(doctors, fact.iso3) || 0) / workers;
    compare('m_detail_published_nurses', fact, (nurses * most) / Math.max(most, together), 3e-6);
  }
  // Doctors whose count was lowered, by the same rule.
  for (const fact of of('m_detail_published_lowered').filter(f => f.category === 'doctors')) {
    const workers = valueOf('employment', fact.iso3);
    const own = count(doctors, fact.iso3) / workers;
    const most = 0.9 * valueOf('employment_by_occupation', fact.iso3, 'health_pro');
    const together = own + ((us * count(density, fact.iso3)) || 0) / workers;
    compare('m_detail_published_lowered', fact, (own * most) / Math.max(most, together), 3e-6);
  }
}

// Gaps filled with the middle of similar countries. A fill never lends to another fill, and a chance to find work that was
// worked out from a filled share of long-term unemployed doesn't either.
for (const indicator of ['public_sector_share', 'informal_share', 'job_finding_rate']) {
  const lent = new Map([...known.get(indicator)].map(([iso3, own]) => [iso3, own.get('')])
    .filter(([iso3, fact]) => countries.has(iso3) && fact && fact.method_id !== 'm_fill_cluster_median')
    .filter(([iso3, fact]) => fact.method_id !== 'm_job_finding_from_long_term' ||
      known.get('long_term_unemployed_share').get(iso3).get('').method_id !== 'm_fill_cluster_median'));
  for (const fact of of('m_fill_cluster_median').filter(f => f.indicator === indicator)) {
    // Informal work in rich countries: always all rich countries.
    const { income_level: level } = countries.get(fact.iso3);
    const like = indicator === 'informal_share' && level === 'High income'
      ? [...lent.keys()].filter(c => countries.get(c).income_level === level)
      : similar(fact.iso3, [...lent.keys()]);
    compare('m_fill_cluster_median', fact, median(like.map(c => lent.get(c).value)), 1e-4);
  }
}

// Pay from the labour cost of a worker, where the ILO's survey of earnings can't be used.
{
  const cost = iso3 => (valueOf('labour_share', iso3) * valueOf('gdp', iso3)) / valueOf('employment', iso3);
  const ratio = new Map([...known.get('average_pay')].map(([iso3, own]) => [iso3, own.get('')])
    .filter(([iso3, fact]) => countries.has(iso3) && fact && fact.method_id !== 'm_average_pay_from_cost_ratio')
    .map(([iso3, fact]) => [iso3, fact.value / cost(iso3)]).filter(([, r]) => r >= 0.5 && r <= 1));
  for (const fact of of('m_average_pay_from_cost_ratio')) {
    compare('m_average_pay_from_cost_ratio', fact, cost(fact.iso3) * median(similar(fact.iso3, [...ratio.keys()]).map(c => ratio.get(c))), 1);
  }
}

// The world: the people of all countries added up.
for (const fact of of('m_world_sum')) {
  const places = [...known.get(fact.indicator)].filter(([iso3, own]) => iso3 !== 'WLD' && valueOf('employment', iso3) !== undefined && [...own.keys()].length > 1);
  const people = sum(places.map(([iso3]) => valueOf('employment', iso3) * (valueOf(fact.indicator, iso3, fact.category) ?? 0)));
  compare('m_world_sum', fact, people / sum(places.map(([iso3]) => valueOf('employment', iso3))), 3e-6);
}

// Detailed jobs, spread as in the United States. US jobs of the parents are the rounded ones in the notes of BLS pay.
{
  const jobs = new Map(facts.filter(f => f.method_id === 'm_oews_isco_map' && f.indicator === 'pay_by_occupation')
    .map(f => [f.category, Number(/of ([\d.]+) thousand jobs/.exec(f.note)?.[1])]));
  const parentOf = new Map(occupations.filter(o => o.parent).map(o => [o.id, o.parent]));
  for (const fact of of('m_detail_split_us')) {
    const parent = parentOf.get(fact.category);
    compare('m_detail_split_us', fact, (valueOf('employment_by_occupation', fact.iso3, parent) * jobs.get(fact.category)) / jobs.get(parent), 3e-6);
  }
}

// Pay of the groups in countries without earnings by occupation.
{
  const published = byCountry(of('m_pay_by_group'));
  for (const [iso3, list] of byCountry(of('m_pay_by_group_cluster'))) {
    const like = similar(iso3, [...published.keys()]);
    const middle = new Map(groups.map(g => [g, median(like.map(c => valueOf('pay_by_group', c, g)).filter(v => v !== undefined))]));
    const mean = sum(groups.map(g => valueOf('employment_by_group', iso3, g) * middle.get(g)));
    for (const fact of list) {compare('m_pay_by_group_cluster', fact, middle.get(fact.category) / mean, 3e-6);}
  }
}

/** People by business and group, scaled in turn to the country's own groups and businesses, 40 times, businesses last. */
function whoWorksWhere(iso3) {
  const workers = groups.map(g => valueOf('employment_by_group', iso3, g));
  const people = new Map(sectors.map(({ id }) => {
    const row = groups.map(g => valueOf('group_by_sector', iso3, `${id}|${g}`));
    return [id, row.every(share => share === undefined) ? workers : row.map(share => share ?? 0)];
  }));
  const fitRows = () => people.forEach((row, id) => {
    const all = sum(row);
    people.set(id, row.map(n => (all > 0 ? (n * (valueOf('employment_by_sector', iso3, id) ?? 0)) / all : 0)));
  });
  fitRows();
  for (let round = 0; round < 40; round++) {
    const found = groups.map((_, i) => sum([...people.values()].map(row => row[i])));
    people.forEach((row, id) => people.set(id, row.map((n, i) => (found[i] > 0 ? (n * workers[i]) / found[i] : 0))));
    fitRows();
  }
  return people;
}

// The four shares of a group: pay, GDP, investment, household spending.
{
  for (const [iso3, list] of byCountry(of('m_pay_share_by_group'))) {
    const cap = valueOf('sector_value_added', iso3, 'agri') / valueOf('employment_by_sector', iso3, 'agri');
    const parts = new Map(groups.map(g => {
      const ratio = valueOf('pay_by_group', iso3, g);
      return [g, valueOf('employment_by_group', iso3, g) * (g === 'farming' && cap < ratio ? cap : ratio)];
    }));
    for (const fact of list) {compare('m_pay_share_by_group', fact, parts.get(fact.category) / sum([...parts.values()]), 3e-6);}
  }
  for (const [iso3, list] of byCountry(of('m_gdp_share_by_group'))) {
    const parts = new Map(groups.map(g => [g, 0]));
    const placed = whoWorksWhere(iso3);
    for (const { id } of sectors) {
      const wages = groups.map((g, i) => placed.get(id)[i] * valueOf('pay_by_group', iso3, g));
      if (sum(wages) > 0) {groups.forEach((g, i) => parts.set(g, parts.get(g) + ((valueOf('sector_value_added', iso3, id) ?? 0) * wages[i]) / sum(wages)));}
    }
    // Farmers make at most what farming adds, the others share the rest.
    const all = sum([...parts.values()]);
    const most = valueOf('sector_value_added', iso3, 'agri') / sum(sectors.map(({ id }) => valueOf('sector_value_added', iso3, id) ?? 0));
    const farmers = parts.get('farming') / all;
    const rest = farmers > most ? (1 - most) / (1 - farmers) : 1;
    for (const fact of list) {
      compare('m_gdp_share_by_group', fact, fact.category === 'farming' ? Math.min(farmers, most) : (parts.get(fact.category) / all) * rest, 3e-6);
    }
  }
  for (const fact of of('m_investment_share_by_group')) {compare('m_investment_share_by_group', fact, valueOf('gdp_share_by_group', fact.iso3, fact.category), 1e-6);}
  for (const [iso3, list] of byCountry(of('m_consumption_share_by_group'))) {
    const rate = level => atLevel(iso3, level, band => valueOf('consumption_share_by_band', iso3, band) / valueOf('income_share_by_band', iso3, band));
    const parts = new Map(groups.map(g => [g, valueOf('pay_share_by_group', iso3, g) * rate(valueOf('pay_by_group', iso3, g))]));
    const all = sum([...parts.values()]);
    groups.forEach(g => parts.set(g, parts.get(g) / all));
    // What as many of the poorest people spend, where a survey measured spending itself.
    const survey = facts.find(f => f.indicator === 'income_share_by_band' && f.iso3 === iso3 && f.category === 'd1');
    const farmers = valueOf('employment_by_group', iso3, 'farming');
    const least = sum(Array.from({ length: 10 }, (_, i) => Math.min(1, Math.max(0, 10 * farmers - i)) * valueOf('income_share_by_band', iso3, `d${i + 1}`)));
    const before = parts.get('farming');
    if (survey.locator.includes('welfare_type=consumption') && least > before) {
      groups.forEach(g => parts.set(g, g === 'farming' ? least : (parts.get(g) * (1 - least)) / (1 - before)));
    }
    for (const fact of list) {compare('m_consumption_share_by_group', fact, parts.get(fact.category), 3e-6);}
  }
}

/** Why a number differs, where we know it, by method and indicator. */
const REASONS = {};

/** One row for a country and indicator when all its numbers agree, else one for each number. */
function writeChecks(skipped) {
  const quote = text => (/[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);
  const rows = [];
  const reread = new Set(
    readdirSync(join(root, 'data/checks'))
      .flatMap(name => table(`data/checks/${name}`))
      .filter(row => row.checked_by !== 'model-architect-1' && ['recalculated', 'source_reread', 'second_source'].includes(row.check))
      .map(row => [row.iso3, row.indicator, row.category].join('/')),
  );
  const mine = results.filter(({ method }) => !skipped.includes(method));
  for (const [place, list] of Map.groupBy(mine, ({ fact }) => `${fact.iso3}/${fact.indicator}`)) {
    const [iso3, indicator] = place.split('/');
    const off = list.map(({ fact, mine: value }) => (fact.value === 0 ? 100 * Math.abs(value) : 100 * Math.abs(value / fact.value - 1)));
    const good = list.map(({ fact, mine: value, rounding }) => agrees(value, fact.value, rounding));
    const own = new Set(list.map(({ fact }) => fact.category));
    const others = [...known.get(indicator).get(iso3).keys()].filter(category => !own.has(category));
    const add = (category, value, difference, result, note) =>
      rows.push([iso3, indicator, category, 'recalculated', '', value, difference, result, 'model-architect-1', '2026-12-29', note].map(String).map(quote).join(','));
    if (good.every(Boolean) && others.every(category => reread.has(`${place}/${category}`))) {
      const rest = others.length > 0 ? ` The other ${others.length} have a check of their own.` : '';
      add('', '', '', 'agrees', `${list.length} numbers worked out again from the words of the method and what it starts from, with a script of its own. All agree within half a percent or rounding.${rest}`);
    } else {
      list.forEach(({ fact, mine: value, method }, i) => {
        const reason = REASONS[`${method}/${indicator}`];
        add(fact.category, Number(value.toPrecision(6)), Number(off[i].toFixed(2)), good[i] ? 'agrees' : reason ? 'differs_explained' : 'differs_open',
          good[i] ? 'Worked out again from the words of the method and what it starts from, with a script of its own.' : (reason ?? 'Worked out again from the words of the method. We don\'t know yet why it differs.'));
      });
    }
  }
  writeFileSync(join(root, 'data/checks/again_model_labour.csv'), ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...rows, ''].join('\n'));
  console.log(rows.length, 'rows for', mine.length, 'numbers');
}

if (process.argv[2] === '--write') {
  writeChecks(process.argv.slice(3));
} else if (process.argv[1] === import.meta.filename) {
  for (const [method, list] of Map.groupBy(results, r => r.method)) {
    const off = list.filter(({ fact, mine, rounding }) => !agrees(mine, fact.value, rounding));
    const places = new Set(off.map(r => r.fact.iso3));
    console.log(`${method}: ${list.length} numbers, ${off.length} differ, in ${places.size} countries ${[...places].slice(0, 12).join(' ')}`);
    const gap = r => Math.abs(r.mine - r.fact.value);
    for (const r of off.sort((a, b) => gap(b) - gap(a)).slice(0, Number(process.env.SHOW ?? 5))) {console.log('  ', r.fact.iso3, r.fact.category, 'ours', r.fact.value, 'again', r.mine.toPrecision(6));}
  }
}
await save();
