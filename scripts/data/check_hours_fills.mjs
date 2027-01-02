// The second look at working hours: what was lent to occupations from similar countries, and the full-time week against the average one.
// Run: node scripts/data/check_hours_fills.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_hours.md in data/raw/group8/hours, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { closest, hoursAgainstAll, weekAgainstAverage } from './lib/hours-review.ts';
import { middle } from './lib/middle.ts';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/group8/hours/';
const reviews = await review(['hours_by_occupation', 'full_time_hours'], 'job-shock-dev');
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const places = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.iso3, c]));

/** What the surveys of one table say about men and women together, without what the ILO calls unreliable: country, year and survey -> code -> value. */
const surveysOf = id => {
  const found = new Map();
  for (const line of execFileSync('gzip', ['-dc', RAW + id + '.csv.gz'], {
    encoding: 'utf8',
    maxBuffer: 2 ** 30,
  })
    .split('\n')
    .slice(1)) {
    if (line.includes('SEX_T')) {
      const [iso3, survey, , , code, year, value, status] = parseLine(line);
      if (value !== '' && status !== 'U') {
        const key = [iso3, year, survey].join('/');
        (found.get(key) ?? found.set(key, new Map()).get(key)).set(code, Number(value));
      }
    }
  }
  return found;
};
const hours = surveysOf('HOW_XEES_SEX_OC2_NB_A');
const people = surveysOf('EES_TEES_SEX_OC2_NB_A');
const ISCO = 'OC2_ISCO08_';

// Every number that comes from a survey by detailed occupation, from the survey that its record names.
const own = new Map();
for (const { iso3, category, locator } of reviews.facts.filter(
  f => f.indicator === 'hours_by_occupation',
)) {
  const named = /^HOW_XEES_SEX_OC2_NB_A, \w{3}, (\d{4}), (.+), ISCO-08 (.+) over the total$/.exec(
    locator,
  );
  if (named) {
    const [, year, survey, codes] = named;
    const key = [iso3, year, survey].join('/');
    const at = (table, code) => table.get(key)?.get(ISCO + code);
    const parts = codes
      .split(' and ')
      .map(code => ({ hours: at(hours, code), people: at(people, code) }));
    (own.get(category) ?? own.set(category, new Map()).get(category)).set(
      iso3,
      hoursAgainstAll(parts, at(hours, 'TOTAL')),
    );
  }
}

// A full-time week, asked by Eurostat or built from bands of hours.
const usual = JSON.parse(readFileSync(RAW + 'lfsa_ewhuis.json', 'utf8'));
const asked = (geo, time, worktime) => {
  const cell = { isco08: 'TOTAL', wstatus: 'SAL', geo, time, worktime };
  const place = usual.id.reduce(
    (sum, name, i) =>
      sum * usual.size[i] +
      (usual.size[i] === 1 ? 0 : usual.dimension[name].category.index[cell[name]]),
    0,
  );
  return usual.value[place];
};
const bands = surveysOf('EES_TEES_SEX_HOW_NB_A');
const byBands = key => {
  const counts = new Map(
    [...(bands.get(key) ?? [])]
      .filter(([code]) => code.startsWith('HOW_BANDS_'))
      .map(([code, n]) => [code.slice(10), n]),
  );
  return weekAgainstAverage(counts);
};
/** The newest survey of a country that fills every band. The year 2020 counts only if there is no other. */
const newestBands = iso3 => {
  const fit = [...bands.keys()]
    .filter(key => key.startsWith(iso3 + '/') && byBands(key) !== undefined)
    .sort((a, b) => {
      const [x, y] = [a, b].map(key => key.includes('/2020/'));
      return x === y ? (a < b ? 1 : -1) : x ? 1 : -1;
    });
  return fit[0];
};
const fullTime = reviews.facts.filter(f => f.indicator === 'full_time_hours');
const europe = new Map(
  fullTime
    .filter(f => f.source_id === 'eurostat_usual_hours')
    .map(f => {
      const [, geo, year] = /^lfsa_ewhuis, (\w\w), (\d{4})/.exec(f.locator);
      return [f.iso3, asked(geo, year, 'FT') / asked(geo, year, 'TOTAL')];
    }),
);
// How far the bands are off where people were asked.
const both = [...europe].filter(([iso3]) => newestBands(iso3));
const less = middle(both.map(([iso3, ratio]) => ratio / byBands(newestBands(iso3))));
const counted = new Map(
  fullTime
    .filter(f => f.method_id === 'm_full_time_hours_by_bands')
    .map(f => {
      const key = newestBands(f.iso3);
      assert.equal(key, [f.iso3, f.year, / (\w+:\d+), bands/.exec(f.locator)[1]].join('/'));
      return [f.iso3, Math.max(1, byBands(key) * less)];
    }),
);

/** What the record did for a full-time week: the same income among the countries counted by bands, without the ones Eurostat asks. */
const asRecorded = iso3 => {
  const alike = [...counted].filter(
    ([c]) => places.get(c).income_level === places.get(iso3).income_level,
  );
  const used = alike.length >= 4 ? alike : [...counted];
  return { value: middle(used.map(([, value]) => value)), countries: used.length };
};
const round = value => Math.round(value * 1000) / 1000;
for (const fact of scope) {
  const { iso3, category, indicator, method_id, locator } = fact;
  const value = Number(fact.value);
  if (!['m_hours_fill', 'm_full_time_hours_fill'].includes(method_id)) {
    const ratio = europe.get(iso3) ?? counted.get(iso3);
    assert.equal(round(ratio), value, iso3);
    reviews.add(
      fact,
      ratio,
      europe.has(iso3)
        ? 'Divided again from the two numbers in the table of Eurostat.'
        : 'Worked out again from the bands of hours of the ILO. The correction was worked out again too, from ' +
            both.length +
            ' countries in Europe.',
      { rounded: value },
    );
    continue;
  }
  const known =
    indicator === 'full_time_hours' ? new Map([...europe, ...counted]) : own.get(category);
  const lent = closest(known, places.get(iso3), c => places.get(c));
  const used = indicator === 'full_time_hours' ? asRecorded(iso3) : lent;
  // Retain this reading of the original method alongside the separate check of the actual peer group.
  if (indicator === 'full_time_hours' && process.argv.includes('--detail')) {
    console.log(iso3, 'bands', round(used.value), 'region first', round(lent.value), 'peers', used.countries);
  }
  assert.equal(round(used.value), value, iso3 + ' ' + category);
  assert.equal(
    used.countries,
    Number(/middle of (\d+) countries/.exec(locator)[1]),
    iso3 + ' ' + category,
  );
  const agrees = round(lent.value) === value;
  reviews.add(
    fact,
    lent.value,
    agrees
      ? 'Worked out again from the surveys of ' +
          used.countries +
          ' countries. It shows that the method was followed, not how long people here work.'
      : 'The method says: the same region and income first, and it names no country that is left out. That gives this second number. Ours is the middle of ' +
          used.countries +
          ' countries of the same income, without those that Eurostat asks. Worked out again that way it agrees.',
    {
      rounded: agrees ? value : round(lent.value),
      result: agrees ? 'agrees' : 'differs_explained',
    },
  );
}
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  'explained',
  reviews.checks.filter(c => c.result === 'differs_explained').length,
);
await reviews.save();
