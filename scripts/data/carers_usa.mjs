// Says at the carers of the United States that the census has twice as many, and why they aren't divided. No amount changes.
// Run it after labour_facts.mjs: node scripts/data/carers_usa.mjs
import { keep, records } from '../world/records.mjs';
import { ILO, ways } from './lib/care/us_census.ts';

const mine = row => row.iso3 === 'USA' && row.indicator === 'employment_by_occupation' && row.category === 'care_personal';
const carers = (await records('facts')).find(mine);
const percent = share => (100 * share).toFixed(1) + '%';
const list = ways();
const parts = list.map(({ ofChildren }) => ofChildren);
const words = 'The census of 2025 (B24114) has jobs that make ' + percent(list[0].ofAll) + ' of all at work, about twice this. The survey behind our number has ' + percent(ILO.carers / ILO.all) + ' itself, so our scaling is not the reason. Which jobs each list counts as care is not known, and child care would be ' + percent(Math.min(...parts)) + ' to ' + percent(Math.max(...parts)) + ' of them by where the line is drawn. So they are not divided';
await keep({ by: 'job-shock-dev', mine, facts: [{ ...carers, note: carers.note.replace(/ The census of 2025 .*$/, '') + ' ' + words }] });
