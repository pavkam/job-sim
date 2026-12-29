/**
 * The table of who works where (kind of business x labour group), fitted to how many people work in each kind of business and in
 * each group by scaling rows and columns in turn, as the engine does before a run (jobsBySector in src/engine/model/start.ts).
 * `inside[s]` holds the shares of the groups in business s, or is undefined where nothing is known about it: then the mix of
 * the whole country. A group that is not found in a business stays out of it. The engine must give everybody a place;
 * here a group that has more people than its kinds of business hold is left a little short instead of being put where nobody
 * of it works. Ends with the rows, so each kind of business has exactly its people. Returns shares of all workers.
 */
export function fitTable(perSector, perGroup, inside) {
  const table = perSector.map((people, s) => perGroup.map((group, g) => people * (inside[s] ? inside[s][g] ?? 0 : group)));
  const fitRows = () => table.forEach((row, s) => {
    const sum = row.reduce((a, b) => a + b, 0);
    row.forEach((value, g) => { row[g] = sum > 0 ? (value * perSector[s]) / sum : 0; });
  });
  const fitColumns = () => perGroup.forEach((wanted, g) => {
    const sum = table.reduce((a, row) => a + row[g], 0);
    for (const row of table) { row[g] = sum > 0 ? (row[g] * wanted) / sum : 0; }
  });
  for (let round = 0; round < 40; round++) { fitRows(); fitColumns(); }
  fitRows();
  return table;
}
