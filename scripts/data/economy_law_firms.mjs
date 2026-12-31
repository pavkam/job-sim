// Value added of law and accounting firms against head offices, consultants, engineers and researchers, in countries whose accounts
// publish the first two as one sum. It was split by the people of our two kinds of business, and engineers and researchers counted,
// whose value added isn't in that sum. So law and accounting got too little. economy_sectors.mjs has the same rule now; this script
// brings the figures that stand in model/ in line without reading a new edition of everything.
// See docs/research/law_firms.md. Run: node scripts/data/economy_law_firms.mjs, then labour_gdp_groups.mjs.
import { existsSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { lawNote, lawPart, lawSize, sumIn } from './lib/law-firms.mjs';

/** The day the files were fetched. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const GDP = 'data/raw/law_firms/gdp.json';
const GDP_URL = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?unit=CP_MEUR&na_item=B1GQ&sinceTimePeriod=2020';
if (!existsSync(GDP)) {
  curl(['-sS', '-f', '-L', '-m', '100', '-o', GDP, GDP_URL]);
}
const cube = JSON.parse(readFileSync(GDP, 'utf8'));
const [places, times] = ['geo', 'time'].map(name => cube.dimension[name].category.index);
const gdpOf = (geo, year) => cube.value[places[geo] * Object.keys(times).length + times[year]];

const all = await records('facts');
const find = (indicator, iso3, category) => all.find(row => row.indicator === indicator && row.iso3 === iso3 && row.category === category);
/** What the accounts publish for both, as a part of GDP. The first time it follows from the two figures and the old split. */
function published(law, rest) {
  const written = sumIn(law.note);
  if (written) {
    return written;
  }
  const [lawyers, others] = [law, rest].map(({ iso3, category }) => Number(find('employment_by_sector', iso3, category).value));
  // Eurostat's sum was split by all people of the two kinds. In the OECD's tables the second counted with one of its six divisions.
  const against = law.source_id === 'eurostat_nama' ? others : others / 6;
  return (Number(law.value) * (lawyers + against)) / lawyers;
}

const facts = [];
const checks = [];
for (const law of all) {
  if (law.indicator !== 'sector_value_added' || law.category !== 'legal_account' || law.quality !== 'estimated' || !/M69/.test(law.locator)) {
    continue;
  }
  const { iso3 } = law;
  const rest = find('sector_value_added', iso3, 'prof_other');
  const split = lawPart(iso3);
  if (!split) {
    throw new Error(`${iso3}: nobody tells law and accounting from head offices`);
  }
  // As the note says it, so that a second run gives the same.
  const sum = Number((published(law, rest) * 100).toPrecision(5)) / 100;
  const value = Number((sum * split.part).toPrecision(5));
  const both = { quality: 'estimated', method_id: 'm_law_firms' };
  facts.push({ ...law, ...both, value: String(value), note: lawNote('legal_account', sum, split) });
  facts.push({ ...rest, ...both, value: String(Number((Number(rest.value) + Number(law.value) - value).toPrecision(5))), note: lawNote('prof_other', sum, split) });
  const look = { iso3, indicator: 'sector_value_added', category: 'legal_account', checked_by: ME, checked_on: FETCHED };
  const size = split.by === 'value added' ? lawSize(iso3, split.year) : undefined;
  const theirs = size && size.millions / gdpOf(size.geo, split.year);
  if (Number.isFinite(theirs)) {
    const off = value / theirs - 1;
    checks.push({
      ...look,
      check: 'second_source',
      second_source_id: 'eurostat_sbs_activity',
      second_value: theirs.toPrecision(4),
      second_year: split.year,
      difference_pct: (off * 100).toFixed(1),
      result: Math.abs(off) <= 0.25 ? 'agrees' : 'differs_open',
      note: `What law and accounting firms add in the business statistics, over GDP. The split comes from the same statistics, the size does not${Math.abs(off) <= 0.25 ? '' : '. The national accounts have that much more for law, accounting, head offices and consulting together. We did not find out why'}`,
    });
  } else {
    checks.push({ ...look, check: 'range', result: 'no_second_source', note: 'Split by people. We found no statistics of businesses with the value added of each' });
  }
}
const touched = new Set(facts.map(({ iso3, category }) => `${iso3}|${category}`));
await keep({
  by: ME,
  mine: ({ iso3, indicator, category }) => indicator === 'sector_value_added' && touched.has(`${iso3}|${category}`),
  facts,
  checks,
  sources: [
    {
      source_id: 'eurostat_sbs_activity',
      title: 'Structural business statistics: enterprises by detailed activity (sbs_ovw_act), value added',
      publisher: 'Eurostat',
      url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_ovw_act/default/table',
      accessed: FETCHED,
      licence: 'Eurostat reuse policy: free with attribution',
    },
  ],
  methods: [
    {
      method_id: 'm_law_firms',
      title: 'Law and accounting firms, and head offices with consultants',
      explanation:
        'National accounts publish law and accounting together with head offices and consulting. They are two kinds of business here.\n\nThe size of both together stays as published. Eurostat’s business statistics say how much each of the two adds, and we share the sum by that. Where a country is not in them, we share it by how many people work in each, from its labour survey.\n\nEngineers, researchers and advertising are in the same kind of business as consultants, but not in that sum. They have figures of their own, which we add.',
      formula: 'law and accounting = published sum / GDP * value added of law and accounting / value added of the two (business statistics)',
      inputs: 'sector_value_added',
    },
  ],
  formulas: [
    {
      method_id: 'm_law_firms',
      formula_tex: String.raw`v = \dfrac{A}{Y} \cdot \dfrac{a_{69}}{a_{69} + a_{70}}`,
      where: 'v: what law and accounting firms add, of GDP | A: published value added of both together | Y: GDP | a_69: law and accounting in the business statistics | a_70: head offices and consulting there',
      numbers_tex: '',
      values: '',
    },
  ],
});
for (const { iso3, category, value } of facts) {
  if (category === 'legal_account') {
    const old = find('sector_value_added', iso3, category).value;
    const jobs = Number(find('employment_by_sector', iso3, category).value);
    const check = checks.find(row => row.iso3 === iso3);
    console.log(iso3, old, '->', value, 'a worker adds', (old / jobs).toFixed(2), '->', (value / jobs).toFixed(2), check.second_value ?? '-', check.difference_pct ?? '', check.result);
  }
}
