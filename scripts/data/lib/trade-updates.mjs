// Sums behind the second reading of records on trade that changed on 2 January 2027. Nothing here reads files.
export const fixed = (value, places) => Number(value.toFixed(places));
export const digits = (value, places) => Number(value.toPrecision(places));
export function median(list) {
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/** The fifteen largest buyers as shares of GDP, all cut by the same part where together they pass what a country sells abroad. */
export function buyers(sales, gdp, allExports) {
  const ranked = [...sales].filter(([, dollars]) => dollars > 0).sort((a, b) => b[1] - a[1]);
  const top = ranked.slice(0, 15);
  const together = top.reduce((sum, [, dollars]) => sum + dollars, 0);
  const cut = together > allExports ? allExports / together : 1;
  return {
    cut,
    together: together / gdp,
    next: ranked[15]?.[1] ?? 0,
    last: top.at(-1)?.[1] ?? 0,
    shares: new Map(top.map(([to, dollars], i) => [to, { rank: i + 1, uncut: dollars / gdp, share: (dollars * cut) / gdp }])),
  };
}

const RANGES = [
  [2501, 2519],
  [2524, 2530],
  [2601, 2617],
  [2701, 2703],
  [2709, 2709],
  [2711, 2711],
  [7108, 7108],
];
const ROUGH_GEMS = [710210, 710221, 710231, 710310];
/** Whether a product code of the Harmonized System names something that comes straight out of the ground. */
export function fromTheGround(code) {
  const product = Number(code);
  const heading = Math.floor(product / 100);
  return ROUGH_GEMS.includes(product) || RANGES.some(([from, to]) => heading >= from && heading <= to);
}

/** What part of its sales mining sells abroad. Sales are what it adds, over the part that isn't bought from others. */
export const soldAbroad = (dollars, gdp, adds, buys) => dollars / gdp / (adds / (1 - buys));

/** The rows of the USAFacts table: a name, the rate of the newest month and that of the year before. An empty cell is no rate. */
export function ratesByPartner(page) {
  const rows = new Map();
  const text = page.replace(/\\"/g, '"');
  const CELLS = /\{"2025":(null|"[^"]*"),"Country":"([^"]+)","Recent month":(null|"[^"]*")\}/g;
  const read = cell => (cell === 'null' || cell === '""' ? undefined : Number(cell.slice(1, -1)));
  for (const [, year, name, month] of text.matchAll(CELLS)) {
    const row = { month: read(month), year: read(year) };
    const before = rows.get(name);
    if (before && (before.month !== row.month || before.year !== row.year)) {
      throw new Error('Two rates for ' + name);
    }
    rows.set(name, row);
  }
  return rows;
}
