// Sixteen countries where the first reading of the Factbook put a religion in the wrong one of our seven groups, or missed it: people who
// say that they don't believe stood under other, so did churches whose names the reader didn't know, a comma or a missing one hid a share,
// and "about 3,000" Jews in Morocco were read as 3%. Here each group is added up again from the names it holds, and a name that doesn't
// stand in the text of the Factbook stops the script. The text is the one in the record.
// Run: node scripts/data/religion_names.mjs
import { keep, records } from '../world/records.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const GROUPS = {
  BLR: { christian: ['Orthodox', 'Catholic'], unaffiliated: ['non-believers'], other: ['other'] },
  KAZ: { unaffiliated: ['non-believers'], other: ['Buddhism 0.1%, other', 'unspecified'] },
  ESP: { unaffiliated: ['atheist', 'agnostic', 'non-believer'], other: ['other', 'unspecified'] },
  ZAF: { unaffiliated: ['nothing in particular'], other: ['or other traditional African religions', ', other'] },
  PHL: { christian: ['Roman Catholic', 'Iglesia ni Cristo', 'other Christian'], other: [', other'] },
  COG: { christian: ['Roman Catholic', 'Awakening Churches/Christian Revival', 'Protestant', 'Salutiste', 'Kimbanguist'], other: ['other'] },
  WSM: { christian: ['Protestant', 'Roman Catholic', 'Church of Jesus Christ', 'Worship Centre', 'other Christian'], other: [', other'] },
  STP: { christian: ['Catholic', 'Adventist', 'Assembly of God', 'New Apostolic', 'Universal Kingdom of God', "Jehovah's Witness"], other: ['Mana', 'other', 'unspecified'] },
  MOZ: { christian: ['Catholic', 'Pentecostal', 'Saio/Zione', 'Anglican'], other: ['other', 'unknown'] },
  BEL: { christian: ['Roman Catholic', 'Protestant', 'other Christian,'], other: [', other'] },
  NZL: { muslim: ['Muslim,'], other: ['Maori', 'other religion', 'objected to answering'] },
  NIU: { christian: ['Ekalesia Niue', 'Latter Day Saints', 'Roman Catholic', "Jehovah's Witnesses", 'Seventh Day Adventist'], other: ['other', 'not stated'] },
  ISL: { christian: ['Evangelical Lutheran Church of Iceland (official)', 'Roman Catholic', 'Independent Congregation of Reykjavik', 'Independent Congregation of Hafnarfjordur'], other: ['pagan worship', 'Icelandic Ethical Humanist Association', 'or unspecified'] },
  COL: { unaffiliated: ['agnostic', 'atheist', 'none'], other: [', other', 'believer,', 'unspecified'] },
  SAU: { muslim: ['85-90% Sunni', '10-12% Shia'] },
  MAR: { muslim: ['Muslim'], other: [', other'] },
};
const ONLY_THESE = new Set(['SAU', 'MAR', 'BLR']);
const ABOUT = {
  SAU: ' The two shares are of the citizens. More than 30% of the people there are foreigners, and the Factbook gives no share for them.',
  MAR: ' It also names about 3,000 to 3,500 Jews. They are in other here, because the Factbook counts them there.',
  STP: ' Mana stays in other, because its name doesn’t say what it is.',
};
const [facts, checks] = [await records('facts'), []];
const old = facts.filter(({ indicator, iso3 }) => indicator === 'religion' && GROUPS[iso3] !== undefined);
const escaped = name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The percentage behind a name in the text, or the middle of a range before it. */
function shareOf(text, name) {
  const range = /^(\d+)-(\d+)%/.exec(name);
  if (range !== null && text.includes(name)) {
    return (Number(range[1]) + Number(range[2])) / 2;
  }
  const found = new RegExp(escaped(name) + ' (\\d+(?:\\.\\d+)?)%').exec(text);
  if (found === null) {
    throw new Error('The Factbook doesn’t name ' + name + ': ' + text);
  }
  return Number(found[1]);
}
const now = [];
for (const [iso3, groups] of Object.entries(GROUPS)) {
  const before = old.filter(row => row.iso3 === iso3);
  const [like] = before;
  const changed = Object.entries(groups).map(([category, names]) => {
    const value = names.reduce((sum, name) => sum + shareOf(like.note, name), 0) / 100;
    return { ...like, category, value: String(Number(value.toFixed(4))), note: like.note + (ABOUT[iso3] ?? '') };
  });
  const same = ONLY_THESE.has(iso3) ? [] : before.filter(({ category }) => groups[category] === undefined).map(row => ({ ...row, note: row.note + (ABOUT[iso3] ?? '') }));
  now.push(...changed, ...same);
  const total = [...changed, ...same].reduce((sum, { value }) => sum + Number(value), 0);
  const round = Number(total.toFixed(4));
  const own = { iso3, indicator: 'religion', category: '', second_source_id: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  checks.push(
    { ...own, check: 'total', second_value: String(round), difference_pct: String(Number((100 * (total - 1)).toFixed(2))), result: Math.abs(total - 1) <= 0.02 ? 'agrees' : 'differs_explained', note: 'The shares the Factbook names add up to ' + (100 * total).toFixed(1) + '%.' + (Math.abs(total - 1) > 0.02 ? ' It names no more, and we don’t guess the rest.' : '') + ' We read the groups again on this day and corrected the first reading.' },
    { ...own, check: 'second_source', second_value: '', difference_pct: '', result: 'no_second_source', note: 'No second source that may be shown here.' },
  );
  console.log(iso3, round, changed.map(({ category, value }) => category + ' ' + (before.find(row => row.category === category)?.value ?? 'none') + ' -> ' + value).join(', '));
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: ({ indicator, iso3 }) => indicator === 'religion' && GROUPS[iso3] !== undefined, facts: now, checks });
}
