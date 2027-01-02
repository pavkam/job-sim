// Reproduce the 31 December 2026 review in check_religion_names using the original local files.
// No network or edits. Run through verify_reviewed.mjs.
import { readFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_religion/';
/** By country, the percentages of each group in the order of the text. A range counts as its middle. */
const READ_BY_HAND = {
  BLR: { christian: [48.3, 7.1], other: [3.5], unaffiliated: [41.1] },
  KAZ: {
    muslim: [69.3],
    christian: [17.2],
    buddhist: [0.1],
    other: [0.1, 11],
    unaffiliated: [2.3],
  },
  ESP: { christian: [58.2], unaffiliated: [16.2, 10.8, 10.5], other: [2.7, 1.7] },
  ZAF: { christian: [86], other: [5.4, 1.5], muslim: [1.9], unaffiliated: [5.2] },
  PHL: { christian: [78.8, 2.6, 3.9], muslim: [6.4], other: [8.2] },
  COG: {
    christian: [33.1, 22.3, 19.9, 2.2, 1.5],
    muslim: [1.6],
    other: [8.1],
    unaffiliated: [11.3],
  },
  WSM: { christian: [54.9, 18.8, 16.9, 2.8, 3.6], other: [2.9], unaffiliated: [0.2] },
  STP: { christian: [55.7, 4.1, 3.4, 2.9, 2, 1.2], other: [2.3, 6.2, 1], unaffiliated: [21.2] },
  MOZ: {
    christian: [27.3, 16.7, 16.3, 1.7],
    muslim: [19.1],
    unaffiliated: [13.5],
    other: [4.3, 1.2],
  },
  BEL: { christian: [57.1, 2.3, 2.8], muslim: [6.8], other: [1.7], unaffiliated: [9.1, 20.2] },
  NZL: {
    christian: [37.3],
    hindu: [2.7],
    other: [1.3, 1.6, 6.7],
    muslim: [1.3],
    buddhist: [1.1],
    unaffiliated: [48.6],
  },
  NIU: { christian: [61.7, 8.7, 8.4, 2.7, 1.4], other: [8.2, 5.1], unaffiliated: [3.7] },
  ISL: { christian: [58.6, 3.8, 2.6, 1.9], other: [1.5, 1.4, 18.7], unaffiliated: [7.7] },
  COL: { christian: [63.6, 17.2, 0.6, 0.1], other: [0.3, 0.2, 1.8], unaffiliated: [1, 1, 14.2] },
  SAU: { muslim: [(85 + 90) / 2, (10 + 12) / 2] },
  MAR: { muslim: [99], other: [1] },
};
const plain = text =>
  text
    .replace(/<[^>]*>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const facts = (await records('facts')).filter(({ indicator }) => indicator === 'religion');
const checks = [];
for (const [iso3, groups] of Object.entries(READ_BY_HAND)) {
  const here = facts.filter(fact => fact.iso3 === iso3);
  const path = `${RAW}${iso3}.json`;
  const text = plain(JSON.parse(readFileSync(path, 'utf8'))['People and Society'].Religions.text);
  const same = plain(here[0].note).includes(text);
  console.log(iso3, same ? 'the same text' : `OTHER TEXT: ${text}`);
  const named = Object.keys(groups).sort().join(' ');
  const ours = here
    .map(({ category }) => category)
    .sort()
    .join(' ');
  if (named !== ours) {
    throw new Error(`${iso3}: read ${named}, on record ${ours}`);
  }
  for (const { category, value } of here) {
    const again = Number((groups[category].reduce((sum, one) => sum + one, 0) / 100).toFixed(5));
    const agrees = same && Math.abs(again - Number(value)) < 0.0006;
    if (!agrees) {
      console.log('differs', iso3, category, value, again);
    }
    checks.push({
      iso3,
      indicator: 'religion',
      category,
      check: 'source_reread',
      second_source_id: 'cia_factbook_2026',
      second_value: String(again),
      second_year: '',
      compared_value: '',
      difference_pct: ((100 * (again - Number(value))) / Number(value)).toFixed(2),
      result: agrees ? 'agrees' : 'differs_open',
      checked_by: WHO,
      checked_on: READ,
      note: 'The text of the Factbook read again, and each religion in it put into its group by hand',
    });
  }
}
export { checks };
