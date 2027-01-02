// How a second reader divides what the United Nations publishes for a whole branch among the kinds of business in it.
// Written from the method texts (m_sector_accounts, m_sector_un, m_industry_accounts, m_food_factories), not from the scripts that made the records.

/** Sums that a country may report where it does not tell the sections in them apart. */
const SUMS = [
  ['B', 'C', 'D', 'E'],
  ['G', 'H', 'I'],
  ['M', 'N'],
  ['O', 'P', 'Q'],
  ['R', 'S', 'T'],
];
const add = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

/** What some sections add together. A section without a line of its own is what is left of the sum it stands in, or else sits in
 * another line of the group. Undefined where the accounts say nothing about any of them. */
export function valueOf(lines: ReadonlyMap<string, number>, codes: string[]): number | undefined {
  const whole = lines.get(codes.join('+'));
  if (whole !== undefined) {
    return whole;
  }
  const known = codes.filter(code => lines.has(code));
  const rest = SUMS.filter(sum =>
    sum.some(code => codes.includes(code) && !lines.has(code)),
  ).flatMap(sum => {
    const all = lines.get(sum.join('+'));
    // A sum smaller than its own parts leaves nothing: the printed line stands for the rest.
    return all === undefined ? [] : [Math.max(0, all - add(sum.map(code => lines.get(code) ?? 0)))];
  });
  return known.length + rest.length === 0
    ? undefined
    : add([...known.map(code => lines.get(code) ?? 0), ...rest]);
}

/** The sections that a record names, as "D and E", "M+N" or "R+S+T less S and T". */
export function sectionsIn(line: string): { plus: string[]; less: string[] } {
  const [plus = '', less = ''] = line.split(' less ');
  const codes = (text: string) => text.split(/\+| and /).filter(code => /^[A-U]$/.test(code));
  return { plus: codes(plus), less: codes(less) };
}

/** Shares a whole by weights. `least` is what a kind has for certain: only the rest is shared. */
export function spread(
  whole: number,
  weights: ReadonlyMap<string, number>,
  least: ReadonlyMap<string, number> = new Map(),
) {
  const all = add([...weights.values()]);
  const rest = whole - add([...least.values()]);
  return new Map(
    [...weights].map(([kind, weight]) => [kind, (least.get(kind) ?? 0) + (rest * weight) / all]),
  );
}

/** Gives food its published part of all factories. The other factories keep their proportions. */
export function withFood(shares: ReadonlyMap<string, number>, food: number) {
  const factories = [...shares].filter(([kind]) => kind.startsWith('mfg_'));
  const all = add(factories.map(([, share]) => share));
  const others = all - (shares.get('mfg_food') ?? 0);
  return new Map(
    [...shares].map(([kind, share]) => {
      const now = kind === 'mfg_food' ? all * food : (all * (1 - food) * share) / others;
      return [kind, kind.startsWith('mfg_') ? now : share];
    }),
  );
}

/** From this much of GDP on, what is left over belongs to the mines. Below it, to power from rivers and the like. */
const RICH_GROUND = 0.01;

/** Mining and power in one sum, both as parts of GDP. `earned` is what the ground earns, undefined where nobody says. */
export function minesAndPower(
  whole: number,
  earned: number | undefined,
  usual: { mining: number; utilities: number },
) {
  const mining =
    earned === undefined ? usual.mining : Math.max(earned, Math.min(usual.mining, RICH_GROUND));
  const left = Math.max(0, whole - mining - usual.utilities);
  const toMines = (earned ?? 0) >= RICH_GROUND;
  return spread(
    whole,
    new Map([
      ['mining', mining + (toMines ? left : 0)],
      ['utilities', usual.utilities + (toMines ? 0 : left)],
    ]),
  );
}

/** What the ground earns: oil, gas, coal and ores of one year together, the mean of the last three years with any. */
export function earnedByTheGround(
  series: readonly ReadonlyMap<number, number>[],
): number | undefined {
  const years = [...new Set(series.flatMap(one => [...one.keys()]))].sort((a, b) => b - a);
  const of = (year: number) => add(series.map(one => one.get(year) ?? 0));
  const earning = years.filter(year => of(year) > 0);
  const used = (earning.length > 0 ? earning : years).slice(0, 3);
  return used.length === 0 ? undefined : add(used.map(of)) / used.length;
}

/** By how much branches are cut where they add up to more than GDP or than the value added that the UN gives itself. */
export const cutToFit = (branches: number[], valueAdded: number, gdp: number) =>
  Math.min(1, valueAdded / add(branches), gdp / add(branches));
