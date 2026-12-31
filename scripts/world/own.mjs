/**
 * Looks that count as somebody else's though they are by whoever entered the number, or though nobody knows who that was. Run it after a
 * line of scripts/data/lib/entered.mjs changed. --write marks them as the enterer's own. It never does the opposite.
 */
import { load } from './load.mjs';
import { ownIn, putRows } from './records.mjs';

const { rowsOfModel, close } = await load();
const rows = await rowsOfModel();
await close();
const after = { ...rows };
for (const name of ['checks', 'episode_checks']) {
  const isOwn = ownIn(rows, name);
  const isWrong = ({ cells }) => cells.own !== 'yes' && isOwn(cells);
  after[name] = rows[name].map(row =>
    isWrong(row) ? { at: row.at, cells: { ...row.cells, own: 'yes' } } : row,
  );
  console.log(`${name}: ${rows[name].filter(isWrong).length} of ${rows[name].length} to mark`);
}
if (process.argv.includes('--write')) {
  await putRows(rows, after);
}
