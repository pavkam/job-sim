import { review } from './lib/review-edition.mjs';
import { jobs, statusReview, publicReview, bhutanReview, guamReview } from './lib/job-checks.mjs';
import {
  occupations,
  clusterReview,
  detailReview,
  nursesReview,
  payReview,
} from './lib/occupation-checks.mjs';
const reviews = {
  cluster: clusterReview,
  detail: detailReview,
  nurses: nursesReview,
  pay: payReview,
  status: statusReview,
  public: publicReview,
  bhutan: bhutanReview,
  guam: guamReview,
};
const requested = process.argv.slice(2).filter(s => !s.startsWith('--'));
const checks = await review([...jobs, ...occupations]);
const errors = [];
for (const group of requested.length ? requested : Object.keys(reviews)) {
  const before = checks.checks.length;
  try {
    await reviews[group]({ ...checks, add: checks.audit });
    console.log(group, checks.checks.length - before, 'comparisons');
  } catch (e) {
    console.error(group, e);
    errors.push(group);
  }
}
if (checks.needsReader.length) {
  console.log(
    'Recalculated only. A different reader must sign',
    checks.needsReader.map(c => [c.iso3, c.indicator, c.category].join('/')).join(' '),
  );
}
if (errors.length) {
  throw new Error('Review failed for ' + errors.join(', '));
}
await checks.save();
