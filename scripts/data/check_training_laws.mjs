// The second look at how many years of training the law asks for before somebody may begin.
// Run: node scripts/data/check_training_laws.mjs [--write] [--verify]   (without either it only reads)
// Needs pdftotext and the files named in docs/research/checking_training_and_technology.md in data/raw/training_review.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';
import { shortestWays } from './lib/training-levels.ts';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/training_review/';
const reviews = await review(['training_years_by_law'], 'job-shock-dev');
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');

const codes = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.name, c.iso3]));
codes.set('Czech Republic', 'CZE').set('Slovakia', 'SVK');
const PROFESSIONS = {
  lawyers: ['2010'],
  primary_teach: ['3005'],
  teachers: ['3005', '3010'],
  elec_trades: ['12099'],
};
const europe = new Map(
  Object.entries(PROFESSIONS).map(([category, ids]) => {
    const entries = ids.flatMap(id => {
      const { count, list } = JSON.parse(readFileSync(RAW + 'list_' + id + '.json', 'utf8'));
      assert.equal(count, list.length, id);
      return list;
    });
    const byCode = [...shortestWays(entries)].map(([name, years]) => {
      assert(codes.has(name), name);
      return [codes.get(name), years];
    });
    return [category, new Map(byCode)];
  }),
);

const text = (file, charset = 'utf-8') =>
  (file.endsWith('.pdf')
    ? execFileSync('pdftotext', ['-layout', RAW + file, '-'], {
        encoding: 'utf8',
        maxBuffer: 2 ** 28,
      })
    : new TextDecoder(charset).decode(readFileSync(RAW + file)).replaceAll(/<[^>]+>|&nbsp;/g, ' ')
  ).replaceAll(/\s+/g, ' ');
// The words of each law that carry the number, and the years that they give. Zero stands for closed work without a number of years.
const LAWS = {
  bra_medicine_2014: ['.pdf', { doctors: 6 }, /prazo mínimo de 6 \(seis\) anos/],
  bra_health_courses_2009: [
    '.pdf',
    { nurses: 5 },
    /3\.600h e 4\.000h: Limite mínimo para integralização de 5 \(cinco\) anos.*Enfermagem 4\.000/,
  ],
  chn_nurses_2008: ['.html', { nurses: 3 }, /普通全日制3年以上的护理/],
  eth_health_exam: [
    '.pdf',
    { doctors: 0, nurses: 0 },
    /acquired through training at higher health education institutions and to issue a professional license/,
  ],
  gbr_nursing_standards: ['.pdf', { nurses: 3 }, /minimum length of three \(academic\) years/],
  idn_teacher_law: [
    '.html',
    { teachers: 4, primary_teach: 4 },
    /Pasal 9 Kualifikasi akademik .{0,80} program sarjana atau program diploma empat/,
  ],
  ind_medicine_faq: [
    '.pdf',
    { doctors: 5.5 },
    /extending over 4 ½ academic years.{0,160}followed by one year of compulsory rotating medical internship/,
  ],
  ken_medicine_curriculum: ['.pdf', { doctors: 6 }, /period of not less than 6 years/],
  ken_teacher_rules_news: [
    '.html',
    { teachers: 0, primary_teach: 0 },
    /Diploma in Primary Education into the registration framework/,
  ],
  mex_nursing_norm: ['.pdf', { nurses: 0 }, /título de licenciatura en enfermería/],
  mex_professions: [
    '.html',
    { doctors: 0, teachers: 0, primary_teach: 0 },
    /necesitan título para su ejercicio .{0,600}Médico\. .{0,200}Profesor de educación primaria\./,
    'windows-1252',
  ],
  nga_medical_standards: [
    '.pdf',
    { doctors: 4.5 },
    /should not be les than 54 months from direct entry/,
  ],
  nga_nursing_act: [
    '.pdf',
    { nurses: 0 },
    /not being a person duly registered under this Act who- .{0,60}for or in expectation of reward practises/,
  ],
  nga_teacher_standards: ['.pdf', { teachers: 3, primary_teach: 3 }, /Duration:- 3 years minimum/],
  usa_california_nurses: [
    '.html',
    { nurses: 58 / 30 },
    /not less than fifty-eight \(58\) semester units/,
  ],
};
const EXTRA = {
  idn_teacher_law: ' It names the diploma four and not a number of years.',
  ken_teacher_rules_news: ' A newspaper that quotes the commission, not the rule itself.',
  nga_medical_standards: ' That is four and a half years.',
  ken_medicine_curriculum: ' The course of studies, not the act on doctors.',
  usa_california_nurses:
    ' At 30 units a year, which this page does not say. It is the law of one state and stands in for all.',
};
const WHY = {
  eu_directive_2005_36: 'neither publisher of the directive lets programs read it',
  tur_teacher_law: 'the law asks for a degree, and the law that gives its length was not saved',
};
const open = {};
for (const fact of scope) {
  const { iso3, category, source_id } = fact;
  if (source_id === 'eu_regulated_professions') {
    const years = europe.get(category).get(iso3);
    assert(years !== undefined, iso3 + ' ' + category);
    reviews.add(
      fact,
      years,
      'The list of the Commission, read again by other code: the lowest level among all entries of the country for this work. The years at which a level begins are those of our method, not of the list.',
      { check: 'source_reread' },
    );
  } else if (LAWS[source_id]) {
    const [ending, years, words, charset] = LAWS[source_id];
    assert(words.test(text(source_id + ending, charset)), source_id);
    const second = years[category];
    reviews.add(
      fact,
      second,
      'Read again in the source' +
        (second === 0
          ? ': it asks for a paper or a registration and names no number of years.'
          : ', which gives this number.') +
        (EXTRA[source_id] ?? ''),
      { check: 'source_reread', rounded: Math.round(second * 2) / 2 },
    );
  } else {
    (open[source_id] ??= []).push(iso3 + ' ' + category);
  }
}
// Every country that the list gives a level for has a record.
for (const [category, ways] of europe) {
  for (const iso3 of ways.keys()) {
    assert(
      reviews.known(iso3, 'training_years_by_law', category),
      'No record for ' + iso3 + ' ' + category,
    );
  }
}
console.log('Checked', reviews.checks.length, 'of', scope.length);
for (const [source, rows] of Object.entries(open)) {
  console.log(
    'open',
    rows.length,
    source,
    '-',
    WHY[source] ?? 'the site is closed to programs',
    '-',
    rows.length < 6 ? rows.join(', ') : '',
  );
}
await reviews.save();
